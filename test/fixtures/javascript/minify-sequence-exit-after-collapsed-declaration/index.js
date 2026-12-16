(function () {
function first() {
	console.log("first");
}
function next() {
	console.log("next");
	return 1;
}
function consume(value) {
	console.log(value);
}
function run(enabled) {
	if (!enabled) return this;
	first();
	var item = next();
	consume(item);
	return this;
}
var target = { run: run };
console.log(target.run(false) === target, target.run(true) === target);
})();
