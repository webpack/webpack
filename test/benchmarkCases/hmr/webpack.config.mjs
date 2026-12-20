/** @import Webpack, { WebpackPluginInstance, Configuration } from "../../.." */

/** @type {Configuration} */
export default {
	entry: "./index",
	target: "web"
};

/**
 * @param {typeof Webpack} webpack the baseline's webpack
 * @returns {WebpackPluginInstance[]} plugins
 */
export function createPlugins(webpack) {
	return [new webpack.HotModuleReplacementPlugin()];
}
