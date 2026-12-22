function run(a, b) {
	console.log(a | b << 16 | 0, (a | b >>> 1) | 0, (a | 1) | 0);
	console.log((a | b << 1) ^ 0, (a | b << 1 | 0) & 3);
	try {
		console.log(a | b | 0);
	} catch (error) {
		console.log(error.name);
	}
}
for (const [a, b] of [[5, 3], [-1, 1048576], [2.5, -0.5], [1n, 2n]]) {
	try {
		run(a, b);
	} catch (error) {
		console.log(error.name);
	}
}
