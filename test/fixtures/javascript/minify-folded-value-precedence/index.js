function identity(value) {
	return value;
}
console.log(identity([, 0].length === 2).length);

function relation(left, value) {
	return !((left ?? 16) === (typeof value > "u"));
}
console.log(
	relation(16),
	relation(false),
	relation(true),
	relation(false, 0),
	relation(true, "value")
);

function missingType() {
	return !(typeof notDeclared > "u");
}
console.log(missingType());
