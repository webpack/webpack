var log = [];
function labeled(value) {
	block: {
		if (value) break block;
		while (1) {
			1;
			break;
		}
	}
	log.push("after");
	return value;
}
function once(value) {
	do {
		if (value) break;
		for (;;) {
			1;
			break;
		}
	} while (0);
	return "once";
}
function each(values) {
	for (var i = 0; i < values.length; i++) {
		if (values[i]) continue;
		named: while (1) {
			1;
			break;
		}
	}
	return i;
}
console.log(labeled(1), labeled(0), once(1), once(0), each([0, 1]), log.join());
