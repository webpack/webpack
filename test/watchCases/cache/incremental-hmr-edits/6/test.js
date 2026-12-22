it("should apply an edit that turns the module into ESM", async () => {
	expect(await HMR_STATE.runtime.update()).toContain("./value.js");
	expect(HMR_STATE.runtime.read().value).toBe(6);
	expect((await HMR_STATE.runtime.read().lazy()).default).toBe("lazy 2");
	expect(HMR_STATE.runtime.state().accepted).toBe(6);
});
