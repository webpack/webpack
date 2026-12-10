const fs = require("fs");
const path = require("path");

const a = require("./a");
const pkg = require("pkg");

it("should name modules in pathinfo comments relative to the context", () =>
	import(/* webpackChunkName: "async" */ "./async").then(({ default: b }) => {
		expect(a).toBe("a");
		expect(pkg).toBe("pkg");
		expect(b).toBe("b");

		// a minimizer moves the pathinfo comments into a license file
		const MINIMIZE = process.env.WEBPACK_TEST_MINIMIZE;
		const read = (file) =>
			fs.readFileSync(MINIMIZE ? `${file}.LICENSE.txt` : file, "utf-8");
		const main = read(__filename);
		const chunk = read(path.join(__dirname, "async.js"));

		expect(main).toMatch(
			MINIMIZE ? /\/\*! \.\/a \*\// : /__webpack_require__\(\/\*! \.\/a \*\/ /
		);
		expect(main).toContain("!*** ./node_modules/pkg/index.js ***!");
		expect(chunk).toContain("!*** ./async.js ***!");
		expect(chunk).toContain("!*** ./b.js ***!");
		// the absolute context names the suite's directory, which the bundle,
		// and so this comment, must not: the literal is split for that reason
		for (const source of [main, chunk]) {
			expect(source).not.toContain("config" + "Cases");
		}
	}));
