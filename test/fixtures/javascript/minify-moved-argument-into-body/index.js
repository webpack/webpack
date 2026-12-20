var log = [];
function value(name) {
	log.push("value " + name);
	return { name: name, on: name !== "b" };
}
function note(text) {
	log.push(text);
}
// The argument runs at its parameter's only read, in place of the call.
(function (item) {
	if (item.on) note("on");
	note("after");
})(value("a"));
// Parenthesized, it prints no argument before its statements.
var holder = { made: value("c") };
(function (item) {
	item.set = "set";
	function unused() {}
})((holder.item = holder.made));
note(holder.item.set);
// Read twice, the parameter keeps its argument.
(function (item) {
	note("read " + item.name);
	note("twice " + item.name);
})(value("b"));
// A body binding the name the argument reads keeps the call.
var name = "outer";
(function (item) {
	var name = item.name + "!";
	note(name + name);
})(value(name));
console.log(log.join());

// A body binding a name the mangler may give the argument's read keeps it
var counter = 0;
(function (first) {
	first && console.log("first");
	for (var index = 0; index < 2; index++) console.log(index);
})(counter++);

// A direct eval in the argument could declare into the body
(function (evaluated) {
	console.log(evaluated);
})(eval("counter"));
