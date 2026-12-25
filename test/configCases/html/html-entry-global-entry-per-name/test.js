const fs = require("fs");
const path = require("path");

const name = path.basename(__filename).replace(/-test\.js$/, "");
const files = fs.readdirSync(__dirname).filter((file) => file.startsWith(`${name}-`));
/**
 * @param {string} file a file in the output directory
 * @returns {string} its content
 */
const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");

if (name === "inline") {
	it("drops the script a page inlines, a global entry's code in it", () => {
		expect(files).toContain(`${name}-page.html`);
		// Built from `name`: a literal file name here would count as a reference
		// to the script and keep it.
		expect(files).not.toContain(`${name}-app.js`);
		expect(files).not.toContain(`${name}-page.js`);
		expect(read(`${name}-page.html`)).toContain("STARTUP");
	});
} else {
	it("gives a global entry to a library name of a page", () => {
		expect(files).toContain(`${name}-page.html`);
		// The library name and the page's script run the startup code.
		expect(read(`${name}-lib.js`)).toContain("STARTUP");
		expect(read(`${name}-app.js`)).toContain("STARTUP");
	});

	if (name === "library-first") {
		it("keeps the markup a library name of a page exports", () => {
			expect(require("./library-first-lib.js")).toContain(
				"<title>Global entry</title>"
			);
		});
	}
}
