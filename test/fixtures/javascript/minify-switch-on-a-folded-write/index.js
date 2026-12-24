var log = [];
function pick(value) {
	function next() {
		value = value + 1;
		return value;
	}
	switch (next()) {
		case 2:
			log.push("two", value);
			break;
		default:
			log.push("other", value);
	}
}
pick(1);
pick(5);
console.log(log.join());
