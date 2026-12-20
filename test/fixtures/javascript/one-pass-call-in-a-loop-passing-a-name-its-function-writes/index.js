!(function () {
	var i;
	function fn(j) {
		console.log(j);
	}
	for (i in { a: 1, b: 2 }) fn(i);
})();
!(function () {
	var i;
	var log = [];
	function fn(j) {
		i = "written";
		log.push(j);
	}
	for (i in { a: 1, b: 2 }) fn(i);
	console.log(log.join());
})();
!(function () {
	var i;
	var log = [];
	function fn(j) {
		[1].forEach(function (i) {
			log.push(j, i);
		});
	}
	for (i in { a: 1, b: 2 }) fn(i);
	console.log(log.join());
})();
!(function () {
	var i;
	var log = [];
	function fn(j) {
		[1].forEach(function () {
			log.push(j, typeof eval);
		});
	}
	for (i in { a: 1, b: 2 }) fn(i);
	console.log(log.join());
})();
!(function () {
	var i;
	function fn(j) {
		[1].forEach(function () {});
		with ({}) console.log(j);
	}
	for (i in { a: 1, b: 2 }) fn(i);
})();
function aliased(bytes) {
	var args = arguments;
	function change() {
		args[0] = 2;
	}
	var result = (function (value) {
		change();
		return value;
	})(bytes);
	bytes = 3;
	return result;
}
console.log(aliased(1));
