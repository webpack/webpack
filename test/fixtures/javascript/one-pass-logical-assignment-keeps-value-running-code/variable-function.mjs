var pure = function (value) {
	var fallback = 3;
	value ||= fallback;
	return value;
};
console.log(pure(0), pure(1));
