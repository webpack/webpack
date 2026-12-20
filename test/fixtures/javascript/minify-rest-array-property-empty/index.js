var empty = (function (...rest) {
	return { memoizeOptions: rest };
})();
console.log(JSON.stringify(empty));

var named = (function (...options) {
	return { options: options };
})();
console.log(JSON.stringify(named));
