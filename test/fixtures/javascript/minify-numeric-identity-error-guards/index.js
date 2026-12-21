function converted(value) {
	return +value * 1;
}
function nested(value) {
	return (1 * value) / 1;
}
function identityOne() {
	return 1;
}
function nestedCall(value) {
	return value * identityOne() * identityOne();
}
