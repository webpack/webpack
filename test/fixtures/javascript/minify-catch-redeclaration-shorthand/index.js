var f = function e(p) {
	var b = p();
	console.log({ b: b });
	{
		let a = p();
		console.log({ x: a });
		try {
			throw 1;
		} catch (e) {
			var e = p();
			console.log({ x: e }, a);
		}
	}
};
f(function () {
	return 42;
});
