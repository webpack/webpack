globalThis.fn = function () {
	console.log("unexpected fn");
};
globalThis.x = Symbol("x");
globalThis.y = "Y";
