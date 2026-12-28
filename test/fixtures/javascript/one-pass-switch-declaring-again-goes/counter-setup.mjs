globalThis.bad = 0;
globalThis.b = 3;
globalThis.contextValue = 1;
globalThis.noncallable = 0;
globalThis.handler = function (value) {
	console.log("handed", value.name, value.toString());
	return value();
};
