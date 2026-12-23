Object.defineProperty(globalThis, "BigInt", {
	get: function () {
		throw new Error("BigInt global read");
	}
});
