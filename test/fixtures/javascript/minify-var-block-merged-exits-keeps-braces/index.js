function returns(a, b) {
	if (!a) {
		var n = b.p;
		if (!n) return true;
		if (n.x) return true;
		return n.y;
	}
	return 7;
}

function throws(a, b) {
	if (!a) {
		var n = b.p;
		if (!n) throw 1;
		if (n.x) throw 1;
		throw n.y;
	}
	return 7;
}

function threeExits(a, b) {
	if (!a) {
		var n = b.p;
		if (!n) return 1;
		if (n.x) return 1;
		if (n.z) return 1;
		return n.y;
	}
	return 7;
}

globalThis.returns = returns;
globalThis.throws = throws;
globalThis.threeExits = threeExits;

console.log(
	globalThis.returns({}, { p: null }),
	globalThis.returns(0, { p: { y: 3 } }),
	globalThis.throws({}, { p: null }),
	globalThis.threeExits({}, { p: null }),
	globalThis.threeExits(0, { p: { y: 3 } })
);
