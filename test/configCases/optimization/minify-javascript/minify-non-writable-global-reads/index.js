function readInfinity() {
	Infinity = 0;
	return Infinity;
}
function readNaN() {
	NaN = 0;
	return NaN;
}
function readUndefined() {
	undefined = 0;
	return undefined;
}
function parameter(Infinity) {
	Infinity = 0;
	return Infinity;
}
function local() {
	var NaN = 1;
	NaN = 0;
	return NaN;
}
it("should preserve reads of non-writable globals after writes", () => {
	expect(readInfinity()).toBe(1 / 0);
	expect(Number.isNaN(readNaN())).toBe(true);
	expect(readUndefined()).toBe(void 0);
});
it("should still fold writes to shadowing bindings", () => {
	expect(parameter(1)).toBe(0);
	expect(local()).toBe(0);
});
