// A function's own `arguments` hides a `let arguments` outside it.
function report(value) {
	console.log(typeof value, value && value.length);
}
function outer() {
	let arguments;
	function setOwn() {
		arguments = 1;
		report(arguments);
	}
	setOwn();
	report(arguments);
}
outer(5);
function other() {
	let shown;
	function setShown() {
		shown = 2;
		report(shown);
	}
	setShown();
	report(shown);
}
other();
