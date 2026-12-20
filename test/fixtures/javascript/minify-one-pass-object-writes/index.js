var log = [];
function h(value) {
	log.push(JSON.stringify(value));
	return value;
}
// A write of an object its one read takes goes, the object printing there.
function wrapped(s) {
	s = { a: s };
	return s;
}
function passed(s) {
	s = { b: s };
	h(s);
}
function assigned(s) {
	s = { c: s };
	h.last = s;
}
function thrown(s) {
	s = { d: s };
	throw s;
}
// A read opening the statement keeps the write, its parentheses then shared.
function opens(s) {
	s = { e: s, f: h };
	s.f(s.e);
}
for (var i = 0; i < 2; i++) {
	h(wrapped(i));
	passed(i);
	assigned(i);
	h(h.last);
	try {
		thrown(i);
	} catch (e) {
		h(e);
	}
	opens(i);
}
console.log(log.join());
