function f(r) {
	var n, o;
	return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

it("should keep a negated optional call valid", () => {
	expect(f({ t: {}, x: false })).toBe(true);
	expect(f({ t: { h: () => true }, x: false })).toBe(false);
	expect(f({ t: { h: () => false }, x: false })).toBe(true);
});
