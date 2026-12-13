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
