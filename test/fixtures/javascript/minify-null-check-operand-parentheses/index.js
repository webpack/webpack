function missingAndSet(value, other) {
	return (value === null || value === undefined) && other;
}
function setOrPresent(value, other) {
	return other || (value !== null && value !== void 0);
}
function bothMissing(value, other) {
	return (
		(value === null || typeof value === "undefined") &&
		(other === null || other === undefined)
	);
}
var inputs = [null, undefined, 0, "", {}];
for (var i = 0; i < inputs.length; i++) {
	console.log(
		missingAndSet(inputs[i], i),
		setOrPresent(inputs[i], i % 2),
		bothMissing(inputs[i], inputs[inputs.length - 1 - i])
	);
}
function assignedMissing(object, other) {
	var value;
	return ((value = object.value) === null || value === void 0) && other;
}
console.log(
	assignedMissing({ value: null }, 1),
	assignedMissing({}, 2),
	assignedMissing({ value: 0 }, 3)
);
