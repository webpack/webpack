import fs from "fs";
import path from "path";

// never called: the chunk only has to exist for the CSS loading runtime to be
// emitted, and loading it here would use node's `fs`, which a worker lacks
export const loadStyled = () => import("./styled.js");

// The bracketed `(` keeps the needles from matching this file in the bundle,
// even once the minifier folds string expressions.
const diskRead = /\breadFile[(]/;
const domLink = /\.rel\s*=\s*["'`]stylesheet["'`]/;

it("keeps the node-only disk read out of a webworker build", () => {
	const source = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	expect(typeof loadStyled).toBe("function");
	expect(source).not.toMatch(diskRead);
	expect(source).toMatch(domLink);
});
