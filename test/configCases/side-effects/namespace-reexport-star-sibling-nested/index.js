import { z } from "lib";
import lib from "lib";

it("should read a member through a nested `export * as` beside a same-named `export *`", () => {
	expect(z.coerce.number("30")).toBe(30);
	expect(z.number("30")).toBe("30");
	expect(lib.coerce.number("30")).toBe(30);
	expect(lib.number("30")).toBe("30");
});
