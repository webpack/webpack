import url from "./file.txt";
import { other } from "./other.js";

it("emits an asset with an inline digest once when two modules import it", () => {
	expect(url).toMatch(/(^|\/)file\.[A-Za-z0-9_-]{8}\.txt$/);
	expect(other).toBe(url);
});
