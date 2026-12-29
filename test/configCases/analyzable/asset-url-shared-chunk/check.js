import fs from "fs";
import path from "path";

export const check = (name, url, resolved) => {
	const read = (file) =>
		fs.readFileSync(
			path.join(__STATS__.children[__STATS_I__].outputPath, file),
			"utf8"
		);

	it(`should resolve the asset from ${name}`, () => {
		expect(url.pathname).toMatch(/\/asset\.txt$/);
		expect(resolved).toBe(url.href);
	});

	it(`should name the asset in the code ${name} runs`, () => {
		const consumer = SHARED_CONSUMER ? "shared" : name;

		expect(read(`${consumer}-${__STATS_I__}.mjs`)).toMatch(
			/["'`]\.\/asset\.txt["'`],\s*import\.meta\.url/
		);
		expect(read("asset.txt")).toContain("the asset content");
	});

	it(`should preload the asset from ${name}`, () => {
		const link = document.head._children.find(
			(element) =>
				element._type === "link" && element.href.endsWith("/asset.txt")
		);

		expect(link).toBeDefined();
		expect(link.rel).toBe("preload");
		expect(link.as).toBe("fetch");
	});
};
