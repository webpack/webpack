import { longName, a, unused } from "external";

const { readFileSync } = require("fs");
const { join } = require("path");

it("should preserve renamed and unchanged external exports", () => {
	expect(longName).toBe(42);
	expect(a).toBe(1);
});

it("should remap external exports only when names change", () => {
	expect(
		readFileSync(join(__dirname, `external${__STATS_I__}.js`), "utf8")
	).toMatchSnapshot();
});
