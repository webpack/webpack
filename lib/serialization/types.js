/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

/** @import { SerializedObject } from "./ObjectMiddleware.js" */

/** @typedef {undefined | null | number | bigint | string | boolean | Buffer | SerializedObject | (() => ComplexSerializableType[] | Promise<ComplexSerializableType[]>)} ComplexSerializableType */

/** @typedef {undefined | null | number | bigint | string | boolean | Buffer | (() => PrimitiveSerializableType[] | Promise<PrimitiveSerializableType[]>)} PrimitiveSerializableType */

/** @typedef {Buffer | (() => BufferSerializableType[] | Promise<BufferSerializableType[]>)} BufferSerializableType */

module.exports = {};
