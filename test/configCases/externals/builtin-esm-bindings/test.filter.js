"use strict";

const supportsProcessGetBuiltinModule = require("../../../helpers/supportsProcessGetBuiltinModule");

// The child process tests Node's native ESM binding synchronization.
module.exports = () =>
	!process.versions.bun &&
	!process.versions.deno &&
	supportsProcessGetBuiltinModule();
