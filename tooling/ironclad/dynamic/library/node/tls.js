/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore alpn

/**
 * `tls`, the side of a client: the host does what is secret.
 */

const { notSupported } = require("./errors");
const { Socket, _normalizeArgs: argumentsOf } = require("./net");

/**
 * @this {TLSSocket}
 * @param {unknown} socket a socket it would go through
 * @param {object=} options its options
 * @returns {void}
 */
function TLSSocket(socket, options) {
	if (socket) throw notSupported("tls.TLSSocket through another socket");
	Reflect.apply(Socket, this, [options]);
	this.encrypted = true;
	this.authorized = false;
	this.authorizationError = null;
	this.alpnProtocol = null;
	Object.defineProperties(this, {
		_isSecure: { value: true },
		version: { value: null, writable: true }
	});
}
Object.setPrototypeOf(TLSSocket.prototype, Socket.prototype);
Object.setPrototypeOf(TLSSocket, Socket);
Object.assign(TLSSocket.prototype, {
	_secure({ isAuthorized, reason, protocol, version }) {
		this.authorized = isAuthorized;
		this.authorizationError = reason;
		this.alpnProtocol = protocol;
		this.version = version;
		this.emit("secureConnect");
	},
	getProtocol() {
		return this.version;
	},
	getPeerCertificate() {
		throw notSupported("tls.TLSSocket.prototype.getPeerCertificate");
	},
	isSessionReused: () => false,
	getSession: () => undefined
});

const connect = (/** @type {unknown[]} */ ...args) => {
	const [options, callback] = argumentsOf(args);
	const socket = new TLSSocket(options.socket, options);
	if (options.timeout) socket.setTimeout(options.timeout);
	if (callback !== undefined) socket.once("secureConnect", callback);
	return socket.connect({ port: 443, ...options });
};

module.exports = {
	DEFAULT_MAX_VERSION: "TLSv1.3",
	DEFAULT_MIN_VERSION: "TLSv1.2",
	TLSSocket,
	connect
};
