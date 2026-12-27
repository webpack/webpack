!(function first() {
	console.log("start");
	console.log("first");
})();
!(function second(...rest) {
	rest.push(2);
	console.log(rest.join());
})();
globalThis.usedTruth = function (fn) {
	return !fn();
};
