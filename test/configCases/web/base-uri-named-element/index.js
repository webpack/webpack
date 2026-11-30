it("should resolve new URL() when an element named baseURI shadows the document's", () => {
	expect(typeof document.baseURI).toBe("object");
	const url = new URL("./file.txt", import.meta.url);
	expect(url.href).toMatch(/^https:\/\/test\.cases\/path\/[\da-f]+\.txt$/);
});
