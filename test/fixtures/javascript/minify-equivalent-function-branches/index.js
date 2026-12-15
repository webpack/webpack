let tests = 0;
function choose(test) {
	return test() ? function () { return 1; } : function () { return 1; };
}
function chooseArrow(test) {
	return test() ? () => 2 : () => 2;
}
function named(condition) {
	const chosen = condition ? function () {} : function () {};
	return chosen.name;
}
function keyed(key) {
	return key === "delete"
		? function () { return 7; }
		: key === "has"
			? function has() { return 7; }
			: function set() { return 8; };
}
const first = choose(() => ++tests);
const second = choose(() => ++tests);
this.chooseArrow = chooseArrow;
this.named = named;
console.log(tests, first === second, first(), second());
console.log(chooseArrow(() => ++tests)(), tests, named(true));
console.log(keyed("delete")(), keyed("has")(), keyed("set")());
const sites = [];
function tag(strings) {
	let index = sites.indexOf(strings);
	if (index < 0) {
		index = sites.length;
		sites.push(strings);
	}
	return index;
}
function template(condition) {
	return condition ? function () { return tag`x`; } : function () { return tag`x`; };
}
console.log(template(true)(), template(false)());
