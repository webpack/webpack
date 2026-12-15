var array = Array(6);
console.log(array.length, 0 in array, 5 in array);
console.log(new Array(6).length, Array(7).length);
function shadowed(Array) {
	console.log(Array(6));
}
shadowed(function (value) { return value + 1; });
try {
	class Invalid extends Array(6) {}
	console.log(Invalid);
} catch (error) {
	console.log(error.name);
}
