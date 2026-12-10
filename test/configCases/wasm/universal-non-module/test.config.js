"use strict";

module.exports = {
	noTests: true,
	ecmaConformanceExpected: [
		// The warning's point: the runtime keeps its `import.meta.url` base, which
		// only parses when the output is loaded as an ES module.
		/AsyncWasm(Loading|Compile)RuntimeModule: does not parse at all/
	]
};
