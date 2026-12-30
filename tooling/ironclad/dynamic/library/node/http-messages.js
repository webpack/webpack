/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore prefinish

/**
 * The messages of `http`: `IncomingMessage`, which is read, and
 * `OutgoingMessage`, what requests and responses are written with.
 */

const { Buffer } = require("./buffer");
const { makeError, wrongType } = require("./errors");
const { nextTick } = require("./process");
const { Readable } = require("./stream-readable");
const {
	Stream,
	destroyedBefore,
	finished,
	getDefaultHighWaterMark,
	nothing,
	nullValue
} = require("./stream-states");

// How a header that comes twice is joined; any other with the first alone, or by `, `.
const FIRST_ONLY = new Set(
	"age authorization content-length content-type etag expires from host if-modified-since if-unmodified-since last-modified location max-forwards proxy-authorization referer retry-after server user-agent".split(
		" "
	)
);

const headersSent = (/** @type {string} */ what) =>
	makeError(
		Error,
		"ERR_HTTP_HEADERS_SENT",
		`Cannot ${what} headers after they are sent to the client`
	);

const validateHeaderName = (
	/** @type {unknown} */ name,
	/** @type {string=} */ label = "Header name"
) => {
	if (
		typeof name !== "string" ||
		!/^[\^_`a-zA-Z\-0-9!#$%&'*+.|~]+$/.test(name)
	) {
		throw makeError(
			TypeError,
			"ERR_INVALID_HTTP_TOKEN",
			`${label} must be a valid HTTP token ["${name}"]`
		);
	}
};

const hasWrongCharacter = (/** @type {unknown} */ value) =>
	/[^\t\u0020-\u007E\u0080-\u00FF]/.test(`${value}`);

const validateHeaderValue = (
	/** @type {string} */ name,
	/** @type {unknown} */ value
) => {
	if (value === undefined) {
		throw makeError(
			TypeError,
			"ERR_HTTP_INVALID_HEADER_VALUE",
			`Invalid value "${value}" for header "${name}"`
		);
	}
	if (hasWrongCharacter(value)) {
		throw makeError(
			TypeError,
			"ERR_INVALID_CHAR",
			`Invalid character in header content ["${name}"]`
		);
	}
};

const HEADERS = Symbol("kHeaders");
const TRAILERS = Symbol("kTrailers");

/**
 * @this {IncomingMessage}
 * @param {object} socket where it comes from
 * @returns {void}
 */
function IncomingMessage(socket) {
	Reflect.apply(Readable, this, [
		socket ? { highWaterMark: socket.readableHighWaterMark } : undefined
	]);
	// Nothing is read ahead before someone reads.
	this._readableState.readingMore = true;
	this.socket = socket;
	this.httpVersionMajor = null;
	this.httpVersionMinor = null;
	this.httpVersion = null;
	this.complete = false;
	this[HEADERS] = null;
	this[TRAILERS] = null;
	this.rawHeaders = [];
	this.rawTrailers = [];
	this.joinDuplicateHeaders = false;
	this.aborted = false;
	this.upgrade = null;
	this.url = "";
	this.method = null;
	this.statusCode = null;
	this.statusMessage = null;
	this.client = socket;
	this._consuming = false;
	this._dumped = false;
}
Object.setPrototypeOf(IncomingMessage.prototype, Readable.prototype);
Object.setPrototypeOf(IncomingMessage, Readable);

const incomingMethods = {
	setTimeout(delay, callback) {
		if (callback) this.on("timeout", callback);
		this.socket.setTimeout(delay);
		return this;
	},
	_read() {
		if (!this._consuming) {
			this._readableState.readingMore = false;
			this._consuming = true;
		}
		if (this.socket && this.socket.readable) this.socket.resume();
	},
	_destroy(error, callback) {
		if (!this.readableEnded || !this.complete) {
			this.aborted = true;
			this.emit("aborted");
		}
		// One that nobody listens to does not end the program.
		const finish = (/** @type {Error | undefined} */ failure) => {
			nextTick(() => {
				callback(this.listenerCount("error") === 0 ? undefined : failure);
			});
		};
		const { socket } = this;
		if (!socket || socket.destroyed || !this.aborted) {
			finish(error);
			return;
		}
		socket.destroy(error);
		const cleanUp = finished(socket, (failure) => {
			cleanUp();
			finish(
				failure && failure.code !== "ERR_STREAM_PREMATURE_CLOSE"
					? failure
					: error
			);
		});
	},
	_addHeaderLine(field, value, into) {
		const name = field.toLowerCase();
		if (name === "set-cookie") {
			if (into[name] === undefined) into[name] = [value];
			else into[name].push(value);
		} else if (into[name] === undefined) {
			into[name] = value;
		} else if (!FIRST_ONLY.has(name) || this.joinDuplicateHeaders) {
			into[name] += `${name === "cookie" ? "; " : ", "}${value}`;
		}
	},
	_dump() {
		if (this._dumped) return;
		this._dumped = true;
		this.removeAllListeners("data");
		this.resume();
	}
};
for (const name of Object.keys(incomingMethods)) {
	IncomingMessage.prototype[name] = incomingMethods[name];
}
Object.defineProperty(IncomingMessage.prototype, "connection", {
	get() {
		return this.socket;
	},
	set(value) {
		this.socket = value;
	},
	configurable: true
});
for (const [name, raw, place] of [
	["headers", "rawHeaders", HEADERS],
	["trailers", "rawTrailers", TRAILERS]
]) {
	Object.defineProperties(IncomingMessage.prototype, {
		[name]: {
			get() {
				if (this[place] === null) {
					const made = {};
					const list = this[raw];
					for (let i = 0; i < list.length; i += 2) {
						this._addHeaderLine(list[i], list[i + 1], made);
					}
					this[place] = made;
				}
				return this[place];
			},
			set(value) {
				this[place] = value;
			},
			configurable: true
		},
		[`${name}Distinct`]: {
			get() {
				const made = Object.create(null);
				const list = this[raw];
				for (let i = 0; i < list.length; i += 2) {
					const key = list[i].toLowerCase();
					if (made[key] === undefined) made[key] = [];
					made[key].push(list[i + 1]);
				}
				return made;
			},
			configurable: true
		}
	});
}

const SENT = Symbol("kOutHeaders");
const SOCKET = Symbol("kSocket");
const NEEDS_DRAIN = Symbol("kNeedDrain");
const ERROR = Symbol("kErrored");
const MARK = Symbol("kHighWaterMark");
const CORKED = Symbol("kCorked");

/**
 * @this {OutgoingMessage}
 * @param {{ highWaterMark?: number }=} options its options
 * @returns {void}
 */
function OutgoingMessage(options) {
	Reflect.apply(Stream, this, []);
	// What waits for the socket.
	/** @type {{ data: string | Uint8Array, encoding: string | undefined, callback: Function | undefined }[]} */
	this.outputData = [];
	this.outputSize = 0;
	this.writable = true;
	this.destroyed = false;
	this._last = false;
	this.chunkedEncoding = false;
	this.shouldKeepAlive = true;
	this.maxRequestsOnConnectionReached = false;
	this._defaultKeepAlive = true;
	this.useChunkedEncodingByDefault = true;
	this.sendDate = false;
	this._removedConnection = false;
	this._removedContLen = false;
	this._removedTE = false;
	this.strictContentLength = false;
	this._contentLength = null;
	this._hasBody = true;
	this._trailer = "";
	this[NEEDS_DRAIN] = false;
	this.finished = false;
	this._headerSent = false;
	this[CORKED] = 0;
	this._closed = false;
	this[SOCKET] = null;
	/** @type {string | null} */
	this._header = null;
	/** @type {Record<string, [string, unknown]> | null} */
	this[SENT] = null;
	this._keepAliveTimeout = 0;
	this._onPendingData = nothing;
	this[ERROR] = null;
	this[MARK] =
		options && options.highWaterMark !== undefined
			? options.highWaterMark
			: getDefaultHighWaterMark(false);
}
Object.setPrototypeOf(OutgoingMessage.prototype, Stream.prototype);
Object.setPrototypeOf(OutgoingMessage, Stream);

/**
 * @param {OutgoingMessage} message a message
 * @param {Error} error what went wrong
 * @param {Function} callback what is told
 * @returns {void}
 */
const failMessage = (message, error, callback) => {
	nextTick(() => {
		callback(error);
		if (!message.destroyed) message.emit("error", error);
	});
};

const sizeOf = (
	/** @type {string | Uint8Array} */ chunk,
	/** @type {string | undefined} */ encoding
) =>
	typeof chunk === "string"
		? Buffer.byteLength(chunk, encoding)
		: chunk.byteLength;

/**
 * @param {OutgoingMessage} message a message
 * @param {unknown} chunk a part of its body
 * @param {string | undefined} encoding that's encoding
 * @param {Function | undefined} told what is told once it is written
 * @param {boolean} isLast whether it is the only one, or the last
 * @returns {boolean} whether more may be written at once
 */
const writeMessage = (message, chunk, encoding, told, isLast) => {
	const callback = typeof told === "function" ? told : nothing;
	if (chunk === null) throw nullValue();
	if (typeof chunk !== "string" && !(chunk instanceof Uint8Array)) {
		throw wrongType("chunk", ["string", "Buffer", "Uint8Array"], chunk);
	}
	if (message.destroyed) {
		nextTick(callback, destroyedBefore("write"));
		return false;
	}
	if (message.finished) {
		failMessage(
			message,
			makeError(Error, "ERR_STREAM_WRITE_AFTER_END", "write after end"),
			callback
		);
		return false;
	}
	if (!message._header) {
		if (isLast) message._contentLength = sizeOf(chunk, encoding);
		message._implicitHeader();
	}
	if (!message._hasBody) {
		nextTick(callback);
		return true;
	}
	const { socket } = message;
	if (!isLast && socket && !socket.writableCorked) {
		socket.cork();
		nextTick(() => {
			socket.uncork();
		});
	}
	if (!message.chunkedEncoding || chunk.length === 0) {
		return message._send(chunk, encoding, callback);
	}
	message._send(`${sizeOf(chunk, encoding).toString(16)}\r\n`, "latin1");
	message._send(chunk, encoding);
	return message._send("\r\n", "latin1", callback);
};

/**
 * What the headers of a message say of how it is sent.
 * @typedef {object} SentHeaders
 * @property {string} text them, as they are written
 * @property {Set<string>} names their names, in lower case
 */

/**
 * @param {OutgoingMessage} message a message
 * @param {SentHeaders} sent what was written of its headers
 * @param {string} name a header
 * @param {unknown} value its value
 * @param {boolean} isChecked whether both were checked before
 * @returns {void}
 */
const storeHeader = (message, sent, name, value, isChecked) => {
	if (!isChecked) validateHeaderName(name);
	const key = name.toLowerCase();
	if (Array.isArray(value)) {
		if (value.length < 2 || key !== "cookie") {
			for (const item of value) {
				storeHeader(message, sent, name, item, isChecked);
			}
			return;
		}
		storeHeader(message, sent, name, value.join("; "), isChecked);
		return;
	}
	if (!isChecked) validateHeaderValue(name, value);
	sent.text += `${name}: ${value}\r\n`;
	sent.names.add(key);
	if (key === "connection") {
		message._removedConnection = false;
		if (/(?:^|\W)close(?:$|\W)/i.test(value)) message._last = true;
		else message.shouldKeepAlive = true;
	} else if (key === "transfer-encoding") {
		message._removedTE = false;
		if (/(?:^|\W)chunked(?:$|\W)/i.test(value)) message.chunkedEncoding = true;
	} else if (key === "content-length") {
		message._contentLength = Number(value);
		message._removedContLen = false;
	} else if (key === "keep-alive") {
		message._defaultKeepAlive = false;
	}
};

const outgoingMethods = {
	_send(data, encoding, callback) {
		if (!this._headerSent && this._header !== null) {
			this._headerSent = true;
			const header = this._header;
			if (
				typeof data === "string" &&
				(!encoding || encoding === "utf8" || encoding === "latin1") &&
				// Written as one, both need the same encoding.
				(encoding === "latin1" || !/[\u0080-\uFFFF]/.test(header))
			) {
				return this._writeRaw(header + data, encoding, callback);
			}
			this.outputData.unshift({
				data: header,
				encoding: "latin1",
				callback: undefined
			});
			this.outputSize += header.length;
			this._onPendingData(header.length);
		}
		return this._writeRaw(data, encoding, callback);
	},
	_writeRaw(data, encoding, callback) {
		const socket = this[SOCKET];
		if (socket && socket.destroyed) return false;
		if (socket && socket._httpMessage === this && socket.writable) {
			if (this.outputData.length > 0) this._flushOutput(socket);
			return socket.write(data, encoding, callback);
		}
		this.outputData.push({ data, encoding, callback });
		this.outputSize += data.length;
		this._onPendingData(data.length);
		return this.outputSize < this[MARK];
	},
	_storeHeader(first, headers) {
		/** @type {SentHeaders} */
		const sent = { text: first, names: new Set() };
		if (headers && headers === this[SENT]) {
			for (const [name, value] of Object.values(headers)) {
				storeHeader(this, sent, name, value, true);
			}
		} else if (Array.isArray(headers)) {
			const pairs = Array.isArray(headers[0]) ? headers : [];
			if (pairs.length === 0) {
				for (let i = 0; i < headers.length; i += 2) {
					pairs.push([headers[i], headers[i + 1]]);
				}
			}
			for (const [name, value] of pairs) {
				storeHeader(this, sent, name, value, false);
			}
		} else if (headers) {
			for (const name of Object.keys(headers)) {
				storeHeader(this, sent, name, headers[name], false);
			}
		}
		const { names } = sent;
		if (this.sendDate && !names.has("date")) {
			sent.text += `Date: ${new Date().toUTCString()}\r\n`;
		}
		if (
			this.chunkedEncoding &&
			(this.statusCode === 204 || this.statusCode === 304)
		) {
			this.chunkedEncoding = false;
			this.shouldKeepAlive = false;
		}
		if (this._removedConnection) {
			this._last = !this.shouldKeepAlive;
		} else if (!names.has("connection")) {
			const isKept =
				this.shouldKeepAlive &&
				(names.has("content-length") ||
					this.useChunkedEncodingByDefault ||
					!!this.agent);
			if (isKept && !this.maxRequestsOnConnectionReached) {
				sent.text += "Connection: keep-alive\r\n";
				if (this._keepAliveTimeout && this._defaultKeepAlive) {
					const most =
						this._maxRequestsPerSocket > 0
							? `, max=${this._maxRequestsPerSocket}`
							: "";
					sent.text += `Keep-Alive: timeout=${Math.floor(this._keepAliveTimeout / 1000)}${most}\r\n`;
				}
			} else {
				if (!isKept) this._last = true;
				sent.text += "Connection: close\r\n";
			}
		}
		if (!names.has("content-length") && !names.has("transfer-encoding")) {
			if (!this._hasBody) {
				this.chunkedEncoding = false;
			} else if (!this.useChunkedEncodingByDefault) {
				this._last = true;
			} else if (
				!names.has("trailer") &&
				!this._removedContLen &&
				typeof this._contentLength === "number"
			) {
				sent.text += `Content-Length: ${this._contentLength}\r\n`;
			} else if (this._removedTE) {
				this._last = true;
			} else {
				sent.text += "Transfer-Encoding: chunked\r\n";
				this.chunkedEncoding = true;
			}
		}
		if (!this.chunkedEncoding && names.has("trailer")) {
			throw makeError(
				Error,
				"ERR_HTTP_TRAILER_INVALID",
				"Trailers are invalid with this transfer encoding"
			);
		}
		this._header = `${sent.text}\r\n`;
		this._headerSent = false;
		if (names.has("expect")) this._send("");
	},
	_implicitHeader() {
		throw makeError(
			Error,
			"ERR_METHOD_NOT_IMPLEMENTED",
			"The _implicitHeader() method is not implemented"
		);
	},
	setHeader(name, value) {
		if (this._header) throw headersSent("set");
		validateHeaderName(name);
		validateHeaderValue(name, value);
		if (this[SENT] === null) this[SENT] = Object.create(null);
		this[SENT][name.toLowerCase()] = [name, value];
		return this;
	},
	setHeaders(headers) {
		if (this._header) throw headersSent("set");
		for (const [name, value] of headers) this.setHeader(name, value);
		return this;
	},
	appendHeader(name, value) {
		if (this._header) throw headersSent("append");
		validateHeaderName(name);
		validateHeaderValue(name, value);
		const key = name.toLowerCase();
		const known = this[SENT] === null ? undefined : this[SENT][key];
		if (known === undefined) return this.setHeader(name, value);
		known[1] = [
			...(Array.isArray(known[1]) ? known[1] : [known[1]]),
			...(Array.isArray(value) ? value : [value])
		];
		return this;
	},
	getHeader(name) {
		if (typeof name !== "string") throw wrongType("name", "string", name);
		const known =
			this[SENT] === null ? undefined : this[SENT][name.toLowerCase()];
		return known && known[1];
	},
	getHeaderNames() {
		return this[SENT] === null ? [] : Object.keys(this[SENT]);
	},
	getRawHeaderNames() {
		return this[SENT] === null
			? []
			: Object.values(this[SENT]).map(([name]) => name);
	},
	getHeaders() {
		const headers = Object.create(null);
		for (const name of this.getHeaderNames()) {
			headers[name] = this[SENT][name][1];
		}
		return headers;
	},
	hasHeader(name) {
		if (typeof name !== "string") throw wrongType("name", "string", name);
		return this[SENT] !== null && name.toLowerCase() in this[SENT];
	},
	removeHeader(name) {
		if (typeof name !== "string") throw wrongType("name", "string", name);
		if (this._header) throw headersSent("remove");
		const key = name.toLowerCase();
		if (key === "connection") this._removedConnection = true;
		else if (key === "content-length") this._removedContLen = true;
		else if (key === "transfer-encoding") this._removedTE = true;
		else if (key === "date") this.sendDate = false;
		if (this[SENT] !== null) delete this[SENT][key];
	},
	cork() {
		this[CORKED]++;
		if (this[SOCKET]) this[SOCKET].cork();
	},
	uncork() {
		if (this[CORKED] > 0) this[CORKED]--;
		if (this[SOCKET]) this[SOCKET].uncork();
	},
	setTimeout(delay, callback) {
		if (callback) this.on("timeout", callback);
		if (this[SOCKET]) {
			this[SOCKET].setTimeout(delay);
		} else {
			this.once("socket", (socket) => {
				socket.setTimeout(delay);
			});
		}
		return this;
	},
	destroy(error) {
		if (this.destroyed) return this;
		this.destroyed = true;
		this[ERROR] = error;
		if (this[SOCKET]) {
			this[SOCKET].destroy(error);
		} else {
			this.once("socket", (socket) => {
				socket.destroy(error);
			});
		}
		return this;
	},
	write(chunk, encoding, callback) {
		const hasRoom =
			typeof encoding === "function"
				? writeMessage(this, chunk, undefined, encoding, false)
				: writeMessage(this, chunk, encoding, callback, false);
		if (!hasRoom) this[NEEDS_DRAIN] = true;
		return hasRoom;
	},
	addTrailers(trailers) {
		this._trailer = "";
		for (const [name, value] of Array.isArray(trailers)
			? trailers
			: Object.entries(trailers)) {
			validateHeaderName(name, "Trailer name");
			for (const item of Array.isArray(value) ? value : [value]) {
				if (hasWrongCharacter(item)) {
					throw makeError(
						TypeError,
						"ERR_INVALID_CHAR",
						`Invalid character in trailer content ["${name}"]`
					);
				}
				this._trailer += `${name}: ${item}\r\n`;
			}
		}
	},
	end(...args) {
		const at = args.findIndex((item) => typeof item === "function");
		const callback = at === -1 ? undefined : args[at];
		const [chunk, encoding] = at === -1 ? args : args.slice(0, at);
		const socket = this[SOCKET];
		if (chunk) {
			if (this.finished) {
				failMessage(
					this,
					makeError(Error, "ERR_STREAM_WRITE_AFTER_END", "write after end"),
					callback || nothing
				);
				return this;
			}
			if (socket) socket.cork();
			writeMessage(this, chunk, encoding, undefined, true);
		} else if (this.finished) {
			if (callback && !this.writableFinished) {
				this.on("finish", callback);
			} else if (callback) {
				callback(
					makeError(
						Error,
						"ERR_STREAM_ALREADY_FINISHED",
						"Cannot call end after a stream was finished"
					)
				);
			}
			return this;
		} else if (!this._header) {
			if (socket) socket.cork();
			this._contentLength = 0;
			this._implicitHeader();
		}
		if (callback) this.once("finish", callback);
		const finish = () => {
			if (this.socket && this.socket._hadError) return;
			this.emit("finish");
		};
		if (this._hasBody && this.chunkedEncoding) {
			this._send(`0\r\n${this._trailer}\r\n`, "latin1", finish);
		} else if (!this._headerSent || this.writableLength > 0 || chunk) {
			this._send("", "latin1", finish);
		} else {
			nextTick(finish);
		}
		if (socket) {
			socket._writableState.corked = 1;
			socket.uncork();
		}
		this[CORKED] = 1;
		this.uncork();
		this.finished = true;
		if (
			this.outputData.length === 0 &&
			socket &&
			socket._httpMessage === this
		) {
			this._finish();
		}
		return this;
	},
	_finish() {
		this.emit("prefinish");
	},
	_flush() {
		const socket = this[SOCKET];
		if (!socket || !socket.writable) return;
		const hasRoom = this._flushOutput(socket);
		if (this.finished) this._finish();
		else if (hasRoom) this._drain();
	},
	_flushOutput(socket) {
		if (this.outputData.length === 0) return undefined;
		const waiting = this.outputData;
		this.outputData = [];
		socket.cork();
		let hasRoom;
		for (const { data, encoding, callback } of waiting) {
			hasRoom = socket.write(data, encoding, callback);
		}
		socket.uncork();
		this._onPendingData(-this.outputSize);
		this.outputSize = 0;
		return hasRoom;
	},
	_drain() {
		if (this.finished || !this[NEEDS_DRAIN]) return;
		this[NEEDS_DRAIN] = false;
		this.emit("drain");
	},
	flushHeaders() {
		if (!this._header) this._implicitHeader();
		this._send("");
	},
	pipe() {
		this.emit(
			"error",
			makeError(Error, "ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable")
		);
	}
};
for (const name of Object.keys(outgoingMethods)) {
	OutgoingMessage.prototype[name] = outgoingMethods[name];
}

/** @type {Record<string, (this: OutgoingMessage) => unknown>} */
const outgoingAccessors = {
	closed() {
		return this._closed;
	},
	errored() {
		return this[ERROR];
	},
	headersSent() {
		return !!this._header;
	},
	writableCorked() {
		return this[CORKED];
	},
	writableEnded() {
		return this.finished;
	},
	writableFinished() {
		return (
			this.finished &&
			this.outputSize === 0 &&
			(!this[SOCKET] || this[SOCKET].writableLength === 0)
		);
	},
	writableHighWaterMark() {
		return this[SOCKET] ? this[SOCKET].writableHighWaterMark : this[MARK];
	},
	writableLength() {
		return this.outputSize + (this[SOCKET] ? this[SOCKET].writableLength : 0);
	},
	writableNeedDrain() {
		return !this.destroyed && !this.finished && this[NEEDS_DRAIN];
	},
	writableObjectMode() {
		return false;
	}
};
for (const name of Object.keys(outgoingAccessors)) {
	Object.defineProperty(OutgoingMessage.prototype, name, {
		get: outgoingAccessors[name],
		configurable: true
	});
}
for (const name of ["socket", "connection"]) {
	Object.defineProperty(OutgoingMessage.prototype, name, {
		get() {
			return this[SOCKET];
		},
		set(value) {
			this[SOCKET] = value;
		},
		configurable: true
	});
}

/**
 * @param {string} message what happened to a connection
 * @returns {Error} the error saying so
 */
const reset = (message) => makeError(Error, "ECONNRESET", message);

/**
 * @param {Function} Class what is made
 * @param {object} head how a message starts
 * @param {object} socket where it comes from
 * @returns {IncomingMessage} the message
 */
const messageOf = (Class, head, socket) => {
	const message = new Class(socket);
	message.httpVersionMajor = head.major;
	message.httpVersionMinor = head.minor;
	message.httpVersion = `${head.major}.${head.minor}`;
	message.url = head.url;
	message.upgrade = head.isUpgrade;
	message.rawHeaders = head.headers;
	if (head.method === "") {
		message.statusCode = head.statusCode;
		message.statusMessage = head.statusMessage;
	} else {
		message.method = head.method;
	}
	return message;
};

/**
 * @param {IncomingMessage | null} message the message that is read
 * @param {Buffer} bytes a part of its body
 * @returns {void}
 */
const addBody = (message, bytes) => {
	if (message === null || message._dumped) return;
	if (!message.push(bytes) && message.socket) message.socket.pause();
};

/**
 * @param {IncomingMessage | null} message the message that was read
 * @param {string[]} trailers what came after its body
 * @returns {void}
 */
const endMessage = (message, trailers) => {
	if (message === null) return;
	message.complete = true;
	if (trailers.length > 0) message.rawTrailers = trailers;
	const { socket } = message;
	message.push(null);
	if (socket && socket.isPaused()) socket.resume();
};

module.exports = {
	ERROR,
	IncomingMessage,
	OutgoingMessage,
	SENT,
	addBody,
	endMessage,
	hasWrongCharacter,
	headersSent,
	messageOf,
	reset,
	validateHeaderName,
	validateHeaderValue
};
