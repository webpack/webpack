function f(r) {
	var n, o;
	return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

function optionalCall(r) {
	var h;
	if ((h = r.h) !== null && h !== void 0 && h.call(r)) return 1;
	return 0;
}

function optionalMember(r) {
	return r.obj != null && r.obj.value ? 1 : 0;
}

console.log(
	f({ t: {}, x: false }),
	f({ t: { h: function () { return true; } }, x: false }),
	f({ t: { h: function () { return false; } }, x: false }),
	optionalCall({ h: function () { return true; } }),
	optionalCall({ h: function () { return false; } }),
	optionalCall({}),
	optionalMember({ obj: { value: 1 } }),
	optionalMember({ obj: { value: 0 } }),
	optionalMember({})
);
