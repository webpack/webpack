// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const prod = process.env.NODE_ENV === "production";

it("should allow to create css modules", done => {
  import("./use-style-global.js").then(({ default: x }) => {
		try {
			expect(x).toMatchSnapshot(prod ? "global prod" : "global dev");

			const fs = __non_webpack_require__("fs");
			const path = __non_webpack_require__("path");
			if (__STATS_I__ === 4 || __STATS_I__ === 5) {
				const cssOutputFilename = prod
					? `244.bundle${__STATS_I__}.css`
					: `use-style-global_js.bundle${__STATS_I__}.css`;

				const cssContent = fs.readFileSync(
					path.join(__dirname, cssOutputFilename),
					"utf-8"
				);
				// The snapshot is of unminified output, under a hint of its own so skipping
				// it leaves the class map snapshots' keys alone.
				if (!MINIMIZE) {
					expect(cssContent).toMatchSnapshot(
						prod ? "global prod css" : "global dev css"
					);
				}
			}
		} catch (e) {
			return done(e);
		}
		done();
	}, done);
});
