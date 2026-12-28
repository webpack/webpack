// Each guard reads a global some target lacks; `test.config.js` reads the prints.
it("should run the guards", () => {
	expect(typeof BigInt === "undefined" ? "no BigInt" : "BigInt").toMatch(
		/BigInt$/
	);
	expect(
		typeof BigInt64Array === "undefined" ? "no BigInt64Array" : "BigInt64Array"
	).toMatch(/BigInt64Array$/);
	expect(typeof Proxy === "undefined" ? "no Proxy" : "Proxy").toMatch(
		/Proxy$/
	);
	expect(
		typeof Uint8Array === "undefined" ? "no Uint8Array" : "Uint8Array"
	).toMatch(/Uint8Array$/);
	expect(typeof Array === "undefined" ? "no Array" : "Array").toMatch(/Array$/);
});
