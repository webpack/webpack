function values(p) {
	var a = p + 0,
		b = p + 10;
	return [a, a, a, a, a, b, b, b, b, b].join();
}
console.log(values(1));
(class {
	static {
		let unused = b;
	}
});
var config = +globalThis.contextValue;
try {
	noncallable(
		function (first, second, third, fourth, fifth, sixth, seventh, eighth) {
			console.log(
				config,
				first,
				second,
				third,
				fourth,
				fifth,
				sixth,
				seventh,
				eighth
			);
		}
	);
} catch (error) {
	console.log(error.name, error.message);
}
console.log(config);
