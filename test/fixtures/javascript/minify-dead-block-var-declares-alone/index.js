labelled: {
	break labelled;
	var fromLabel = 1;
}
fromLabel = 2;
if (0) {
	var fromZero = 1,
		other;
}
fromZero = 2;
if (false) var fromFalse = 1;
fromFalse = 3;
if (null) {
	var fromNull = 1;
}
fromNull = fromFalse;
if ("") var fromEmpty = 1;
fromEmpty = 4;
console.log(fromLabel, fromZero, other, fromFalse, fromNull, fromEmpty);
if (0) var readFirst = 1;
console.log(readFirst);
readFirst = 2;
if (0) var added = 1;
added += 2;
if (0) var unset = 1;
console.log(readFirst, added, unset);
if (0) throw new Error("dead");
if (0) {
	var beside = 1;
	function declared() {
		return beside;
	}
}
beside = 2;
console.log(beside, typeof declared);
if (0) {
	var withElse = 1;
} else {
	console.log("else");
}
withElse = 2;
if (1) {
	var truthy = 1;
}
truthy = 2;
console.log(withElse, truthy);
other: {
	console.log("runs");
	break other;
	var afterRun = 1;
}
afterRun = 2;
console.log(afterRun);
try {
	throw 1;
} catch (caught) {
	if (0) var caught = 2;
	caught = 3;
	console.log(caught);
}
console.log(typeof caught);
(function () {
	if (0) var local = 1;
	local = 2;
	console.log(local);
})();
