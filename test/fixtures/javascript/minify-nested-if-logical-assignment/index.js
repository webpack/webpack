var value = 2;
function run() {
	if (value = 0) {
		if (({}) ?? 0) return 0;
	} else {
		var unused = console.log("else");
	}
}
run();
console.log(value);

function caught(input) {
	try {
		throw input;
	} catch (error) {
		if (error) {
			console.log("caught", error);
		} else if (value = 0) {
			return 0;
		}
	}
}
caught(1);
caught(0);

function assigned(input) {
	if (!input) input = 3;
	return input;
}
console.log(assigned(0), assigned(2));
