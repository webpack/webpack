const fs = require("fs");
const path = require("path");

it("should minify a fragment page in its context, keeping its rows", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "rows.html"), "utf-8");
	// The minimizer unquotes the attribute; a document parse would drop the row.
	expect(page).toMatch(/^<tr>\s*<td background=cell\.png>1/);
});
