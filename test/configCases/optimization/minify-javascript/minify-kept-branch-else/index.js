function outer(t, y, log) {
	const k = 1;
	if (t) {
		if (k) {
			if (y) throw "b";
		} else throw "c";
	} else log("a");
}

function negated(t, y, log) {
	const k = 1;
	if (!t) log("a");
	else {
		if (k) {
			if (y) throw "b";
		} else throw "c";
	}
}

it("should keep the braces around an `if` whose known test keeps an open `if`", () => {
	for (const fn of [outer, negated]) {
		const log = [];
		const push = (value) => log.push(value);
		fn(true, false, push);
		expect(log).toEqual([]);
		fn(false, false, push);
		expect(log).toEqual(["a"]);
		expect(() => fn(true, true, push)).toThrow();
	}
});
