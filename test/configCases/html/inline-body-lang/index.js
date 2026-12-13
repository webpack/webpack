const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));

/**
 * @param {string} selector class selector of the rule
 * @param {string} declarations the rule's declarations, as `name: value`
 * @returns {RegExp} the rule, minified or not
 */
const ruleRegExp = (selector, declarations) =>
	new RegExp(
		`${selector.replace(/\./g, "\\.")}\\s*\\{\\s*${declarations.replace(
			/:\s*/,
			":\\s*"
		)};?\\s*\\}`
	);

/**
 * @param {string} selector selector opening the sheet
 * @returns {string} the sheet's `<style>` body
 */
const sheetOf = (selector) => {
	const start = page.lastIndexOf("<style", page.indexOf(selector));
	return page.slice(start, page.indexOf("</style>", start));
};

it("should leave a <style> in CSS as it was", () => {
	for (const [selector, color] of [
		[".plain", "red"],
		[".css-lang", "blue"]
	]) {
		const sheet = sheetOf(selector);
		expect(sheet).toContain("css data:text/css;base64,");
		expect(sheet).toMatch(ruleRegExp(selector, `color: ${color}`));
		expect(sheet).not.toContain("by-");
	}
});

it("should type a <style lang> body as its language's files", () => {
	const less = sheetOf(".less-lang");
	expect(less).toContain("css data:text/less;base64,");
	expect(less).not.toContain("@accent");
	expect(less).toMatch(/\.less-lang\s*\{\s*color:\s*green;?\s*\}/);
	expect(less).toMatch(
		/\.less-lang \.nested\s*\{\s*background:\s*url\(handled-pixel\.png\);?\s*\}/
	);

	for (const [selector, color, marker, mediaType] of [
		[".scss-lang", "purple", "by-scss-rule", "text/x-scss"],
		[".styl-lang", "teal", "by-stylus-rule", "text/stylus"],
		[".postcss-lang", "olive", "by-postcss-rule", "text/x-postcss"]
	]) {
		const sheet = sheetOf(selector);
		expect(sheet).toContain(`css data:${mediaType};base64,`);
		expect(sheet).toMatch(ruleRegExp(selector, `color: ${color}`));
		// A loader resolves from the page's directory, not from `data:text`.
		expect(sheet).toMatch(ruleRegExp(`.${marker}-from-page-directory`, "order: 1"));
	}
});

it("should leave a <style lang> no media type can name in CSS", () => {
	const sheet = sheetOf(".attribute-lang");
	expect(sheet).toContain("css data:text/css;base64,");
	expect(sheet).toMatch(/\$accent:\s*navy/);
	expect(sheet).not.toContain("by-");
});

it("should build a <style> whose lang names a script language as CSS", () => {
	const sheet = sheetOf(".ts-lang");
	expect(sheet).toContain("css data:text/x-ts;base64,");
	expect(sheet).toMatch(/\.ts-lang\s*\{\s*color:\s*maroon;?\s*\}/);
});

it("should type a <script lang> body as its language's files", () => {
	// `exec` in a loop: `String.prototype.matchAll` is newer than Node 10.
	const scriptSrcRegExp = /<script src="([^"]+)"/g;
	const sources = [];
	let match;
	while ((match = scriptSrcRegExp.exec(page)) !== null) {
		sources.push(fs.readFileSync(path.resolve(__dirname, match[1]), "utf-8"));
	}
	const scripts = sources.join("\n");
	expect(scripts).toMatch(/window\.inlineScriptLang\s*=\s*["'`]SHOUT["'`]/);
	expect(scripts).toMatch(/window\.inlineScriptPlain\s*=\s*["'`]plain["'`]/);
	expect(scripts).toMatch(/window\.inlineScriptJs\s*=\s*["'`]js["'`]/);
	expect(scripts).toMatch(/window\.inlineScriptInvalid\s*=\s*["'`]invalid["'`]/);
	// The minifier drops the module comment naming the source
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(scripts).toContain("data:text/x-upper;base64,");
	}
});
