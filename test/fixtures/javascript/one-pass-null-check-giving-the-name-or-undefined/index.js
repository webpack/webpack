function kept(value) {
	return value != null ? value : void 0;
}
function swapped(value) {
	return value == null ? undefined : value;
}
function member(value) {
	return value != null ? value.length : void 0;
}
console.log(
	kept(null),
	kept(void 0),
	kept(0),
	kept(""),
	swapped(null),
	swapped(false),
	member("ab"),
	member(null)
);
