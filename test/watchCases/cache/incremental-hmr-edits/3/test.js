it("should apply an edit that drops an import", async () => {
	expect(await HMR_STATE.runtime.update()).toContain("./value.js");
	expect(HMR_STATE.runtime.read().value).toBe(3);
});
