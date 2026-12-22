// What Babel emits for `!r.t.h?.() || r.x`.
function f(r) {
	var n, o;
	return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

console.log(f({ t: {}, x: false }), f({ t: { h: () => true }, x: false }));
