import shared from "./shared";

it("should name an entry others depend on for a chunk format that loads it through the runtime", () => {
	expect(shared).toBe("shared");
	expect(__webpack_require__.u("shared")).toBe("shared-entry.js");
});
