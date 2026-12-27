function empty(flag) {
	return flag ? void 5 : void 0;
}
function nested(value) {
	function empty(inner) {
		return inner + value;
	}
	return empty;
}
globalThis.savedNested = nested;
console.log(empty(0), empty(1), nested(2)(3));
