import pageSource from "./page.html";
import utf8PageSource from "./utf8-page.html";
import quoteAttributes from "../_helpers/quoteAttributes.mjs";
const page = quoteAttributes(pageSource);
const utf8Page = quoteAttributes(utf8PageSource);

it("should keep the next attribute apart when a quoted type=module with no space after it is dropped", () => {
	expect(page).not.toContain("type=");
	expect(page).not.toContain("<scriptsrc");
	expect(page).not.toContain('"src');
	expect(page).toMatch(/<script charset="utf-8" defer src="entry\.js"><\/script>/);
	expect(page).toMatch(
		/<script charset="utf-8" defer src="other\.js" data-x="MARK"><\/script>/
	);
});

it("should keep the next attribute apart on a page that declares UTF-8", () => {
	expect(utf8Page).not.toContain("type=");
	expect(utf8Page).toMatch(/<script defer src="entry\d*\.js"><\/script>/);
	expect(utf8Page).toMatch(/<script defer src="other\d*\.js" data-x="MARK"><\/script>/);
});
