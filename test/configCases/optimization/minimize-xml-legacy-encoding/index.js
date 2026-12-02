it("emits the legacy-encoded SVG", () => {
	expect(
		new URL(
			"../../../fixtures/xml/scour-encoding-iso-8859-15/source.bin",
			import.meta.url
		).href
	).toMatch(/legacy\.svg$/);
});
