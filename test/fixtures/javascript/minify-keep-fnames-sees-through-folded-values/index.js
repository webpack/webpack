let nested = (0, (0, function () {}));
let folded = (0, true ? function () {} : 0);
let logical = (0, 0 || function () {});
let arrow = (0, (0, (0, () => 1)));
let klass = (0, (0, class {}));
let last = ((0, function () {}), (0, function () {}));
const object = { property: (0, (0, function () {})) };
let direct = (0, function () {});
console.log(
	JSON.stringify([
		nested.name,
		folded.name,
		logical.name,
		arrow.name,
		klass.name,
		last.name,
		object.property.name,
		direct.name
	])
);
