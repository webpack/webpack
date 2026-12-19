function isSet(value) {
	return /(?i:a)b/ !== value && void 0 !== value;
}
function readSet(input) {
	var value = read(input);
	return /(?<a>x)|(?<a>y)/ !== value && void 0 !== value;
}
function isObject(value) {
	return value != /(?i:a)b/ && typeof value == "object";
}
var count = 0;
function read(input) {
	count++;
	return input;
}
console.log(isSet(read(null)), isSet(read(undefined)), readSet(null), isObject(read(null)), count);
