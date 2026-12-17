"use strict";

// Above the invariant runtime budget; the printer unit test runs both programs.
exports.source = () => `function spread() {
	console.log(arguments.length);
}
try {
	spread(...[${",".repeat(70000)}]);
} catch (error) {
	console.log(error.name);
}
`;
