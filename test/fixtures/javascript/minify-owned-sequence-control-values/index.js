function zero() {
	var value = (console.log("zero"), 0);
	return value ? "bad" : "unset";
}
function truthy() {
	var value = (console.log("truthy"), 1);
	value && console.log("kept");
}
function keepOrValue() {
	var value = (console.log("or"), 7);
	return value || missing();
}
function keepAndValue() {
	var value = (console.log("and"), false);
	return value && missing();
}
console.log(zero());
truthy();
console.log(keepOrValue(), keepAndValue());
