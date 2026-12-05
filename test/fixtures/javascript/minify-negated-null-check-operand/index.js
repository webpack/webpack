function missing(value, other) {
	return !((value === null || value === void 0) && other);
}
function present(value, other) {
	return !(other || (value !== null && value !== undefined));
}
var inputs = [null, undefined, 0, "", {}];
for (var i = 0; i < inputs.length; i++) {
	console.log(missing(inputs[i], i % 2), present(inputs[i], i % 2));
}
function notBoth(value, other) {
	return !(other && value !== null && value !== undefined);
}
for (var j = 0; j < inputs.length; j++) {
	console.log(notBoth(inputs[j], j % 2));
}
