Object.prototype[2] = 7;
function foo() {
	console.log(arguments.length, arguments[2]);
}
function values() {
	return [1, 2];
}
foo(...[...[1, 2], ,]);
foo(...[...values(), ,]);
new foo(...[...[1, 2], ,]);
foo(...[, 1, ,]);
delete Object.prototype[2];
