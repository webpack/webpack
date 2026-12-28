"use strict";

module.exports = {
	// The case reads the chunk names webpack bakes into the runtime.
	unminified: true,
	// A rebuild ships the hot updates this case reads, which a build with no history
	// before it emits none of.
	skipFreshCompilation:
		"hot updates exist only for a rebuild, so no independent compilation emits them"
};
