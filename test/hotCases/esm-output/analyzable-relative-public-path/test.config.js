"use strict";

module.exports = {
	// The case reads the specifiers webpack writes, which a minimized run would rewrite.
	unminified: true,
	// The ESM runner has no `__dirname`; the case reads the emitted updates back.
	moduleScope(scope, options) {
		scope.__dirname = options.output.path;
	}
};
