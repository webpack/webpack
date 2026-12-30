/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `https`, the side of a client.
 */

const { notSupported } = require("./errors");
const { Agent: PlainAgent, ClientRequest } = require("./http-client");
const tls = require("./tls");

/**
 * @this {Agent}
 * @param {object=} options its options
 * @returns {Agent | undefined} an agent, when it is called without `new`
 */
function Agent(options) {
	if (!(this instanceof Agent)) return new Agent(options);
	Reflect.apply(PlainAgent, this, [
		{ defaultPort: 443, protocol: "https:", ...options }
	]);
}
Object.setPrototypeOf(Agent.prototype, PlainAgent.prototype);
Object.setPrototypeOf(Agent, PlainAgent);
Agent.prototype.createConnection = (options, callback) =>
	tls.connect(options, callback);
Agent.prototype.getName = function (options = {}) {
	// Sockets are shared only by what trusts and shows the same.
	return [
		Reflect.apply(PlainAgent.prototype.getName, this, [options]),
		...[
			"ca",
			"cert",
			"ciphers",
			"key",
			"rejectUnauthorized",
			"servername",
			"minVersion",
			"maxVersion"
		].map((name) => (options[name] === undefined ? "" : options[name]))
	].join(":");
};

let globalAgent = new Agent({
	keepAlive: true,
	scheduling: "lifo",
	timeout: 5000
});

const request = (
	/** @type {string | URL | object} */ url,
	/** @type {object | Function=} */ options,
	/** @type {Function=} */ callback
) => {
	const own = { _defaultAgent: globalAgent };
	return typeof url === "string" || url instanceof require("./url").URL
		? new ClientRequest(
				url,
				{ ...own, ...(typeof options !== "function" && options) },
				typeof options === "function" ? options : callback
			)
		: new ClientRequest({ ...own, ...url }, options, callback);
};

const refuse = () => {
	throw notSupported("https.createServer");
};

module.exports = {
	Agent,
	Server: refuse,
	createServer: refuse,
	get(url, options, callback) {
		const made = request(url, options, callback);
		made.end();
		return made;
	},
	request
};

Object.defineProperty(module.exports, "globalAgent", {
	get: () => globalAgent,
	set(value) {
		globalAgent = value;
	},
	configurable: true,
	enumerable: true
});
