// What a parameter's constant computes folds where it is read.
console.log(
	(function (value) {
		var next = value + 1;
		return [next, next, value, value];
	})(1),
	(function (value) {
		const next = 2 * value;
		return [next, next, next];
	})(4)
);
// A string, a number no digit spells or an unknown one keeps its name.
console.log(
	(function (value) {
		const text = value + "-suffix";
		return [text, text, text];
	})("prefix"),
	(function (value) {
		const long = value / 7;
		return [long, long, long];
	})(1),
	(function (value) {
		const unknown = value + 1;
		return [unknown, unknown, value];
	})(Number(process.argv.length > 0))
);
// Read before it is set, it stays too.
console.log(
	(function (value) {
		const read = () => next;
		var early = read();
		var next = value + 1;
		return [early, next, next, read()];
	})(1)
);
