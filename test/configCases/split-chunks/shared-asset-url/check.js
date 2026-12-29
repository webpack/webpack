import fs from "fs";
import path from "path";
import { resolved, url } from "consumer";

export const check = (entry) => {
	const { outputPath } = __STATS__.children[__STATS_I__];

	it(`should name an emitted file from ${entry}`, () => {
		for (const value of [url, resolved]) {
			// A page and its styles name it relative to the folder of the bundle.
			const [, name] = new RegExp(`(?:^|/)(${FOLDER}/.*image\\.png)$`).exec(value);
			expect(fs.readFileSync(path.join(outputPath, name), "utf8")).toBe(
				"the image"
			);
		}
	});

	if (PRELOADS) {
		it(`should preload the file ${entry} uses`, () => {
			const links = document.head._children.filter(
				(element) => element._type === "link"
			);
			expect(links.map((link) => link.href)).toContain(url);
		});
	}
};
