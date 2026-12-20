const path = require("path");
const directory = path.resolve(__dirname, "dir-b");

/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function () {
	this.addContextDependency(directory);
	const callback = this.async();
	this.fs.readdir(directory, (err, files) => {
		if (err) return callback(err);
		callback(null, `module.exports = ${JSON.stringify(/** @type {string[]} */ (files).sort())};`);
	});
};
