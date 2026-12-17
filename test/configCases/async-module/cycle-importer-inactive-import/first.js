import { fromB } from "./a.js";
import { useX } from "./x.js";

it("should wait for the cycle where the import is used", () => {
	expect(useX()).toBe("at");
	expect(fromB()).toBe("b");
});
