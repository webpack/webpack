/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the runtime asks of the classes strict files declare. A program without
 * strict files has none, so nothing calls these; beside strict files,
 * `boundary.js` puts functions `crossings.js` writes in their place.
 */

/** @import { i32, i64 } from "../ironclad.d.ts" */

const { trap } = require("../memory");

/**
 * @param {i32} _kind a class's number
 * @param {i32} _address an instance of it, whose handle is gone
 * @returns {void}
 */
function dropInstance(_kind, _address) {
	trap();
}

/**
 * @param {i32} _field a field's number
 * @param {i32} _address the instance it is read of
 * @param {i32} _record what `instances.js` keeps of that one
 * @returns {i64} the field's value, `UNREADABLE` of `objects.js` for one that does not cross
 */
function readInstance(_field, _address, _record) {
	trap();
	return BigInt(0);
}

module.exports = { dropInstance, readInstance };
