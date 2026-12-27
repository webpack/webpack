function compare(value) {
	return [
		value?.() === null,
		null === value?.(),
		value?.() !== null,
		null !== value?.(),
		value?.() == null,
		null == value?.(),
		value?.() != null,
		null != value?.()
	];
}
console.log(compare(null).join(","), compare(undefined).join(","));
console.log(
	compare(function () {
		return null;
	}).join(",")
);
console.log(
	compare(function () {
		return 3;
	}).join(",")
);
console.log(null === void 0, null !== void 0, null == void 0, null != void 0);
console.log(void 1 === null, void "value" === null, null === void -0);
