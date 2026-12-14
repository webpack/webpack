"use strict";

// This harness launches Node's test runner CLI and uses modern package APIs.
module.exports = () =>
	!process.versions.bun &&
	!process.versions.deno &&
	Number(process.versions.node.split(".", 1)[0]) >= 20;
