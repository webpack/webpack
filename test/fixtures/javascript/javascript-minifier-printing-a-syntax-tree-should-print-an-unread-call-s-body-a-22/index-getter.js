Object.defineProperty(Array.prototype, "1", {
	configurable: true,
	get() {
		console.log("index getter");
		return 7;
	}
});
function values(p) {
	var a = p + 0,
		b = p + 10;
	return [a, , b].join();
}
console.log(values(1));
