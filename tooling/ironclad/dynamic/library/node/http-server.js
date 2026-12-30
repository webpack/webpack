/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The side of a server of `http`: `ServerResponse` and `Server`.
 */

const { checkObject, invalidValue, makeError } = require("./errors");
const {
	IncomingMessage,
	OutgoingMessage,
	SENT,
	addBody,
	endMessage,
	hasWrongCharacter,
	headersSent,
	messageOf,
	reset
} = require("./http-messages");
const { Parser } = require("./http-parser");
const net = require("./net");
const { nextTick } = require("./process");

/** @type {Record<number, string>} */
const STATUS_CODES = {
	100: "Continue",
	101: "Switching Protocols",
	102: "Processing",
	103: "Early Hints",
	200: "OK",
	201: "Created",
	202: "Accepted",
	203: "Non-Authoritative Information",
	204: "No Content",
	205: "Reset Content",
	206: "Partial Content",
	207: "Multi-Status",
	208: "Already Reported",
	226: "IM Used",
	300: "Multiple Choices",
	301: "Moved Permanently",
	302: "Found",
	303: "See Other",
	304: "Not Modified",
	305: "Use Proxy",
	307: "Temporary Redirect",
	308: "Permanent Redirect",
	400: "Bad Request",
	401: "Unauthorized",
	402: "Payment Required",
	403: "Forbidden",
	404: "Not Found",
	405: "Method Not Allowed",
	406: "Not Acceptable",
	407: "Proxy Authentication Required",
	408: "Request Timeout",
	409: "Conflict",
	410: "Gone",
	411: "Length Required",
	412: "Precondition Failed",
	413: "Payload Too Large",
	414: "URI Too Long",
	415: "Unsupported Media Type",
	416: "Range Not Satisfiable",
	417: "Expectation Failed",
	418: "I'm a Teapot",
	421: "Misdirected Request",
	422: "Unprocessable Entity",
	423: "Locked",
	424: "Failed Dependency",
	425: "Too Early",
	426: "Upgrade Required",
	428: "Precondition Required",
	429: "Too Many Requests",
	431: "Request Header Fields Too Large",
	451: "Unavailable For Legal Reasons",
	500: "Internal Server Error",
	501: "Not Implemented",
	502: "Bad Gateway",
	503: "Service Unavailable",
	504: "Gateway Timeout",
	505: "HTTP Version Not Supported",
	506: "Variant Also Negotiates",
	507: "Insufficient Storage",
	508: "Loop Detected",
	509: "Bandwidth Limit Exceeded",
	510: "Not Extended",
	511: "Network Authentication Required"
};

/**
 * @this {ServerResponse}
 * @param {IncomingMessage} request what it answers
 * @param {object=} options its options
 * @returns {void}
 */
function ServerResponse(request, options) {
	Reflect.apply(OutgoingMessage, this, [options]);
	if (request.method === "HEAD") this._hasBody = false;
	this.req = request;
	this.sendDate = true;
	this._sent100 = false;
	this._expectsContinue = false;
	if (request.httpVersionMajor < 1 || request.httpVersionMinor < 1) {
		this.useChunkedEncodingByDefault = /(?:^|\W)chunked(?:$|\W)/i.test(
			request.headers.te
		);
		this.shouldKeepAlive = false;
	}
}
Object.setPrototypeOf(ServerResponse.prototype, OutgoingMessage.prototype);
Object.setPrototypeOf(ServerResponse, OutgoingMessage);
ServerResponse.prototype.statusCode = 200;
ServerResponse.prototype.statusMessage = undefined;

const closeResponse = (/** @type {ServerResponse} */ response) => {
	if (response._closed) return;
	response.destroyed = true;
	response._closed = true;
	response.emit("close");
};
const onSocketClose = function () {
	if (this._httpMessage) closeResponse(this._httpMessage);
};

