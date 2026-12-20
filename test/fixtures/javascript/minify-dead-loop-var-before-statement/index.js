var log = [];
function bar() {
	log.push("bar");
}
function run() {
	for (var x; false; ) {
		var moo;
	}
	bar();
	log.push("between");
	while (false) {
		var unused;
	}
	bar();
}
run();
console.log(log.join());
