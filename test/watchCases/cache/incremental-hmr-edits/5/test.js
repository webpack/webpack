it("should apply an edit inside the lazy chunk", async () => {
	expect(await HMR_STATE.runtime.update()).toContain("./lazy.js");
	expect((await HMR_STATE.runtime.read().lazy()).default).toBe("lazy 2");
});
