"use strict";

/**
 * A handler a plugin taps; it is only recorded, never called here.
 * @typedef {(...args: never[]) => void} Handler
 */
/** @typedef {string | { name: string }} TapOptions */
/** @typedef {{ tap: (options: TapOptions, handler: Handler) => void, tapAsync: (options: TapOptions, handler: Handler) => void, tapPromise: (options: TapOptions, handler: Handler) => void }} FakeHook */
/** @typedef {{ plugin: (name: string, handler: Handler) => void, hooks: Record<string, FakeHook> }} EnvironmentStub */

class PluginEnvironment {
	constructor() {
		/**
		 * @type {{ name: string, handler: Handler }[]}
		 */
		const events = [];

		/**
		 * @param {string} name the name
		 * @param {Handler} handler the handler
		 */
		function addEvent(name, handler) {
			events.push({
				name,
				handler
			});
		}

		/**
		 * @param {string} hookName a hook name
		 * @returns {string} an event name
		 */
		function getEventName(hookName) {
			// Convert a hook name to an event name.
			// e.g. `buildModule` -> `build-module`
			return hookName.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
		}

		/**
		 * @returns {EnvironmentStub} a compiler-like stub whose hooks record taps
		 */
		this.getEnvironmentStub = function getEnvironmentStub() {
			/** @type {Map<string, FakeHook>} */
			const hooks = new Map();
			return {
				plugin: addEvent,
				// TODO: find a better way. Meanwhile `hooks` is a `Proxy` creating fake hooks on
				// demand; a custom `Hook` class could replace the dummy object.
				hooks: new Proxy(/** @type {Record<string, FakeHook>} */ ({}), {
					get(target, hookName) {
						// Hooks are only read by string names.
						const name = String(hookName);
						let hook = hooks.get(name);
						if (hook === undefined) {
							const eventName = getEventName(name);
							hook = {
								tap(options, handler) {
									addEvent(eventName, handler);
								},
								tapAsync(options, handler) {
									addEvent(eventName, handler);
								},
								tapPromise(options, handler) {
									addEvent(eventName, handler);
								}
							};
							hooks.set(name, hook);
						}
						return hook;
					}
				})
			};
		};

		this.getEventBindings = function getEventBindings() {
			return events;
		};
	}
}

module.exports = PluginEnvironment;
