/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `http`: clients and servers of HTTP/1.
 */

const { Agent, ClientRequest } = require("./http-client");
const {
	IncomingMessage,
	OutgoingMessage,
	validateHeaderName,
	validateHeaderValue
} = require("./http-messages");
const { METHODS, MOST_HEADER_BYTES } = require("./http-parser");
const { STATUS_CODES, Server, ServerResponse } = require("./http-server");

const request = (
	/** @type {string | URL | object} */ url,
	/** @type {object | Function=} */ options,
	/** @type {Function=} */ callback
) => new ClientRequest(url, options, callback);

module.exports = {
	METHODS,
	STATUS_CODES,
	Agent,
	ClientRequest,
	IncomingMessage,
	OutgoingMessage,
	Server,
	ServerResponse,
	createServer: (
		/** @type {object | Function=} */ options,
		/** @type {Function=} */ listener
	) => new Server(options, listener),
	validateHeaderName,
	validateHeaderValue,
	get(url, options, callback) {
		const made = request(url, options, callback);
		made.end();
		return made;
	},
	request,
	maxHeaderSize: MOST_HEADER_BYTES
};

Object.defineProperty(module.exports, "globalAgent", {
	get: () => Agent.globalAgent,
	set(value) {
		Agent.globalAgent = value;
	},
	configurable: true,
	enumerable: true
});
