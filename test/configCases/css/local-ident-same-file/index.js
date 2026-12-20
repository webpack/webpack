import { button } from "./button.module.css";
import inlineText from "./button.module.css?inline";
import pageText from "./page.css?inline";
import sheet from "./button.module.css" with { type: "css" };

const selector = new RegExp(`\\.${button.replace(/[-]/g, "\\-")}\\s*\\{`);
const sheetText = () =>
	Array.from(sheet.cssRules, (rule) => rule.cssText).join("\n");

if (SAME_NAMES) {
	it("should name a class the same when imported with a query", () => {
		expect(inlineText).toMatch(selector);
	});

	it("should name a class the same when imported as a stylesheet", () => {
		expect(sheetText()).toMatch(selector);
	});

	it("should name a class the same when @imported into a text import", () => {
		expect(pageText).toMatch(selector);
	});
} else {
	it("should name a class per module when the name holds a module's own id or hash", () => {
		expect(button).toMatch(/-button$/);
		expect(inlineText).toMatch(/-button\s*\{/);
		expect(inlineText).not.toMatch(selector);
	});
}
