function choose(value) {
	return [value ? true : 0, value ? "" : false, value ? 1 : false, value ? true : void 0];
}
console.log([0, "", null, undefined, 2, {}].map(choose));
