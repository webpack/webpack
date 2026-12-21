const legacy = require("./legacy");

function inner() {
	const keys = [legacy.name];
	for (let i = 0; i < 2; i++) keys.push(i);
	legacy.keys = keys;
}

function outer() {
	inner();
}

outer();

function innerTry() {
	const keys = [legacy.name];
	for (let i = 0; i < 2; i++) keys.push(i);
	legacy.tryKeys = keys;
}

try {
	innerTry();
} finally {}

it("keeps the lexical declarations of an inlined function scoped", () => {
	expect(legacy.keys).toEqual(["a", 0, 1]);
});

it("keeps a try body's inlined lexical declarations scoped", () => {
	expect(legacy.tryKeys).toEqual(["a", 0, 1]);
});
