import fs from "fs";
import path from "path";

__webpack_public_path__ = "https://cdn.runtime.example.com/";

import url from "./asset.txt";

it("should bake the reassigned public path into the asset url", () => {
	expect(url).toBe(`https://cdn.runtime.example.com/${"asset"}.txt`);

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	// Spelled whole, so nothing reads it against the bundle's own address and the
	// runtime no longer has to ship `.p` for it.
	expect(bundle).not.toMatch(
		new RegExp(`new URL\\(["'\`]\\./${"asset"}\\.txt`)
	);
	expect(bundle).not.toContain(`${"__webpack_require__"}.p + "asset.txt"`);
});
