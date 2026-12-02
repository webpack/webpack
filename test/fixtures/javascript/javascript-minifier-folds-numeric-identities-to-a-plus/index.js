Object.assign(globalThis, {
	a: "3",
	b: { valueOf: () => 2 },
	c: -0,
	y: 1,
	o: { f: () => "4" }
});
console.log(a * 1, b - 0, 1 * c / 1, 1 / (c * 1), 1 / (c - 0));
console.log(y + a * 1, (a * 1).toFixed(1), -a * 1, a * 1 * y, y * (a * 1));
console.log(y - (a - 0), (a * 1) ** 2, 2 ** (a * 1), o.f() * 1, o.f * 1);
console.log(+a * 1, (y | 0) * 1, (y >>> 0) / 1, !a * 1, -(a * 1), +(a * 1));
console.log(y * (1 * c / 1), y * (+a * y * 1), `${a * 1}`, y ? b * 1 : c - 0);
