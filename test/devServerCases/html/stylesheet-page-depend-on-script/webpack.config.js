"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	entry: {
		client: "./client.js",
		index: { import: "./index.html", dependOn: "client" }
	},
	experiments: { html: true, css: true }
};
