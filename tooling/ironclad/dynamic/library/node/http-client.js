/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The side of a client of `http`: `ClientRequest`, and `Agent`, which keeps
 * the sockets the requests share.
 */

const { Buffer } = require("./buffer");
const { checkString, makeError, wrongType } = require("./errors");
const EventEmitter = require("./events");
const {
	ERROR,
	IncomingMessage,
	OutgoingMessage,
	SENT,
	addBody,
	endMessage,
	headersSent,
	messageOf,
	reset,
	validateHeaderName
} = require("./http-messages");
const { Parser } = require("./http-parser");
const net = require("./net");
const { nextTick } = require("./process");
const { addAbortSignal, finished } = require("./stream-states");

const OPTIONS = Symbol("kRequestOptions");
const CONTEXT = Symbol("kContext");

/**
 * @this {Agent}
 * @param {object=} options its options
 * @returns {Agent | undefined} an agent, when it is called without `new`
 */
function Agent(options) {
	if (!(this instanceof Agent)) return new Agent(options);
	Reflect.apply(EventEmitter, this, []);
	const own = Object.assign(Object.create(null), options);
	this.options = own;
	this.defaultPort = own.defaultPort || 80;
	this.protocol = own.protocol || "http:";
	if (own.noDelay === undefined) own.noDelay = true;
	own.path = null;
	this.requests = Object.create(null);
	this.sockets = Object.create(null);
	this.freeSockets = Object.create(null);
	this.keepAliveMsecs = own.keepAliveMsecs || 1000;
	this.keepAlive = own.keepAlive || false;
	this.maxSockets = own.maxSockets || Agent.defaultMaxSockets;
	this.maxFreeSockets = own.maxFreeSockets || 256;
	this.scheduling = own.scheduling || "lifo";
	this.maxTotalSockets =
		own.maxTotalSockets === undefined ? Infinity : own.maxTotalSockets;
	this.totalSocketCount = 0;
	this.on("free", (socket, given) => {
		this._free(socket, given);
	});
}
Object.setPrototypeOf(Agent.prototype, EventEmitter.prototype);
Object.setPrototypeOf(Agent, EventEmitter);
Agent.defaultMaxSockets = Infinity;

// Such a socket has no request to tell of its errors.
const destroyFree = function (/** @type {Error} */ error) {
	this.destroy();
	this.emit("agentRemove");
	return error;
};

/**
 * @param {ClientRequest} request a request
 * @param {object} options where its connection goes
 * @returns {void}
 */
const nameServer = (request, options) => {
	if (options.servername || options.servername === "") return;
	const header = request.getHeader("host");
	const host = header
		? `${header}`.replace(/^\[(.*)\].*$|:.*$/, "$1")
		: options.host;
	options.servername = net.isIP(host) ? "" : host;
};

