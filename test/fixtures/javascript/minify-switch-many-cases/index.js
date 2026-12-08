var log = [];
// Cases falling through to the default, however many, print as one test.
function pick(x) {
	switch (x) {
		case 0:
			log.push("zero");
			break;
		case 1:
		case 2:
		case 3:
		default:
			log.push("other");
	}
}
pick(0);
pick(1);
pick(3);
pick("0");
console.log(JSON.stringify(log));
