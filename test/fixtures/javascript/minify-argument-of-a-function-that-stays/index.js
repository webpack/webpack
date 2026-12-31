// A function that stays where it is declared, as code setting unknown keys of
// `this` may read it, takes no argument into its body: a name of the block
// calling it is none there.
function pass(value) {
	return value;
}
var log = [];
function ask(value) {
	log.push(value);
	return value * 2;
}
new (function () {
	this[log.join() + "key"] = 1;
})();
{
	let inner = ask(1);
	log.push(
		inner,
		pass((() => ask(inner))(inner))
	);
}
console.log(log.join());