const agentMethods = {
	createConnection(...args) {
		return net.createConnection(...args);
	},
	getName(options = {}) {
		return [
			options.host || "localhost",
			options.port || "",
			`${options.localAddress || ""}${
				options.family === 4 || options.family === 6 ? `:${options.family}` : ""
			}${options.socketPath ? `:${options.socketPath}` : ""}`
		].join(":");
	},
	addRequest(request, given, port, localAddress) {
		const options = Object.assign(
			Object.create(null),
			typeof given === "string" ? { host: given, port, localAddress } : given,
			this.options
		);
		if (options.socketPath) options.path = options.socketPath;
		nameServer(request, options);
		const name = this.getName(options);
		if (this.sockets[name] === undefined) this.sockets[name] = [];
		const free = this.freeSockets[name] || [];
		let socket;
		while (free.length > 0) {
			const found = this.scheduling === "fifo" ? free.shift() : free.pop();
			if (found.destroyed || !found.writable) continue;
			socket = found;
			break;
		}
		if (free.length === 0) delete this.freeSockets[name];
		if (socket !== undefined) {
			this.reuseSocket(socket, request);
			this._give(request, socket);
			this.sockets[name].push(socket);
		} else if (
			free.length + this.sockets[name].length < this.maxSockets &&
			this.totalSocketCount < this.maxTotalSockets
		) {
			this.createSocket(request, options, (error, made) => {
				if (error) request.onSocket(made, error);
				else this._give(request, made);
			});
		} else {
			if (this.requests[name] === undefined) this.requests[name] = [];
			request[OPTIONS] = options;
			request[CONTEXT] = runtime.ASYNC_CONTEXT();
			this.requests[name].push(request);
		}
	},
	createSocket(request, given, callback) {
		const options = Object.assign(Object.create(null), given, this.options);
		if (options.socketPath) options.path = options.socketPath;
		nameServer(request, options);
		const timeout = request.timeout || this.options.timeout;
		if (timeout) options.timeout = timeout;
		const name = this.getName(options);
		options._agentKey = name;
		options.encoding = null;
		if (this.keepAlive) {
			options.keepAlive = true;
			options.keepAliveInitialDelay = this.keepAliveMsecs;
		}
		let isMade = false;
		const finish = (
			/** @type {Error | null} */ error,
			/** @type {object | undefined} */ socket
		) => {
			if (isMade) return;
			isMade = true;
			if (error) {
				callback(error);
				return;
			}
			if (this.sockets[name] === undefined) this.sockets[name] = [];
			this.sockets[name].push(socket);
			this.totalSocketCount++;
			this._watch(socket, options);
			callback(null, socket);
		};
		const socket = this.createConnection(options, finish);
		if (socket) finish(null, socket);
	},
	_watch(socket, options) {
		const onFree = () => {
			this.emit("free", socket, options);
		};
		const onClose = () => {
			this.totalSocketCount--;
			this.removeSocket(socket, options);
		};
		const onTimeout = () => {
			const isFree = Object.values(this.freeSockets).some((list) =>
				list.includes(socket)
			);
			if (isFree) socket.destroy();
		};
		const onRemove = () => {
			onClose();
			socket.removeListener("close", onClose);
			socket.removeListener("free", onFree);
			socket.removeListener("timeout", onTimeout);
			socket.removeListener("agentRemove", onRemove);
		};
		socket.on("free", onFree);
		socket.on("close", onClose);
		socket.on("timeout", onTimeout);
		socket.on("agentRemove", onRemove);
	},
	_give(request, socket) {
		request.onSocket(socket);
		const { timeout = 0 } = this.options;
		if (request.timeout !== undefined && request.timeout !== timeout) {
			socket.setTimeout(request.timeout);
		}
	},
	_free(socket, options) {
		const name = this.getName(options);
		if (!socket.writable) {
			socket.destroy();
			return;
		}
		const waiting = this.requests[name];
		if (waiting !== undefined && waiting.length > 0) {
			const request = waiting.shift();
			if (waiting.length === 0) delete this.requests[name];
			const context = runtime.ASYNC_CONTEXT();
			runtime.ASYNC_CONTEXT(request[CONTEXT]);
			this._give(request, socket);
			runtime.ASYNC_CONTEXT(context);
			return;
		}
		const request = socket._httpMessage;
		const free = this.freeSockets[name] || [];
		const count =
			free.length +
			(this.sockets[name] === undefined ? 0 : this.sockets[name].length);
		if (
			!request ||
			!request.shouldKeepAlive ||
			!this.keepAlive ||
			this.totalSocketCount > this.maxTotalSockets ||
			count > this.maxSockets ||
			free.length >= this.maxFreeSockets ||
			!this.keepSocketAlive(socket)
		) {
			socket.destroy();
			return;
		}
		this.freeSockets[name] = free;
		socket._httpMessage = null;
		this.removeSocket(socket, options);
		socket.once("error", destroyFree);
		free.push(socket);
	},
	removeSocket(socket, options) {
		const name = this.getName(options);
		for (const all of socket.writable
			? [this.sockets]
			: [this.sockets, this.freeSockets]) {
			const at = all[name] === undefined ? -1 : all[name].indexOf(socket);
			if (at === -1) continue;
			all[name].splice(at, 1);
			if (all[name].length === 0) delete all[name];
		}
		const own = this.requests[name];
		const first =
			own !== undefined && own.length > 0
				? name
				: Object.keys(this.requests).find(
						(key) => this.sockets[key] === undefined
					);
		if (first === undefined) return;
		const [request] = this.requests[first];
		if (!request || request[OPTIONS] === undefined) return;
		const wanted = request[OPTIONS];
		request[OPTIONS] = undefined;
		this.createSocket(request, wanted, (error, made) => {
			if (error) request.onSocket(null, error);
			else made.emit("free");
		});
	},
	keepSocketAlive(socket) {
		socket.setKeepAlive(true, this.keepAliveMsecs);
		socket.unref();
		let timeout = this.options.timeout || 0;
		const response = socket._httpMessage && socket._httpMessage.res;
		const hint =
			response && /^timeout=(\d+)/.exec(response.headers["keep-alive"] || "");
		if (hint) {
			// The server's own ends no sooner than this.
			const most = Number(hint[1]) * 1000 - 1000;
			if (most <= 0) return false;
			if (most < timeout) timeout = most;
		}
		if (socket.timeout !== timeout) socket.setTimeout(timeout);
		return true;
	},
	reuseSocket(socket, request) {
		socket.removeListener("error", destroyFree);
		request.reusedSocket = true;
		socket.ref();
	},
	destroy() {
		for (const all of [this.freeSockets, this.sockets]) {
			// They leave the lists as they go.
			for (const socket of Object.values(all).flat()) socket.destroy();
		}
	}
};
for (const name of Object.keys(agentMethods)) {
	Agent.prototype[name] = agentMethods[name];
}

