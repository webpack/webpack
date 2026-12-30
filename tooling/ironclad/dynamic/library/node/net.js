/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore undestroy

/**
 * `net`: sockets and servers, whose bytes the host carries.
 */

const { Buffer } = require("./buffer");
const {
	checkFunction,
	invalidValue,
	makeError,
	outOfRange,
	wrongType
} = require("./errors");
const EventEmitter = require("./events");
const { control, errorFrom, follow, open, streamOf } = require("./handles");
const { nextTick } = require("./process");
const { Duplex } = require("./stream-duplex");
const { CONNECT, LISTEN } = require("./system");

const PART = "(?:[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])";
const FOUR = `(?:${PART}\\.){3}${PART}`;
const WORD = "(?:[0-9a-fA-F]{1,4})";
const IS_FOUR = new RegExp(`^${FOUR}$`);
const IS_SIX = new RegExp(
	"^(?:" +
		`(?:${WORD}:){7}(?:${WORD}|:)|` +
		`(?:${WORD}:){6}(?:${FOUR}|:${WORD}|:)|` +
		`(?:${WORD}:){5}(?::${FOUR}|(?::${WORD}){1,2}|:)|` +
		`(?:${WORD}:){4}(?:(?::${WORD}){0,1}:${FOUR}|(?::${WORD}){1,3}|:)|` +
		`(?:${WORD}:){3}(?:(?::${WORD}){0,2}:${FOUR}|(?::${WORD}){1,4}|:)|` +
		`(?:${WORD}:){2}(?:(?::${WORD}){0,3}:${FOUR}|(?::${WORD}){1,5}|:)|` +
		`(?:${WORD}:){1}(?:(?::${WORD}){0,4}:${FOUR}|(?::${WORD}){1,6}|:)|` +
		`(?::(?:(?::${WORD}){0,5}:${FOUR}|(?::${WORD}){1,7}|:))` +
		")(?:%[0-9a-zA-Z-.:]{1,})?$"
);

const isIPv4 = (/** @type {unknown} */ text) => IS_FOUR.test(`${text}`);
const isIPv6 = (/** @type {unknown} */ text) => IS_SIX.test(`${text}`);
const isIP = (/** @type {unknown} */ text) =>
	isIPv4(text) ? 4 : isIPv6(text) ? 6 : 0;

/**
 * @param {unknown} port an argument
 * @param {string} name what it is called
 * @returns {number} the port
 */
const portOf = (port, name) => {
	if (typeof port !== "number" && typeof port !== "string") {
		throw wrongType(name, ["number", "string"], port);
	}
	const number = Number(port);
	if (
		`${port}`.trim() === "" ||
		!Number.isInteger(number) ||
		number < 0 ||
		number > 65535
	) {
		throw makeError(
			RangeError,
			"ERR_SOCKET_BAD_PORT",
			`${name} should be >= 0 and < 65536. Received ${
				typeof port === "string"
					? `type string ('${port}')`
					: `type number (${port})`
			}.`
		);
	}
	return number;
};

/**
 * @param {unknown[]} args the arguments of `connect` or `listen`
 * @returns {[object, Function | undefined]} the options they are, and what is told
 */
const argumentsOf = (args) => {
	const callback = args.find((item) => typeof item === "function");
	const [first, second] = args;
	if (first !== null && typeof first === "object") {
		return [{ ...first }, callback];
	}
	if (typeof first === "string" && !(Number(first) >= 0)) {
		return [{ path: first }, callback];
	}
	const options = {};
	if (typeof first !== "function" && first !== undefined && first !== null) {
		options.port = first;
	}
	if (typeof second === "string") options.host = second;
	return [options, callback];
};

const ID = Symbol("handle");
const OWN = Symbol("kStream");
const TIMER = Symbol("kTimeout");
const ENDS = Symbol("kEnds");
const COUNTS = Symbol("kCounts");
const SETTINGS = Symbol("kSettings");

/**
 * @this {Socket}
 * @param {object=} options its options
 * @returns {Socket | undefined} a socket, when it is called without `new`
 */
