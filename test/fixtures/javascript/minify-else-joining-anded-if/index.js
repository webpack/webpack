function speciesConstructor(original, species) {
	var Constructor;
	if (Array.isArray(original)) {
		Constructor = original.constructor;
		if (
			typeof Constructor == "function" &&
			(Constructor === Array || Array.isArray(Constructor.prototype))
		)
			Constructor = undefined;
		else if (typeof Constructor == "object" && Constructor) {
			Constructor = Constructor[species];
			if (Constructor === null) Constructor = undefined;
		}
	}
	return Constructor === undefined ? Array : Constructor;
}
function keepsOrTest(a, b, c, d) {
	var value = 1;
	if (a) value = 2;
	else if (b || d) {
		if (c) value = 2;
	}
	return value;
}
console.log(
	speciesConstructor([], "s") === Array,
	speciesConstructor({}, "s") === Array,
	keepsOrTest(0, 0, 1, 1),
	keepsOrTest(0, 1, 0, 0)
);
