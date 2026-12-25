import fs from "fs";
import path from "path";

// Reassign the public path at runtime, then reference the chunk statically (the
// load is never executed — the assertion only inspects the generated source).
__webpack_public_path__ = "https://cdn.runtime.example.com/";
const load = () => import(/* webpackChunkName: "dynamic" */ "./dynamic.js");

it("should bake the reassigned public path rather than the configured one", () => {
	expect(typeof load).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	// The `__webpack_public_path__ = …` assignment still compiles to a `.p` write:
	// everything else in the runtime goes on reading the slot.
	expect(bundle).toContain(`${"__webpack_require__"}.p =`);
	// One unconditional assignment of a literal settles the value every specifier in
	// this runtime is read against, so `output.publicPath` is not what it spells.
	expect(bundle).toMatch(
		/import\((?:\/\*[^*]*\*\/\s*)?"https:\/\/cdn\.runtime\.example\.com\/dynamic\.mjs"\)/
	);
	expect(bundle).not.toContain(`https://cdn.example.com/${"assets"}/dynamic.mjs`);
});
