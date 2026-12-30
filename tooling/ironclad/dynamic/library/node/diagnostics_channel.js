/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `diagnostics_channel`: named channels a package reports on, to those who
 * subscribe. What runs within one is not traced over asynchronous calls.
 */

const { checkFunction, wrongType } = require("./errors");

/** @type {Map<string | symbol, Channel>} */
const channels = new Map();

class Channel {
	/** @type {Function[]} */
	#subscribers = [];

	constructor(name) {
		this.name = name;
	}

	get hasSubscribers() {
		return this.#subscribers.length > 0;
	}

	subscribe(subscriber) {
		checkFunction(subscriber, "subscription");
		this.#subscribers = [...this.#subscribers, subscriber];
	}

	unsubscribe(subscriber) {
		const at = this.#subscribers.indexOf(subscriber);
		if (at === -1) return false;
		this.#subscribers = this.#subscribers.filter((item, i) => i !== at);
		return true;
	}

	publish(message) {
		for (const subscriber of this.#subscribers) subscriber(message, this.name);
	}

	runStores(message, run, receiver, ...args) {
		this.publish(message);
		return Reflect.apply(run, receiver, args);
	}
}

/**
 * @param {string | symbol} name a channel's name
 * @returns {Channel} the channel, the same one each time
 */
const channel = (name) => {
	if (typeof name !== "string" && typeof name !== "symbol") {
		throw wrongType("channel", ["string", "symbol"], name);
	}
	let found = channels.get(name);
	if (found === undefined) {
		found = new Channel(name);
		channels.set(name, found);
	}
	return found;
};

const EVENTS = ["start", "end", "asyncStart", "asyncEnd", "error"];

class TracingChannel {
	constructor(source) {
		for (const event of EVENTS) {
			this[event] =
				typeof source === "string"
					? channel(`tracing:${source}:${event}`)
					: source[event];
		}
	}

	get hasSubscribers() {
		return EVENTS.some((event) => this[event] && this[event].hasSubscribers);
	}

	subscribe(handlers) {
		for (const event of EVENTS) {
			if (handlers[event]) this[event].subscribe(handlers[event]);
		}
	}

	unsubscribe(handlers) {
		return EVENTS.every(
			(event) => !handlers[event] || this[event].unsubscribe(handlers[event])
		);
	}

	traceSync(run, context = {}, receiver = undefined, ...args) {
		if (!this.hasSubscribers) return Reflect.apply(run, receiver, args);
		this.start.publish(context);
		try {
			const result = Reflect.apply(run, receiver, args);
			context.result = result;
			return result;
		} catch (error) {
			context.error = error;
			this.error.publish(context);
			throw error;
		} finally {
			this.end.publish(context);
		}
	}

	tracePromise(run, context = {}, receiver = undefined, ...args) {
		if (!this.hasSubscribers) return Reflect.apply(run, receiver, args);
		const settled = () => {
			this.asyncStart.publish(context);
			this.asyncEnd.publish(context);
		};
		this.start.publish(context);
		try {
			return Promise.resolve(Reflect.apply(run, receiver, args)).then(
				(result) => {
					context.result = result;
					settled();
					return result;
				},
				(error) => {
					context.error = error;
					this.error.publish(context);
					settled();
					throw error;
				}
			);
		} catch (error) {
			context.error = error;
			this.error.publish(context);
			throw error;
		} finally {
			this.end.publish(context);
		}
	}
}

module.exports = {
	Channel,
	channel,
	hasSubscribers: (/** @type {string | symbol} */ name) =>
		channels.has(name) && channel(name).hasSubscribers,
	subscribe: (
		/** @type {string | symbol} */ name,
		/** @type {Function} */ subscriber
	) => {
		channel(name).subscribe(subscriber);
	},
	tracingChannel: (/** @type {string | object} */ source) =>
		new TracingChannel(source),
	unsubscribe: (
		/** @type {string | symbol} */ name,
		/** @type {Function} */ subscriber
	) => channel(name).unsubscribe(subscriber)
};
