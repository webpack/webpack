const run = name => {
	console.log(name);
	return name;
};

(() => {
	function check(value) {}
	globalThis.api = {
		first(value) {
			check(run("first"));
			return { value, calls: 0 };
		},
		second(value) {
			check(run("second"));
			check(run("third"));
			return value;
		}
	};
	run("defined");
})();
console.log(api.first(1), api.second(2));

// A helper read other than by a call stays, and a frame its body reads.
(() => {
	function noop(value) {}
	noop(run("a"));
	noop(run("b"));
	globalThis.hook = { noop, other: noop };
})();
console.log(typeof hook.noop, hook.noop === hook.other);
(function () {
	function check(value) {}
	check(run("c"));
	check(run("d"));
	console.log(typeof this, arguments.length);
})(1, 2);
(function () {
	"use strict";
	function check(value) {}
	globalThis.strict = () => {
		check(run("e"));
		check(run("f"));
	};
	run("g");
})();
strict();
// A helper moved to its one read prints there.
(target => {
	function moved(value) {}
	target.moved = moved;
	function made(value) {}
	target.made = [made];
	console.log(typeof target.moved, typeof target.made[0]);
})({});
