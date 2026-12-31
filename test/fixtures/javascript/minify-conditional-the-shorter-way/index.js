// A conditional tests the shorter of a test and its negation, and equality
// the way most of the program writes it.
const pick = (a, b, c, d) => [
	!a || !b ? c : d,
	a && !b ? c : d,
	!a && !b && (!c || !d) ? 1 : 2,
	typeof a === "undefined" || !b ? 1 : 2,
	!a || !(b in c) || !d ? 1 : 2
];
for (const args of [[1, 2, 3, 4], [0, 0, 0, 0], ["a", 0, { a: 1 }, 3], [undefined, 1, {}, 2]]) {
	try {
		console.log(pick(...args).join());
	} catch (error) {
		console.log(error.name);
	}
}
const kinds = (value) => [
	value === undefined ? "none" : "some",
	value === null ? "null" : "set",
	value === 1 ? "one" : "more",
	value !== 2 ? "other" : "two"
];
console.log(kinds().join(), kinds(null).join(), kinds(1).join(), kinds(2).join());
const guards = (list, state) => {
	if (list.length > 1) state.a = 1;
	if (list.length > 2) state.b = 2;
	if (list.length > 3) state.c = 3;
	if (list.length > 4) state.d = 4;
	if (list.length > 5) state.e = 5;
	if (list.length > 6) state.f = 6;
	if (list.length > 7) state.g = 7;
	if (list.length > 8) state.h = 8;
	list.length && (state.i = 9);
	for (const item of list) if (item) state.j = item;
	return Object.keys(state).join("");
};
console.log(guards([1, 2, 3], {}), guards([1, 2, 3, 4, 5, 6, 7, 8, 9], {}), guards([], {}));
