// Several files: shared state, a cycle, JSON, and a file that is not there.
const counter = require("./files/counter");
const cycle = require("./files/cycle-a");

exports.sharesState = () => {
	const again = require("./files/counter");
	const before = counter.value();
	again.add(2);
	const after = counter.value();
	again.add(-2);
	return [after - before, again === counter];
};

exports.seesACycle = () => [cycle.name, cycle.other.name, cycle.other.seen];

exports.readsJson = () => require("./files/data.json");

exports.runsAFileOnce = () => require("./files/counter").loads();

exports.shadowsRequire = () => {
	const own = (require) => require("./files/counter");
	return own((name) => `mine: ${name}`);
};
