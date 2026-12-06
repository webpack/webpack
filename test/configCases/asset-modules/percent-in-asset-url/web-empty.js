import asset from "./asset.txt";

it("exports an escaped url on a web target with an empty public path", () => {
	expect(asset).toBe("asset%2550.txt");
});

it("resolves new URL(..., import.meta.url) to the escaped url", () => {
	expect(new URL("./asset.txt", import.meta.url).pathname).toMatch(
		/\/asset%2550\.txt$/
	);
});

it("escapes the file name of a preloaded asset url", () => {
	const url = new URL(
		"./url-only.txt" /* webpackPreload: true */,
		import.meta.url
	);

	expect(url.pathname).toMatch(/\/url-only%2550\.txt$/);
	expect(document.head._children).toContainEqual(
		expect.objectContaining({
			href: expect.stringMatching(/\/url-only%2550\.txt$/)
		})
	);
});
