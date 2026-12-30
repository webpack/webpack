// What nothing reads hides no value from the name it sets, and arguments
// nothing takes run before what the call gives.
const log = [];
const note = (value) => (log.push(value), value);
const folded = () => {
	const value = note(1);
	const unread = [];
	return value;
};
log.push(folded());
const given = { x: 3 };
log.push((() => given.x)(note(4), note(5)));
/* @__PURE__ */ (() => given.x)(note(6));
const late = (ask) => {
	let first = ask();
	log.push(first);
	let second;
	if (first) second = 7;
	return second;
};
log.push(late(() => 1), late(() => 0));
const turns = (list) => {
	const mod = (value, by) => {
		let rest = value % by;
		if (rest < 0) rest += by;
		return rest;
	};
	const kept = [];
	for (const item of list) kept.push(mod(item, 3));
	return kept.join();
};
log.push(turns([-1, 4, 5]));
function strict() {
	"use strict";
	const own = function () {
		return arguments.length;
	};
	return own(1, 2);
}
log.push(strict());
console.log(log.join());
