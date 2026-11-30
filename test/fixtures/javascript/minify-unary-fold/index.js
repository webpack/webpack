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

var LABEL = "label";

function pass(value, other) {
	return [value, other];
}

function shadowed(NaN) {
	return !NaN;
}

it("should print the value a unary operator on a known value makes", () => {
	expect(pass(!LABEL, -"2")).toEqual([false, -2]);
	expect(pass(~1, !(1 + 1))).toEqual([-2, false]);
	expect(pass(!NaN, !Infinity)).toEqual([true, false]);
	expect(shadowed(0)).toBe(true);
	expect(shadowed(1)).toBe(false);
});
