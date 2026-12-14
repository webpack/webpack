const loadFromTemplate = (locale) => import(`./locales/catalog-${locale}.js`);
const loadFromConcatenation = (locale) =>
	import("./locales/catalog-" + locale + ".js");

for (const [kind, load] of [
	["template literal", loadFromTemplate],
	["concatenation", loadFromConcatenation]
]) {
	it(`should apply both filename boundaries to every alternative in a ${kind}`, async () => {
		expect((await load("en")).default).toBe("en");
		expect((await load("fr")).default).toBe("fr");
		await expect(load("en-backup")).rejects.toMatchObject({
			code: "MODULE_NOT_FOUND"
		});
		await expect(load("legacy-fr")).rejects.toMatchObject({
			code: "MODULE_NOT_FOUND"
		});
	});
}
