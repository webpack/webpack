Array.prototype[1] = 7;
function merged(y) {
	return [1].concat(y).concat(2);
}
var result = merged(Array(1));
console.log(Object.prototype.hasOwnProperty.call(result, 1), result.length);
delete Array.prototype[1];
