"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "web",
	entry: {
		a: {
			import: "./a.js",
			runtime: "shared",
			baseUri: "https://a.example/app/",
			publicPath: "/a/"
		},
		b: {
			import: "./b.js",
			runtime: "shared",
			baseUri: "https://b.example/app/",
			publicPath: "/b/",
			chunkLoading: false,
			wasmLoading: false
		},
		c: {
			import: "./c.js",
			runtime: "shared",
			baseUri: "https://a.example/app/",
			publicPath: "/a/",
			chunkLoading: "jsonp"
		},
		d: { import: "./d.js", dependOn: "a", publicPath: "/d/" },
		e: { import: "./e.js", runtime: "other" },
		f: { import: "./f.js", runtime: "other", baseUri: "https://f.example/" },
		g: { import: "./g.js", runtime: "other", baseUri: "" }
	},
	output: {
		filename: "[name].js"
	}
};
