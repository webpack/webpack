function visible() {}
console.log(visible === visible);
function run(value) {
	function visible() {}
	class Capture {
		static value = visible;
	}
	console.log(Capture.value === visible, value);
}
run(2);
run(0);
