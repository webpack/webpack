globalThis.check = (first, left, right) => {
	if (first) return 1;
	if (true ? left ?? right : 0) return 1;
};

console.log(
	globalThis.check(true, 0, 7),
	globalThis.check(false, null, 7),
	globalThis.check(false, 0, 7),
	globalThis.check(false, null, 0)
);
