function scoped(value) {
	var hook;
	return () => (hook ? hook(value) : value);
}
function block(value) {
	let hook;
	return hook ? hook(value) : value + 1;
}
function kept(value) {
	var hook;
	return hook ? 2 : String(hook) + value;
}
console.log(scoped(3)(), block(4), kept(5));
