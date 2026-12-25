const log = [];
const call = (value) => (log.push(value), value);
function parameter(a) {
	a = call("parameter");
	a = a;
}
function local() {
	var a = call("local");
	a = a;
}
function read(a) {
	a = call("read");
	a = a;
	return a;
}
parameter(1);
local();
console.log(read(1), log.join());
