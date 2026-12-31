// eslint-disable-next-line no-unused-vars
import unused from "./pure-unused.js";

it("should not report a module that tree-shaking left out", () => {
	expect(__STATS__.warnings).toHaveLength(0);
});