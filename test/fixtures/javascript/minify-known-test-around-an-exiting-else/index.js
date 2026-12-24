var log = [];
function nested(outer, inner) {
	if (outer) {
		if (true) {
			if (inner) log.push("in");
			else return "exit";
		}
	}
	return "end";
}
function looped(count, inner) {
	while (count--) {
		if (1) {
			if (inner) log.push("loop");
			else return "exit";
		}
	}
	return "end";
}
function otherwise(outer, inner) {
	if (outer) {
		if (!0) {
			if (inner) log.push("first");
			else return "exit";
		}
	} else log.push("else");
	return "end";
}
console.log(
	nested(0, 1),
	nested(1, 1),
	nested(1, 0),
	looped(0, 0),
	looped(2, 1),
	looped(1, 0),
	otherwise(0, 0),
	otherwise(1, 1),
	otherwise(1, 0),
	log.join()
);
