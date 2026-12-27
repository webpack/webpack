globalThis.unknown = 3;
globalThis.observe = function (value) {
	console.log("observe", typeof value, Object.is(value, -0) ? "-0" : String(value));
};
