function visible() {}
console.log(visible === visible);
function run(value) {
	function visible() {}
	for (var visible of [value]) console.log(visible);
	return visible;
}
console.log(run(3));
