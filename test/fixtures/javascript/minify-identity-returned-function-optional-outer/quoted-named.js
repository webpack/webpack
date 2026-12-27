const id = (x) => x;
console.log(
	id(function inc(value) {
		return value + 1;
	})?.(1)
);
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
