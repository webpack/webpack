import { button } from "./button.module.css";
import inlineText from "./button.module.css?inline";
import pageText from "./page.css?inline";
import sheet from "./button.module.css" with { type: "css" };

const selector = new RegExp(`\\.${button.replace(/[-]/g, "\\-")}\\s*\\{`);

it("should name a class the same when imported with a query", () => {
	expect(inlineText).toMatch(selector);
});

it("should name a class the same when imported as a stylesheet", () => {
	const text = Array.from(sheet.cssRules, (rule) => rule.cssText).join("\n");
	expect(text).toMatch(selector);
});

it("should name a class the same when @imported into a text import", () => {
	expect(pageText).toMatch(selector);
});
