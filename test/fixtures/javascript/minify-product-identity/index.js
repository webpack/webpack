function product(x, y) {
	return [x * 2.25 * 1, x * 3 / 1, 1 / (x * 3 * 1), x * y * 1];
}
for (const x of [-0, NaN, Infinity, 0.1, { valueOf() { console.log("convert"); return 3; } }]) {
	console.log(product(x, 2));
}
try {
	console.log(2n * 3n * 1);
} catch (error) {
	console.log(error.name);
}
