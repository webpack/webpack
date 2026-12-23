/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import Module from "../module/Module.js" */

/**
 * Webpack's own `stillValidModule` callbacks that never change what a module requests or how it resolves.
 * A watch rebuild reusing the module graph skips re-checking kept modules when every tap is one of them.
 * @type {WeakSet<(module: Module) => void>}
 */
const requestKeepingTaps = new WeakSet();

module.exports = requestKeepingTaps;
