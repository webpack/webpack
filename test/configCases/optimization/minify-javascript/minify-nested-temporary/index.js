function deepTemporary(source) {
	var _a, _b;
	return (_b =
		(_a = source.inner) === null || _a === void 0 ? void 0 : _a.value) !==
		null && _b !== void 0
		? _b
		: "none";
}

function assignTemporary(target) {
	var _a;
	target.value =
		(_a = target.given) !== null && _a !== void 0 ? _a : "default";
	return target.value;
}

it("should take a nested optional value unless nullish", () => {
	expect(deepTemporary({ inner: { value: 0 } })).toBe(0);
	expect(deepTemporary({ inner: {} })).toBe("none");
	expect(deepTemporary({})).toBe("none");
});

it("should assign a value a temporary held unless nullish", () => {
	expect(assignTemporary({ given: 0 })).toBe(0);
	expect(assignTemporary({})).toBe("default");
});
