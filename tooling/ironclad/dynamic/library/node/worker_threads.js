/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `worker_threads` of the one thread there is, and `MessageChannel`.
 */

const { makeError, notSupported } = require("./errors");
const EventEmitter = require("./events");
const { structuredClone } = require("./structured-clone");

const OTHER = Symbol("other");
const WAITING = Symbol("waiting");

/**
 * One end of a channel: what is posted to it comes out of the other.
 */
class MessagePort extends EventEmitter {
	constructor(key) {
		super();
		if (key !== OTHER) {
			throw makeError(
				TypeError,
				"ERR_CONSTRUCT_CALL_INVALID",
				"Constructor cannot be called"
			);
		}
		for (const [name, value] of [
			[OTHER, null],
			[WAITING, []],
			["isStarted", false],
			["isReferenced", false],
			["handler", null]
		]) {
			Object.defineProperty(this, name, { value, writable: true });
		}
	}

	get onmessage() {
		return this.handler;
	}

	set onmessage(handler) {
		this.handler = typeof handler === "function" ? handler : null;
		this.start();
	}

	postMessage(message, transfer) {
		const other = this[OTHER];
		const copy = structuredClone(
			message,
			Array.isArray(transfer) ? { transfer } : transfer
		);
		if (other === null) return;
		other[WAITING].push(copy);
		other.deliver();
	}

	deliver() {
		if (!this.isStarted) return;
		setImmediate(() => {
			if (this[WAITING].length === 0) return;
			const data = this[WAITING].shift();
			if (this.handler !== null) {
				Reflect.apply(this.handler, this, [
					{ data, target: this, type: "message", ports: [] }
				]);
			}
			this.emit("message", data);
		});
	}

	start() {
		if (this.isStarted) return;
		this.isStarted = true;
		for (let i = 0; i < this[WAITING].length; i++) this.deliver();
	}

	close(callback) {
		if (callback) this.once("close", callback);
		const other = this[OTHER];
		if (other === null) return;
		this[OTHER] = null;
		other[OTHER] = null;
		setImmediate(() => {
			this.emit("close");
			other.emit("close");
		});
	}

	on(event, listener) {
		super.on(event, listener);
		if (event === "message") this.start();
		return this;
	}

	addEventListener(event, listener) {
		this.on(
			event,
			event === "message"
				? (data) => {
						listener({ data, target: this, type: "message", ports: [] });
					}
				: listener
		);
	}

	ref() {
		return this;
	}

	unref() {
		return this;
	}
}
MessagePort.prototype.addListener = MessagePort.prototype.on;

class MessageChannel {
	constructor() {
		this.port1 = new MessagePort(OTHER);
		this.port2 = new MessagePort(OTHER);
		this.port1[OTHER] = this.port2;
		this.port2[OTHER] = this.port1;
	}
}

class Worker {
	constructor() {
		throw notSupported("worker_threads.Worker");
	}
}

const refuse = (/** @type {string} */ name) => () => {
	throw notSupported(`worker_threads.${name}`);
};

module.exports = {
	MessageChannel,
	MessagePort,
	SHARE_ENV: Symbol.for("nodejs.worker_threads.SHARE_ENV"),
	Worker,
	getEnvironmentData: refuse("getEnvironmentData"),
	isInternalThread: false,
	isMainThread: true,
	parentPort: null,
	receiveMessageOnPort: (/** @type {MessagePort} */ port) =>
		port[WAITING].length === 0 ? undefined : { message: port[WAITING].shift() },
	resourceLimits: {},
	threadId: 0,
	threadName: "",
	workerData: null
};
