it("should keep a defined `{ __proto__ }` shorthand an own property", () => {
	const object = { __proto__ };
	expect(Object.keys(object)).toEqual(["__proto__"]);
	expect(Object.getPrototypeOf(object)).toBe(Object.prototype);
	expect(Object.getOwnPropertyDescriptor(object, "__proto__").value).toEqual({
		defined: true
	});
});
