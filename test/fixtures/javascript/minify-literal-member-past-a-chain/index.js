function deleted(value) {
	const object = { p: value };
	return delete object?.p;
}
function element(value) {
	return delete [value]?.[0];
}
function undeclared() {
	return typeof { p: undeclaredName }?.p;
}
console.log(deleted(1), deleted(), element(2), element());
try {
	console.log(undeclared());
} catch (error) {
	console.log(error.name);
}
