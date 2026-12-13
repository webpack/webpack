it("should resolve unknown optional and computed member access with undefined (issue 15559)", function () {
	const a = function () { return OBJECT?.SUB1?.UNKNOWN; };
	const b = function () { return OBJECT?.["SUB1"]?.["UNKNOWN"]; };
	const c = function () { return NOT_DEFINED?.SUB2?.b; };
	const d = function () { return NOT_DEFINED?.["SUB2"]?.["b"]; };
	expectPrinted(a, "function () { return (void 0); }");
	expectPrinted(b, "function () { return (void 0); }");
	expectPrinted(c, "function () { return (void 0); }");
	expectPrinted(d, "function () { return (void 0); }");
	expect(OBJECT?.SUB1?.UNKNOWN).toBe(undefined);
	expect(NOT_DEFINED?.SUB2?.b).toBe(undefined);
});
// a minimizer reprints a function, so there compare what it does, not its text
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;
const outcome = (fn) => {
	try {
		return { value: fn() };
	} catch (error) {
		return { error: error.constructor };
	}
};
const expectPrinted = (fn, text) => {
	if (!MINIMIZE) return expect(fn.toString()).toBe(text);
	expect(outcome(fn)).toEqual(outcome(new Function(`return (${text})`)()));
};

it("should resolve optional calls on an unknown member without inlining the object (issue 15559)", function () {
	const a = function () { return OBJECT.SUB1.UNKNOWN?.(); };
	const b = function () { return NOT_DEFINED.SUB2.b?.(); };
	const c = function () { return OBJECT.SUB1?.UNKNOWN?.(); };
	const d = function () { return OBJECT?.SUB1?.UNKNOWN?.(); };
	const e = function () { return OBJECT.SUB1["UNKNOWN"]?.(); };
	const f = function () { return OBJECT.SUB1.UNKNOWN?.().deep; };
	expectPrinted(a, "function () { return (void 0)?.(); }");
	expectPrinted(b, "function () { return (void 0)?.(); }");
	expectPrinted(c, "function () { return (void 0)?.(); }");
	expectPrinted(d, "function () { return (void 0)?.(); }");
	expectPrinted(e, "function () { return (void 0)?.(); }");
	expectPrinted(f, "function () { return (void 0)?.().deep; }");
	expect(OBJECT.SUB1.UNKNOWN?.()).toBe(undefined);
	expect(OBJECT?.SUB1?.UNKNOWN?.()).toBe(undefined);
	expect(NOT_DEFINED.SUB2.b?.()).toBe(undefined);
	expect(OBJECT.SUB1.UNKNOWN?.().deep).toBe(undefined);
});
it("should resolve unknown member calls with optional members without inlining the object (issue 15559)", function () {
	const a = function () { return OBJECT.SUB1?.UNKNOWN(); };
	const b = function () { return OBJECT?.SUB1?.UNKNOWN(); };
	const c = function () { return NOT_DEFINED.SUB2?.b(); };
	expectPrinted(a, "function () { return (void 0)(); }");
	expectPrinted(b, "function () { return (void 0)(); }");
	expectPrinted(c, "function () { return (void 0)(); }");
	expect(() => OBJECT.SUB1?.UNKNOWN()).toThrow();
});
it("should still substitute arguments of an unknown member call (issue 15559)", function () {
	const a = function () { return OBJECT.SUB1.UNKNOWN?.(STRING); };
	expectPrinted(a, 'function () { return (void 0)?.("string"); }');
	expect(OBJECT.SUB1.UNKNOWN?.(STRING)).toBe(undefined);
});
it("should short-circuit a call reached through an unknown member (issue 21822)", function () {
	const a = function () { return process.env.MISSING?.includes("foo"); };
	const b = function () { return OBJECT.SUB1.UNKNOWN?.includes("foo"); };
	const c = function () { return OBJECT?.SUB1?.UNKNOWN?.toUpperCase(); };
	const d = function () { return NOT_DEFINED.SUB2.b?.["includes"]("foo"); };
	const e = function () { return OBJECT.SUB1.UNKNOWN?.a.b(); };
	const f = function () { return OBJECT.SUB1.UNKNOWN?.a?.b(); };
	expectPrinted(a, "function () { return (void 0); }");
	expectPrinted(b, "function () { return (void 0); }");
	expectPrinted(c, "function () { return (void 0); }");
	expectPrinted(d, "function () { return (void 0); }");
	expectPrinted(e, "function () { return (void 0); }");
	expectPrinted(f, "function () { return (void 0); }");
	expect(process.env.MISSING?.includes("foo")).toBe(undefined);
	expect(OBJECT.SUB1.UNKNOWN?.includes("foo")).toBe(undefined);
	expect(OBJECT?.SUB1?.UNKNOWN?.toUpperCase()).toBe(undefined);
	expect(NOT_DEFINED.SUB2.b?.["includes"]("foo")).toBe(undefined);
	expect(OBJECT.SUB1.UNKNOWN?.a.b()).toBe(undefined);
	expect(OBJECT.SUB1.UNKNOWN?.a?.b()).toBe(undefined);
});
it("should not evaluate the arguments of a short-circuited call (issue 21822)", function () {
	let calls = 0;
	const arg = function () { calls++; return STRING; };
	expect(OBJECT.SUB1.UNKNOWN?.includes(arg())).toBe(undefined);
	expect(calls).toBe(0);
});
it("should keep a non-optional read after an unknown member throwing (issue 21822)", function () {
	const a = function () { return OBJECT.SUB1.UNKNOWN.a?.(); };
	const b = function () { return OBJECT.SUB1.UNKNOWN.a?.b(); };
	const c = function () { return OBJECT.SUB1.UNKNOWN["a"]?.(); };
	const d = function () { return OBJECT.SUB1.UNKNOWN.deep.method(); };
	expectPrinted(a, "function () { return (void 0).a?.(); }");
	expectPrinted(b, "function () { return (void 0).a?.b(); }");
	expectPrinted(c, 'function () { return (void 0)["a"]?.(); }');
	expectPrinted(d, "function () { return (void 0).deep.method(); }");
	expect(() => OBJECT.SUB1.UNKNOWN.a?.()).toThrow();
	expect(() => OBJECT.SUB1.UNKNOWN.a?.b()).toThrow();
	expect(() => OBJECT.SUB1.UNKNOWN["a"]?.()).toThrow();
	expect(() => OBJECT.SUB1.UNKNOWN.deep.method()).toThrow();
});
it("should short-circuit a read reached through an unknown member (issue 22014)", function () {
	const a = function () { return OBJECT.SUB1.UNKNOWN?.a; };
	const b = function () { return OBJECT.SUB1.UNKNOWN?.a.b; };
	const c = function () { return OBJECT?.SUB1?.UNKNOWN?.["a"]; };
	const d = function () { return process.env.MISSING?.length; };
	expectPrinted(a, "function () { return (void 0); }");
	expectPrinted(b, "function () { return (void 0); }");
	expectPrinted(c, "function () { return (void 0); }");
	expectPrinted(d, "function () { return (void 0); }");
	expect(OBJECT.SUB1.UNKNOWN?.a).toBe(undefined);
	expect(OBJECT.SUB1.UNKNOWN?.a.b).toBe(undefined);
	expect(OBJECT?.SUB1?.UNKNOWN?.["a"]).toBe(undefined);
	expect(process.env.MISSING?.length).toBe(undefined);
});
it("should keep a non-optional read past an unknown member throwing (issue 22014)", function () {
	const a = function () { return OBJECT.SUB1.UNKNOWN.a?.b; };
	const b = function () { return OBJECT.SUB1?.UNKNOWN.a; };
	const c = function () { return process.env.MISSING.a?.b; };
	expectPrinted(a, "function () { return (void 0).a?.b; }");
	expectPrinted(b, "function () { return (void 0).a; }");
	expectPrinted(c, "function () { return (void 0).a?.b; }");
	expect(a).toThrow(TypeError);
	expect(b).toThrow(TypeError);
	expect(c).toThrow(TypeError);
});
it("should keep optional calls on defined members intact (issue 21822)", function () {
	expect(OBJECT.SUB1.a?.toFixed(2)).toBe("1.00");
	expect(STRING?.toUpperCase()).toBe("STRING");
	expect(process.env.NODE_ENV?.toUpperCase()).toBe("PRODUCTION");
	expect(OBJECT.SUB1?.a).toBe(1);
});
