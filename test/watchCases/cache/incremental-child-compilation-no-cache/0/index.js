import withChild from "./child-loader!./with-child";
import value from "./value";

it("should run the child compilation of a loader again", () => {
	expect(withChild).toBe("with child");
	expect(value).toBe(`value${WATCH_STEP}`);
});
