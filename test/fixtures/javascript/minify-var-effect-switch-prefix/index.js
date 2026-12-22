var events = [];
function effect() {
	events.push("effect");
	return 0;
}
var left = { valueOf: function () { events.push("left"); return 8; } };
var right = { valueOf: function () { events.push("right"); return 4; } };
function first() {
	var unused = effect(), sum = left + right;
	var divided = sum / 4, key = "Bar" + divided;
	switch (key) { case 0: return missing; }
	return "first";
}
function second() {
	var sum = left + right, unused = effect();
	var divided = sum / 4, key = "Bar" + divided;
	switch (key) { case 0: return missing; }
	return "second";
}
console.log(first(), events.join(","));
events = [];
console.log(second(), events.join(","));
