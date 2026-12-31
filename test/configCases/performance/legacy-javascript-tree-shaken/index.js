// eslint-disable-next-line no-unused-vars
import { helper } from "regenerator-runtime";

it("should not report a polyfill that tree-shaking left out", () => {
	expect(__STATS__.warnings).toHaveLength(0);
});