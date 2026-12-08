var log = [];
function use(name) {
	log.push(name);
	return log.length;
}
function elsed(a, b) {
	if (!!a) {
	} else use("double");
	if (b) debugger;
	else use("debugger");
}
function cased(x, y) {
	switch (x) {
		case 1:
			use("one");
			break;
	}
	switch ((use("first"), y)) {
		case 2:
			use("two");
	}
	return x;
}
elsed(0, 1);
elsed(1, 0);
cased(1, 2);
cased(0, 0);
console.log(log.join());
