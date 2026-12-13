import "./styles-1.link.css";
import "./styles-2.link.css";
import "./styles-3.link.css";
import text from "./styles-4.text.css";
import textImport from "./import.text.css";
import styleSheet from "./styles-5.css-style-sheet.css";
import "./styles-6.style.css";
import textInherited from "./styles-7.text.css";
import textInheritedDirect from "./inherit-charset.text.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should handle `@charset` at-rule", () => {
	const links = document.getElementsByTagName("link");
	const css1 = [];

	for (const link of links) {
		css1.push(link.sheet.css);
	}

	// The snapshots are of unminified output.
	if (!MINIMIZE) {
		expect(css1).toMatchSnapshot();
		expect(text).toMatchSnapshot();
		expect(textImport).toMatchSnapshot();
		expect(styleSheet._cssText).toMatchSnapshot();
		expect(textInherited).toMatchSnapshot();
		expect(textInheritedDirect).toMatchSnapshot();
	}
	// styles-7 has its own @charset and imports a module that inherits its @charset.
	// inherit-charset has no own @charset but imports one with @charset.
	// In both, the final text must contain exactly one `@charset` directive at byte 0.
	if (MINIMIZE) {
		// The minimizer declares one only where the text needs it, and these are ASCII.
		expect(textInherited).not.toContain("@charset");
		expect(textInheritedDirect).not.toContain("@charset");
	} else {
		expect(textInherited.match(/@charset/g)).toEqual(["@charset"]);
		expect(textInheritedDirect.match(/@charset/g)).toEqual(["@charset"]);
		expect(textInherited.startsWith('@charset "UTF-8";\n')).toBe(true);
		expect(textInheritedDirect.startsWith('@charset "UTF-8";\n')).toBe(true);
	}

	const styles = window.document.getElementsByTagName("style");
	const css2 = [];

	for (const style of [...styles]) {
		css2.push(style.textContent);
	}

	if (!MINIMIZE) expect(css2).toMatchSnapshot();
});