function Socket(options) {
	if (!(this instanceof Socket)) return new Socket(options);
	const own = { ...options };
	for (const name of [
		"objectMode",
		"readableObjectMode",
		"writableObjectMode"
	]) {
		if (own[name]) {
			throw invalidValue(`options.${name}`, own[name], "is not supported");
		}
	}
	this.connecting = false;
	this._hadError = false;
	this._parent = null;
	this._host = null;
	this[ID] = "";
	this[TIMER] = null;
	this[ENDS] = {};
	this[COUNTS] = { read: 0, written: 0 };
	this[SETTINGS] = [];
	Reflect.apply(Duplex, this, [
		{
			...own,
			allowHalfOpen: !!own.allowHalfOpen,
			emitClose: false,
			autoDestroy: true,
			decodeStrings: true
		}
	]);
	this.server = null;
	this._server = null;
	if (own.noDelay) this.setNoDelay(true);
	if (own.keepAlive) this.setKeepAlive(true, own.keepAliveInitialDelay);
	this.on("end", () => {
		if (this.allowHalfOpen) return;
		this.write = writeAfterEnd;
	});
	if (own.id !== undefined) {
		// One that a server was connected to.
		this[ENDS] = own.ends;
		attach(this, own.id);
	}
}
Object.setPrototypeOf(Socket.prototype, Duplex.prototype);
Object.setPrototypeOf(Socket, Duplex);

/**
 * What writes to a socket once the other side ended it.
 * @this {Socket}
 * @param {unknown} chunk what is written
 * @param {unknown=} encoding its encoding
 * @param {unknown=} callback what is told
 * @returns {boolean} whether more may be written at once
 */
const writeAfterEnd = function (chunk, encoding, callback) {
	if (!this.writableEnded) {
		return Reflect.apply(Duplex.prototype.write, this, [
			chunk,
			encoding,
			callback
		]);
	}
	const told = typeof encoding === "function" ? encoding : callback;
	const error = makeError(
		Error,
		"EPIPE",
		"This socket has been ended by the other party"
	);
	if (typeof told === "function") nextTick(told, error);
	this.destroy(error);
	return false;
};

/**
 * @param {Socket} socket a socket
 * @param {string} id the number of its handle
 * @returns {void}
 */
const attach = (socket, id) => {
	socket[ID] = id;
	const own = streamOf(socket, id);
	socket[OWN] = own;
	for (const setting of socket[SETTINGS]) {
		control(id, "set", JSON.stringify(setting));
	}
	follow(id, (kind, about, bytes) => {
		if (kind === "data") {
			socket[COUNTS].read += bytes.length;
			touch(socket);
		} else if (kind === "connect") {
			socket[ENDS] = about;
			socket.connecting = false;
			if (socket.destroyed) return;
			socket.emit("connect");
			socket.emit("ready");
			return;
		} else if (kind === "lookup") {
			const [error, ...rest] = about;
			socket.emit("lookup", error === null ? null : errorFrom(error), ...rest);
			return;
		} else if (kind === "error" && !socket.destroyed) {
			socket.connecting = false;
		} else if (kind === "close") {
			if (socket.destroyed) {
				socket.emit("close", socket._hadError);
				return;
			}
			socket[ID] = "";
			// What came before may still wait to be read: the end of that destroys it.
			if (socket.readableEnded) socket.destroy();
			return;
		} else if (kind === "secureConnect") {
			socket._secure(about);
			return;
		}
		own.handle(kind, about, bytes);
	});
};

/**
 * Puts off the timeout of a socket.
 * @param {Socket} socket a socket something happened to
 * @returns {void}
 */
const touch = (socket) => {
	for (let own = socket; own; own = own._parent) {
		if (own[TIMER] !== null) own[TIMER].refresh();
	}
};

const change = (
	/** @type {Socket} */ socket,
	/** @type {unknown[]} */ setting
) => {
	if (socket[ID] === "") socket[SETTINGS].push(setting);
	else control(socket[ID], "set", JSON.stringify(setting));
};

