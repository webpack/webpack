import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should bundle an absolute http(s) URL referenced from HTML when experiments.buildHttp is enabled", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
	// The remote URL is fetched (from the lockfile cache) and rewritten to a
	// local, hashed asset — like any other asset URL.
	expect(page).not.toContain("https://raw.githubusercontent.com");
	expect(page).toMatch(/<img src="[0-9a-f]+\.svg" alt="remote">/);
});
