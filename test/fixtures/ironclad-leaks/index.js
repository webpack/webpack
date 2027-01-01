"use strict";

/** @typedef {{ line: number }} Entry */

/** @type {Entry[]} */
const kept = [];
/** @type {Map<string, Entry>} */
const cache = new Map();
/** @type {(() => void)[]} */
const hooks = [];

class Settings {
	get table() {
		return [1, 2];
	}
}

// What each run adds stays: the array and the closure both leak.
const leak = () => {
	kept.push({ line: 1 });
	hooks.push(() => {});
};

// Made by the first run and read by every later one, so it is no leak.
const once = () => {
	let entry = cache.get("table");
	if (entry === undefined) {
		entry = { line: new Settings().table.length };
		cache.set("table", entry);
	}
	return entry;
};

module.exports.run = () => {
	if (!process.env.IRONCLAD_NO_LEAK) leak();
	return [once(), { matched: /a/.test("a") }].length;
};
