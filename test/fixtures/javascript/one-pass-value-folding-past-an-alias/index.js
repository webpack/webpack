var log = [];
function make(tag) {
	log.push(tag);
	return tag;
}
function signature(bytes) {
	let head = make(bytes[0]),
		whole = bytes;
	return { head: head, whole: whole };
}
function swapped(bytes) {
	let head = make(bytes[1]),
		whole = bytes;
	return [whole, head];
}
var shared = 1;
function changes() {
	shared = 2;
}
function global() {
	let result = changes(),
		read = shared;
	return [read, result];
}
console.log(signature(["a"]), swapped(["b", "c"]), global(), log);
