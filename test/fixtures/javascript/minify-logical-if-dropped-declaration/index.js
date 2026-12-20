var log = [];
function run(runtime) {
	var value = runtime;
	if (value) var result = value("ran");
}
function pair(runtime) {
	if (runtime) var first = (runtime("a"), runtime("b"));
}
function push(v) {
	log.push(v);
	return v;
}
run(push);
run(0);
pair(push);
pair(null);
console.log(log.join());
