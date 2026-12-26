const fs = require("fs");
const path = require("path");

const name = path.basename(__filename).replace(/-test\.js$/, "");
const files = fs.readdirSync(__dirname).filter((file) => file.startsWith(`${name}-`));

if (name === "no-extract") {
	it("keeps the JavaScript of an unextracted page under every name", () => {
		expect(files).not.toContain(`${name}-page.html`);
		expect(files).toContain(`${name}-page.js`);
		expect(require(`./${name}-lib.js`)).toContain("<title>Page alias</title>");
	});
} else {
	it("emits the page and its script", () => {
		expect(files).toContain(`${name}-page.html`);
		expect(files).toContain(`${name}-app.js`);
	});

	it("exports the markup under the library name", () => {
		expect(require(`./${name}-lib.js`)).toContain("<title>Page alias</title>");
	});

	it("emits no JavaScript under the page-only name", () => {
		expect(files).not.toContain(`${name}-page.js`);
	});
}
