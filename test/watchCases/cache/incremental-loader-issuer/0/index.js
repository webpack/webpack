import value, { issuer } from "./child.js";

it("should give the loader of a rebuilt module its importer", () => {
	expect(value).toBe(WATCH_STEP);
	expect(issuer).toBe("index.js");
});
