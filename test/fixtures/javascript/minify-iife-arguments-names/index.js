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

it("should keep an anonymous function argument unnamed", function () {
	(function (value) {
		try {
			expect(value.name).toBe("");
			expect(value.name).toBe("");
		} catch (error) {
			throw error;
		}
	})(function () {});
});

it("should keep an anonymous arrow argument unnamed", function () {
	(function (value) {
		try {
			expect(value.name).toBe("");
			expect(value.name).toBe("");
		} catch (error) {
			throw error;
		}
	})(() => {});
});

it("should keep an anonymous class argument unnamed", function () {
	(function (value) {
		try {
			expect(value.name).toBe("");
			expect(value.name).toBe("");
		} catch (error) {
			throw error;
		}
	})(class {});
});
