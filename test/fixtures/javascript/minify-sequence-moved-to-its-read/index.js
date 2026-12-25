var api = {};
var log = [];
api.constant = function (values) {
	var first = parseInt(values.shift());
	const kept = (first, 0);
	return String(kept);
};
log.push(api.constant(["1", "2"]), api.constant(["3"]));
api.name = function (values, a) {
	var first = parseInt(values.shift());
	const kept = (first, a);
	return String(kept);
};
log.push(api.name(["1", "2"], "a"), api.name(["3"], "b"));
api.copied = function (a) {
	var copy = { ...a };
	const kept = (copy, 0);
	return JSON.stringify(kept);
};
log.push(api.copied({ x: 1 }), api.copied({ y: 2 }));
api.written = function (a) {
	var first;
	first = 0;
	const kept = (first, a);
	return [kept, first];
};
log.push(api.written("c"), api.written("d"));
console.log(log.join("|"));
