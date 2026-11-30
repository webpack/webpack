module.exports = {
	dirname: __dirname,
	dep: require(__dirname + "/dep.js"),
	load: function (name) {
		return require(__dirname + "/" + name + ".js");
	},
	self: require.resolve(__filename) === module.id,
	context: require.context(__dirname, false, /dep\.js$/),
	ensure: function (callback) {
		require.ensure([__dirname + "/dep.js"], function (require) {
			callback(require(__dirname + "/dep.js"));
		});
	},
	lazy: function () {
		return import(__dirname + "/dep.js");
	},
	dirnameTail: __dirname.slice(-3) === "x!y" ? "x!y" : "escaped",
	filenameTail: __filename.slice(-8) === "x!y/m.js" ? "x!y/m.js" : "escaped"
};
