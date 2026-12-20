function* values(length) {
	if (length > 0) {
		yield 0;
	}
	if (length > 1) {
		yield 1;
	}
	if (length > 2) {
		yield* [2, 3];
	}
}
console.log([...values(1)].join(), [...values(3)].join());
