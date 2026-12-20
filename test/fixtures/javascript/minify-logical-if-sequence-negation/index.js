var log = [];
function note(name) {
	log.push(name);
}
function sequence(a) {
	if ((note("first"), !a)) note("missing");
}
function sequenceElse(a) {
	if ((note("again"), !a)) {
	} else note("present");
}
sequence(0);
sequence(1);
sequenceElse(0);
sequenceElse(1);
console.log(log.join());
