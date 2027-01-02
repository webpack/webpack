// Whether `;` or `,` parts two expression statements is what gzip codes
// smallest, but one opening with a brace, a string or `function` stays joined.
const log = [];
const record = { n: 1 };
[record.n] = [2];
log.push(record.n);
const other = { n: 1 };
[other.n] = [3];
log.push(other.n);
const last = { n: 1, text: "use strict" };
[last.n = 4] = [];
log.push(last.n), ({ n: last.n } = { n: 5 }), log.push(last.n);
function run(value) {
	"use strict";
	log.push(value), record.n++, log.push(this === undefined);
	try {
		log.push(record.n);
		log.push(missing);
	} catch (error) {
		log.push(error.name), log.push(value);
	}
}
run(6);
module.exports = log;
