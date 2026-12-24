var log = [];
function note(value) {
	log.push(value);
	return value;
}
function listed() {
	var first = note("first"),
		one = 1,
		list = [first, one];
	return note("second"), list;
}
function keyed() {
	const id = note("id"),
		type = "node";
	const made = { id, type };
	return note("added"), made;
}
function nested() {
	var first = note("nested"),
		one = [1],
		list = [first, one, 2],
		outer = [list, 3];
	return note("after"), outer;
}
console.log(listed().join(), keyed().type, nested().length, log.join());
