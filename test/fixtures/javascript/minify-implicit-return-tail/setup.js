var reads = { a: first, b: 11, c: second, d: 22 };
Object.keys(reads).forEach(function (name) {
	Object.defineProperty(globalThis, name, {
		get: function () {
			console.log(name);
			return reads[name];
		}
	});
});
function e() {
	console.log("e");
	return {
		valueOf: function () {
			throw new Error("converted");
		}
	};
}
