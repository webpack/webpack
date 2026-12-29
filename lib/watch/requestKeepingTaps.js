/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import Module from "../module/Module.js" */

/**
 * Webpack's own `stillValidModule` callbacks that never change a module, so what it requests, how it resolves and what it hashes stay.
 * A watch rebuild skips re-checking kept modules, and reuses their hashes, when every tap is one of them.
 * @type {WeakSet<(module: Module) => void>}
 */
const requestKeepingTaps = new WeakSet();

module.exports = requestKeepingTaps;
