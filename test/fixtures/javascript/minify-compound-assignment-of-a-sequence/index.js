var log = [];
function note(value) {
	log.push(value);
	return value;
}
function known(count, held, other) {
	count = count * ((held = 5) ? (note("known"), held) : other);
	note(count);
}
function picked(count, held, other) {
	count = count - (1 ? (note("picked"), held) : other);
	note(count);
}
function chained(count, held) {
	count = count * (0 || (note("chained"), held));
	note(count);
}
function ran(count, held) {
	count = count + ((note("ran"), 1) && held);
	note(count);
}
function alike(count, held) {
	count = count * (note(count) ? held : held);
	note(count);
}
function logical(count, held, other) {
	count = count && ((note("logical"), 1) ? held : other);
	note(count);
}
known(2, 3, 4);
picked(9, 3, 4);
chained(2, 3);
ran(2, 3);
alike(2, 3);
logical(2, 3, 4);
console.log(log.join());
