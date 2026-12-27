// Sloppy, a block function also writes the top-level binding of its name.
function cjsBlock() {
	return "first";
}
{
	function cjsBlock() {
		return this && this.cjsBlock ? "receiver" : "bare";
	}
}
exports.cjsBlock = cjsBlock;

// The declaration read last supplies the binding, a function reading `this`.
function cjsRedeclared() {
	return "first";
}
// eslint-disable-next-line no-redeclare
function cjsRedeclared() {
	return this && this.cjsRedeclared ? "receiver" : "bare";
}
exports.cjsRedeclared = cjsRedeclared;
