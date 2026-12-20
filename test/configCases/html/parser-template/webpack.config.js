"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	module: {
		parser: {
			html: {
				template: (
					source,
					{
						module,
						resource,
						addDependency,
						addContextDependency,
						addMissingDependency,
						addBuildDependency,
						emitWarning,
						emitError
					}
				) => {
					if (typeof resource !== "string" || !module) {
						throw new Error("Expected module and resource in the context");
					}
					if (
						typeof addDependency !== "function" ||
						typeof addContextDependency !== "function" ||
						typeof addMissingDependency !== "function" ||
						typeof addBuildDependency !== "function" ||
						typeof emitWarning !== "function" ||
						typeof emitError !== "function"
					) {
						throw new Error("Incomplete html template context");
					}
					// Exercise the dependency helpers (harmless paths).
					addDependency(resource);
					addContextDependency(require("path").dirname(resource));
					addBuildDependency(resource);
					emitWarning("template warning");
					emitError("template error");
					return source
						.replace(/\{\{title\}\}/g, "Hello world")
						.replace(/\{\{image\}\}/g, "./image.png");
				}
			}
		}
	},
	experiments: {
		html: true
	}
};
