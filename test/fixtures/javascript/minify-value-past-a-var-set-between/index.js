var log = [];
function show(value) {
	log.push(value);
	return value;
}
function unset() {
	var before = later,
		object = {},
		later = 0;
	var text = before + object;
	return text;
}
log.push(unset());
function apart() {
	var before = later;
	var object = {};
	var later = 0;
	var text = before + object;
	show(text);
}
apart();
function called() {
	var first = show("first"),
		object = {},
		second = show("second"),
		text = first + object;
	return [second, text];
}
log.push(called().join());
console.log(log.join("|"));
