const locales = require.context("locales", false, /\.js$/);

it("should take the directory a fresh build resolves the alias to", () => {
	expect(locales("./en.js").default).toBe(
		WATCH_STEP === "0" ? "primary" : "backup"
	);
});
