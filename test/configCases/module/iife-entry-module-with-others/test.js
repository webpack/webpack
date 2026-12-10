const fs = require("fs");
const path = require("path");

it("IIFE should present when `avoidEntryIife` is disabled, and avoided when true", () => {
	const trueSource = fs.readFileSync(path.join(__dirname, "module-avoidEntryIife-true.mjs"), "utf-8");
	const falseSource = fs.readFileSync(path.join(__dirname, "module-avoidEntryIife-false.mjs"), "utf-8");
	const wrappedSource = fs.readFileSync(path.join(__dirname, "module-avoidEntryIife-wrapped.mjs"), "utf-8");
	expect(trueSource).not.toContain('This entry needs to be wrapped in an IIFE');
	expect(wrappedSource).not.toContain('This entry needs to be wrapped in an IIFE');
	// a minimizer renames locals and drops the comment naming why the entry is wrapped
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		// a wrapped body's own local is not one of its free names, so the entry's is kept
		expect(wrappedSource).toContain('let wrappedLocal = 1');
		expect(falseSource).toContain('This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.');
	}
});
