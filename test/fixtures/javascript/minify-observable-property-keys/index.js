globalThis.key = {
	toString() {
		console.log("key conversion");
		return "field";
	}
};
[] [globalThis.key];
(class {
	[globalThis.key]() {}
});
console.log("done");
