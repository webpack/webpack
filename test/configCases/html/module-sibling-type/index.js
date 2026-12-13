import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("rewrites type=module in place when cloning a native module <script> sibling", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	// The split-out runtime is injected as a sibling <script>, cloned from the
	// original `<script type="module" src>`. Its `src` is swapped and its `type`
	// value is rewritten in place to `module` (the `typeValueRange` branch).
	expect(page).toMatch(
		/<script[^>]*\btype="module"[^>]*\bsrc="[^"]*html-runtime[^"]*\.mjs"/
	);

	// The entry chunk tag is a module script too.
	expect(page).toMatch(
		/<script[^>]*\btype="module"[^>]*\bsrc="entry\.mjs"/
	);

	// No unresolved source path survives.
	expect(page).not.toContain("./entry.js");
});
