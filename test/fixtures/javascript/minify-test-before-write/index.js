var x, flag;
function check() {
	console.log(x);
	return false;
}
x = check() ? 20 : 10 + 10;
x = flag ? "same" : check() ? "sa" + "me" : "same";
console.log(x);
var target = {};
target.value = check() ? 1 : 1;
console.log(target.value);
