function empty() {
	const value = { ...(null && {}) };
	console.log(value);
}
function kept(x) {
	const value = { ...(0 && x), a: 1 };
	console.log(value);
}
function missing() {
	const value = { ...void 0 };
	console.log(value);
}
function read(x) {
	const value = { ...(x && {}) };
	console.log(value);
}
empty();
kept({ b: 2 });
missing();
read({ b: 2 });
