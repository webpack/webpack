function pick(value) {
	var hook;
	return hook ? hook(value) : value;
}
function wrap(value) {
	let hook;
	if (hook) hook(value);
	return hook ?? value;
}
function count(value) {
	var hook;
	return [hook ? 1 : 2, !hook, hook == null, hook || value];
}
console.log(pick(1), wrap(2), count(3));
