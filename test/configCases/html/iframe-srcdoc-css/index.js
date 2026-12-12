import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should process CSS inside <iframe srcdoc> (@import, url(), and <link>)", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	// `<style>@import "./imported.css"</style>` has no `=` and no `url(`, so it
	// survives the `SRCDOC_ASSET_REGEXP` pre-filter only via `@import`; the
	// imported stylesheet is resolved and inlined into the `<style>`.
	expect(page).toMatch(/color:\s*red/);
	expect(page).not.toContain("@import");

	// `url("./pixel.png")` inside a `<style>` is rewritten like any other asset.
	expect(page).toContain("url(handled-pixel.png)");

	// `<link rel="stylesheet" href="./linked.css">` is valid in srcdoc: an
	// `about:srcdoc` document inherits its container's base URL, so the href resolves
	// against this file. webpack bundles it and rewrites the href.
	expect(page).toMatch(
		/srcdoc="<link rel=(&quot;)?stylesheet(&quot;)? href=(&quot;)?[^"]+\.css(&quot;)?>"/
	);
	expect(page).not.toContain("./linked.css");

	// All three srcdoc documents reference an asset, so each becomes a module.
	const ids = __STATS__.modules.map((m) => m.identifier || m.name || "");
	expect(ids.filter((id) => id.includes("data:text/html"))).toHaveLength(3);
});
