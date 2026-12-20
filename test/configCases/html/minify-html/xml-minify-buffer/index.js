const fs = require("fs");
const path = require("path");

it("should minify an XML asset given as a Buffer, read as UTF-8", () => {
	expect(fs.readFileSync(path.join(__dirname, "data.xml"), "utf8")).toBe(
		'<a title="café">x</a>'
	);
});
