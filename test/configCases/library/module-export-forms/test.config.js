"use strict";

const ENTRIES = [
	"forms",
	"alias-default",
	"reexport-default",
	"named-as-default",
	"anonymous-function",
	"anonymous-class",
	"expression"
];

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle(i) {
		const suffix = i === 0 ? "" : "-no-concat";
		return ENTRIES.map((name) => `./${name}${suffix}.mjs`);
	}
};
