function once() {
	var calls = 0;
	return {
		test: function () {
			return calls++ === 0;
		},
		c: 1
	};
}
function negatedConditional(s, d) {
	if (!(s.test(/'/) ? s.test(/'/) : s.c)) d();
}
function orTest(s, d) {
	if (s.test(/'/) || s.test(/'/)) d();
}
function nullishTest(s, d) {
	if (s.test(/'/) ?? s.test(/'/)) d();
}
var runs = [];
function run(name) {
	return function () {
		runs.push(name);
	};
}
negatedConditional(once(), run("negated"));
orTest(once(), run("or"));
nullishTest(once(), run("nullish"));
console.log(runs.join());
