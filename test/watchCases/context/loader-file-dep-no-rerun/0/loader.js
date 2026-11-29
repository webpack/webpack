const path = require("path");
const fileDep = path.resolve(__dirname, "tracked.txt");

/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function () {
	this.addDependency(fileDep);
	const callback = this.async();
	this.fs.readFile(fileDep, (err, content) => {
		if (err) return callback(err);
		callback(
			null,
			`module.exports = ${JSON.stringify(String(content).trim())};`
		);
	});
};
