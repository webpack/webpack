function mask(left, right) {
	return left | right;
}
function mixed(left, right) {
	return left + right;
}
console.log(mask(1n, 2n) === 3);
try {
	console.log(mixed(1n, 2));
} catch {
	console.log("mixed types threw");
}
