"use strict";

module.exports = {
	ecmaConformanceExpected: [
		// The worker options select module parsing regardless of output.module.
		/AsyncWasmLoadingRuntimeModule: does not parse at all: Cannot use 'import\.meta' outside a module/
	]
};
