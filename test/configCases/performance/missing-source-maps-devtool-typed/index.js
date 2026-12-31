import lost from "./lost";
import text from "./text.css";
import "./linked.css";

it("should report only what the typed devtool maps", () => {
	expect(lost).toEqual([1]);
	expect(text).toContain("order: 1");
	expect(text).toContain("sourceMappingURL=data:");
});
