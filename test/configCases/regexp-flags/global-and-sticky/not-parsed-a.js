// Parsing this module would fail on the missing request.
function unused() {
	require("./does-not-exist");
}
module.exports = "not parsed";
