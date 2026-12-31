import { url, value } from "./value";

const fs = require("fs");
const { fileURLToPath } = require("url");

module.hot.accept("./value");

const expectAssetServed = () => {
	expect(fs.existsSync(fileURLToPath(url.href))).toBe(true);
};

it("should resolve through a relative public path after every update", (done) => {
	expect(value).toBe("zero");
	expectAssetServed();
	NEXT(
		require("../../update")(done, true, () => {
			expect(value).toBe("one");
			expectAssetServed();
			NEXT(
				require("../../update")(done, true, () => {
					expect(value).toBe("two");
					expectAssetServed();
					import(/* webpackChunkName: "lazy" */ "./lazy").then((lazy) => {
						expect(lazy.default).toBe("lazy");
						done();
					}, done);
				})
			);
		})
	);
});
