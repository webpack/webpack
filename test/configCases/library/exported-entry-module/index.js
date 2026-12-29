import fs from "fs";
import path from "path";

/**
 * @param {string} name name of the build
 * @returns {string[]} the names its library exports
 */
const exportsOf = (name) =>
	Object.keys(__non_webpack_require__(path.join(__dirname, name, "main.js")));

for (const { name, errors, warnings } of __STATS__.children) {
	it(`should build without problems: ${name}`, () => {
		expect([errors, warnings]).toEqual([[], []]);
	});
}

for (const name of ["global", "css-between", "css-last", "css-single-runtime"]) {
	it(`should keep the exports of the module the startup runs last: ${name}`, () => {
		expect(exportsOf(name)).toEqual(["first", "second"]);
	});
}

it("should name a chunk after the export its module library picks", () => {
	const [first, second] = ["first", "second"].map((name) =>
		fs
			.readdirSync(path.join(__dirname, `export-${name}`))
			.filter((file) => file.endsWith(".mjs"))
	);
	expect(first).toHaveLength(1);
	expect(second).toHaveLength(1);
	expect(first).not.toEqual(second);
});
