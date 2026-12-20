var log = [];
function note(name) {
	log.push(name);
}
function neither(a, b) {
	if (!(a || b.c)) note("neither");
}
function notBoth(a, b) {
	if (!(a && b.c)) note("not both");
}
neither(0, { c: 0 });
neither(1, { c: 0 });
notBoth(1, { c: 1 });
notBoth(1, { c: 0 });
console.log(log.join());
