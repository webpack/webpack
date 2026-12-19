import trigger from "./trigger";

it("should collect runtime requirements once regeneration recovers", () => {
	expect(trigger).toBe(Number(WATCH_STEP));
	// Required lazily: the first build emits the module without a factory.
	if (WATCH_STEP === "1") {
		expect(require("./public-path").default).toBe("/assets/true");
	}
});
