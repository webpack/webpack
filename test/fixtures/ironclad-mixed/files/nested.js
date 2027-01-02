/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Borrowed, i32, Mutable } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {{ log: (text: string) => void, level: i32 }} Sink */
/** @typedef {{ name: string, sink: Sink, other?: Sink }} Settings */

/**
 * @param {Borrowed<Settings>} settings options in options
 * @returns {i32} their levels' sum
 */
const readAll = (settings) => {
	const { sink } = settings;
	sink.log(`${settings.name}:${sink.level}`);
	let sum = sink.level;
	if (settings.other !== undefined) {
		settings.other.log("other");
		sum += settings.other.level;
	}
	return sum;
};

/**
 * @param {i32} level a level
 * @returns {Settings} options of strict code
 */
const settingsOf = (level) => ({
	name: "strict",
	sink: {
		log: (text) => {
			if (text.length > level) throw new RangeError(text);
		},
		level
	}
});



/**
 * @typedef {object} RunOptions
 * @property {((text: string) => void)=} report told of each
 * @property {Sink=} sink where texts go
 * @property {{ first: i32, last: i32 }=} range what is read
 */

/* eslint-disable prefer-destructuring -- a strict file reads one member at a time of an options object */
/**
 * @param {string} text a text
 * @param {RunOptions=} options how to read it
 * @returns {i32} a sum
 */
function runWith(text, options = {}) {
	let sum = text.length;
	const range = options.range;
	if (range !== undefined) sum += range.first + range.last;
	if (options.report !== undefined) options.report(text);
	const sink = options.sink;
	if (sink !== undefined) {
		sink.log(text);
		sum += sink.level;
	}
	return sum;
}
/* eslint-enable prefer-destructuring */

module.exports = { readAll, runWith, settingsOf };
