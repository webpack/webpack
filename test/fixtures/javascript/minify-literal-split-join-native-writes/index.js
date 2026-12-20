String.prototype.split = function () {
	console.log("custom split");
	return ["patched"];
};
console.log("a_b".split("_").join("-"));
Object.defineProperty(Array.prototype, "join", {
	get() {
		console.log("get join");
		return function () {
			return "patched join";
		};
	},
	configurable: true
});
console.log("a_b".split("_").join("-"));
