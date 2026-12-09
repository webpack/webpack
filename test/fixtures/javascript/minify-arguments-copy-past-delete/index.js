function copied() {
	delete arguments[0];
	for (
		var _len = arguments.length, args = new Array(_len), _key = 0;
		_key < _len;
		_key++
	)
		args[_key] = arguments[_key];
	return args;
}
function rest() {
	delete arguments[1];
	var result = [];
	for (var index = 1; index < arguments.length; index++)
		result[index - 1] = arguments[index];
	return result;
}
function evaluated() {
	eval("arguments[Symbol.iterator] = function* () { yield 9; }");
	return () => {
		for (var r = [], i = 0; i < arguments.length; i++) r[i] = arguments[i];
		return r;
	};
}
var all = copied(1, 2);
var later = rest(1, 2, 3);
console.log(0 in all, all.length, 0 in later, later.length, evaluated(1, 2)().join());
