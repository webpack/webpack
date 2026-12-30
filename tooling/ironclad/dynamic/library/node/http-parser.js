/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore mkactivity mkcalendar mkcol propfind proppatch rtsp

/**
 * Reads the messages of HTTP/1 as their bytes come.
 */

const { Buffer } = require("./buffer");

const METHODS =
	"ACL BIND CHECKOUT CONNECT COPY DELETE GET HEAD LINK LOCK M-SEARCH MERGE MKACTIVITY MKCALENDAR MKCOL MOVE NOTIFY OPTIONS PATCH POST PROPFIND PROPPATCH PURGE PUT QUERY REBIND REPORT SEARCH SOURCE SUBSCRIBE TRACE UNBIND UNLINK UNLOCK UNSUBSCRIBE".split(
		" "
	);
const MOST_HEADER_BYTES = 16384;

const START = 0;
const HEADERS = 1;
const BODY = 2;
const CHUNK_SIZE = 3;
const CHUNK = 4;
const CHUNK_END = 5;
const TRAILERS = 6;
const REST = 7;
const STOPPED = 8;

/**
 * The start of a message.
 * @typedef {object} MessageHead
 * @property {number} major the version of HTTP
 * @property {number} minor and what is after its point
 * @property {string} method a request's method
 * @property {string} url what it asks for
 * @property {number} statusCode a response's status
 * @property {string} statusMessage and how that is worded
 * @property {string[]} headers the names and the values, in turn
 * @property {boolean} isUpgrade whether it asks for another protocol
 * @property {boolean} isKept whether the connection stays
 */

/**
 * What is told of the messages.
 * @typedef {object} ParserListener
 * @property {(head: MessageHead) => number} onHead its start; gives `1` when it has no body whatever it says, `2` when what follows is no HTTP
 * @property {(bytes: Buffer) => void} onBody a part of its body
 * @property {(trailers: string[]) => void} onEnd its end
 */

/**
 * @param {string} code what is wrong, as the parser of Node.js calls it
 * @param {string} reason why
 * @returns {Error} the error
 */
const parseError = (code, reason) => {
	const error = new Error(`Parse Error: ${reason}`);
	error.code = code;
	error.reason = reason;
	return error;
};

class Parser {
	/**
	 * @param {boolean} isRequest whether it reads requests
	 * @param {number} most how long the headers may be
	 * @param {ParserListener} listener what is told
	 */
	constructor(isRequest, most, listener) {
		this.isRequest = isRequest;
		this.most = most || MOST_HEADER_BYTES;
		this.listener = listener;
		this.rest = Buffer.alloc(0);
		this.start();
	}

	/**
	 * Waits for the next message.
	 * @returns {void}
	 */
	start() {
		this.state = START;
		this.length = 0;
		this.read = 0;
		/** @type {string[]} */
		this.headers = [];
		/** @type {string[]} */
		this.trailers = [];
		/** @type {MessageHead | null} */
		this.head = null;
	}

	/**
	 * @param {Uint8Array} bytes what came
	 * @returns {number | Error} how much of it was read, or what is wrong with it
	 */
	execute(bytes) {
		const before = this.rest.length;
		let data = before === 0 ? bytes : Buffer.concat([this.rest, bytes]);
		if (!Buffer.isBuffer(data)) {
			data = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
		}
		this.rest = data.subarray(0, 0);
		let at = 0;
		try {
			while (at < data.length && this.state !== STOPPED) {
				const next = this.step(data, at);
				if (next === -1) {
					// Kept until the line is whole.
					this.rest = Buffer.from(data.subarray(at));
					this.checkLength(this.rest.length);
					return bytes.length;
				}
				at = next;
			}
		} catch (error) {
			if (error.reason === undefined) throw error;
			this.state = STOPPED;
			error.bytesParsed = at;
			return error;
		}
		return at - before;
	}

	/**
	 * @param {number} more how many bytes of headers come on top
	 * @returns {void}
	 */
	checkLength(more) {
		if (this.state !== CHUNK_SIZE && this.read + more > this.most) {
			throw parseError("HPE_HEADER_OVERFLOW", "Header overflow");
		}
	}

