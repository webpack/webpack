(function (first, second) {
	console.log(first(console.log(1)), second(console.log(2)));
})(() => 1, () => 2);
