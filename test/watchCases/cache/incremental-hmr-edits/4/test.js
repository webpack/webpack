it("should apply an edit that adds a lazy chunk", async () => {
	expect(await HMR_STATE.runtime.update()).toContain("./value.js");
	expect(HMR_STATE.runtime.read().value).toBe(4);
	expect((await HMR_STATE.runtime.read().lazy()).default).toBe("lazy 1");
});
