import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should rewrite <link rel=preload/prefetch> of a bundled script/style to chunk URLs", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	// `as="script"` preload/prefetch → JS chunk URL, tag otherwise kept.
	expect(page).not.toContain('href="./preload-script.js"');
	expect(page).not.toContain('href="./prefetch-script.js"');
	expect(page).toMatch(
		/<link rel="preload" as="script" href="preload-script\.js">/
	);
	expect(page).toMatch(
		/<link rel="prefetch" as="script" href="prefetch-script\.js">/
	);

	// `as="style"` preload → CSS chunk URL.
	expect(page).not.toContain('href="./preload-style.css"');
	expect(page).toMatch(
		/<link rel="preload" as="style" href="preload-style\.css">/
	);

	// `webpackIgnore` leaves the resource hint untouched.
	expect(page).toContain('<link rel="preload" as="script" href="./ignored.js">');

	// A resource hint references exactly one URL — no sibling tags are injected.
	expect(page).not.toContain("<script");
});
