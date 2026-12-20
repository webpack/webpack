it("should keep the rule's public path over an output public path function", () => {
	expect(new URL("./file.txt", import.meta.url).href).toBe(
		"https://example.com/app/images/file.txt"
	);
});
