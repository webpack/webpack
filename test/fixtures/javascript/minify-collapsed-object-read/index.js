function plain() {
	const settings = { size: 42 };
	const size = settings.size;
	return [size, size];
}
function optional() {
	const settings = { key: 42 };
	const value = settings?.[null || "key"];
	return [value, value];
}
function nested() {
	const settings = { inner: { depth: 2 } };
	const depth = settings?.inner?.depth;
	return [depth, depth];
}
function nullish() {
	let settings = { key: 1 };
	settings = null;
	const value = settings?.key;
	return [value, value];
}
console.log(plain(), optional(), nested(), nullish());