	/**
	 * @param {Buffer} data the bytes
	 * @param {number} at where it goes on
	 * @returns {number} where it goes on after that, `-1` when more bytes are needed first
	 */
	step(data, at) {
		const { listener, state } = this;
		if (state === BODY || state === CHUNK) {
			const end = Math.min(data.length, at + this.length);
			listener.onBody(Buffer.from(data.subarray(at, end)));
			this.length -= end - at;
			if (this.length === 0) {
				if (state === BODY) this.finishMessage();
				else this.state = CHUNK_END;
			}
			return end;
		}
		if (state === REST) {
			listener.onBody(Buffer.from(data.subarray(at)));
			return data.length;
		}
		const feed = data.indexOf(10, at);
		if (feed === -1) return -1;
		const hasReturn = feed > at && data[feed - 1] === 13;
		const line = data.latin1Slice(at, hasReturn ? feed - 1 : feed);
		if (state === CHUNK_SIZE) {
			const size = /^([0-9a-fA-F]+)[ \t]*(?:;.*)?$/.exec(line);
			if (size === null) {
				throw parseError(
					"HPE_INVALID_CHUNK_SIZE",
					"Invalid character in chunk size"
				);
			}
			this.length = Number.parseInt(size[1], 16);
			this.state = this.length === 0 ? TRAILERS : CHUNK;
			return feed + 1;
		}
		if (state === CHUNK_END) {
			if (line !== "") {
				throw parseError("HPE_STRICT", "Expected LF after chunk data");
			}
			this.state = CHUNK_SIZE;
			return feed + 1;
		}
		this.checkLength(feed + 1 - at);
		this.read += feed + 1 - at;
		if (state === START) {
			// An empty line before a request says nothing.
			if (line !== "") {
				this.head = this.isRequest
					? this.requestLine(line)
					: this.statusLine(line);
				this.state = HEADERS;
			}
			return feed + 1;
		}
		if (line === "") {
			if (state === TRAILERS) this.finishMessage();
			else this.finishHeaders();
			return feed + 1;
		}
		this.addHeader(line, state === TRAILERS ? this.trailers : this.headers);
		return feed + 1;
	}

	/**
	 * @param {string} line the first line of a request
	 * @returns {MessageHead} what it says
	 */
	requestLine(line) {
		const match = /^([^ ]+) +([^ ]+)(?: +HTTP\/(\d)\.(\d))? *$/.exec(line);
		if (match === null || !METHODS.includes(match[1])) {
			throw parseError("HPE_INVALID_METHOD", "Invalid method encountered");
		}
		if (match[3] === undefined || match[3] !== "1") {
			throw parseError("HPE_INVALID_VERSION", "Invalid HTTP version");
		}
		return this.newHead(match[3], match[4], {
			method: match[1],
			url: match[2]
		});
	}

	/**
	 * @param {string} line the first line of a response
	 * @returns {MessageHead} what it says
	 */
	statusLine(line) {
		const match = /^HTTP\/(\d)\.(\d) +(\d{3})(?: (.*))?$/.exec(line);
		if (match === null) {
			throw line.startsWith("HTTP/")
				? parseError("HPE_INVALID_STATUS", "Invalid status code")
				: parseError("HPE_INVALID_CONSTANT", "Expected HTTP/, RTSP/ or ICE/");
		}
		return this.newHead(match[1], match[2], {
			statusCode: Number(match[3]),
			statusMessage: match[4] || ""
		});
	}

	/**
	 * @param {string} major the version of HTTP
	 * @param {string} minor what is after its point
	 * @param {Partial<MessageHead>} own what else the line says
	 * @returns {MessageHead} the start of a message
	 */
	newHead(major, minor, own) {
		return {
			major: Number(major),
			minor: Number(minor),
			method: "",
			url: "",
			statusCode: 0,
			statusMessage: "",
			headers: this.headers,
			isUpgrade: false,
			isKept: false,
			...own
		};
	}

