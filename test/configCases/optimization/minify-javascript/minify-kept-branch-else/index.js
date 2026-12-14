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

function switched(t, x, y, log) {
	const k = 1;
	if (t) {
		if (k) {
			switch (x) {
				case 0:
					throw "b";
				default:
					if (y) throw "c";
			}
		} else throw "d";
	} else log("a");
}

function bareSwitch(t, x, log) {
	const k = 1;
	if (t) {
		if (k)
			switch (x) {
				case 0:
					throw "b";
				default:
					log("c");
			}
		else throw "d";
	}
	log("e");
}

function looped(t, x, y) {
	const k = 1;
	while (t--) {
		if (k) {
			switch (x) {
				case 0:
					throw "b";
				default:
					if (y) throw "c";
			}
		} else throw "d";
	}
	return t;
}

it("should keep the braces around an `if` whose kept branch is a `switch` printing as two statements", () => {
	const log = [];
	const push = (value) => log.push(value);
	switched(true, 1, false, push);
	expect(log).toEqual([]);
	switched(false, 1, false, push);
	expect(log).toEqual(["a"]);
	expect(() => switched(true, 1, true, push)).toThrow();
	bareSwitch(false, 0, push);
	expect(log).toEqual(["a", "e"]);
	bareSwitch(true, 1, push);
	expect(log).toEqual(["a", "e", "c", "e"]);
	expect(looped(2, 1, false)).toBe(-1);
	expect(() => looped(1, 0, false)).toThrow();
});
