function split() {
	var space = /\s/;
	console.log(space.source);
	return "a b c".split(space)[1];
}
function global() {
	var letters = /a/g;
	letters.test("aa");
	return letters.lastIndex;
}
function property() {
	var tagged = /\s/;
	tagged.label = "kept";
	return tagged.label;
}
function index() {
	var digits = /\d/;
	digits.lastIndex = 3;
	return digits.lastIndex;
}
function same() {
	var once = /x/;
	return once === once;
}
console.log(split(), global(), property(), index(), same());
