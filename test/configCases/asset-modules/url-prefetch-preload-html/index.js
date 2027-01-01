import page from "./page.html";

const findLink = (predicate) =>
	document.head._children.find(
		(el) => el._type === "link" && predicate(el)
	);

it("should apply output.resourceHints rules to HTML <img src> asset deps", () => {
	// The HTML module references `./image.png` via `<img src>`. The
	// matching `resourceHints` rule should inject a `<link rel="prefetch">`
	// with the configured fetchPriority.
	const link = findLink((l) => l.href.endsWith("/image.png"));
	expect(link).toBeDefined();
	expect(link.rel).toBe("prefetch");
	expect(link.as).toBe("image");
	expect(link.getAttribute("fetchpriority")).toBe("low");
});

it("should let an `<!-- webpackPreload: true -->` comment before a tag override the rule default", () => {
	// `logo.png` matches the PNG rule (prefetch), but the HTML comment
	// right before the `<img>` lifts it to preload.
	const link = findLink((l) => l.href.endsWith("/logo.png"));
	expect(link).toBeDefined();
	expect(link.rel).toBe("preload");
});

it("should let an `<!-- webpackPrefetch: false -->` comment turn the rule default off", () => {
	expect(findLink((l) => l.href.endsWith("/off.png"))).toBeUndefined();
});

it("should turn the rule default off for every url of the tag", () => {
	expect(page).toContain("https://example.com/public/off-1x.png 1x");
	expect(page).toContain("https://example.com/public/off-2x.png 2x");
	expect(findLink((l) => l.href.endsWith("/off-1x.png"))).toBeUndefined();
	expect(findLink((l) => l.href.endsWith("/off-2x.png"))).toBeUndefined();
});

it("should turn a hint on for the first url of the tag only", () => {
	expect(findLink((l) => l.href.endsWith("/on-1x.png")).rel).toBe("preload");
	expect(findLink((l) => l.href.endsWith("/on-2x.png")).rel).toBe("prefetch");
});
