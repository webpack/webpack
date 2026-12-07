var log = [];
function g(value) {
	log.push(value);
	return value;
}
// A case running what the `default` runs falls into it, so its label goes.
function joined(a) {
	switch (a) {
		case 1:
			return g(1);
		case 2:
			return g(2);
		case 3:
			return g(0);
		default:
			return g(0);
	}
}
// A later case testing it keeps the label: a match runs that one instead.
function matched(a) {
	switch (a) {
		case 1:
			return g(3);
		case 2:
			return g(0);
		case 2:
			return g(4);
		default:
			return g(0);
	}
}
// A later test running code keeps it: a match would run that test.
function running(a) {
	switch (a) {
		case 1:
			return g(5);
		case 2:
			return g(0);
		case g(6):
			return g(7);
		default:
			return g(0);
	}
}
// A `default` its clause takes past other cases still runs where it matches.
function moved(a) {
	switch (a) {
		case 1:
			g(8);
			break;
		case 2:
			g(9);
			break;
		case 3:
			g(10);
			break;
		default:
			g(9);
	}
}
// A later case testing it keeps the label there too.
function repeated(a) {
	switch (a) {
		case 1:
			g(11);
			break;
		case 2:
			g(12);
			break;
		case 2:
			g(13);
			break;
		default:
			g(12);
	}
}
// One printing its own statements, another case joining it, keeps its label.
function merged(a) {
	switch (a) {
		case 1:
			g(14);
			break;
		default:
		case 3:
			g(15);
			break;
		case 4:
			g(14);
			break;
	}
}
for (var a = 0; a < 5; a++) {
	log.push(joined(a), matched(a), running(a));
	moved(a);
	repeated(a);
	merged(a);
}
console.log(log.join());
