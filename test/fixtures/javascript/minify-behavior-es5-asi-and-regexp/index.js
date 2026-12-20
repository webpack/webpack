function absent() {
	return
	{ value: 1 };
}
var value = 1;
var object = { number: 2 };
(function () { value += object.number; })();
/x/.test("x") && value++;
var copy = value
++value;
console.log(absent(), copy, value);
var values = [];
values.push(8 / 2 / 2);
if (value) /a/.test("a") && values.push("regexp");
console.log(values.join("|"), /[/]/.test("/"));
