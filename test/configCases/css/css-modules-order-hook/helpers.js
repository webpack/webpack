import fs from "fs";
import path from "path";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

export function expectCssOrder(variant, idx, expected, done) {
	__non_webpack_require__(`./${variant}-lazy4_js.bundle${idx}.js`);
	Promise.all([
		import("./lazy1.css"),
		import("./lazy2.css"),
		import("./lazy3.css"),
		import("./lazy4.js")
	]).then(() => {
		try {
			const matches = fs
				.readFileSync(
					path.join(__dirname, `${variant}-css.bundle${idx}.css`),
					"utf-8"
				)
				// The minimizer drops the space after the colon.
				.match(/color:\s*([a-z0-9])/g)
				.map(match => match[match.length - 1]);
			const expectedOrder = expected.split("");
			// The minimizer drops a rule a later one with the same selector overrides, so
			// its output keeps the order with some of the rules gone.
			if (MINIMIZE) {
				let index = 0;
				for (const color of expectedOrder) if (color === matches[index]) index++;
				expect(index).toBe(matches.length);
				expect(matches[matches.length - 1]).toBe(expectedOrder[expectedOrder.length - 1]);
			} else {
				expect(matches).toEqual(expectedOrder);
			}
			done();
		} catch (e) {
			done(e);
		}
	}, done);
}
