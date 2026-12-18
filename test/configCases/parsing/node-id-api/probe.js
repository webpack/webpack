"use strict";

const chain = { a: { b: { c: 1 } } };
let d;
module.exports = ID_PROBE(
	chain.a.b.c,
	freeRoot.fn().x,
	({ d } = chain.a.b),
	"a" + "b",
	d ? "a" : "b",
	"a" + d,
	d + "a",
	d ? (chain ? "a" : "b") : "c",
	d ? "a" : chain,
	"a" - "b"
);
