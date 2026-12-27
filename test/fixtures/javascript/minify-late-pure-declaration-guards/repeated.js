var trace = [];
function repeat(value) {
	var target = value;
	var target;
	target = target + 1;
	return target;
}
function generated(value) {
	var target;
	if (value) target = 3;
	return typeof target;
}
function initialization() {
	var unused = 1;
	return 2;
}
function hoisted() {
	trace.push(typeof target);
	if (0) {
		var target = 4;
	}
	return typeof target;
}
function lexical() {
	let target = 5;
	{
		let target = 6;
		trace.push(target);
	}
	return target;
}
console.log(
	repeat(2),
	generated(0),
	generated(1),
	initialization(),
	hoisted(),
	lexical(),
	trace.join("|")
);
