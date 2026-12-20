function moved() {
	var o = {
		p: function () {
			return { a: 108 };
		}
	};
	return o.p().a;
}
console.log(moved());
