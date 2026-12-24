/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import Module from "../module/Module.js" */

/**
 * Modules with an outgoing connection whose activity a plugin changed in place (`setActive`, `addCondition`).
 * Their chunk graph references are compared again in every later build, as the change may not repeat.
 * @type {WeakSet<Module>}
 */
const connectionActivity = new WeakSet();

module.exports = connectionActivity;
