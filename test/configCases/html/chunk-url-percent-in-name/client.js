import page from "./string-page.html";

it("should escape the urls of a page exported to a JavaScript chunk", () => {
	const requested = page
		.match(/(?<=\bsrc=["']?)[^"'\s>]+/g)
		.map(decodeURIComponent);
	expect(requested.length).toBeGreaterThan(0);
	expect(__STATS__.assets.map((asset) => asset.name)).toEqual(
		expect.arrayContaining(requested)
	);
});
