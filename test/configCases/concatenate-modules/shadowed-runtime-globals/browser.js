const clearTimeout = "clearTimeout";
const document = "document";
const self = "self";
const setTimeout = "setTimeout";

it("should load a chunk when the entry declares its own browser globals", () => {
	expect([clearTimeout, document, self, setTimeout]).toEqual([
		"clearTimeout",
		"document",
		"self",
		"setTimeout"
	]);

	return import("./lazy").then((ns) => {
		expect(ns.default).toBe("leaf lazy");
	});
});
