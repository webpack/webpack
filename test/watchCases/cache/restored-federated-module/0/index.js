it("should refresh an exposed module read through a restored container", async () => {
	const { default: value } = await import("container/exposed");
	expect(value).toEqual(WATCH_STEP === "0" ? 42 : { ok: true });
	const lib = STATS_JSON.modules.find((m) => m.name === "./lib2.js");
	// A fresh compiler takes the shared module from the restored disk cache
	expect(lib.built).toBe(WATCH_STEP === "0");
});
