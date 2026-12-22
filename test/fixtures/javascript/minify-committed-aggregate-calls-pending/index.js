const f = function (x, y) {
	return x + typeof arguments;
};
console.log(f(1, []), f(2, []));
