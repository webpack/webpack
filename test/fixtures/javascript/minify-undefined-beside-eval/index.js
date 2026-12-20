function shadowed() {
	eval("var undefined = 'shadowed'");
	return function () {
		return undefined;
	};
}
function report(value, label) {
	console.log(label, value);
}
report(undefined, "top level");
report(shadowed()(), "eval");
