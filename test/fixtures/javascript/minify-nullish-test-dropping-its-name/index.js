// The name a nullish test sets goes with its last read, also where a `with`
// follows, whose reads any name may answer, or its value is only known late.
var given = 100;
(function () {
	var held;
	say((held = given) !== null && held !== void 0 ? held : "none");
})();
(function () {
	var held;
	say((held = given.missing) == null ? "none" : held);
})();
(function () {
	var held;
	say((held = given) === null || held === void 0 ? void 0 : held.length);
})();
(function () {
	var held;
	say((held = new RegExp("/").source) !== null && held !== void 0 ? held : "none");
})();
with ({ given: 1 }) {
	say(given);
}
