// What an array, a call or an operator nobody reads runs is all that stays of
// it, a `typeof` of a known operand among it.
let kept;
kept = [say(1), delete ([say(2), typeof (1 && (1 && nothing)), say(3)] ? say(4) : 2), say(5)];
kept = [say(1), [...typeof (1 && (1 && nothing))], say(2)];
kept = [say(1), (1 && (typeof (1 && (1 && nothing)) && given))(1), say(2)];
kept = [say(1), !typeof (1 && (1 && nothing)), say(2)];
kept = say ? [say(1), typeof (1 && (1 && nothing)), say(2)] : given;
function countsOnly(first, second) {
	var a = say(1), b = say(2), c = say(3), d = say(4), e = say(5), f = say(6), g = say(7);
	var last = !(first || second == 3) ? 1 : 2;
	say(a, b, c, d, e, f, g, last);
}
countsOnly(0, 3);
(function () {
	/*#__PURE__*/ quiet(...say(["statement"]));
	var unread = /*#__PURE__*/ quiet(...say(["passed"]));
})();
(() => {
	var annotated = /*#__PURE__*/ quiet.call(...[...say([1])]);
})();
function drops(value) {}
/*! kept */ drops(1 /* passed */);
(function () {
	function mutable() {}
	mutable = function () {};
	say(1, mutable() === 0, 2), say(3);
})();
(function () {
	function rewritten() {}
	rewritten = function () {};
	rewritten() ? 1 : 2;
})();
if (typeof say ?? say) say("typeof is never nullish");
function comparesType(callback) {
	return "stirng" == typeof (say) && callback;
}
say(comparesType(1));
!(function () {
	var total = 1;
	if ((total += 2)) ;
})();
(function () {
	var total;
	if ((total += 2)) ;
})();
