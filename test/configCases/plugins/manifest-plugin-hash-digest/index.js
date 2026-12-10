import fs from "fs";
import path from "path";

it("should remove the hash from a source map key whatever the hash digest", () => {
	const manifest = JSON.parse(
		fs.readFileSync(path.resolve(__dirname, MANIFEST), "utf-8")
	);

	// a minimizer moves the pathinfo comments into a license file
	const keys = Object.keys(manifest.assets).filter(
		(key) =>
			!process.env.WEBPACK_TEST_MINIMIZE || key !== `${NAME}.js.LICENSE.txt`
	);
	expect(keys.sort()).toEqual(
		SHARED
			? [
					"extra.js",
					"extra.js.LICENSE.txt",
					`${NAME}.js`,
					`${NAME}.js.map`,
					`${NAME}.txt`
				]
			: [`${NAME}.js`, `${NAME}.js.map`]
	);
	expect(
		manifest.assets[`${NAME}.js.map`].file.startsWith(
			manifest.assets[`${NAME}.js`].file
		)
	).toBe(true);
});
