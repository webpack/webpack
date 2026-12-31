"use strict";

const { findDirectiveFiles, getSourceDirectories } = require("./directives");

/**
 * Replaces a file with a map of all files that have a directive. Unlike `require.context`
 * it looks at their content, so they can be anywhere in the project.
 */
module.exports = function directiveLoader() {
	const { directive, lazy } = this.getOptions();
	for (const directory of getSourceDirectories(this.rootContext)) {
		this.addContextDependency(directory);
	}
	const entries = [...findDirectiveFiles(this.rootContext, directive)].map(([key, file]) => {
		const request = JSON.stringify(this.utils.contextify(this.context, file));
		return `${JSON.stringify(key)}: ${
			lazy
				? `() => import(${request})`
				: `{ id: require.resolve(${request}), load: () => require(${request}) }`
		}`;
	});
	return `module.exports = {\n${entries.join(",\n")}\n};`;
};
