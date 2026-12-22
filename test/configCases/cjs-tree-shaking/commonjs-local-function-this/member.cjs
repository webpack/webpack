function describe() {
	return this.format("1.2.3");
}
function format(version) {
	return "v" + version;
}
module.exports = { describe, format };
