const fs = require("fs");
const path = require("path");

it("should place the banner after the code when footer is set", () => {
	const file = path.join(__dirname, "footer.js");
	const lines = fs.readFileSync(file, "utf-8").split("\n");
	expect(lines[0]).not.toContain("banner is a string");
	// a minimizer moves the banner into a license file, so its place is lost
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(fs.readFileSync(`${file}.LICENSE.txt`, "utf-8")).toContain(
			"/*! banner is a string */"
		);
	} else {
		expect(lines[lines.length - 1]).toBe("/*! banner is a string */");
	}
});
