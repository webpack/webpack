var log = [];
var count = -1;
function counted() {
	return count++ > 0;
}
function make() {
	return { size: log.length };
}
function halved(value) {
	return value.size / 2;
}
(function () {
	if (counted()) return;
	log.push("counted");
	for (; log.length < 3; ) log.push("loop");
})();
(function () {
	var value = make();
	if (halved(value)) return;
	log.push("halved");
	for (; log.length < 5; ) log.push("loop");
})();
(function () {
	if (
		(function (value) {
			return value.size / 2;
		})(make())
	)
		return;
	log.push("called");
	for (; log.length < 7; ) log.push("loop");
})();
(function () {
	if (/a,b/.test("c")) return;
	log.push("regexp");
	for (; log.length < 9; ) log.push("loop");
})();
var holder = {
	test: function (pattern) {
		return pattern.test("b");
	},
	check: function (text) {
		return text === "b";
	},
	Box: function (pattern) {
		this.ok = pattern.test("c");
	}
};
(function () {
	if ((0, holder.test)(/a/)) return;
	log.push("head");
	for (; log.length < 11; ) log.push("loop");
})();
(function () {
	if (holder.check(new holder.Box(/c/).ok ? "b" : "d")) return;
	log.push("string");
	for (; log.length < 13; ) log.push("loop");
})();
(function () {
	if (
		(function () {
			return /{/.test("a");
		})()
	)
		return;
	log.push("brace");
	for (; log.length < 15; ) log.push("loop");
})();
(function () {
	if (["a", "b"].includes(log[0])) return;
	log.push("array");
	for (; log.length < 17; ) log.push("loop");
})();
console.log(log.join());
