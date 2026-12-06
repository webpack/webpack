var log = [];
function load() {
	log.push("load");
	return 5;
}
function pair(a, b) {
	return [a, b];
}
function nested() {
	const x = load();
	return ((a) => ((b) => b + 1)(a))(x);
}
function chosen(w) {
	var u;
	switch (w) {
		case 1:
			u = 1;
			break;
		//! a kept comment
		default:
			u = 2;
	}
	return u;
}
var written;
try {
	written = (function () {
		const x = load();
		return () => x++;
	})()();
} catch (error) {
	written = error.name;
}
var paired = (function () {
	var x = load();
	return pair(x, x);
})();
console.log(nested(), nested(), chosen(1), chosen(2), written, paired, log.join());
