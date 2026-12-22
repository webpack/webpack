it("should start one retained HMR runtime", () => {
	HMR_STATE.runtime = require(BUNDLE_PATH);
	expect(HMR_STATE.runtime.read().value).toBe(1);
});
