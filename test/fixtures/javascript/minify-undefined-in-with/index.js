function shadowed() {
	eval("");
}
function report(value, label) {
	console.log(label, value);
}
var scope = { undefined: "from with" };
with (scope) report(undefined, "with");
report(undefined, "top level");
shadowed();
