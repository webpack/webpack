function values(p) {
	var a = p + 0,
		b = p + 10;
	return [
		a,
		...{
			[Symbol.iterator]: function* () {
				console.log("iterator");
				yield 8;
			}
		},
		b
	].join();
}
console.log(values(1));
