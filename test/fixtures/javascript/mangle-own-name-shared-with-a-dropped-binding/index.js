// A function's own name shares its definition with a parameter or `var` spelled
// alike: one of them going leaves the other to print, so it still takes a name
// apart from what the function reads around it.
const log = [];
function outer(e) {
	e++;
	log.push(
		(function t(t) {
			var t = e;
			log.push("run");
			return e;
		})(1)
	);
}
outer(1);
try {
	throw 5;
} catch (item) {
	log.push(
		(function e(t) {
			var e = t;
			var t = item;
			return item;
		})(item)
	);
}
console.log(log.join());
