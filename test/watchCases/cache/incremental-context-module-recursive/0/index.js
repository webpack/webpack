import value from "./value";

const locales = require.context("./locales", true, /\.js$/);

const expected = {
	0: { "./en.js": "en", "./region/en-gb.js": "en-gb" },
	1: { "./en.js": "en", "./region/en-gb.js": "en-gb!" },
	2: {
		"./en.js": "en",
		"./region/en-gb.js": "en-gb!",
		"./region/en-us.js": "en-us"
	},
	3: { "./en.js": "en", "./region/en-us.js": "en-us" }
};

it("should list the nested directories as a fresh build does", () => {
	expect(value).toBe(Number(WATCH_STEP));
	/** @type {Record<string, string>} */
	const found = {};
	for (const key of locales.keys().filter((key) => key.startsWith("./"))) {
		found[key] = locales(key).default;
	}
	expect(found).toEqual(expected[WATCH_STEP]);
});
