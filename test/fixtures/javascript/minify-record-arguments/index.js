function record(kind, id, label, data, extra, meta) {
	return { kind, id, label, data, extra, meta };
}
function build(key, value) {
	return record(9, key, undefined, value);
}
console.log(JSON.stringify(Object.entries(build(1, "first"))), build(2, "second").data);
