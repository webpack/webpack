"use strict";

module.exports = {
	evaluateScriptOnAttached: true,
	moduleScope(scope) {
		scope.customGlobal = scope.self || global;
	}
};
