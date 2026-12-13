it("should read re-exports of linked modules", async () => {
	const a = await import(/* webpackChunkName: "page-a" */ "./page-a.js");
	const b = await import(/* webpackChunkName: "page-b" */ "./page-b.js");
	const expected = ["x", "y", "p", "q", "n1", "n1,n2"];
	expect(a.run()).toEqual([expected, expected, 1, "n1"]);
	expect(b.run()).toEqual([expected, expected, 1, "n1"]);
});

it("should link re-exported modules and export only what other chunks read", () => {
	const fs = __non_webpack_require__("fs");
	const path = __non_webpack_require__("path");
	const shared = fs.readFileSync(
		path.join(__dirname, "chunks", "shared.chunk.mjs"),
		"utf-8"
	);
	// every re-exported module is linked, so the registry is empty
	expect(shared).toMatch(/__webpack_esm_modules__\s*=\s*\{\s*\}/);
	// `unused` no importer reads stays out of the scope's exports
	const exportedNames = /export\s*\{([^}]*)\}/
		.exec(shared)[1]
		.split(",")
		.map((specifier) => specifier.trim().split(/\s+/).pop());
	expect(exportedNames).toEqual(["$0x", "$0y", "$1", "$1n1", "$1n2", "$2p", "$2q"]);
	// a minimizer renames the declarations and reprints the export
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		const scope = shared;
		for (const declaration of ["const x = ", "const p = ", "const n1 = "]) {
			expect(scope).toContain(declaration);
		}
		const exported = scope
			.split("\n")
			.find((line) => line.startsWith("export { "));
		expect(exported).toBe(
			"export { x as $0x, y as $0y, ns_namespaceObject as $1, n1 as $1n1, n2 as $1n2, p as $2p, q as $2q };"
		);
	}
	// only page-a imports effect-barrel-a.js, so it stays in page-a's concatenation
	const pageA = fs.readFileSync(
		path.join(__dirname, "chunks", "page-a.chunk.mjs"),
		"utf-8"
	);
	expect(pageA).not.toMatch(/from\s*["'`]\.\/page-a\.chunk\.mjs/);
	// a minimizer extracts the pathinfo comment
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageA).toContain("./page-a.js + 1 modules");
	}
});
