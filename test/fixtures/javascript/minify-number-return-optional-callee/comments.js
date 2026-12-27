function choose(value) {
	return [
		null === void (/* ordinary operand */ 0),
		void (/*! retained operand */ 0) !== null,
		value?.() /* retained position */ == null
	];
}
console.log(choose(null).join(","));
