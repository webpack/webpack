Object.defineProperty(Array.prototype, "join", {
	configurable: true,
	get() {
		console.log("join getter");
		return function () {
			return "getter answer";
		};
	}
});
function values(p) {
	var a = p + 0,
		b = p + 10;
	return [a, a, b, b].join();
}
console.log(values(1));
