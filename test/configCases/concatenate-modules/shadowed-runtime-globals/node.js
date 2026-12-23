const __dirname = "__dirname";
const __filename = "__filename";
const require = "require";

it("should load a chunk when the entry declares its own Node.js variables", () => {
	expect([__dirname, __filename, require]).toEqual([
		"__dirname",
		"__filename",
		"require"
	]);

	return import("./lazy").then((ns) => {
		expect(ns.default).toBe("leaf lazy");
	});
});
