"use strict";

// Tables built from other tables, as the HTML parser's `TEMPLATE_START_TAG_MODES`:
// folded when the program compiles, as Rust's `build.rs` writes a table.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const NAMES = Object.assign(Object.create(null), {
	caption: "IN_TABLE",
	tr: "IN_ROW",
	td: "IN_CELL"
});

/** @type {Record<string, number>} */
const MODE_BY_NAME = { IN_TABLE: 9, IN_ROW: 14, IN_CELL: 15 };

const MODES = new Map(
	Object.entries(NAMES).map(([tag, name]) => {
		const mode = MODE_BY_NAME[name];
		if (mode === undefined) throw new Error(`Unknown insertion mode ${name}`);
		return [tag, mode];
	})
);

const TAGS = new Set(Object.keys(NAMES));

const HALVES = new Map(
	Object.keys(MODE_BY_NAME).map((name) => [name, MODE_BY_NAME[name] / 2])
);

const LONG = new Map(Object.keys(NAMES).map((tag) => [tag, tag.length > 2]));

const LABELS = new Map(
	Object.keys(NAMES).map((tag) => [tag, NAMES[tag].toLowerCase()])
);

const BY_MODE = new Map(
	Object.keys(MODE_BY_NAME).map((name) => [MODE_BY_NAME[name], name])
);

/**
 * @param {string} tag a tag
 * @returns {string} what each folded table holds for it
 */
function folded(tag) {
	const mode = MODES.get(tag) || 0;
	const half = HALVES.get("IN_ROW") || 0;
	const label = LABELS.get(tag) || "none";
	const named = BY_MODE.get(mode) || "none";
	return `${mode},${TAGS.has(tag)},${half},${LONG.get(tag) === true},${label},${named}`;
}

module.exports = { folded };
