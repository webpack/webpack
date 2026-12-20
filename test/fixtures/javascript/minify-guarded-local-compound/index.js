function guarded(value, step, report) {
	if (value) value += step;
	report(value);
}

function logical(value, step, report) {
	value && (value += step);
	report(value);
}

function chosen(value, step, report) {
	value ? value += step : value--;
	report(value);
}

for (const value of [0, 2, "", "x", 0n, 2n]) {
	const step = typeof value === "bigint" ? 3n : 3;
	guarded(value, step, console.log);
	logical(value, step, console.log);
	chosen(value, step, console.log);
}

const converted = {
	valueOf() {
		console.log("convert");
		return 4;
	}
};
guarded(converted, 3, console.log);
logical(converted, 3, console.log);

for (const value of [Symbol("operand"), { valueOf() { throw Error("stop"); } }]) {
	try {
		guarded(value, 1, console.log);
	} catch (error) {
		console.log(error.name);
	}
}
