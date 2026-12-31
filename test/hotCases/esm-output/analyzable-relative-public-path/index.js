import update from "../../update.esm";
import { url, value } from "./value";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");
const { fileURLToPath } = __non_webpack_require__("url");

import.meta.webpackHot.accept("./value");

const expectAssetServed = () => {
	expect(fs.existsSync(fileURLToPath(url.href))).toBe(true);
};

it("should resolve through a relative public path after every update", (done) => {
	const base = __webpack_base_uri__;
	expect(value).toBe("zero");
	expectAssetServed();
	NEXT(
		update(done, true, () => {
			expect(value).toBe("one");
			expectAssetServed();
			// The loader now runs from the update, which has to find the next one.
			NEXT(
				update(done, true, () => {
					expect(value).toBe("two");
					expectAssetServed();
					expect(String(__webpack_base_uri__)).toBe(String(base));
					const maps = fs
						.readdirSync(__dirname)
						.filter((name) => /\.hot-update\.mjs$/.test(name))
						.map((name) =>
							/import\("([^"]*lazy\.[^"]*)"\)/.exec(
								fs.readFileSync(path.join(__dirname, name), "utf-8")
							)
						);
					expect(maps).toHaveLength(2);
					for (const match of maps) {
						expect(match && match[1]).toMatch(/^\.\/lazy\.[0-9a-f]+\.mjs$/);
					}
					import(/* webpackChunkName: "lazy" */ "./lazy").then((lazy) => {
						expect(lazy.default).toBe("lazy");
						done();
					}, done);
				})
			);
		})
	);
});
