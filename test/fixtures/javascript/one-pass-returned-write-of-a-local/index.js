var log = [];
function next(node) {
	node = node.next;
	return node;
}
function transform(value) {
	value = String(value).toUpperCase();
	return value;
}
function written(value) {
	return (value = value * 2);
}
function branch(value, flag) {
	return flag ? (value = value + 1) : value;
}
function finalized(value) {
	try {
		value = value + 1;
		return value;
	} finally {
		log.push(value);
	}
}
function captured(value) {
	var read = () => value;
	value = value + 1;
	log.push(read());
	return value;
}
function lazy(value) {
	return value || (value = String(log.length));
}
function summed(value, other) {
	return value || (value = other + 1);
}
function local() {
	var kept = log.length;
	log.push(kept);
	return (kept = kept + 10);
}
console.log(
	next({ next: { id: 1 } }),
	transform("a"),
	written(3),
	branch(1, true),
	branch(1, false),
	finalized(5),
	captured(7),
	local(),
	lazy(""),
	summed(0, 2),
	log
);
