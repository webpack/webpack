const five = () => 5;

it("should read an undefined parameter's value", () => {
	const read = function (undefined) {
		if (!undefined) return "dropped";
		return [
			undefined ? "yes" : "no",
			undefined || "fallback",
			undefined === void 0,
			typeof undefined
		];
	};
	expect(read(five())).toEqual(["yes", 5, false, "number"]);
});

it("should read an undefined parameter passed to a called function", () => {
	const value = (function (undefined) {
		return undefined ? undefined : "no";
	})(five);
	expect(value).toBe(five);
	expect(
		(function (value, undefined) {
			return undefined ? "yes" : value;
		})("no")
	).toBe("no");
});

it("should read a block's undefined", () => {
	const values = [];
	{
		let undefined = five();
		values.push(undefined || "fallback", undefined && "set");
	}
	try {
		throw five();
	} catch (undefined) {
		values.push(undefined ? "caught" : "lost");
	}
	expect(values).toEqual([5, "set", "caught"]);
});

it("should call a function named undefined and read its members", () => {
	const call = function (undefined) {
		return [undefined(), undefined.length ? "yes" : "no"];
	};
	expect(call(five)).toEqual([5, "no"]);
	expect(call((a) => a)).toEqual([void 0, "yes"]);
});

it("should still fold the global undefined", () => {
	if (undefined) require("./missing");
	expect(undefined || "fallback").toBe("fallback");
	expect(typeof undefined).toBe("undefined");
	(function () {
		if (undefined) require("./missing");
	})();
});
