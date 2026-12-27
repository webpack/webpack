import item from "./item";
import expected from "./manifest-loader!./expected";

it("should use the module id the manifest gives", () => {
	expect(item).toBe(expected);
});
