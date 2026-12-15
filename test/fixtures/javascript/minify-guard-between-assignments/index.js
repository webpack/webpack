function choose(direct, skip, source) {
	var result, current;
	if (direct) result = source.direct;
	else {
		current = source.other;
		if (!skip()) current = source.fallback;
		result = current + 1;
	}
	return result;
}
const source = {
	get direct() { console.log("direct"); return 1; },
	get other() { console.log("other"); return 2; },
	get fallback() { console.log("fallback"); return 3; }
};
for (const direct of [true, false]) {
	for (const skip of [true, false]) {
		console.log(choose(direct, () => skip, source));
	}
}
