var seen = [];
(function f() {
	seen.push(typeof f);
	try {
		seen.push(typeof f);
	} catch (f) {
		seen.push(f);
	}
})();
console.log(seen);
