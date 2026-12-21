function track(value) {
	order.push(value);
	return { value };
}
var order = [];
// A parameter passed on to an inner function prints the argument moved there.
globalThis.place = function (origin, anchoring) {
	const box = ((corner, from) =>
		((corner, origin) => [corner, origin])(corner, from))(
		anchoring.corner,
		origin
	);
	return box;
};
// The moved argument itself holds a call passing on a collapsed value.
globalThis.collapsed = function (point) {
	return ((outer) => [outer])(
		((passed) => ((value) => [value])(passed))(((z) => [z])(point.x))
	);
};
// The moved argument calls a function moved there, written after the read.
globalThis.wrapped = function (point) {
	const read = (value) => [value];
	function wrap(value) {
		return { x: value, y: value };
	}
	return ((outer) => read(wrap(outer)))(track(point));
};
console.log(
	JSON.stringify([
		globalThis.place(1, { corner: 2 }),
		globalThis.collapsed({ x: 4 }),
		globalThis.wrapped(5),
		order
	])
);
