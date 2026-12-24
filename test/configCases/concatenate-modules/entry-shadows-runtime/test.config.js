"use strict";

module.exports = {
	// reads the IIFE comment and the names of classes
	unminified: true,
	evaluateScriptOnAttached: true,
	moduleScope(scope) {
		scope.customGlobal = scope.self || global;
	}
};
