function values(p) {
	var a = p + 0n,
		b = p + 10n;
	return [a, a, b, b].join();
}
console.log(values(1n));
