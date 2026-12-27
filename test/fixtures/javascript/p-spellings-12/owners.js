var scalar = function (value) {
	return value > 1 ? 3 : 4;
};
console.log(scalar(0), scalar(2));
function nested() {
	var scalar = (value) => value + 5;
	return scalar(2);
}
var closure = function () {
	var scalar = (value) => value + 7;
	return () => scalar(1);
};
console.log(nested(), closure()());
{
	let scalar = (value) => value * 2;
	console.log(scalar(3));
}
