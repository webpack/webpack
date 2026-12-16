exports.rest = null;

exports.run = function run() {
	let skipped;
	({ a: skipped, ...exports.rest } = { a: 1, b: 2 });
	return { skipped, rest: exports.rest };
};
