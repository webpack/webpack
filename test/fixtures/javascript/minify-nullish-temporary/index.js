function pick(source) {
	var _a;
	return (_a = source.value) !== null && _a !== void 0 ? _a : "none";
}
console.log(pick({ value: 0 }), pick({ value: null }), pick({}));
