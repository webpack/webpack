exports.describe = describe;
exports.describeAlias = describe;
exports.format = (version) => "v" + version;
function describe() {
	return this.format("1.2.3");
}
