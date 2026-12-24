"use strict";

const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function namesLoader() {
	const callback = this.async();
	const file = path.resolve(this.context, "names.txt");
	this.addDependency(file);
	this.fs.readFile(file, (error, content) => {
		if (error) return callback(error);
		const names = String(content).trim().split(/\s+/);
		callback(
			null,
			`import { ${names.join(", ")} } from "./barrel";\nexport const used = [${names.join(", ")}];\n`
		);
	});
};
