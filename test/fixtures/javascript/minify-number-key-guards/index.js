Array.prototype.NaN = 7;
console.log([1, 2][NaN]);
delete Array.prototype.NaN;
Object.prototype.NaN = 8;
console.log([1, 2][0 / 0]);
delete Object.prototype.NaN;
function shadow(NaN, Infinity) {
	return [[1, 2][NaN], [1, 2][Infinity]];
}
console.log(shadow(0, 1));
console.log([1, /* element */ 2][/* key */ NaN]);
