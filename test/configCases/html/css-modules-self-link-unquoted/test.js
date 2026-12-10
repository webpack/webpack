const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should not quote a self-link's fragment after a path's `=`", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "index.html"), "utf-8");
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		// The minifier re-serializes the value, so check it decoded
		expect(quoteAttributes(page)).toContain(
			'<a href="../eq=#eq_index_html-style-1-a>b">one</a>'
		);
	} else {
		expect(page).toContain(
			"<a href=../eq=#eq_index_html-style-1-a&#62;b>one</a>"
		);
		expect(page).toMatchSnapshot();
	}
});
