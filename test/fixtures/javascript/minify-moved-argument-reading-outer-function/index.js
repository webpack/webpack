var log = [];
var run = function (name, callback) {
	callback();
};
function record(value) {
	log.push(value);
}
var expect = function (value) {
	log.push(value);
};
function joined() {
	return "a,b";
}
run("once", () => {
	record(1);
	expect(joined());
});
console.log(log.join());
