import "./a.js";
import { readP } from "./b.js";
import { fromX } from "./x.js";

it("should wait for the cycle in a runtime that loads every member", () => {
	expect(fromX).toBe("at");
	expect(readP()).toBe("at");
});
