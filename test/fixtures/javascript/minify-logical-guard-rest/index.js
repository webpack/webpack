var log = [];
function note(name) {
	log.push(name);
}
function once(flag) {
	if (flag.done) return;
	flag.done = true;
	note("first");
}
function each(list) {
	for (var i = 0; i < list.length; i++) {
		if (list[i]) continue;
		note("skip");
		note(i);
	}
}
function late(flag) {
	note("before");
	if (flag) return;
	note("after");
	note("end");
}
var state = {};
once(state);
once(state);
each([1, 0, 2]);
late(true);
late(false);
console.log(log.join());
