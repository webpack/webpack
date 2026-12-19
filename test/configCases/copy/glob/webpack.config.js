"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		copy: [
			{ from: "assets/**/*.txt", to: "all" },
			{ from: "assets/.hidden/*.txt", to: "explicit-dot" },
			{
				from: path.resolve(__dirname, "assets/keep.txt"),
				filename: "absolute.txt"
			},
			{
				from: [path.resolve(__dirname, "assets"), "sub", "..", "*.txt"].join(
					"/"
				),
				to: "dots"
			},
			{ from: path.resolve(__dirname, "assets/sub"), to: "absolute-dir" },
			// `**` may match no directory, so `..` climbs above `assets/sub`
			{ from: "assets/sub/**/../.hidden/*.txt", to: "parent" },
			// as `fs.globSync`, `**` before a last `..` climbs only out of a
			// directory it can enter, which `sub` does not hold
			{ from: "assets/sub/**/../*.txt", to: "parent-file" },
			// `**/..` reaches only a directory holding one, as a walk of the disk does
			{ from: "assets/**/../*.txt", to: "parent-walk" },
			{
				// `deep` counts from the directory the `..` climbs to
				from: "assets/**/../*.txt",
				globOptions: { deep: 2 },
				to: "parent-deep"
			},
			{
				from: "assets/**/../*.txt",
				globOptions: { ignore: ["assets/.hidden"] },
				to: "parent-ignore"
			},
			// the `..` alternative names a directory, which copies nothing
			{ from: "assets/{**/../*.txt,..}", to: "parent-brace" },
			// 2,048 alternatives are more than are expanded, so nothing is copied
			{
				from: `assets/sub/**/../${"{a,b}".repeat(11)}.txt`,
				to: "parent-too-many"
			},
			{
				// `*/..` steps back into `assets`, so this names `assets/keep.txt`
				from: "assets/**/*.txt",
				globOptions: { ignore: ["assets/*/../keep.txt"] },
				to: "ignore-parent"
			},
			{
				// a `\` in an absolute pattern separates, as `path.join` writes it
				from: [path.resolve(__dirname, "assets"), "*.txt"].join("\\"),
				to: "backslash"
			},
			{
				from: "assets/*.txt",
				globOptions: { caseSensitive: false },
				to: "insensitive"
			},
			{
				from: "assets/**/*.txt",
				globOptions: { dot: false },
				to: "no-dot"
			},
			{
				from: "assets/**/*.txt",
				globOptions: { deep: 1 },
				to: "shallow"
			},
			{
				from: "assets/**/*.txt",
				globOptions: { ignore: ["**/sub/**"] },
				to: "no-sub"
			},
			{
				// a glob naming the directory itself skips everything below it
				from: "assets/**/*.txt",
				globOptions: { ignore: ["assets/.hidden"] },
				to: "no-hidden"
			},
			{
				// `lstat` finds no path named like the glob, so it is no link either
				from: "assets/*.txt",
				globOptions: { followSymlinks: false },
				to: "glob-no-follow"
			}
		]
	}
};
