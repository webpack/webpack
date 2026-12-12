import { state } from "./counter.js";
import "./used.js";
import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should build a preload/prefetch target that is also used in code and as a real entry", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	// The real `<script src>` entry is rewritten to its chunk URL.
	expect(page).not.toContain('src="./shared.js"');
	expect(page).toMatch(/<script src="shared\d*\.js"><\/script>/);

	// Both the preload and prefetch of `shared.js` are rewritten to chunk
	// URLs — an entry being preloaded is not a conflict.
	expect(page).not.toContain('href="./shared.js"');
	expect(page).toMatch(/<link rel="preload" as="script" href="shared\d*\.js">/);
	expect(page).toMatch(/<link rel="prefetch" as="script" href="shared\d*\.js">/);

	// `used.js` is preloaded and also imported from code — its hint is
	// still rewritten to a chunk URL.
	expect(page).not.toContain('href="./used.js"');

	// A resource hint injects no sibling tags.
	expect(page).not.toContain("<script>");
});

it("should execute code-imported and entry modules exactly once", () => {
	// `used.js` is reachable from index.js, shared.js and the preload/prefetch
	// entries, yet the module is shared in the graph — the code-imported copy
	// runs exactly once for this runtime.
	expect(state.count).toBe(1);
});
