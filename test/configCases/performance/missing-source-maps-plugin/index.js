import lost from "./lost";
import "./linked.css";

it("should count the source map plugins the devtool does not show", () => {
	expect(lost).toEqual([1]);
});
