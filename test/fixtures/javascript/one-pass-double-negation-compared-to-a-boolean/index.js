var log = [];
function same(value) {
	return !!value === true;
}
function loose(value) {
	return !!value == true;
}
function opposite(value) {
	return !!value === false;
}
function tested(value) {
	if (!!value === true) log.push("truthy");
	if (!!value.length === false) log.push("empty");
}
function grouped(a, b) {
	if (!!(a || b) === true) log.push("either");
}
tested("");
tested([1]);
grouped(0, 1);
console.log(same(0), same("a"), loose(1), opposite(null), opposite({}), log);
