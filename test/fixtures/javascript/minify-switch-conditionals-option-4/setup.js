Object.defineProperty(globalThis, "foo", {
	get: function () {
		console.log("foo");
		if (throws) throw new Error("foo");
		return matches ? "bar" : "other";
	}
});
Object.defineProperty(globalThis, "bar", {
	get: function () {
		console.log("bar");
		if (throws) throw new Error("bar");
		return function () {
			console.log("called bar");
		};
	}
});
function other() {
	console.log("other");
}
