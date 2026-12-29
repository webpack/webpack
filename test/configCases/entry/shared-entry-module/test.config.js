"use strict";

module.exports = {
	findBundle(_index, options) {
		const extension = options.output.module ? "mjs" : "js";
		const names = options.name.startsWith("depend-on-ancestor")
			? ["base", "middle", "main"]
			: options.name.startsWith("split")
				? ["main"]
				: ["base", "main"];

		return names.map((name) => `./${options.name}/${name}.${extension}`);
	}
};
