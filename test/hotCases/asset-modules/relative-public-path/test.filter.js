"use strict";

// The case checks that each url names a file on disk.
module.exports = (config) =>
	config.target === "node" || config.target === "async-node";
