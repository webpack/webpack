var values = [];
var holder = { value: 3 };
with (holder) {
	values.push(function (input) { return input + value; }(1));
}
console.log(values.join("|"));
