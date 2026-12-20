Object.assign(globalThis, { a: "3", c: -0, y: 2n, z: 1 });
console.log(a + 0, y * 1n, a - -0, 1 / (c - -0), a * "1", 0 - a, 1 / a);
console.log(a % 1, a * z * 1, (a, z) * 1, a * /* one */ 1, (+a + a) - 0);
try {
	console.log(1n * 1);
} catch (e) {
	console.log(e.message);
}
a * 1;
