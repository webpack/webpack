function and(test, value) {
	return test ? value : false;
}
function or(test, value) {
	return test ? true : value;
}
console.log(and(0, "a"), and("yes", "b"), or("yes", "c"), or(0, "d"));
