const fs = require("fs");
const path = require("path");

const read = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

it("should scope the same inline <style module> to each of its pages", () => {
	for (const page of ["a", "b"]) {
		const html = read(`${page}.html`);
		expect(html).toContain(`.${page}_html-style-1-btn { color: red; }`);
		expect(html).toContain(
			`<button class="${page}_html-style-1-btn" id="${page}_html-style-1-help">${page}</button>`
		);
		expect(html).toContain(`<a href="#${page}_html-style-1-help">link</a>`);
	}
});
