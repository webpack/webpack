const log = [];
const call = (value) => log.push(value);
function returned(value) {
	call("before");
	return;
	switch (value) {
		case 1:
		default:
			call("after return");
	}
}
function broken(value) {
	for (;;) {
		call("loop");
		break;
		switch (value) {
			case 1:
			default:
				call("after break");
		}
	}
}
function thrown(value) {
	throw value;
	switch (value) {
		case 1:
		default:
			call("after throw");
	}
}
returned(1);
broken(2);
try {
	thrown(3);
} catch (error) {
	call(error);
}
console.log(log.join());
