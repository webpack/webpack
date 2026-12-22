const describeVersion = function () {
	return (() => this.format("1.2.3"))();
};
module.exports = {
	describe: describeVersion,
	format: (version) => "v" + version
};
