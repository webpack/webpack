// A `var` or `let` no read is left of goes, its plain writes printing their
// value alone; a `let` set before it is declared still throws.
var log = [];
var list = [1];
(function () {
	try {
	} catch (error) {
		var value;
	}
	switch (0) {
		case (value = list[0]):
	}
})();
function effects() {
	var kept;
	kept = log.push("effect"), log.push("after");
}
function compound() {
	var added = 1;
	added += 1;
	return "compound";
}
function deadZone(given) {
	const write = () => {
		late = given;
	};
	try {
		write();
	} catch (error) {
		log.push(error.name);
	}
	let late;
	write();
}
effects();
deadZone(1);
console.log(log.join(), compound());
function joined() {
	log.push("first");
	var declared = log.push("declared");
	log.push("last");
}
function cased(kind) {
	switch (kind) {
		case 0:
			let made = [];
			return "zero";
		default:
			return "other";
	}
}
joined();
console.log(log.join(), cased(0), cased(1));
