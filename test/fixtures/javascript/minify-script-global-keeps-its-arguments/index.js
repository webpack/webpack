// Another script, or a getter here, may set a global function to one that
// reads every argument.
function plus(flag, other) {
	return flag ? 1 : 2;
}
Object.defineProperty(console, "print", {
	get() {
		globalThis.plus = function () {
			return arguments.length;
		};
		return console.log;
	}
});
console.log(plus(1, 2));
console.print(globalThis.plus(1, 2), plus(1, 2));
