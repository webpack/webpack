function visible() {}
console.log(visible === visible);
function run(visible) {
	function visible() {}
	console.log(typeof visible, arguments[0]);
}
function patterned(value) {
	function visible() {}
	function nested(next = visible) {
		console.log(next === visible);
	}
	nested();
	return value;
}
run(3);
console.log(patterned(4));
