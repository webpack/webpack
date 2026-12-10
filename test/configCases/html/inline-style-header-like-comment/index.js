const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

it("should keep a <style> comment that only starts like a module header", () => {
	const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	expect(page).toMatch(/\.keep\s*\{\s*color:\s*red;?\s*\}/);
	expect(page).toMatch(/\.after\s*\{\s*color:\s*blue;?\s*\}/);
});
