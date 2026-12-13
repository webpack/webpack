import { longName, a, unused } from "external";

const { readFileSync } = require("fs");
const { join } = require("path");

it("should preserve renamed and unchanged external exports", () => {
	expect(longName).toBe(42);
	expect(a).toBe(1);
});

it("should remap external exports only when names change", () => {
	const source = readFileSync(join(__dirname, `external${__STATS_I__}.js`), "utf8");
	if (__STATS_I__ === 0) {
		expect(source).toMatch(
			/^module\.exports\s*=\s*__WEBPACK_EXTERNAL_MODULE_external__;?$/
		);
	} else {
		// `b` reads the export under its external name
		expect(source).toMatch(/\.longName\b/);
	}
	// a minimizer reprints the emitted code
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source).toMatchSnapshot();
	}
});
