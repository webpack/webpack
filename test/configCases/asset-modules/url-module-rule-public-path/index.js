import importedUrl from "../_images/file.jpg";

it("should use the rule's public path for an asset used only as a URL", () => {
	expect(new URL("../_images/file.png", import.meta.url).href).toBe(
		"https://example.com/app/images/file.png"
	);
});

it("should resolve the rule's public path against the entry base URI", () => {
	expect(importedUrl).toBe("images/file.jpg");
	expect(new URL("../_images/file.jpg", import.meta.url).href).toBe(
		"https://example.com/app/images/file.jpg"
	);
});

// Root-relative reaches the same place from any base, as `output.publicPath` does.
it("should keep a root-relative public path", () => {
	expect(new URL("../_images/file.svg", import.meta.url).pathname).toBe(
		"/images/file.svg"
	);
});
