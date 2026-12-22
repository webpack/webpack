function read({ a: first, a: second, b: third = 7, ["c"]: fourth = 8, __proto__: prototype }) {
	const a = 9;
	return [first, second, third, fourth, prototype === null, a].join(",");
}
function named({ f: original = function () {} } = {}) {
	return original.name;
}
let assigned;
({ x: assigned } = { x: 5 });
console.log(read({ a: 1, __proto__: null }), named(), assigned);
