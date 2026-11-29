const path = require("path");
const directory = path.resolve(__dirname, "directory");

/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function () {
	this.addContextDependency(directory);
	const callback = this.async();
	this.fs.readdir(directory, (err, files) => {
		if (err) return callback(err);
		callback(null, `module.exports = ${JSON.stringify(/** @type {string[]} */ (files).sort())};`);
	});
};
