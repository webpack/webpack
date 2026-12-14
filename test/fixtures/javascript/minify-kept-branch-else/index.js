// The config case's `it` and `expect`, logging what each assertion reads,
// so a print that changes a value or a throw runs otherwise.
var show = function (value) {
	if (typeof value === "function") return "[function]";
	try {
		return String(JSON.stringify(value, function (key, one) {
			return typeof one === "bigint" ? one + "n" : typeof one === "function" ? "[function]" : typeof one === "number" && (one !== one || one === Infinity || one === -Infinity || (one === 0 && 1 / one === -Infinity)) ? (one === 0 ? "-0" : String(one)) + " (number)" : one;
		}));
	} catch (error) {
		return String(value);
	}
};
var it = function (title, body) {
	console.log("it", title);
	try {
		body(function () {});
	} catch (error) {
		console.log("throws", error && error.name);
	}
};
var expect = function (value) {
	var matchers = new Proxy({}, {
		get: function (target, name) {
			if (name === "not" || name === "resolves" || name === "rejects") return matchers;
			return function () {
				if (/Snapshot$/.test(name)) return;
				if (/^toThrow/.test(name) && typeof value === "function") {
					try {
						console.log(name, "returns", show(value()));
					} catch (error) {
						console.log(name, "throws", error && error.name);
					}
					return;
				}
				console.log(name, show(value));
			};
		}
	});
	return matchers;
};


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
