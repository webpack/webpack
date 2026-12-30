it("should not prefetch or preload when the options are false", () => {
	import.meta.webpackContext("./dir-on", {
		mode: "lazy",
		chunkName: "on",
		prefetch: true,
		preload: true
	});
	import.meta.webpackContext("./dir-off", {
		mode: "lazy",
		chunkName: "off",
		prefetch: false,
		preload: false
	});

	const links = document.head._children;
	expect(links.length).toBeGreaterThan(0);
	for (const link of links) {
		expect(link.href).not.toContain("off");
	}
});