function construct(pick, args) {
	const target = pick();
	return Reflect.construct(target, args);
}
function keys(pick) {
	const object = pick();
	return Object.keys(object);
}
function logged(pick) {
	const value = pick();
	return console.log(value);
}
function exported(pick) {
	const value = pick();
	return exports.foo(value);
}
console.log(
	construct(() => Array, [3]).length,
	keys(() => ({ a: 1 })),
	logged(() => 1),
	exported
);
