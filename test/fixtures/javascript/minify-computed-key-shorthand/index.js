function computedDefaults(source) {
	const { ["first"]: first = 1 } = source;
	return first;
}
console.log(computedDefaults({}));
