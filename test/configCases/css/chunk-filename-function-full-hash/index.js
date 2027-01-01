it("should link a stylesheet whose name reads the compilation hash", () =>
	import(/* webpackChunkName: "lazy" */ "./lazy.css").then(() => {
		// The document reads the linked file from disk.
		expect(getComputedStyle(document.body).getPropertyValue("color")).toBe(
			"red"
		);
	}));
