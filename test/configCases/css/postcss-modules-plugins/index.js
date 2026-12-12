import * as composes from "./postcss-modules-extract-imports.modules.css";
import * as local from "./postcss-modules-local-by-default.local.modules.css";
import * as global from "./postcss-modules-local-by-default.global.modules.css";
import * as pure from "./postcss-modules-local-by-default.pure.modules.css";
import * as scope from "./postcss-modules-scope.modules.css";
import * as values from "./postcss-modules-values.modules.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should work", () => {
	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	expect(composes).toMatchSnapshot();
	expect(local).toMatchSnapshot();
	expect(global).toMatchSnapshot();
	expect(pure).toMatchSnapshot();
	expect(scope).toMatchSnapshot();
	expect(values).toMatchSnapshot();
	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(css).toMatchSnapshot();
	}
});
