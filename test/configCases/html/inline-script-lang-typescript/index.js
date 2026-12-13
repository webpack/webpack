const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

it("should strip the types of a <script lang=\"ts\"> body with no configuration", () => {
	const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	const match = /<script src="([^"]+)" lang="ts"><\/script>/.exec(page);
	expect(match).not.toBeNull();
	const script = fs.readFileSync(path.resolve(__dirname, match[1]), "utf-8");
	expect(script).toMatch(/window\.inlineTypeScriptAnswer\s*=/);
	expect(script).not.toContain(": number");
	// The minifier drops the module comment and folds `answer` to its value
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(script).toContain("data:text/typescript;base64,");
		expect(script).toContain("window.inlineTypeScriptAnswer = answer");
		expect(script).toContain("value * 2");
	}
});
