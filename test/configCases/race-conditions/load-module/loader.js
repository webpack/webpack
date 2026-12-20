/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	const callback = this.async();
	let finished = false;
	const timeout = setTimeout(() => {
		if (finished) return;
		finished = true;
		callback(new Error("loadModule is hanging"));
	}, 2000);
	this.loadModule("./module.js", (err, result) => {
		if (err) return callback(err);
		if (finished) return;
		finished = true;
		clearTimeout(timeout);
		callback(null, `module.exports = ${JSON.stringify(result)};`);
	});
};