const responseMethods = {
	assignSocket(socket) {
		if (socket._httpMessage) {
			throw makeError(
				Error,
				"ERR_HTTP_SOCKET_ASSIGNED",
				"ServerResponse has an already assigned socket"
			);
		}
		socket._httpMessage = this;
		socket.on("close", onSocketClose);
		this.socket = socket;
		this.emit("socket", socket);
		this._flush();
	},
	detachSocket(socket) {
		socket.removeListener("close", onSocketClose);
		socket._httpMessage = null;
		this.socket = null;
	},
	writeContinue(callback) {
		this._writeRaw("HTTP/1.1 100 Continue\r\n\r\n", "latin1", callback);
		this._sent100 = true;
	},
	writeProcessing(callback) {
		this._writeRaw("HTTP/1.1 102 Processing\r\n\r\n", "latin1", callback);
	},
	writeEarlyHints(hints, callback) {
		checkObject(hints, "hints");
		const { link, ...rest } = hints;
		if (link === undefined || link === null || link.length === 0) return;
		let head = `HTTP/1.1 103 Early Hints\r\nLink: ${
			Array.isArray(link) ? link.join(", ") : link
		}\r\n`;
		for (const name of Object.keys(rest)) head += `${name}: ${rest[name]}\r\n`;
		this._writeRaw(`${head}\r\n`, "latin1", callback);
	},
	_implicitHeader() {
		this.writeHead(this.statusCode);
	},
	writeHead(status, reason, given) {
		if (this._header) throw headersSent("write");
		const statusCode = status | 0;
		if (statusCode < 100 || statusCode > 999) {
			throw makeError(
				RangeError,
				"ERR_HTTP_INVALID_STATUS_CODE",
				`Invalid status code: ${status}`
			);
		}
		let headers = given;
		if (typeof reason === "string") {
			this.statusMessage = reason;
		} else {
			if (!this.statusMessage) {
				this.statusMessage = STATUS_CODES[statusCode] || "unknown";
			}
			if (headers === undefined || headers === null) headers = reason;
		}
		this.statusCode = statusCode;
		if (this[SENT] !== null) {
			if (Array.isArray(headers)) {
				if (headers.length % 2 !== 0) throw invalidValue("headers", headers);
				for (let i = 0; i < headers.length; i += 2) {
					this.removeHeader(headers[i]);
				}
				for (let i = 0; i < headers.length; i += 2) {
					if (headers[i]) this.appendHeader(headers[i], headers[i + 1]);
				}
			} else if (headers) {
				for (const name of Object.keys(headers)) {
					if (name) this.setHeader(name, headers[name]);
				}
			}
			headers = this[SENT];
		}
		if (hasWrongCharacter(this.statusMessage)) {
			throw makeError(
				TypeError,
				"ERR_INVALID_CHAR",
				"Invalid character in statusMessage"
			);
		}
		if (statusCode === 204 || statusCode === 304 || statusCode < 200) {
			this._hasBody = false;
		}
		if (this._expectsContinue && !this._sent100) this.shouldKeepAlive = false;
		this._storeHeader(
			`HTTP/1.1 ${statusCode} ${this.statusMessage}\r\n`,
			headers
		);
		return this;
	}
};
for (const name of Object.keys(responseMethods)) {
	ServerResponse.prototype[name] = responseMethods[name];
}
ServerResponse.prototype.writeHeader = ServerResponse.prototype.writeHead;

const CLASSES = Symbol("kClasses");
const OPEN = Symbol("kConnections");

/**
 * @this {Server}
 * @param {object | Function=} first its options, or what answers its requests
 * @param {Function=} second what answers its requests
 * @returns {Server | undefined} a server, when it is called without `new`
 */
function Server(first, second) {
	if (!(this instanceof Server)) return new Server(first, second);
	const listener = typeof first === "function" ? first : second;
	const options =
		typeof first === "function" || first === undefined || first === null
			? {}
			: first;
	checkObject(options, "options");
	Reflect.apply(net.Server, this, [
		{
			allowHalfOpen: true,
			noDelay: options.noDelay === undefined ? true : options.noDelay,
			keepAlive: options.keepAlive
		}
	]);
	this[CLASSES] = {
		Request: options.IncomingMessage || IncomingMessage,
		Response: options.ServerResponse || ServerResponse
	};
	this[OPEN] = new Set();
	const {
		headersTimeout,
		keepAliveTimeout = 5000,
		maxHeaderSize,
		requestTimeout = 300000,
		requireHostHeader = true
	} = options;
	this.maxHeaderSize = maxHeaderSize;
	this.requestTimeout = requestTimeout;
	this.headersTimeout =
		headersTimeout === undefined
			? Math.min(60000, requestTimeout)
			: headersTimeout;
	this.keepAliveTimeout = keepAliveTimeout;
	this.requireHostHeader = requireHostHeader;
	this.joinDuplicateHeaders = options.joinDuplicateHeaders;
	if (listener) this.on("request", listener);
	this.httpAllowHalfOpen = false;
	this.on("connection", (socket) => {
		serve(this, socket);
	});
	this.timeout = 0;
	this.maxHeadersCount = null;
	this.maxRequestsPerSocket = 0;
}
Object.setPrototypeOf(Server.prototype, net.Server.prototype);
Object.setPrototypeOf(Server, net.Server);

