var log = [];
function pick(a, b) {
	if (a)
		if (b) return "both";
		else return "first";
	return "none";
}
function nested(a, b, c) {
	if (a)
		if (b) return 1;
		else if (c) return 2;
		else return 3;
	log.push("after");
	return 4;
}
log.push(pick(1, 1), pick(1, 0), pick(0, 1));
log.push(nested(1, 1, 0), nested(1, 0, 1), nested(1, 0, 0), nested(0, 0, 0));
console.log(log.join());
