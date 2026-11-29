function run(o, x) {
	var seen = [];
	for (var k in o) {
		try {
		} catch (e) {
			var a = 1;
		} finally {
			seen.push(k);
			break;
		}
	}
	if (x) {
		try {
		} catch (e) {
			var b = 1;
		} finally {
			seen.push("x");
			seen.push(typeof b);
		}
	} else seen.push("no");
	if (x) {
		try {
		} catch (e) {
			var d = 1;
		} finally {
		}
	} else seen.push("none");
	return [seen, a, d];
}
console.log(run({ p: 1, q: 2 }, true), run({}, false));
