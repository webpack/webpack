var values = (function (...rest) {
	return { memoizeOptions: rest };
})(1, "x", false, null);
console.log(JSON.stringify(values));

var named = (function (...options) {
	return { options: options };
})(2, "y", true);
console.log(JSON.stringify(named));
