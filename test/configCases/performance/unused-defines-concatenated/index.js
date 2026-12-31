import inner from "./inner.js";

it("should look through concatenation for the keys", () => {
	expect(ROOT_FLAG).toBe("root");
	expect(inner).toBe("inner");
});
