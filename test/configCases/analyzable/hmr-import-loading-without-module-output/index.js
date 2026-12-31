const fs = require("fs");

// Never loaded: a script the runner evaluates has no `import()` of its own.
export const load = () => import(/* webpackChunkName: "lazy" */ "./lazy");

it("should read the public path at runtime without module output", () => {
	const code = fs.readFileSync(__filename, "utf8");
	const base = `import("./" + ${"__webpack_require__"}.p + `;
	// Built at runtime so the needles are no source string literals here.
	expect(code).toContain(`${base}${"__webpack_require__"}.u(chunkId))`);
	expect(code).toContain(`url = "./" + ${"__webpack_require__"}.p + `);
	expect(code).not.toContain(`${"@@"}webpackAnalyzableChunk`);
});
