const fs = require("fs");
const path = require("path");

/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function () {
	const pointer = path.resolve(__dirname, "pointer.txt");
	this.addDependency(pointer);
	const target = path.resolve(
		__dirname,
		fs.readFileSync(pointer, "utf8").trim()
	);
	this.addDependency(target);
	return `module.exports = ${JSON.stringify(fs.readFileSync(target, "utf8").trim())};`;
};
