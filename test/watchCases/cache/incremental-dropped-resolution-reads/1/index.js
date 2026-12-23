const a = undefined;

it("should watch only what a fresh build resolves", () => {
	expect(a).toBe(WATCH_STEP === "0" ? "a0b0" : undefined);
});
