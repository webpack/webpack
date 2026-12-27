function defaults(
	value = (console.log("default"), 1),
	{ item } = {
		get item() {
			console.log("get");
			return 2;
		}
	}
) {
	return [value, item];
}
var defaultsAlias = defaults;
console.log("defaults", defaults.length, defaultsAlias().join("|"));
function rest(...values) {
	return values.join("|");
}
var restAlias = rest;
console.log("rest", rest(1), restAlias(2, 3));
async function asynchronous(value) {
	return value;
}
var asyncAlias = asynchronous;
console.log(
	"async",
	asynchronous(1) instanceof Promise,
	asyncAlias(2) instanceof Promise
);
function* generator(value) {
	yield value;
}
var generatorAlias = generator;
console.log(
	"generator",
	generator(1).next().value,
	generatorAlias(2).next().value
);
