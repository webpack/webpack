function nullishDefault(read, options) {
	const loose = options.loose;
	const fallback = loose === void 0 ? false : loose;
	const value = read();
	return value != null ? value : fallback;
}
function nullishOr(read, options) {
	const size = options.size;
	const fallback = size ? size : 2;
	const value = read();
	return value != null ? value : fallback;
}
function nullishConditional(read, options) {
	const size = options.size;
	const fallback = size ? 1 : size === 0 ? 2 : size;
	const value = read();
	return value != null ? value : fallback;
}
function nullishArrow(read, options) {
	const size = options.size;
	const fallback = () => size;
	const value = read();
	return value != null ? value : fallback;
}
function andOr(read, options) {
	const size = options.size;
	const fallback = size ? size : 2;
	const value = read();
	return value ? fallback : value;
}
function andNullish(read, options) {
	const size = options.size;
	const fallback = size != null ? size : 2;
	const value = read();
	return value ? fallback : false;
}
function orConditional(read, options) {
	const size = options.size;
	const fallback = () => (size ? 1 : 2);
	const value = read();
	return value ? value : fallback();
}
function returnedArrow(read, options) {
	const value = read();
	const size = options.size;
	const get = () => size;
	if (value) return get;
	return value;
}
const shown = (value) => (typeof value === "function" ? value() : value);
for (const value of [undefined, null, 0, 5]) {
	for (const size of [undefined, null, 0, 7]) {
		const read = () => value;
		console.log(
			nullishDefault(read, { loose: size }),
			nullishOr(read, { size }),
			nullishConditional(read, { size }),
			shown(nullishArrow(read, { size })),
			andOr(read, { size }),
			andNullish(read, { size }),
			orConditional(read, { size }),
			shown(returnedArrow(read, { size }))
		);
	}
}
