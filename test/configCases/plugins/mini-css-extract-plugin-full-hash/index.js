it("should load a stylesheet whose name reads the compilation hash", () =>
	import(/* webpackChunkName: "lazy" */ "./lazy.css").then(() => {
		// The document reads the linked file from disk.
		expect(getComputedStyle(document.body).getPropertyValue("color")).toBe(
			"red"
		);
	}));

it("should link no stylesheet for a chunk without one", () =>
	import(/* webpackChunkName: "plain" */ "./plain").then((module) => {
		expect(module.default).toBe("plain");
		const links = Array.from(document.getElementsByTagName("link"));
		expect(links.some((link) => link.href.includes("plain"))).toBe(false);
	}));
