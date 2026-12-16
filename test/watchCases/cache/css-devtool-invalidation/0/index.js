import css from "./style.css";

it(`should invalidate the cached CSS map for ${devtoolCase}`, () => {
	expect(typeof css).toBe("string");
	const map = readCssMap();
	const hidden = devtoolCase === "inline-to-hidden"
		? WATCH_STEP === "1"
		: devtoolCase === "hidden-to-inline" && WATCH_STEP === "0";
	if (hidden) {
		expect(map).toBeUndefined();
	} else {
		expect(map).toBeDefined();
		if (devtoolCase === "map-template" && WATCH_STEP === "1") {
			expect(map.sources).toContain("webpack://custom/./style.css");
		}
		if (devtoolCase === "nosources" && WATCH_STEP === "1") {
			expect(map.sourcesContent).toBeUndefined();
		} else {
			expect(map.sourcesContent).toBeDefined();
		}
	}
});
