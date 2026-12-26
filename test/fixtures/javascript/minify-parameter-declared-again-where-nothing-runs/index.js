// A `var` naming a parameter again after every path has left sets nothing, so
// its value must not come back as an assignment.
const log = [];
const note = (value) => {
	log.push(value);
	return value;
};
function branches(value, other) {
	var step = 8;
	if (other) return inner(value);
	else return note(2);
	function inner(read) {
		return note(read) ? 2 : (value = 2);
	}
	var value = (step = 1) ? value : other;
}
function handled(value) {
	try {
		return note(value);
	} finally {
		note("finally");
	}
	var value = note("never") ? value : 9;
}
function loops(value) {
	for (;;) {
		if (value > 2) break;
		else {
			value++;
			continue;
		}
		var value = note("never") ? value : 9;
	}
	return value;
}
function mapped(value) {
	if (value) return note(arguments[0]);
	else throw note("thrown");
	var value = note("never");
}
function several(value, other) {
	if (value) return note(later);
	else return note(other);
	var value = note("never"),
		later = value;
}
note(branches(5, 1));
note(branches(6, 0));
handled(3);
note(loops(0));
mapped(4);
note(several(1, 7));
note(several(0, 7));
console.log(log.join());
