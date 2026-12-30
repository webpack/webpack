if (globalThis.hasThrownOnce === undefined) {
	globalThis.hasThrownOnce = true;
	throw new Error("first");
}
module.exports = "second";
