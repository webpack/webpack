function wrapper() {
	var i, x = 1;
	for (i = x; i < 3; i++) console.log(i);
}
wrapper();
var outside = 0;
function sequence() {
	var i, x = 1;
	for (i = x, outside = 2; i < 3; i++) console.log(i, outside);
}
sequence();
console.log(outside);
function retained() {
	var i, x = 1, other = 7;
	for (i = x; i < 3; i++) console.log(i, other++);
}
retained();
function caught() {
	var i;
	try { throw 9; } catch (i) {
		var x = 1;
		for (i = x; i < 3; i++) console.log(i);
	}
	return i;
}
console.log(caught());
function shadowed() {
	var i;
	{
		let i, x = 1;
		for (i = x; i < 3; i++) console.log(i);
	}
	return i;
}
console.log(shadowed());