// What a socket has listen while a request goes over it.

const onDrain = function () {
	if (this._httpMessage) this._httpMessage._drain();
};
const onTimeout = function () {
	if (this._httpMessage) this._httpMessage.emit("timeout");
};
const onResponseTimeout = function () {
	const request = this._httpMessage;
	if (request && request.res) request.res.emit("timeout");
};
const fail = (
	/** @type {ClientRequest} */ request,
	/** @type {Error} */ error
) => {
	request.emit("error", error);
};
const onError = function (/** @type {Error} */ error) {
	const request = this._httpMessage;
	if (request) {
		this._hadError = true;
		fail(request, error);
	}
	this.removeListener("data", onData);
	this.removeListener("end", onEnd);
	this.destroy();
};
const onClose = function () {
	const request = this._httpMessage;
	const { res: response } = request;
	request.destroyed = true;
	if (response) {
		// One without a length ends with its connection.
		if (!response.complete && request.parser) request.parser.finish();
		if (!response.complete) response.destroy(reset("aborted"));
		request._closed = true;
		request.emit("close");
		if (!response.aborted && response.readable) response.push(null);
	} else {
		if (!this._hadError) {
			this._hadError = true;
			fail(request, reset("socket hang up"));
		}
		request._closed = true;
		request.emit("close");
	}
	request.outputData.length = 0;
	request.parser = null;
};
const onEnd = function () {
	const request = this._httpMessage;
	if (!request.res && !this._hadError) {
		this._hadError = true;
		fail(request, reset("socket hang up"));
	}
	if (request.parser) request.parser.finish();
	request.parser = null;
	this.destroy();
};
const onData = function (/** @type {Buffer} */ bytes) {
	const request = this._httpMessage;
	const read = request.parser.execute(bytes);
	const { res: response } = request;
	if (read instanceof Error) {
		read.rawPacket = bytes;
		this.removeListener("data", onData);
		this.removeListener("end", onEnd);
		this.destroy();
		this._hadError = true;
		fail(request, read);
		return;
	}
	if (!response || !response.complete) return;
	this.removeListener("data", onData);
	this.removeListener("end", onEnd);
	this.removeListener("drain", onDrain);
	request.parser = null;
	if (!response.upgrade) return;
	this.removeListener("timeout", onTimeout);
	this.removeListener("timeout", onResponseTimeout);
	const event = request.method === "CONNECT" ? "connect" : "upgrade";
	if (request.listenerCount(event) === 0) {
		this.destroy();
		return;
	}
	request.upgradeOrConnect = true;
	this.emit("agentRemove");
	this.removeListener("close", onClose);
	this.removeListener("error", onError);
	this._httpMessage = null;
	this.readableFlowing = null;
	request.emit(event, response, this, bytes.subarray(read));
	request.destroyed = true;
	request._closed = true;
	request.emit("close");
};

