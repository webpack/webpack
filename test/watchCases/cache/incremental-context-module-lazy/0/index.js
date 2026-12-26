import value from "./value";

const expected = {
	0: { en: "en", es: "es" },
	1: { en: "en", es: "es" },
	2: { en: "en!", es: "es" },
	3: { en: "en!", es: "es", fr: "fr" },
	4: { en: "en!", fr: "fr" }
};

/**
 * @param {string} name a locale
 * @returns {Promise<string | undefined>} its text, or undefined when it is missing
 */
const load = (name) =>
	import(`./locales/${name}.js`).then(
		(module) => module.default,
		() => undefined
	);

it("should load what the directory holds, as a fresh build does", async () => {
	expect(value).toBe(Number(WATCH_STEP));
	/** @type {Record<string, string>} */
	const found = {};
	for (const name of ["en", "es", "fr"]) {
		const text = await load(name);
		if (text !== undefined) found[name] = text;
	}
	expect(found).toEqual(expected[WATCH_STEP]);
});
