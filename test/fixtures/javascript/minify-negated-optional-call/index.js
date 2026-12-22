function call(r) {
	var n, o;
	return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

function read(value) {
	var item;
	return !((item = value.item) !== null && item !== void 0 && item.flag);
}

function reversed(value) {
	var item;
	return !((item = value.item) !== void 0 && item !== null && item.run());
}

console.log(
	call({ t: {}, x: false }),
	call({ t: { h: function () { return true; } }, x: false }),
	call({ t: { h: function () { return false; } }, x: false }),
	read({ item: {} }),
	read({ item: { flag: true } }),
	read({ item: { flag: false } }),
	read({ item: null }),
	read({}),
	reversed({ item: null }),
	reversed({ item: { run: function () { return false; } } }),
	reversed({})
);
