"use strict";

const PluginEnvironment = require("./PluginEnvironment");

/** @import { EnvironmentStub, Handler } from "./PluginEnvironment.js" */

/** @typedef {{ apply: (env: EnvironmentStub) => void }} PluginInstance */
/** @typedef {{ plugin?: PluginInstance, pluginEnvironment?: InstanceType<typeof PluginEnvironment> }} TestContext */

/**
 * @template {unknown[]} A
 * @this {TestContext | typeof globalThis}
 * @param {new (...args: A) => PluginInstance} Plugin plugin constructor
 * @param {A} args constructor arguments
 * @returns {{ name: string, handler: Handler }[]} recorded event bindings
 */
module.exports = function applyPluginWithOptions(Plugin, ...args) {
	const plugin = new Plugin(...args);
	const pluginEnvironment = new PluginEnvironment();
	plugin.apply(pluginEnvironment.getEnvironmentStub());

	/** @type {TestContext} */
	const env = this === global ? {} : /** @type {TestContext} */ (this);
	env.plugin = plugin;
	env.pluginEnvironment = pluginEnvironment;

	return pluginEnvironment.getEventBindings();
};
