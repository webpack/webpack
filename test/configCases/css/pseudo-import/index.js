import './style.modules.css';

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should compile", () => {
	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(css).toMatchSnapshot();
	}
});

it("should re-export", (done) => {
	import("./reexport.modules.css").then((module) => {
		try {
			expect(module).toEqual(nsObj({
				"className": "reexport_modules_css-className",
				"primary-color": "red",
				"secondary-color": "block",
			}));
		} catch(e) {
			done(e);
			return;
		}

		done()
	}, done)
});
