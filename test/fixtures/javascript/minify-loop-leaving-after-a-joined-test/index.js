var log = [];
function step(name, value) {
	log.push(name);
	return value;
}
function always() {
	while (1) {
		if (step("a", 0)) break;
		break;
	}
}
function tested() {
	while (step("b", 1)) {
		if (step("c", 0)) break;
		break;
	}
}
function headed() {
	for (; step("d", 1); ) {
		if (step("e", 1)) break;
		break;
	}
}
function assigned(value) {
	while (1) {
		value = step("f", 2);
		if (value) break;
		break;
	}
	return value;
}
always();
tested();
headed();
log.push(assigned(1));
console.log(log.join());