/**
 * Gives a socket back once the request and its response are done.
 * @param {ClientRequest} request a request
 * @returns {void}
 */
const release = (request) => {
	const { socket } = request;
	if (request.isTimed) {
		socket.setTimeout(0);
		socket.removeListener("timeout", onTimeout);
	}
	socket.removeListener("close", onClose);
	socket.removeListener("error", onError);
	socket.removeListener("data", onData);
	socket.removeListener("end", onEnd);
	request.destroyed = true;
	if (request.res) request.res.socket = null;
	nextTick(() => {
		request._closed = true;
		request.emit("close");
		socket.emit("free");
	});
};

/**
 * @param {ClientRequest} request a request
 * @param {object} head how its response starts
 * @returns {number} what the parser does with the rest of it
 */
const takeResponse = (request, head) => {
	const { socket } = request;
	if (request.res) {
		// More than was asked for.
		socket.destroy();
		return 1;
	}
	const response = messageOf(IncomingMessage, head, socket);
	response.joinDuplicateHeaders = !!request.joinDuplicateHeaders;
	if (response.upgrade || request.method === "CONNECT") {
		response.upgrade = true;
		request.res = response;
		return 2;
	}
	const { statusCode } = response;
	if (statusCode < 200 && statusCode !== 101) {
		if (statusCode === 100) request.emit("continue");
		request.emit("information", {
			statusCode,
			statusMessage: response.statusMessage,
			httpVersion: response.httpVersion,
			httpVersionMajor: response.httpVersionMajor,
			httpVersionMinor: response.httpVersionMinor,
			headers: response.headers,
			rawHeaders: response.rawHeaders
		});
		return 1;
	}
	if (!head.isKept) request.shouldKeepAlive = false;
	request.res = response;
	response.req = request;
	response.on("end", () => {
		socket.removeListener("timeout", onResponseTimeout);
		if (request.isTimed) socket.removeListener("timeout", onTimeout);
		request._ended = true;
		if (!request.shouldKeepAlive) {
			if (!socket.writable) return;
			if (typeof socket.destroySoon === "function") socket.destroySoon();
			else socket.end();
		} else if (request.writableFinished && !response.aborted) {
			release(request);
		}
	});
	request.on("finish", () => {
		if (request.shouldKeepAlive && request._ended && !request.destroyed) {
			release(request);
		}
	});
	socket.on("timeout", onResponseTimeout);
	if (request.aborted || !request.emit("response", response)) response._dump();
	return request.method === "HEAD" ? 1 : 0;
};

/**
 * @param {string | URL | object} first the address, or the options
 * @param {object | Function | undefined} second the options, or what is told of the response
 * @returns {object} the options both are
 */
const optionsOf = (first, second) => {
	const isUrl =
		typeof first === "string" ||
		(!!first && typeof first === "object" && !!first.href && !!first.protocol);
	if (!isUrl) return { ...first };

	const { URL, urlToHttpOptions } = require("./url");

	const url = typeof first === "string" ? new URL(first) : first;
	return Object.assign(
		urlToHttpOptions(url),
		typeof second === "function" ? undefined : second
	);
};

const hostOf = (/** @type {unknown} */ host, /** @type {string} */ name) => {
	if (host !== undefined && host !== null && typeof host !== "string") {
		throw wrongType(`options.${name}`, ["string", "undefined", "null"], host);
	}
	return host;
};

/**
 * @this {ClientRequest}
 * @param {string | URL | object} first the address, or the options
 * @param {object | Function=} second the options, or what is told of the response
 * @param {Function=} third what is told of the response
 * @returns {void}
 */
