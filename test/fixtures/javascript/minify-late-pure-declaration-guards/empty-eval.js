function run(value) {
	function protectedEmpty(argument) {}
	function untouched(argument) {}
	untouched(value);
	return eval("protectedEmpty.length") + value;
}
console.log(run(2));
