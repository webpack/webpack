var reads = 0;
Object.defineProperty(globalThis, "bar", {
	get: function () {
		console.log("bar");
		if (throws) throw new Error("bar");
		if (reads++ === 0 && matches) return 1;
		return function () {
			console.log("called bar");
		};
	}
});
function other() {
	console.log("other");
}
