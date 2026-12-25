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
		expect(files).toContain("inline-page.html");
		expect(files).not.toContain("inline-app.js");
		expect(files).not.toContain("inline-page.js");
		expect(read("inline-page.html")).toContain("STARTUP");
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
