function pure() {
	var value = (0, "s");
	return value.length;
}
function effect() {
	var value = (console.log("runs"), "s");
	return value.length;
}
console.log(pure(), effect());