const socketMethods = {
	connect(...args) {
		const [options, callback] = argumentsOf(
			// As packages that pass them on do.
			Array.isArray(args[0]) ? args[0] : args
		);
		const { lookup } = options;
		const path = options.path === null ? undefined : options.path;
		const port = options.port === null ? undefined : options.port;
		if (path === undefined && port === undefined) {
			throw makeError(
				TypeError,
				"ERR_MISSING_ARGS",
				'The "options" or "port" or "path" argument must be specified'
			);
		}
		if (path !== undefined && typeof path !== "string") {
			throw wrongType("options.path", "string", path);
		}
		const request = {
			...options,
			path,
			port: path === undefined ? portOf(port, "Port") : undefined,
			host: options.host || "localhost",
			lookup: undefined,
			signal: undefined
		};
		if (lookup !== undefined) checkFunction(lookup, "options.lookup");
		if (this.destroyed) {
			this._undestroy();
			this[ID] = "";
		}
		if (callback !== undefined) this.once("connect", callback);
		this.connecting = true;
		this._host = path === undefined ? request.host : null;
		if (lookup === undefined || path !== undefined || isIP(request.host)) {
			start(this, request);
			return this;
		}
		const { host } = request;
		const family = options.family || 0;
		lookup(
			host,
			{ family, hints: options.hints || 0, all: family === 0 },
			(error, found, kind) => {
				if (this.destroyed) return;
				const { address, family: own } = Array.isArray(found)
					? found[0] || {}
					: { address: found, family: kind };
				this.emit("lookup", error, address, own, host);
				if (error) {
					nextTick(() => {
						this.destroy(error);
					});
					return;
				}
				start(this, {
					...request,
					host: address,
					...(this._isSecure && {
						servername: options.servername || host
					})
				});
			}
		);
		return this;
	},
	_read() {
		if (this.connecting || this[ID] === "") {
			this.once("connect", () => {
				this._read();
			});
			return;
		}
		this[OWN].read();
	},
	_write(chunk, encoding, callback) {
		if (this.connecting) {
			const close = () => {
				callback(
					makeError(
						Error,
						"ERR_SOCKET_CLOSED_BEFORE_CONNECTION",
						"Socket closed before the connection was established"
					)
				);
			};
			this.once("close", close);
			this.once("connect", () => {
				this.off("close", close);
				this._write(chunk, encoding, callback);
			});
			return;
		}
		if (this[ID] === "") {
			callback(makeError(Error, "ERR_SOCKET_CLOSED", "Socket is closed"));
			return;
		}
		this[COUNTS].written += chunk.length;
		touch(this);
		this[OWN].write(chunk, (error) => {
			touch(this);
			callback(error);
		});
	},
	_writev(chunks, callback) {
		this._write(
			Buffer.concat(chunks.map(({ chunk }) => chunk)),
			"buffer",
			callback
		);
	},
	_final(callback) {
		if (this.connecting) {
			this.once("connect", () => {
				this._final(callback);
			});
		} else if (this[ID] === "") {
			callback();
		} else {
			this[OWN].end(callback);
		}
	},
	_destroy(error, callback) {
		this.connecting = false;
		this._hadError = !!error;
		if (this[TIMER] !== null) clearTimeout(this[TIMER]);
		this[TIMER] = null;
		const id = this[ID];
		callback(error);
		if (id === "") {
			nextTick(() => {
				this.emit("close", !!error);
			});
		} else {
			control(id, "close");
		}
		if (this._server) {
			this._server._left();
			this._server = null;
		}
	},
	destroySoon() {
		if (this.writable) this.end();
		if (this.writableFinished) this.destroy();
		else this.once("finish", this.destroy);
	},
	resetAndDestroy() {
		return this.destroy();
	},
	_onTimeout() {
		this.emit("timeout");
	},
	setTimeout(delay, callback) {
		if (this.destroyed) return this;
		if (typeof delay !== "number") throw wrongType("msecs", "number", delay);
		if (!(delay >= 0) || delay === Infinity) {
			throw outOfRange("msecs", "a non-negative finite number", delay);
		}
		this.timeout = delay;
		if (this[TIMER] !== null) clearTimeout(this[TIMER]);
		this[TIMER] = null;
		if (delay > 0) {
			this[TIMER] = setTimeout(() => {
				this._onTimeout();
			}, delay);
			this[TIMER].unref();
		}
		if (callback !== undefined) {
			checkFunction(callback, "callback");
			if (delay === 0) this.removeListener("timeout", callback);
			else this.once("timeout", callback);
		}
		return this;
	},
	setNoDelay(isOn = true) {
		change(this, ["setNoDelay", !!isOn]);
		return this;
	},
	setKeepAlive(isOn, delay = 0) {
		change(this, ["setKeepAlive", !!isOn, delay]);
		return this;
	},
	ref() {
		if (this[ID] === "" && !this.destroyed) this.once("connect", this.ref);
		else control(this[ID], "refer", "1");
		return this;
	},
	unref() {
		if (this[ID] === "" && !this.destroyed) this.once("connect", this.unref);
		else control(this[ID], "refer", "0");
		return this;
	},
	address() {
		const { localAddress, localPort, localFamily } = this[ENDS];
		return localAddress === undefined
			? {}
			: { address: localAddress, family: localFamily, port: localPort };
	}
};
for (const name of Object.keys(socketMethods)) {
	Socket.prototype[name] = socketMethods[name];
}

