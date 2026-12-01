it("should resolve a bare specifier as configured", () => {
	expect(import.meta.resolve("pkg")).toMatch(
		FUTURE_DEFAULTS ? /\/esm\.js$/ : /\/pkg$/
	);
});

it("should resolve a relative specifier to the sibling file", () => {
	expect(import.meta.resolve("./pkg")).toMatch(/\/pkg$/);
});

it("should leave a request with loaders to the url resolution", () => {
	expect(import.meta.resolve("!./pkg")).toMatch(/\/pkg$/);
});

it("should leave a bare specifier to a matching external", () => {
	expect(import.meta.resolve("external-pkg")).toBe(
		"https://example.com/external.js"
	);
});

it("should keep a bare specifier the ESM resolution ignores ignored", () => {
	const url = import.meta.resolve("ignored-pkg");
	if (FUTURE_DEFAULTS) {
		expect(url).toBe("data:,");
	} else {
		expect(url).toMatch(/\/ignored-pkg$/);
	}
});
