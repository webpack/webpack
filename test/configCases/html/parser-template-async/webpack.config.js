"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	module: {
		parser: {
			html: {
				template: (source, { resource, addDependency }) =>
					// Settle a tick later so the build really waits on the promise.
					new Promise((resolve) => {
						setTimeout(() => {
							addDependency(resource);
							resolve(
								source
									.replace(/\{\{title\}\}/g, "Hello async")
									.replace(/\{\{image\}\}/g, "./image.png")
							);
						}, 1);
					})
			}
		}
	},
	experiments: {
		html: true
	}
};
