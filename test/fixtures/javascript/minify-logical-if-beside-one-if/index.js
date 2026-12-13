var log = [];
function looped(a, b, c) {
	var n = 2;
	if (a) {
		while (b && n-- > 0) {
			if (c) {
				log.push("loop");
			}
		}
	} else {
		log.push("else");
	}
}
function either(a, b) {
	if (!((a == 1) | (b == 2))) {
	} else {
		log.push("either");
	}
}
function both(a, b) {
	if (!(a == 1 && b == 2)) {
	} else {
		log.push("both");
	}
}
looped(1, 1, 1);
looped(1, 1, 0);
looped(0, 1, 1);
either(1, 0);
either(0, 0);
both(1, 2);
both(1, 0);
console.log(log.join());
