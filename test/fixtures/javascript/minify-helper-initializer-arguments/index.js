function run() {
	var a;
	function visit() {
		console.log(arguments.length, a);
	}
	visit(a = 1);
}
run();
run();
