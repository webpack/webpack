function record(input) {
	console.log(input);
}
var receiver = {
	get run() {
		record("callee");
		return record;
	}
};
receiver.run((record("input"), 1));
try {
	(value => record(value))((record("first"), missing(), 2));
} catch {
	record("threw");
}
