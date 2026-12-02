import { readFileSync } from "fs";

it("should read the ESM-imported builtin on node", () => {
	if (typeof window === "undefined") {
		expect(typeof readFileSync).toBe("function");
	}
});
