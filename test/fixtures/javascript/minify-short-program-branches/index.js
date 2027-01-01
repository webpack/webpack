// Which branch of an equality comes first is what gzip codes smallest.
const log = [];
const pass = (value) => log.push(`pass ${value}`);
const fail = (value) => log.push(`fail ${value}`);
const check = (value, given) => {
	let last = given;
	value !== (last = value) ? fail(value) : pass(value);
	given === last ? pass(given) : fail(given);
	const pick = given !== value ? (a, b) => a + b : (a, b) => a - b;
	const named = { key: value === 1 ? { a: ":" } : ["?", given] };
	log.push(pick(3, 2), JSON.stringify(named));
	return value === 2 ? /[:)]/.test(":") : `${given === 2 ? "two" : value}`;
};
log.push(check(1, 1), check(1, 2), check(2, 2), check(2, NaN));
module.exports = log;
