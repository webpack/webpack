"use strict";

/** @type {import("webpack").LoaderDefinition} */
module.exports = function loader() {
	const callback = this.async();
	this.loadModule("./value.js", (error, source) => {
		if (error) return callback(error);
		const [, name] = `${source}`.split("`");
		callback(null, `export default ${JSON.stringify(name.split(" ")[0])};`);
	});
};
