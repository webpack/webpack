/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `String`, `Number` and `Boolean`.
 */

const { defineGlobal } = require("./define");

runtime.STRING_PROTOTYPE(runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0));
runtime.NUMBER_PROTOTYPE(runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0));
runtime.BOOLEAN_PROTOTYPE(runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0));
runtime.BIGINT_PROTOTYPE(runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0));

defineGlobal("globalThis", runtime.GLOBAL_OBJECT());