const serverMethods = {
	close(...args) {
		this.closeIdleConnections();
		Reflect.apply(net.Server.prototype.close, this, args);
		return this;
	},
	closeAllConnections() {
		for (const { socket } of this[OPEN]) socket.destroy();
	},
	closeIdleConnections() {
		for (const { socket, incoming, parser } of this[OPEN]) {
			// One a request has begun on is not idle.
			if (incoming.length === 0 && parser.head === null && parser.hasRead) {
				socket.destroy();
			}
		}
	},
	setTimeout(delay, callback) {
		this.timeout = delay;
		if (callback) this.on("timeout", callback);
		return this;
	}
};
for (const name of Object.keys(serverMethods)) {
	Server.prototype[name] = serverMethods[name];
}

/**
 * @param {Server} server a server
 * @param {object} socket a connection
 * @param {Error} error what is wrong with what came over it
 * @returns {void}
 */
const refuse = (server, socket, error) => {
	if (server.emit("clientError", error, socket)) return;
	const message = socket._httpMessage;
	if (socket.writable && (!message || !message._headerSent)) {
		const status =
			error.code === "HPE_HEADER_OVERFLOW"
				? 431
				: error.code === "ERR_HTTP_REQUEST_TIMEOUT"
					? 408
					: 400;
		socket.write(
			`HTTP/1.1 ${status} ${STATUS_CODES[status]}\r\nConnection: close\r\n\r\n`,
			"latin1"
		);
	}
	socket.destroy(error);
};

/**
 * Reads the requests of a connection and has them answered in turn.
 * @param {Server} server a server
 * @param {object} socket the connection
 * @returns {void}
 */
