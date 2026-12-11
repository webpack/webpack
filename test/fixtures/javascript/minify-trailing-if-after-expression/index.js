var log = [];
function step(name) {
	log.push(name);
}
function run(a, b, c, d, e) {
	if (a) step("a");
	if (b) step("b");
	if (c) step("c");
	if (d) step("d");
	if (e) step("e");
	for (var i = 0; i < 2; i++) {
		if (a) step("loop a");
		if (b) step("loop b");
		step("each");
		if (!c) step("not c");
	}
	step("end");
	if (e) step("e again");
	return log.length;
}
console.log(run(1, 0, 0, 1, 1), run(0, 1, 1, 0, 0), log.join());
