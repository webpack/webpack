function run() {
	var a;
	function visit() {
		a && console.log(a);
	}
	visit(a = 1);
}
run();
