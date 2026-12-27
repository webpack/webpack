var log = [];
function build() {
	var shared = 1;
	function read() {
		return shared;
	}
	function write() {
		shared++;
	}
	return [read, write];
}
var pair = build();
pair[1]();
log.push(pair[0]());
function argumentOrder() {
	var unused = (log.push("init"), 2);
	return unused;
}
argumentOrder();
function caught() {
	try {
		throw 3;
	} catch (value) {
		var value = (log.push("catch"), 4);
		return value;
	}
}
log.push(caught());
function frame() {
	return observe();
}
function observe() {
	try {
		return observe.caller === frame ? "frame" : "other";
	} catch (error) {
		return error.name;
	}
}
log.push(frame());
console.log(log.join("|"));
