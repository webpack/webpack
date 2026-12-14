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

it("should resolve a root-relative public path against the entry host", () => {
	expect(new URL("../_images/file.svg", import.meta.url).href).toBe(
		"https://example.com/images/file.svg"
	);
});
