[0, 1, null, undefined, NaN, {}, Symbol("test"), BigInt("1")].forEach(function (value) {
	console.log(f3(value));
});
