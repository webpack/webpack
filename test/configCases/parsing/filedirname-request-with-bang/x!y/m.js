module.exports = {
	dirname: __dirname,
	dep: require(__dirname + "/dep.js"),
	load: function (name) {
		return require(__dirname + "/" + name + ".js");
	},
	self: require.resolve(__filename) === module.id
};
