const log = [];
const note = (value) => (log.push(value), value);
function fold(a, b, c) {
	try {
		note("in");
	} catch (error) {
		note(error);
	}
	if (a) return note("a");
	if (b) note("b");
	if (c) return note("c");
	return note("end");
}
function bare(a, b) {
	for (const x of [a]) note(x);
	if (a) return;
	if (b) note("b");
	return note("bare");
}
function otherwise(a, b) {
	for (const x of [a]) note(x);
	if (a) return note("then");
	else note("else");
	if (b) throw note("thrown");
	return note("end");
}
const delayed = async (a, b) => {
	for (const x of [a]) note(x);
	if (a) return await note("await");
	if (b) note("b");
	return note("late");
};
for (const a of [0, 1]) {
	for (const b of [0, 1]) {
		note(fold(a, b, 0));
		note(fold(a, b, 1));
		note(bare(a, b));
		try {
			note(otherwise(a, b));
		} catch (error) {
			note(error);
		}
	}
}
Promise.all([delayed(0, 0), delayed(0, 1), delayed(1, 0)]).then((values) => {
	console.log(log.join(), values.join());
});
