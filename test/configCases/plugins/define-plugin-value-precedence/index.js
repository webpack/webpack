function donotcallme() {
	expect("asi unsafe call happened").toBe(false);
}

it("should read members of an integer", function () {
	expect(INTEGER.toString(36)).toBe("16");
	expect(INTEGER .toString(36)).toBe("16");
	expect(INTEGER["toString"](36)).toBe("16");
	expect(INTEGER.constructor).toBe(Number);
	expect(INTEGER_CODE.toString(36)).toBe("16");
	expect(RUNTIME_INTEGER.toString(36)).toBe("16");
	expect(OBJECT.integer.toString(36)).toBe("16");
	expect(OBJECT.list[0].toString(36)).toBe("16");
});

it("should read members of a negative number", function () {
	expect(NEGATIVE.toFixed(2)).toBe("-1.50");
	expect(typeof NEGATIVE.toFixed(2)).toBe("string");
	expect(NEGATIVE_INTEGER.toString()).toBe("-5");
	expect(NEGATIVE_ZERO.toFixed(1)).toBe((-0).toFixed(1));
	expect(NEGATIVE_EXPONENT.toString()).toBe("-1e-7");
	expect(NEGATIVE_BIGINT.toString()).toBe("-7");
	expect(NEGATIVE_CODE.toFixed(2)).toBe("-1.50");
	expect(RUNTIME_NEGATIVE.toFixed(2)).toBe("-1.50");
	expect(OBJECT.negative.toFixed(2)).toBe("-1.50");
	expect(OBJECT.list[1].toFixed(2)).toBe("-1.50");
});

it("should keep a negative number an operand", function () {
	const one = 1;
	expect(NEGATIVE ** 2).toBe(2.25);
	expect(one-NEGATIVE).toBe(2.5);
	expect(-NEGATIVE).toBe(1.5);
	expect(Object.is(-NEGATIVE_ZERO, 0)).toBe(true);
	expect({ NEGATIVE }).toEqual({ NEGATIVE: 0 - 1.5 });
});

it("should insert other code as it is written", function () {
	expect(EXPRESSION_CODE * 3).toBe(5);
});

it("should not turn a regular expression into a comment", function () {
	const one = 1;
	expect(one/REGEXP).toBe(NaN);
	expect(REGEXP.test("abc")).toBe(true);
});

it("should print a method where a value is read", async function () {
	expect(FUNCTION(1)).toBe(1);
	expect(ARROW(1)).toBe(1);
	expect(await ASYNC_ARROW(1)).toBe(1);
	expect(METHODS.plain(1)).toBe(1);
	expect(await METHODS.later(1)).toBe(1);
	expect([...METHODS.list(1)]).toEqual([1]);
	expect(METHODS["quoted-name"](1)).toBe(1);
	expect(await METHODS.commented(1)).toBe(1);
	expect(METHODS.banner(1)).toBe(1);
	expect(METHODS.async(1)).toBe(1);
	expect(METHODS.function(1)).toBe(1);
	expect(METHODS["computed-]"](1)).toBe(1);
	expect(METHODS.inherited()).toBe("[object Object]");
	expect(METHODS.plain.name).toBe("plain");
	expect(METHODS["computed-]"].name).toBe("computed-]");
	const all = METHODS;
	expect(all.plain(1)).toBe(1);
	expect([...all.list(1)]).toEqual([1]);
});

it("should not read a method through its surroundings", function () {
	const Infinity = 0;
	expect(METHODS.Infinity()).toBe(1);
	expect(Infinity).toBe(0);
	expect(DETACHED()).toBe(true);
});

it("should be ASI safe", function () {
	let value = 10
	NEGATIVE
	expect(value).toBe(10);
	value = 10
	NEGATIVE.toFixed(1)
	expect(value).toBe(10);
	value = 10
	REGEXP.test("b")
	expect(value).toBe(10);
	value = 10
	INTEGER.toFixed(1)
	expect(value).toBe(10);
	(donotcallme)
	FUNCTION;
	(donotcallme)
	ARROW(1);
	(donotcallme)
	METHODS.plain;
});

it("should keep a method of any key a function", async () => {
	expect(KEYS.nested()).toBe(1);
	expect(KEYS.regexp()).toBe(1);
	expect(KEYS.comment()).toBe(1);
	expect(KEYS.line()).toBe(1);
	expect(CONTEXT_KEYS.target()).toBe(1);
	expect(WORDS.classify()).toBe(1);
	expect(await WORDS.functionality()).toBe(1);
	expect(KEYS.line.name).toBe("line");
	expect([...GENERATORS.function()]).toEqual([1]);
	expect(PRIVATE()).toBe(1);
	expect(PRIVATE.name).toBe("#hidden");
	expect(GETTER()).toBe(1);
	expect(GETTER.name).toBe("get accessor");
});
