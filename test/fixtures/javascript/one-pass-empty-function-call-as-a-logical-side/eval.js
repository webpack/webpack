function visible() {}
console.log(visible === visible);
function run(value) {
	function visible() {}
	console.log(eval("typeof visible"), value);
}
run(3);
run(4);
