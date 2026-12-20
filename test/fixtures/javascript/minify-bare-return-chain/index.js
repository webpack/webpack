function choose(d, a, b, c) {
	if (d) {
		if (a) return b;
		return;
	}
	return c;
}
function chooseElse(d, a, b, c) {
	if (d) {
		if (a) return b;
		else return;
	}
	return c;
}
function chooseEffect(d, a, value) {
	if (d) {
		if (a) return value();
		return;
	}
	return value();
}
async function* chooseAsync(d, a, b, c) {
	if (d) {
		if (a) return b;
		return;
	}
	return c;
}
for (var d = 0; d < 2; d++) {
	for (var a = 0; a < 2; a++) {
		console.log(choose(d, a, "yes", "no"));
		console.log(chooseElse(d, a, "yes", "no"));
		console.log(chooseEffect(d, a, function () {
			console.log("effect");
			return "value";
		}));
	}
}
