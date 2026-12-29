import update from "../../update.esm";
import value from "./value";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * The path the loader in a file reads a chunk through, as it writes it in front of
 * `__webpack_require__.u(chunkId)`.
 * @param {string} name the file, under the output root
 * @returns {string | null} the path, or `null` where that file writes no loader
 */
const chunkPathIn = (name) => {
	const code = fs.readFileSync(path.join(__dirname, name), "utf-8");
	const match = /import\("(\.\.?\/)" \+ __webpack_require__\.u\(/.exec(code);
	return match === null ? null : match[1];
};

// Never loaded: what the loader writes in front of a chunk is what this case reads.
export const load = () => import(/* webpackChunkName: "lazy" */ "./lazy");

import.meta.webpackHot.accept("./value");

it("should read a chunk through the path its own file sits at", (done) => {
	expect(value).toBe("zero");
	expect(chunkPathIn("js/bundle.mjs")).toBe("../");
	NEXT(
		update(done, true, () => {
			const name = fs
				.readdirSync(__dirname)
				.find((one) => /\.hot-update\.mjs$/.test(one));
			expect(name).toBeDefined();
			// The update sits at the output root, so the chunk it names is a directory
			// below it, where the runtime chunk reads one a directory above itself.
			expect(chunkPathIn(name)).toBe("./");
			done();
		})
	);
});
