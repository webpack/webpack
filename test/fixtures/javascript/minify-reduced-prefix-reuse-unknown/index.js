var tail = {
	toString: function () {
		console.log("convert");
		return "object";
	}
};
function value() {
	console.log("prefix");
	return tail;
}
if (value() + "!") console.log("then");
console.log(tail);
