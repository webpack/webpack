export function make(value = (() => {
	let count = 0;
	return amount => count += amount;
})()) {
	return value;
}
