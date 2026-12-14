import textA from "./text-a.css";
import textB from "./text-b.css";
import sheetA from "./sheet-a.css";
import sheetB from "./sheet-b.css";
import { "link-a-class" as linkAClass } from "./link-a.module.css";
import "./style-a.css";
import "./style-b.css";

it("should concatenate text exportType modules", () => {
	expect(typeof textA).toBe("string");
	expect(textA).toMatch(/color:\s*red/);
	expect(textA).toMatch(/font-size:\s*12px/);

	expect(typeof textB).toBe("string");
	expect(textB).toMatch(/color:\s*blue/);
});

it("should concatenate css-style-sheet exportType modules", () => {
	expect(sheetA).toBeInstanceOf(CSSStyleSheet);
	expect(sheetA._cssText).toMatch(/color:\s*green/);
	expect(sheetA._cssText).toMatch(/font-weight:\s*(?:bold|700)/);

	expect(sheetB).toBeInstanceOf(CSSStyleSheet);
	expect(sheetB._cssText).toMatch(/color:\s*purple/);
});

it("should concatenate link exportType (CSS modules) and export class names", (done) => {
	expect(typeof linkAClass).toBe("string");
	expect(linkAClass.length).toBeGreaterThan(0);

	const links = [...document.getElementsByTagName("link")];
	expect(links.length).toBeGreaterThan(0);
	const allCss = links.map(l => l.sheet.css).join("\n");
	expect(allCss).toMatch(/text-align:\s*center/);
	expect(allCss).toMatch(/letter-spacing:\s*1px/);

	import(/* webpackChunkName: "link-b" */ "./link-b.module.css").then(({ "link-b-class": linkBClass }) => {
		expect(typeof linkBClass).toBe("string");
		expect(linkBClass.length).toBeGreaterThan(0);
		expect(linkAClass).not.toBe(linkBClass);

		const allLinks = [...document.getElementsByTagName("link")];
		const allCss = allLinks.map(l => l.sheet.css).join("\n");
		expect(allCss).toMatch(/text-align:\s*right/);
		done();
	}, done);
});

it("should concatenate style exportType modules and inject <style> tags", () => {
	const styles = [...document.getElementsByTagName("style")];
	const allCss = styles.map(s => s.textContent).join("\n");
	expect(allCss).toMatch(/color:\s*orange/);
	expect(allCss).toMatch(/font-style:\s*italic/);
	expect(allCss).toMatch(/color:\s*(?:magenta|#f0f)/);
});

it("should concatenate all modules into one concatenated module", () => {
	const concatModules = __STATS__.modules.filter(m => m.modules);
	expect(concatModules.length).toBe(1);
	// index.js + 2 text + 1 text-dep + 2 sheet + 1 sheet-dep + 1 link + 1 link-dep
	// + 2 style + 1 style-dep = 12
	expect(concatModules[0].modules.length).toBeGreaterThanOrEqual(12);
});
