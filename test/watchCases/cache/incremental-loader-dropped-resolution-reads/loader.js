"use strict";

const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function importLoader(source) {
	const callback = this.async();
	const file = path.resolve(this.context, "b.js");
	// `a.js` imports `./b` while `b.js` says so: editing `b.js` rebuilds `a.js`
	this.addDependency(file);
	this.fs.readFile(file, (error, content) => {
		if (error) return callback(error);
		const imports = String(content).includes("// imported");
		callback(null, imports ? `import "./b";\n${source}` : source);
	});
};
