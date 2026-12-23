function pass(...values) {
	console.log(JSON.stringify(values));
}
function one() {
	var list = ["a", ["b", "c"]];
	pass(list[1]);
}
function leading() {
	var list = [["b", "c"], "a"];
	pass(list[0], list[1]);
}
function middle() {
	var list = ["a", { key: [1] }];
	pass(list[0], list[1], 2);
}
function constructed() {
	var list = [1, [2]];
	new pass(list[1]);
}
function called() {
	var list = [1, value => value + 1];
	pass(list[1](3), list[0]);
}
function keyed() {
	var record = { first: "a", second: ["b"] };
	pass(record.second, record.first);
}
one();
leading();
middle();
constructed();
called();
keyed();
