function effect(name) {
	console.log(name);
	return name;
}
function Plain() {
	this.kind = "plain";
}
function Reads(value) {
	this.value = value;
}
function Counts() {
	this.count = arguments.length;
}
function build(condition) {
	return [
		new Plain(1, condition ? effect("then") : 2, 3).kind,
		new Plain(condition ? 1 : effect("else")).kind,
		new Plain(condition ? effect("both then") : effect("both else")).kind,
		new Reads(condition ? effect("read") : 2).value,
		new Counts(condition ? effect("counted") : 2).count
	];
}
console.log(build(true), build(false));
