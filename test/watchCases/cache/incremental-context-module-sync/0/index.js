import value from "./value";

const locales = require.context("./locales", false, /\.js$/);

const expected = {
	0: { "./en.js": "en", "./es.js": "es" },
	1: { "./en.js": "en", "./es.js": "es" },
	2: { "./en.js": "en!", "./es.js": "es" },
	3: { "./en.js": "en!", "./es.js": "es", "./fr.js": "fr" },
	4: { "./en.js": "en!", "./fr.js": "fr" }
};

it("should list the directory as a fresh build does", () => {
	expect(value).toBe(Number(WATCH_STEP));
	/** @type {Record<string, string>} */
	const found = {};
	for (const key of locales.keys().filter((key) => key.endsWith(".js"))) {
		found[key] = locales(key).default;
	}
	expect(found).toEqual(expected[WATCH_STEP]);
});
