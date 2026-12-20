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

console.log(
	deepTemporary({ inner: { value: 0 } }),
	deepTemporary({}),
	assignTemporary({ given: 0 }),
	assignTemporary({})
);
