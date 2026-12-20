var log = [];
function make(name) {
	log.push(name);
	return name.toUpperCase();
}
function pair() {
	let first = make("a"),
		second = make("b");
	return { first, second };
}
function swapped() {
	let first = make("c"),
		second = make("d");
	return { second, first };
}
function passed(sink) {
	const value = make("e");
	sink({ value });
}
function twice() {
	let value = make("f");
	return { value, copy: value };
}
passed(function (object) {
	log.push(object.value);
});
console.log(pair(), swapped(), twice(), log);
