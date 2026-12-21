var tail = {
	toString: function () {
		console.log("convert");
		return "object";
	}
};
function value() {
	console.log("prefix");
	return "known";
}
if (value() + "!") console.log("then");
console.log(tail);
