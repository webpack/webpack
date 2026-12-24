var log = [];
function labeled(first, second) {
	block: {
		if (first) break block;
		if (second) log.push("labeled");
	}
	return first;
}
function once(first, second) {
	do {
		if (first) break;
		if (second) {
			log.push("once");
		}
	} while (0);
	log.push(first);
}
function twice(first, second) {
	one: {
		if (first) break one;
		if (second) log.push("one");
	}
	two: {
		if (second) break two;
		if (first) log.push("two");
	}
	for (var i = 0; i < 1; i++) log.push("loop");
}
once(0, 1);
once(1, 1);
twice(0, 1);
twice(1, 0);
console.log(labeled(0, 1), labeled(1, 1), log.join());
