// The first statement of a body standing in its call's place goes: what
// printed it leaves neither a name nor a comma before the next.
class Passed {}
const log = [];
const note = (value) => {
	log.push(value);
	return { value };
};
(function () {
	(function () {})(Passed);
	note("after a class");
})();
const empty = () => {};
(() => {
	(() => {})(empty);
	const kept = note("after a function");
	return () => kept;
})();
(() => {
	(() => {
		class Unread {
			static {
				(() => {
					const unread = 0;
				})();
			}
		}
		return { ...note("after a static block") };
	})();
})();
(() => {
	const unread = 0;
	note("after a constant");
	return unread;
})();
console.log(log.join());
