const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const read = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

it("should scope the same inline <style module> to each of its pages", () => {
	for (const page of ["a", "b"]) {
		const html = quoteAttributes(read(`${page}.html`));
		expect(html).toMatch(
			new RegExp(`\\.${page}_html-style-1-btn\\s*\\{\\s*color:\\s*red;?\\s*\\}`)
		);
		expect(html).toContain(
			`<button class="${page}_html-style-1-btn" id="${page}_html-style-1-help">${page}</button>`
		);
		expect(html).toContain(`<a href="#${page}_html-style-1-help">link</a>`);
	}
});
