"use strict";

/** @type {import("../../../../").LoaderDefinition<{ rebuilt: { value: boolean } }>} */
module.exports = function lateImportLoader(source) {
	// the output depends on the rebuild, not on the file: never restore it from a cache
	this.cacheable(false);
	// the rebuild a `finishModules` tap starts adds an import of `later.js`
	return this.getOptions().rebuilt.value
		? `${source}
it("should fail the import a finishModules rebuild added", () => {
	expect(() => require("./later.js")).toThrow(/Cannot find module/);
});
`
		: source;
};
