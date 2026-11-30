import value from "./local/bang-request.js";

it("should apply loader syntax in a directory named like the cache directory in another case", () => {
	expect(value).toBe("changed by loader");
});
