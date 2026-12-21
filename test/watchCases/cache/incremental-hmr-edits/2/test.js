it("should apply a module the edit imports for the first time", async () => {
	expect(await HMR_STATE.runtime.update()).toContain("./value.js");
	expect(HMR_STATE.runtime.read().value).toBe(12);
});