const serve = (server, socket) => {
	/** @type {ServerResponse[]} */
	const outgoing = [];
	/** @type {IncomingMessage[]} */
	const incoming = [];
	/** @type {IncomingMessage | null} */
	let current = null;
	let count = 0;
	let isWaiting = false;
	let waiting = 0;
	socket.server = server;
	if (server.timeout) socket.setTimeout(server.timeout);
	const parser = new Parser(true, server.maxHeaderSize, {
		onHead: (head) => {
			const request = messageOf(server[CLASSES].Request, head, socket);
			request.joinDuplicateHeaders = !!server.joinDuplicateHeaders;
			current = request;
			clearTimeout(timer);
			if (isWaiting) {
				isWaiting = false;
				socket.setTimeout(server.timeout || 0);
			}
			if (
				request.upgrade &&
				(request.method === "CONNECT" || server.listenerCount("upgrade") > 0)
			) {
				return 2;
			}
			request.upgrade = false;
			answer(request, head.isKept);
			return 0;
		},
		onBody: (bytes) => {
			addBody(current, bytes);
		},
		onEnd: (trailers) => {
			const request = current;
			if (request !== null && !request.upgrade) current = null;
			endMessage(request, trailers);
			if (socket._paused) socket.pause();
		}
	});
	const connection = { socket, incoming, parser };
	server[OPEN].add(connection);
	/** @type {object | undefined} */
	let timer;
	const limit = () => {
		if (!(server.headersTimeout > 0)) return;
		clearTimeout(timer);
		timer = setTimeout(() => {
			refuse(
				server,
				socket,
				makeError(Error, "ERR_HTTP_REQUEST_TIMEOUT", "Request timeout")
			);
		}, server.headersTimeout);
		timer.unref();
	};
	limit();

	const pauseOrGoOn = (/** @type {number} */ change) => {
		waiting += change;
		const isFull = waiting > socket.writableHighWaterMark;
		if (socket._paused && !isFull) {
			socket._paused = false;
			socket.resume();
		}
	};

	/**
	 * @param {IncomingMessage} request a request
	 * @param {boolean} isKept whether the connection stays after it
	 * @returns {void}
	 */
	const answer = (request, isKept) => {
		incoming.push(request);
		if (
			socket._writableState.needDrain ||
			waiting >= socket.writableHighWaterMark
		) {
			socket._paused = true;
			socket.pause();
		}
		const response = new server[CLASSES].Response(request, {
			highWaterMark: socket.writableHighWaterMark
		});
		response._keepAliveTimeout = server.keepAliveTimeout;
		response._maxRequestsPerSocket = server.maxRequestsPerSocket;
		response._onPendingData = pauseOrGoOn;
		response.shouldKeepAlive = isKept;
		if (socket._httpMessage) outgoing.push(response);
		else response.assignSocket(socket);
		response.on("finish", () => {
			incoming.shift();
			if (!request._consuming && !request._readableState.resumeScheduled) {
				request._dump();
			}
			response.detachSocket(socket);
			nextTick(closeResponse, response);
			if (response._last) {
				socket.destroySoon();
			} else if (outgoing.length > 0) {
				outgoing.shift().assignSocket(socket);
			} else if (server.keepAliveTimeout > 0) {
				socket.setTimeout(server.keepAliveTimeout + 1000);
				isWaiting = true;
				if (!server.listening) socket.destroySoon();
			}
		});
		const { expect, host } = request.headers;
		const isCurrent =
			request.httpVersionMajor === 1 && request.httpVersionMinor === 1;
		if (isCurrent && server.requireHostHeader && host === undefined) {
			response.writeHead(400, ["Connection", "close"]);
			response.end();
			return;
		}
		const most = server.maxRequestsPerSocket;
		if (isCurrent && most > 0) {
			count++;
			response.maxRequestsOnConnectionReached = most <= count;
			if (most < count) {
				server.emit("dropRequest", request, socket);
				response.writeHead(503);
				response.end();
				return;
			}
		}
		if (isCurrent && expect !== undefined) {
			if (!/(?:^|\W)100-continue(?:$|\W)/i.test(expect)) {
				if (server.listenerCount("checkExpectation") > 0) {
					server.emit("checkExpectation", request, response);
				} else {
					response.writeHead(417);
					response.end();
				}
				return;
			}
			response._expectsContinue = true;
			if (server.listenerCount("checkContinue") > 0) {
				server.emit("checkContinue", request, response);
				return;
			}
			response.writeContinue();
		}
		server.emit("request", request, response);
	};

	const onError = (/** @type {Error} */ error) => {
		socket.removeListener("error", onError);
		if (socket.listenerCount("error") === 0) socket.on("error", () => {});
		refuse(server, socket, error);
	};
	const onTimeout = () => {
		const isTold = [
			current !== null && !current.complete && current.emit("timeout", socket),
			socket._httpMessage && socket._httpMessage.emit("timeout", socket),
			server.emit("timeout", socket)
		].some(Boolean);
		if (!isTold) socket.destroy();
	};
	const onData = (/** @type {Buffer} */ bytes) => {
		parser.hasRead = true;
		const read = parser.execute(bytes);
		if (read instanceof Error) {
			read.rawPacket = bytes;
			onError(read);
			return;
		}
		if (current === null || !current.upgrade) return;
		stop();
		socket.removeListener("error", onError);
		const event = current.method === "CONNECT" ? "connect" : "upgrade";
		if (server.listenerCount(event) === 0) {
			socket.destroy();
			return;
		}
		socket.readableFlowing = null;
		server.emit(event, current, socket, bytes.subarray(read));
	};
	const onEnd = () => {
		const error = parser.finish();
		if (error !== undefined) {
			onError(error);
		} else if (!server.httpAllowHalfOpen) {
			socket.end();
		} else if (outgoing.length > 0) {
			outgoing[outgoing.length - 1]._last = true;
		} else if (socket._httpMessage) {
			socket._httpMessage._last = true;
		} else {
			socket.end();
		}
	};
	const onDrain = () => {
		pauseOrGoOn(0);
		if (socket._httpMessage) socket._httpMessage._drain();
	};
	const onClose = () => {
		server[OPEN].delete(connection);
		clearTimeout(timer);
		while (incoming.length > 0) incoming.shift().destroy(reset("aborted"));
	};
	const stop = () => {
		onClose();
		socket.removeListener("timeout", onTimeout);
		socket.removeListener("data", onData);
		socket.removeListener("end", onEnd);
		socket.removeListener("close", onClose);
		socket.removeListener("drain", onDrain);
	};
	socket._paused = false;
	socket.on("timeout", onTimeout);
	socket.on("data", onData);
	socket.on("error", onError);
	socket.on("end", onEnd);
	socket.on("close", onClose);
	socket.on("drain", onDrain);
};

module.exports = { STATUS_CODES, Server, ServerResponse };
