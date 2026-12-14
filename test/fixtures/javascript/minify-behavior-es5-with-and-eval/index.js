var value = 1;
var object = { value: 2 };
var read;
with (object) {
	read = function () { return value; };
	value += 3;
	eval("value += 4");
}
console.log(value, object.value, read());
(function () {
	var object = { value: 5 };
	with (object) { console.log(value); }
	console.log(value);
})();
