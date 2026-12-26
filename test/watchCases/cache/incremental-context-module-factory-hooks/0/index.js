import value from "./value";

const locales = require.context("./locales", false, /\.js$/);

it("should list the directory in this build's factory", () => {
	expect(value).toBe(Number(WATCH_STEP));
	expect(locales.keys().filter((key) => key.startsWith("./")).sort()).toEqual(
		WATCH_STEP === "2" ? ["./en.js", "./fr.js"] : ["./en.js"]
	);
});
