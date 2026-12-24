import "./a";
import "./b";
import "./touch";

it("should resolve changed requests after a watch rebuild", () => {
	expect(globalThis.__watchTarget).toBe(
		WATCH_STEP === "0" ? "b" : "combined"
	);
});