function ClientRequest(first, second, third) {
	Reflect.apply(OutgoingMessage, this, []);
	const callback = typeof second === "function" ? second : third;
	const options = Object.assign(Object.create(null), optionsOf(first, second));
	const defaultAgent = options._defaultAgent || Agent.globalAgent;
	let { agent } = options;
	if (agent === false) {
		agent = new defaultAgent.constructor();
	} else if (agent === null || agent === undefined) {
		agent =
			typeof options.createConnection === "function" ? undefined : defaultAgent;
	} else if (typeof agent.addRequest !== "function") {
		throw wrongType(
			"options.agent",
			["Agent-like Object", "undefined", "false"],
			agent
		);
	}
	this.agent = agent;
	const protocol = options.protocol || defaultAgent.protocol;
	const expected = (agent && agent.protocol) || defaultAgent.protocol;
	if (options.path && /[^\u0021-\u00FF]/.test(`${options.path}`)) {
		throw makeError(
			TypeError,
			"ERR_UNESCAPED_CHARACTERS",
			"Request path contains unescaped characters"
		);
	}
	if (protocol !== expected) {
		throw makeError(
			TypeError,
			"ERR_INVALID_PROTOCOL",
			`Protocol "${protocol}" not supported. Expected "${expected}"`
		);
	}
	const usualPort = options.defaultPort || (agent && agent.defaultPort);
	const port = options.port || usualPort || 80;
	const host =
		hostOf(options.hostname, "hostname") ||
		hostOf(options.host, "host") ||
		"localhost";
	options.port = port;
	options.host = host;
	this.socketPath = options.socketPath;
	if (options.timeout !== undefined) this.timeout = options.timeout;
	const { method: asked, signal } = options;
	if (signal) {
		delete options.signal;
		addAbortSignal(signal, this);
	}
	if (asked !== undefined && asked !== null) {
		checkString(asked, "options.method");
	}
	if (asked) validateHeaderName(asked, "Method");
	this.method = asked ? asked.toUpperCase() : "GET";
	this.maxHeaderSize = options.maxHeaderSize;
	this.joinDuplicateHeaders = options.joinDuplicateHeaders;
	this.path = options.path || "/";
	if (callback) this.once("response", callback);
	this.useChunkedEncodingByDefault = ![
		"GET",
		"HEAD",
		"DELETE",
		"OPTIONS",
		"TRACE",
		"CONNECT"
	].includes(this.method);
	this._ended = false;
	this.res = null;
	this.aborted = false;
	this.isTimed = false;
	this.upgradeOrConnect = false;
	this.parser = null;
	this.maxHeadersCount = null;
	this.reusedSocket = false;
	this.host = host;
	this.protocol = protocol;
	const isKept =
		!!agent && (agent.keepAlive || Number.isFinite(agent.maxSockets));
	this._last = !isKept;
	this.shouldKeepAlive = isKept;
	if (Array.isArray(options.headers)) {
		this._storeHeader(
			`${this.method} ${this.path} HTTP/1.1\r\n`,
			options.headers
		);
	} else {
		for (const name of Object.keys(options.headers || {})) {
			this.setHeader(name, options.headers[name]);
		}
		if (!this.getHeader("host") && options.setHost !== false) {
			const name =
				host.split(":").length > 2 && host[0] !== "[" ? `[${host}]` : host;
			this.setHeader(
				"Host",
				Number(port) === usualPort ? name : `${name}:${port}`
			);
		}
		if (options.auth && !this.getHeader("Authorization")) {
			this.setHeader(
				"Authorization",
				`Basic ${Buffer.from(options.auth).toString("base64")}`
			);
		}
		if (this.getHeader("expect")) this._implicitHeader();
	}
	if (agent) {
		agent.addRequest(this, options);
		return;
	}
	options.path = options.socketPath || undefined;
	let isMade = false;
	const finish = (
		/** @type {Error | null} */ error,
		/** @type {object | undefined} */ socket
	) => {
		if (isMade) return;
		isMade = true;
		if (error) {
			nextTick(() => {
				fail(this, error);
			});
		} else {
			this.onSocket(socket);
		}
	};
	try {
		const socket = options.createConnection(options, finish);
		if (socket) finish(null, socket);
	} catch (error) {
		finish(error);
	}
}
Object.setPrototypeOf(ClientRequest.prototype, OutgoingMessage.prototype);
Object.setPrototypeOf(ClientRequest, OutgoingMessage);

