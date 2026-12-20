function unused() {
	var value;
	function value() {}
}
function repeated() {
	var value;
	var value;
}
function effects() {
	var value = console.log("first");
	function value() {}
	var value = console.log("last");
}
function read() {
	var value;
	function value() {
		return "kept";
	}
	console.log(eval("value()"));
}
unused();
repeated();
effects();
read();
