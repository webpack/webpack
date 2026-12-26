// The text or size of values joined, split or converted is known, but where a
// value among them runs something.
function list(value) {
	return ["listed"];
}
say(list(2).join());
say(Object.keys({ ...1 }).join() && "never", 1);
say(Object.keys("ab").join().concat(1), say(2));
say([["a"].concat(1).join(), 1]);
say((() => "a\nb")().length);
switch (1) {
	case (say("a"), given(1)):
		say("case runs");
}
say(String("abc".length));
say("😀😀".replaceAll(1, 1, ...[1, 2]));
function sameText(expected, actual) {
	if (expected !== actual) say("differs");
}
sameText("0.00001000000000000", (0.00001 || given).toFixed(17));
(function (...values) {
	say(values.length);
})(1, say(2), 3);
say(1, (function (sum) {
	sum += 1;
})(1), 2);
function repeated() {
	const unit = say("unit");
	return unit + unit + unit + unit + unit;
}
say(repeated());
say(Math.pow(Math.SQRT1_2, say instanceof say));
say(Math.sin(...[1, 2]) < 1);
(function* () {})(list(3).join());
Math.sin(...([1, 2]));
switch (1) {
	case (say, given):
		say("never");
}
String("abc".length);
say(0) || [[say(1)].concat(1).join(), 2];
Object.keys("ab").join().concat(say(1), 2);
/*! kept */
function adds() {
	var first = (say(1)), second = given(2);
	return first += --second;
}
say(adds());
let one = 1;
switch (1) {
	case one * 3:
	case say(1):
	case given(2):
}