	/**
	 * @param {string} line a header
	 * @param {string[]} into where its name and its value go
	 * @returns {void}
	 */
	addHeader(line, into) {
		if (line[0] === " " || line[0] === "\t") {
			// The line before goes on.
			if (into.length === 0) {
				throw parseError("HPE_INVALID_HEADER_TOKEN", "Invalid header token");
			}
			into[into.length - 1] = `${into[into.length - 1]} ${line.trim()}`;
			return;
		}
		const colon = line.indexOf(":");
		const name = line.slice(0, colon);
		if (colon < 1 || !/^[\^_`a-zA-Z\-0-9!#$%&'*+.|~]+$/.test(name)) {
			throw parseError("HPE_INVALID_HEADER_TOKEN", "Invalid header token");
		}
		const value = line.slice(colon + 1).replace(/^[ \t]+|[ \t]+$/g, "");
		if (/[^\t\u0020-\u007E\u0080-\u00FF]/.test(value)) {
			throw parseError("HPE_INVALID_HEADER_TOKEN", "Invalid header value char");
		}
		into.push(name, value);
	}

	/**
	 * @returns {void}
	 */
	finishHeaders() {
		const { head, headers, listener } = this;
		const { major, minor, statusCode } = head;
		let isKept = major === 1 && minor === 1;
		let asksUpgrade = false;
		let hasUpgrade = false;
		let hasLength = false;
		let isChunked = false;
		let hasCoding = false;
		for (let i = 0; i < headers.length; i += 2) {
			const name = headers[i].toLowerCase();
			const value = headers[i + 1].toLowerCase();
			if (name === "connection") {
				for (const item of value.split(",")) {
					const token = item.trim();
					if (token === "close") isKept = false;
					else if (token === "keep-alive") isKept = true;
					else if (token === "upgrade") asksUpgrade = true;
				}
			} else if (name === "upgrade") {
				hasUpgrade = true;
			} else if (name === "content-length") {
				const isAgain = hasLength && Number(value) !== this.length;
				if (!/^\d+$/.test(value) || isAgain || hasCoding) {
					throw parseError(
						isAgain || hasCoding
							? "HPE_UNEXPECTED_CONTENT_LENGTH"
							: "HPE_INVALID_CONTENT_LENGTH",
						isAgain
							? "Content-Length already present"
							: hasCoding
								? "Content-Length can't be present with Transfer-Encoding"
								: "Invalid character in Content-Length"
					);
				}
				hasLength = true;
				this.length = Number(value);
			} else if (name === "transfer-encoding") {
				if (hasLength) {
					throw parseError(
						"HPE_INVALID_TRANSFER_ENCODING",
						"Transfer-Encoding can't be present with Content-Length"
					);
				}
				hasCoding = true;
				isChunked = /(?:^|[ \t,])chunked[ \t]*$/.test(value);
			}
		}
		head.isUpgrade =
			head.method === "CONNECT" ||
			(asksUpgrade && hasUpgrade && (this.isRequest || statusCode === 101));
		const hasNone =
			!this.isRequest &&
			(statusCode === 204 ||
				statusCode === 304 ||
				(statusCode >= 100 && statusCode < 200));
		const isEndless = !this.isRequest && !hasNone && !isChunked && !hasLength;
		head.isKept = isKept && !isEndless;
		const answer = listener.onHead(head);
		if (answer === 2) {
			listener.onEnd([]);
			this.state = STOPPED;
		} else if (answer === 1 || hasNone) {
			this.finishMessage();
		} else if (isChunked) {
			this.state = CHUNK_SIZE;
		} else if (hasCoding && this.isRequest) {
			throw parseError(
				"HPE_INVALID_TRANSFER_ENCODING",
				"Request has invalid `Transfer-Encoding`"
			);
		} else if (this.length > 0) {
			this.state = BODY;
		} else if (isEndless) {
			this.state = REST;
		} else {
			this.finishMessage();
		}
	}

	/**
	 * @returns {void}
	 */
	finishMessage() {
		const { listener, trailers } = this;
		this.start();
		listener.onEnd(trailers);
	}

	/**
	 * What the end of the connection means.
	 * @returns {Error | undefined} what is wrong with it, when a message was not whole
	 */
	finish() {
		if (this.state === REST) {
			this.finishMessage();
			return undefined;
		}
		if (this.state === STOPPED) return undefined;
		return this.state === START && this.rest.length === 0
			? undefined
			: parseError("HPE_INVALID_EOF_STATE", "Invalid EOF state");
	}
}

module.exports = { METHODS, MOST_HEADER_BYTES, Parser };
