it("should replace every request a NormalModuleReplacementPlugin regexp matches", function () {
	expect(require("./replace-a")).toBe("replaced");
	expect(require("./replace-b")).toBe("replaced");
});

it("should externalize every request an externals regexp matches", function () {
	expect(require("fs")).toBe(__non_webpack_require__("fs"));
	expect(require("path")).toBe(__non_webpack_require__("path"));
});

it("should bundle every package an allowlist regexp matches", function () {
	expect(require("allow-a")).toBe("object");
	expect(require("allow-b")).toBe("object");
});

it("should skip parsing every module a noParse regexp matches", function () {
	expect(require("./not-parsed-a")).toBe("not parsed");
	expect(require("./not-parsed-b")).toBe("not parsed");
});

it("should keep every file a ContextReplacementPlugin regexp matches", function () {
	expect(require.context("./ctx", false, /\.css$/).keys().sort()).toEqual([
		"./a",
		"./a.js",
		"./b",
		"./b.js",
		"./c",
		"./c.js"
	]);
});

it("should move every module a splitChunks test matches", function () {
	return Promise.all([import("./split-me-a"), import("./split-me-b")]).then(
		function (modules) {
			expect(modules[0].default).toBe("split-me-a");
			expect(modules[1].default).toBe("split-me-b");
			const chunkOf = (name) =>
				__STATS__.children[__STATS_I__].modules.find((m) =>
					m.name.includes(name)
				).chunks;
			// apart, each module would sit in its own async chunk
			expect(chunkOf("split-me-a")).toHaveLength(1);
			expect(chunkOf("split-me-a")).toEqual(chunkOf("split-me-b"));
		}
	);
});