/**
 * @param {Socket} socket a socket
 * @param {object} options where it goes
 * @returns {void}
 */
const start = (socket, options) => {
	attach(
		socket,
		open(
			CONNECT,
			{ isSecure: !!socket._isSecure, options: plainOptions(options) },
			socket._isSecure ? "tls.connect" : "net.connect",
			() => {}
		)
	);
};

/**
 * @param {object} options the options of a connection
 * @returns {object} those of them the host takes, as JSON has them
 */
const plainOptions = (options) => {
	const textOf = (/** @type {unknown} */ value) =>
		Array.isArray(value)
			? value.map(textOf)
			: value instanceof Uint8Array
				? Buffer.from(value).toString()
				: value;
	const plain = {};
	for (const name of [
		"ALPNProtocols",
		"autoSelectFamily",
		"ca",
		"cert",
		"ciphers",
		"ecdhCurve",
		"family",
		"hints",
		"host",
		"key",
		"localAddress",
		"localPort",
		"maxVersion",
		"minVersion",
		"passphrase",
		"path",
		"port",
		"rejectUnauthorized",
		"secureProtocol",
		"servername"
	]) {
		if (options[name] !== undefined) plain[name] = textOf(options[name]);
	}
	return plain;
};

for (const name of [
	"localAddress",
	"localPort",
	"localFamily",
	"remoteAddress",
	"remotePort",
	"remoteFamily"
]) {
	Object.defineProperty(Socket.prototype, name, {
		get() {
			return this[ENDS][name];
		},
		configurable: true,
		enumerable: true
	});
}
Object.defineProperties(Socket.prototype, {
	bytesRead: {
		get() {
			return this[COUNTS].read;
		},
		configurable: true
	},
	bytesWritten: {
		get() {
			// What waits counts too.
			return (
				this[COUNTS].written +
				this.writableBuffer.reduce((sum, { chunk }) => sum + chunk.length, 0)
			);
		},
		configurable: true
	},
	pending: {
		get() {
			return this[ID] === "" || this.connecting;
		},
		configurable: true
	},
	readyState: {
		get() {
			return this.connecting
				? "opening"
				: this.readable && this.writable
					? "open"
					: this.readable
						? "readOnly"
						: this.writable
							? "writeOnly"
							: "closed";
		},
		configurable: true
	},
	// Whether there is one is what packages ask.
	_handle: {
		get() {
			return this[ID] === "" || this.destroyed ? null : this[OWN];
		},
		configurable: true
	}
});

const connect = (/** @type {unknown[]} */ ...args) => {
	const [options, callback] = argumentsOf(args);
	const socket = new Socket(options);
	if (options.timeout) socket.setTimeout(options.timeout);
	return socket.connect(options, callback);
};

/**
 * @this {Server}
 * @param {object | Function=} options its options, or what is told of each connection
 * @param {Function=} listener what is told
 * @returns {Server | undefined} a server, when it is called without `new`
 */
function Server(options, listener) {
	if (!(this instanceof Server)) return new Server(options, listener);
	Reflect.apply(EventEmitter, this, []);
	const told = typeof options === "function" ? options : listener;
	const own = typeof options === "function" || !options ? {} : options;
	if (
		options !== undefined &&
		options !== null &&
		typeof options !== "object" &&
		typeof options !== "function"
	) {
		throw wrongType("options", "object", options);
	}
	if (typeof told === "function") {
		this.on("connection", told);
	}
	this.allowHalfOpen = !!own.allowHalfOpen;
	this.pauseOnConnect = !!own.pauseOnConnect;
	this.noDelay = !!own.noDelay;
	this.keepAlive = !!own.keepAlive;
	this._connections = 0;
	this[ID] = "";
	this[ENDS] = null;
}
Object.setPrototypeOf(Server.prototype, EventEmitter.prototype);
Object.setPrototypeOf(Server, EventEmitter);

