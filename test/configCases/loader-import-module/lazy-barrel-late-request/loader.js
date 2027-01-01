"use strict";

/** @type {import("webpack").LoaderDefinition} */
module.exports = function loader() {
	const callback = this.async();
	this.importModule("./run.js", {}, (error, exports) => {
		if (error) return callback(error);
		const { default: value } =
			/** @type {{ default: string }} */
			(exports);
		callback(null, `export default ${JSON.stringify(value)};`);
	});
};
