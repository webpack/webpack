// What a function called where it is written declares still runs, a closure it
// returns to nobody reading the name.
const log = [];
const make = (name) => {
	log.push(name);
	return { on: (listener) => log.push(typeof listener()) };
};
(() => {
	const first = make("closure");
	return () => first;
})();
(() => {
	const second = make("called");
	return (() => second)();
})();
!function () {
	const third = make("function");
	return (function () {
		return third;
	})();
}();
(() => {
	const fourth = make("two"), fifth = make("names");
	return (() => fourth === fifth)();
})();
(() => {
	const sixth = make("listener");
	return sixth.on(() => sixth);
})();
if (log.length) {
	(() => {
		const seventh = make("branch");
		return () => seventh;
	})();
} else log.push("none");
console.log(log.join());
