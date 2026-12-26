// A parameter printing as the name passed for it is mapped under its own name,
// the one the source holds there, also where that name was passed on again.
function outer(value, other) {
	const wrap = (item) => ({ item, twice: [item, item] });
	const pass = (inner) => wrap(inner);
	return [
		(function (key) {
			return { a: key, b: key };
		})(value),
		pass(other)
	];
}
console.log(JSON.stringify(outer(1, 2)), JSON.stringify(outer(3, 4)));
