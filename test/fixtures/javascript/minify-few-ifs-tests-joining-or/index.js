var log = [];
function use(name) {
	log.push(name);
}
function tested(x, y) {
	if (x ? y : 0);
	else use("and");
	if (x ? 1 : y);
	else use("or");
}
function cased(a) {
	switch (a) {
		case 3:
			use("three");
		case 2:
		case 1:
			break;
		default:
	}
	switch (a) {
		case 4:
			use("four");
		case 5:
			use("five");
	}
}
tested(0, 1);
tested(1, 0);
tested(1, 1);
cased(3);
cased(4);
console.log(log.join());
