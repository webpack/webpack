import fs from "fs";
import path from "path";

export const check = (name, url, resolved) => {
	const read = (file) =>
		fs.readFileSync(
			path.join(__STATS__.children[__STATS_I__].outputPath, file),
			"utf8"
		);
	// The chunk holding the consumer names the asset and preloads it.
	const code = read(`${SHARED_CONSUMER ? "shared" : name}-${__STATS_I__}.mjs`);

	it(`should resolve the asset from ${name}`, () => {
		expect(url.pathname).toMatch(/\/asset\.txt$/);
		expect(resolved).toBe(url.href);
	});

	it(`should name the asset in the code ${name} runs`, () => {
		expect(code).toMatch(/["'`]\.\/asset\.txt["'`],\s*import\.meta\.url/);
		expect(read("asset.txt")).toContain("the asset content");
	});

	it(`should preload the asset from ${name}`, () => {
		// Both entries share one document, so a link in it may be the other one's.
		expect(code).toMatch(
			/\.LA\(new URL\("\.\/asset\.txt", import\.meta\.url\)\.href, "fetch"/
		);

		const link = document.head._children.find(
			(element) =>
				element._type === "link" && element.href.endsWith("/asset.txt")
		);

		expect(link).toBeDefined();
		expect(link.rel).toBe("preload");
		expect(link.as).toBe("fetch");
	});
};
