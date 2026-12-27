import withChild from "./child-loader!./with-child";
import value from "./value";

it("should keep what the child compilation of a loader emitted", () => {
	expect(withChild).toBe("with child");
	expect(value).toBe(`value${WATCH_STEP === "3" ? "2" : WATCH_STEP}`);
});
