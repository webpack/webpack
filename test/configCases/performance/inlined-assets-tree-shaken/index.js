// eslint-disable-next-line no-unused-vars
import unused from "./big.svg";

it("should not report an inlined asset module that tree-shaking left out", () => {
	expect(__STATS__.warnings).toHaveLength(0);
});
