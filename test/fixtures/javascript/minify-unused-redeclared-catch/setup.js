var output = console;
var reads = 0;
Object.defineProperty(globalThis, "console", {
	get: function () {
		output.log("console");
		if (++reads === 1 && throws) throw new Error("caught");
		return output;
	}
});
function x() {
	output.log("x");
	return {
		valueOf: function () {
			output.log("convert");
			return 3;
		}
	};
}