const serverMethods = {
	listen(...args) {
		const [options, callback] = argumentsOf(args);
		if (this[ID] !== "") {
			throw makeError(
				Error,
				"ERR_SERVER_ALREADY_LISTEN",
				"Listen method has been called more than once without closing."
			);
		}
		const { port, path, host, backlog, exclusive, ipv6Only } = options;
		if (path === undefined && port === undefined && "port" in options) {
			options.port = 0;
		}
		if (callback !== undefined) this.once("listening", callback);
		this.isListening = false;
		this[ID] = open(
			LISTEN,
			path === undefined
				? {
						port:
							port === undefined || port === null
								? 0
								: portOf(port, "options.port"),
						host,
						backlog,
						exclusive,
						ipv6Only
					}
				: { path, backlog },
			"net.Server.listen",
			(kind, about) => {
				if (kind === "listening") {
					this[ENDS] = about;
					this.isListening = true;
					this.emit("listening");
				} else if (kind === "connection") {
					this._accept(...about);
				} else if (kind === "error") {
					this[ID] = "";
					this.emit("error", errorFrom(about));
				} else if (kind === "close") {
					this._closeMaybe();
				}
			}
		);
		return this;
	},
	_accept(id, ends) {
		if (
			this.maxConnections !== undefined &&
			this._connections >= this.maxConnections
		) {
			control(id, "close");
			this.emit("drop", ends);
			return;
		}
		const socket = new Socket({
			allowHalfOpen: this.allowHalfOpen,
			noDelay: this.noDelay,
			keepAlive: this.keepAlive,
			id,
			ends
		});
		this._connections++;
		socket.server = this;
		socket._server = this;
		if (this.pauseOnConnect) socket.pause();
		this.emit("connection", socket);
	},
	_left() {
		this._connections--;
		this._closeMaybe();
	},
	_closeMaybe() {
		if (this[ID] !== "" || this._connections > 0 || !this.isClosing) return;
		this.isClosing = false;
		nextTick(() => {
			this.emit("close");
		});
	},
	close(callback) {
		if (typeof callback === "function") {
			if (this[ID] === "") {
				this.once("close", () => {
					callback(
						makeError(Error, "ERR_SERVER_NOT_RUNNING", "Server is not running.")
					);
				});
			} else {
				this.once("close", callback);
			}
		}
		if (this[ID] !== "") control(this[ID], "close");
		this[ID] = "";
		this.isListening = false;
		this.isClosing = true;
		this._closeMaybe();
		return this;
	},
	[Symbol.asyncDispose]() {
		return new Promise((resolve) => {
			this.close(() => resolve());
		});
	},
	address() {
		return this[ID] === "" ? null : this[ENDS];
	},
	getConnections(callback) {
		const { _connections: count } = this;
		nextTick(callback, null, count);
		return this;
	},
	ref() {
		if (this[ID] !== "") control(this[ID], "refer", "1");
		return this;
	},
	unref() {
		if (this[ID] !== "") control(this[ID], "refer", "0");
		return this;
	}
};
for (const name of Reflect.ownKeys(serverMethods)) {
	Server.prototype[name] = serverMethods[name];
}
Object.defineProperty(Server.prototype, "listening", {
	get() {
		return this[ID] !== "";
	},
	configurable: true,
	enumerable: true
});
for (const name of ["isListening", "isClosing"]) {
	Object.defineProperty(Server.prototype, name, {
		value: false,
		writable: true
	});
}

module.exports = {
	Server,
	Socket,
	Stream: Socket,
	_normalizeArgs: argumentsOf,
	connect,
	createConnection: connect,
	createServer: (
		/** @type {unknown} */ options,
		/** @type {unknown} */ listener
	) => new Server(options, listener),
	isIP,
	isIPv4,
	isIPv6
};
