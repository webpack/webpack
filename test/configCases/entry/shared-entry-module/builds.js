"use strict";

/** @import { Entry } from "../../../../" */

/**
 * @typedef {object} Build
 * @property {string} name name of the build, the directory it is emitted to
 * @property {"node" | "async-node" | "web" | "esm"} format where the output runs
 * @property {Entry} entry entries
 * @property {string[]} load entries to load, in order
 * @property {string[]} log what the entries log
 * @property {string=} library type of the library
 * @property {"single"=} runtimeChunk `optimization.runtimeChunk`
 * @property {boolean=} split move the shared module to a chunk of its own
 * @property {Record<string, string[]>=} exports exported names of each entry
 * @property {string[]=} live entries whose `value` has to follow `increment()`
 */

/** @type {Omit<Build, "format">[]} */
const applications = [
	{
		name: "child-entry-used-by-parent",
		entry: {
			parent: "./user.js",
			child: { import: "./leaf.js", dependOn: "parent" }
		},
		load: ["parent", "child"],
		log: ["leaf", "user 1"]
	},
	{
		name: "parent-entry-used-by-child",
		entry: {
			parent: "./leaf.js",
			child: { import: "./user.js", dependOn: "parent" }
		},
		load: ["parent", "child"],
		log: ["leaf", "user 1"]
	},
	{
		name: "same-entry",
		entry: {
			parent: "./leaf.js",
			child: { import: "./leaf.js", dependOn: "parent" }
		},
		load: ["parent", "child"],
		log: ["leaf"]
	},
	{
		name: "siblings",
		entry: {
			parent: "./other.js",
			first: { import: "./leaf.js", dependOn: "parent" },
			second: { import: "./side-effect.js", dependOn: "parent" }
		},
		load: ["parent", "first", "second"],
		log: ["other", "leaf", "side-effect"]
	},
	{
		name: "single-runtime",
		entry: { first: "./leaf.js", second: "./user.js" },
		runtimeChunk: "single",
		load: ["first", "second"],
		log: ["leaf", "user 1"]
	},
	{
		name: "split",
		entry: { first: "./leaf.js", second: "./user.js" },
		runtimeChunk: "single",
		split: true,
		load: ["first", "second"],
		log: ["leaf", "user 1"]
	},
	{
		name: "this-as-exports",
		entry: { main: ["./this.js", "./other.js"] },
		load: ["main"],
		log: ["this legacy", "other"]
	},
	{
		name: "repeated-import",
		entry: { main: ["./leaf.js", "./other.js", "./leaf.js?again", "./leaf"] },
		load: ["main"],
		log: ["leaf", "other", "leaf"]
	}
];

const leafExports = ["increment", "value"];

/** @type {Omit<Build, "format">[]} */
const libraries = [
	{
		name: "library-same-entry",
		entry: {
			parent: "./leaf.js",
			child: { import: "./leaf.js", dependOn: "parent" }
		},
		load: ["parent", "child"],
		log: ["leaf"],
		exports: { parent: leafExports, child: leafExports },
		live: ["parent", "child"]
	},
	{
		name: "library-parent-entry-used-by-child",
		entry: {
			parent: "./leaf.js",
			child: { import: "./user.js", dependOn: "parent" }
		},
		load: ["parent", "child"],
		log: ["leaf", "user 1"],
		exports: { parent: leafExports, child: ["increment", "own", "value"] },
		live: ["parent", "child"]
	},
	{
		name: "library-single-runtime",
		entry: { first: "./leaf.js", second: "./user.js" },
		runtimeChunk: "single",
		load: ["first", "second"],
		log: ["leaf", "user 1"],
		exports: { first: leafExports, second: ["increment", "own", "value"] },
		live: ["first", "second"]
	},
	{
		name: "library-lazy",
		entry: {
			parent: "./lazy.js",
			child: { import: "./leaf.js", dependOn: "parent" }
		},
		load: ["parent", "child"],
		log: ["lazy-user", "leaf"],
		exports: { parent: ["load"], child: leafExports },
		live: ["child"]
	},
	{
		name: "library-repeated-import",
		entry: { main: ["./leaf.js", "./other.js", "./leaf"] },
		load: ["main"],
		log: ["leaf", "other"],
		exports: { main: ["other"] }
	}
];

// Node.js loads ES modules unflagged from 12.17 on.
const [major] = process.versions.node.split(".").map(Number);
/** @type {Build[]} */
const builds = [];
for (const application of applications) {
	for (const format of /** @type {Build["format"][]} */ ([
		"node",
		"async-node",
		"web",
		"esm"
	])) {
		if (format === "esm" && major < 14) continue;
		builds.push({ ...application, format });
	}
}
for (const library of libraries) {
	if (major >= 14) {
		builds.push({ ...library, format: "esm", library: "module" });
	}
	for (const type of ["commonjs", "commonjs2", "commonjs-static", "umd"]) {
		builds.push({ ...library, format: "node", library: type });
	}
}

for (const build of builds) {
	build.name = [build.name, build.format, build.library]
		.filter(Boolean)
		.join("-");
}

module.exports = builds;
