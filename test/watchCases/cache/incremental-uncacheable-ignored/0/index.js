import step from "./step";

it("should keep ignoring a request resolved on every build", () => {
	expect(step).toBe(Number(WATCH_STEP));
	expect(() => require("./optional")).toThrow();
});
