"use strict";

module.exports = {
	// The case reads the path out of the code webpack writes, which a minimized run
	// would rewrite.
	unminified: true,
	// The ESM runner has no `__dirname`; the case reads the emitted bundle back.
	moduleScope(scope, options) {
		scope.__dirname = options.output.path;
	}
};
