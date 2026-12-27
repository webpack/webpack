function visible() {}
console.log(visible === visible);
function run(value) {
	function visible() {}
	function capture() {
		console.log("capture");
		return visible;
	}
	console.log(capture() === visible, value);
}
run(2);
run(0);
