"use strict";

// Deno's CPU profiler can read a null pointer when it starts recording, which
// ends the whole process with SIGSEGV (2.9.6 to 2.9.10, without webpack too).
// TODO Deno: run these cases again once a release starts it safely.
module.exports = function supportsCpuProfiler() {
	return !process.versions.deno;
};
