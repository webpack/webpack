const log = [];
const call = (value) => (log.push(value), value);
(function (outer) {
	(function (inner) {
		return sets(inner), (inner = call("after"));
	})(outer);
	function sets(value) {
		value = 1;
	}
})(1);
(function (outer) {
	(function (inner) {
		return reads(inner), (inner = call("last"));
	})(outer);
	function reads(value) {
		value = 2;
		call(value);
	}
})(1);
console.log(log.join());
