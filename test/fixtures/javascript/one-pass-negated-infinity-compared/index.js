function isNegativeZero(n) {
	return n === 0 && 1 / n === -Infinity;
}
function shadowed(Infinity, x) {
	return 1 / x === -Infinity;
}
console.log(isNegativeZero(-0), isNegativeZero(0), shadowed(5, 0.2));
