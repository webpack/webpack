function escape(n, unused) {
	return n ? escape(n - 1) : escape;
}
console.log(escape(2).length);

function recursive(n) {
	function helper() {
		return n;
	}
	if (n) return [helper, recursive(0)[0]];
	return [helper, recursive];
}
var helpers = recursive(1);
console.log(helpers[0](), helpers[1](), helpers[0] === helpers[1]);

function changed(n) {
	if (n) changed = function () { return 7; };
	return changed(0);
}
console.log(changed(1));

function evaluated(n) {
	return n ? evaluated(n - 1) : eval("evaluated.length");
}
console.log(evaluated(1));

function* generator(n) {
	if (n) yield* generator(n - 1);
	else yield generator.name;
}
console.log(generator(1).next().value);

function length(n, unused = 1, ...rest) {
	return n ? length(n - 1) : [length.length, unused, rest.length].join();
}
console.log(length(2));

function repeated(n) {
	return n ? repeated(n - 1) : 1;
}
for (var index = 0; index < 2; index++) console.log(repeated(index));

function constructed(n) {
	this.self = constructed;
}
console.log(new constructed().self.name);
