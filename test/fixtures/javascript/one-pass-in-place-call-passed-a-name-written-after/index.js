function toBytes(bytes) {
	if (!(function (value) { return ArrayBuffer.isView(value); })(bytes)) bytes = [bytes];
	return bytes;
}
function before(bytes) {
	bytes = 2;
	return (function (value) { return value + 1; })(bytes);
}
function writes(bytes) {
	return (function (value) { return (bytes = 3), value; })(bytes);
}
function closure(bytes) {
	var later = (function (value) { return () => value; })(bytes);
	bytes = 4;
	return later();
}
console.log(toBytes(1), before(1), writes(1), closure(1));
