var log = [];
function show(value) {
	log.push(value);
	return "";
}
function added(value) {
	log.push(String(("0" + show("added")) && value));
}
added("kept");
added(0);
function either(value) {
	log.push(String((show("either") || "a" + show("or")) && value));
}
either("both");
either(null);
function negated(value) {
	log.push(String(!("a" + show("negated")) || value));
}
negated("last");
negated(false);
console.log(log.join("|"));
