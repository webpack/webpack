const log = [];
const note = (value) => (log.push(value), value);
function run(a, b) {
	note("one");
	note("two");
	note("three");
	if (a) {
		for (const x of [a, b]) note(x);
	}
	let t;
	t = note(b);
	if (a === 1) {
		var c = note("c");
		note([c, t].join());
	}
	b = note(a + 1);
	if (b === 2) for (const x of [t, t]) note(x);
	/*! kept */
	note("four");
	if (a) for (const x of [t]) note(x);
	return [t, t, b].join();
}
note(run(0, 1));
note(run(1, 2));
console.log(log.join());