const requestMethods = {
	_implicitHeader() {
		if (this._header) throw headersSent("render");
		this._storeHeader(`${this.method} ${this.path} HTTP/1.1\r\n`, this[SENT]);
	},
	abort() {
		if (this.aborted) return;
		this.aborted = true;
		nextTick(() => {
			this.emit("abort");
		});
		this.destroy();
	},
	destroy(error) {
		if (this.destroyed) return this;
		this.destroyed = true;
		if (this.res) this.res._dump();
		this[ERROR] = error;
		if (this.socket) this.socket.destroy(error);
		return this;
	},
	onSocket(socket, error) {
		nextTick(() => {
			if (!this.destroyed && !error) {
				this._start(socket);
				this._flush();
				return;
			}
			this.destroyed = true;
			const finish = (/** @type {Error | undefined} */ failure) => {
				const why =
					failure || (this.aborted ? undefined : reset("socket hang up"));
				if (why) fail(this, why);
				this._closed = true;
				this.emit("close");
			};
			if (!socket) {
				finish(error || this[ERROR]);
			} else if (!error && this.agent && !socket.destroyed) {
				socket.emit("free");
				finish(this[ERROR]);
			} else {
				finished(socket.destroy(error || this[ERROR]), (failure) => {
					finish(
						failure && failure.code !== "ERR_STREAM_PREMATURE_CLOSE"
							? failure
							: error
					);
				});
			}
		});
	},
	_start(socket) {
		this.socket = socket;
		this.parser = new Parser(false, this.maxHeaderSize, {
			onHead: (head) => takeResponse(this, head),
			onBody: (bytes) => {
				addBody(this.res, bytes);
			},
			onEnd: (trailers) => {
				endMessage(this.res, trailers);
			}
		});
		socket._httpMessage = this;
		socket.on("error", onError);
		socket.on("data", onData);
		socket.on("end", onEnd);
		socket.on("close", onClose);
		socket.on("drain", onDrain);
		if (
			this.timeout !== undefined ||
			(this.agent && this.agent.options && this.agent.options.timeout)
		) {
			this._listenTimeout();
		}
		this.emit("socket", socket);
	},
	_listenTimeout() {
		if (this.isTimed) return;
		this.isTimed = true;
		if (this.socket) {
			this.socket.once("timeout", onTimeout);
		} else {
			this.on("socket", (socket) => {
				socket.once("timeout", onTimeout);
			});
		}
	},
	_withSocket(run) {
		const start = () => {
			if (this.socket.connecting) {
				this.socket.once("connect", () => {
					run(this.socket);
				});
			} else {
				run(this.socket);
			}
		};
		if (this.socket) start();
		else this.once("socket", start);
	},
	setTimeout(delay, callback) {
		if (this._ended) return this;
		this._listenTimeout();
		if (callback) this.once("timeout", callback);
		this._withSocket((socket) => {
			socket.setTimeout(delay);
		});
		return this;
	},
	setNoDelay(isOn) {
		this._withSocket((socket) => {
			socket.setNoDelay(isOn);
		});
	},
	setSocketKeepAlive(isOn, delay) {
		this._withSocket((socket) => {
			socket.setKeepAlive(isOn, delay);
		});
	},
	clearTimeout(callback) {
		this.setTimeout(0, callback);
	}
};
for (const name of Object.keys(requestMethods)) {
	ClientRequest.prototype[name] = requestMethods[name];
}

Agent.globalAgent = new Agent({
	keepAlive: true,
	scheduling: "lifo",
	timeout: 5000
});

module.exports = { Agent, ClientRequest };
