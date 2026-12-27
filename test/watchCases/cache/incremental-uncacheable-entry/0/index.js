import step from "./step";

it("should build the entry again when it resolves on every build", () => {
	expect(step).toBe(Number(WATCH_STEP));
});
