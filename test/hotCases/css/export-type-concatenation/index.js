import { textA, textB, sheetA, sheetB, linkAClass, linkBClass, styleB } from "./lib.js";

it("should handle HMR for all exportTypes with concatenation", function (done) {
	// Verify modules are concatenated: only index.js and lib.js (+ update helper)
	// should exist as separate modules, all CSS modules should be inlined into lib.js
	const moduleIds = Object.keys(__webpack_require__.m);
	const appModules = moduleIds.filter(id => !id.includes("update"));
	expect(appModules.length).toBe(2);

	// Initial state: text
	expect(typeof textA).toBe("string");
	expect(textA).toMatch(/color:\s*red\b/);
	expect(textA).toMatch(/font-size:\s*12px\b/);
	expect(typeof textB).toBe("string");
	expect(textB).toMatch(/color:\s*blue\b/);

	// Initial state: css-style-sheet
	expect(sheetA).toBeInstanceOf(CSSStyleSheet);
	expect(sheetA._cssText).toMatch(/color:\s*green\b/);
	expect(sheetA._cssText).toMatch(/font-weight:\s*(?:bold|700)\b/);
	expect(sheetB).toBeInstanceOf(CSSStyleSheet);
	expect(sheetB._cssText).toMatch(/color:\s*purple\b/);

	// Initial state: style (style-a has @import of style-a-dep)
	expect(typeof styleB).toBe("string");
	const allStyles = () => Array.from(window.document.getElementsByTagName("style")).map(s => s.textContent);
	expect(allStyles().some(c => /color:\s*red\b/.test(c))).toBe(true);
	expect(allStyles().some(c => /font-size:\s*12px\b/.test(c))).toBe(true);
	expect(allStyles().some(c => /color:\s*blue\b/.test(c))).toBe(true);

	// Initial state: link
	expect(typeof linkAClass).toBe("string");
	expect(linkAClass.length).toBeGreaterThan(0);
	expect(typeof linkBClass).toBe("string");
	expect(linkBClass.length).toBeGreaterThan(0);
	const allLinks = () => [...window.document.getElementsByTagName("link")];
	const allLinkCss = () => allLinks().map(l => l.sheet.css).join("\n");
	expect(allLinkCss()).toMatch(/text-align:\s*center\b/);
	expect(allLinkCss()).toMatch(/letter-spacing:\s*1px\b/);
	expect(allLinkCss()).toMatch(/text-align:\s*right\b/);

	module.hot.accept(
		["./lib.js"],
		() => {
			// After HMR: text
			expect(textA).toMatch(/font-size:\s*14px\b/);
			expect(textB).toMatch(/color:\s*(?:cyan|#0ff)\b/);

			// After HMR: css-style-sheet
			expect(sheetA._cssText).toMatch(/font-weight:\s*(?:normal|400)\b/);
			expect(sheetB._cssText).toMatch(/color:\s*violet\b/);

			// After HMR: style (style-a no longer has @import after update)
			expect(typeof styleB).toBe("string");
			expect(allStyles().length).toBe(2);
			expect(allStyles().some(c => /font-size:\s*12px\b/.test(c))).toBe(false);
			expect(allStyles().some(c => /color:\s*blue\b/.test(c))).toBe(true);

			// After HMR: link
			expect(allLinkCss()).toMatch(/letter-spacing:\s*2px\b/);
			expect(allLinkCss()).toMatch(/text-align:\s*left\b/);
		}
	);

	NEXT(
		require("../../update")(done, true, () => {
			done();
		})
	);
});

module.hot.accept();
