Object.defineProperty(globalThis, "ready", {
	get() {
		console.log("test");
		return true;
	}
});
Object.defineProperty(globalThis, "available", {
	get() {
		console.log("branch");
		return true;
	}
});
(function () {
	if (!globalThis.ready) return;
	if (globalThis.available) function unused() {}
})();

function keep(condition) {
	if (condition) function existing() {}
	console.log(typeof existing);
}
keep(false);
keep(true);
