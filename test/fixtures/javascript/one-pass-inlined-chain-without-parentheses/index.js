var box = { inner: { size: 2, read: function () { return this === box.inner; } } };
var empty = null;
function get(holder) {
	return holder?.inner;
}
function sized(holder) {
	return holder?.inner?.size;
}
function withDefault(holder, size = (() => holder?.inner?.size)()) {
	return size;
}
console.log(
	sized(box) + 1,
	sized(empty) + 1,
	get(box)?.size,
	get(empty)?.size,
	get(box).read(),
	withDefault(box),
	withDefault(empty),
	(() => box?.inner)()?.[`size`],
	!(() => empty?.inner)()
);
