import item from "dll/item";
import value from "./value";

it("should take the module from the DLL", () => {
	expect(item).toBe("dll-default");
	expect(value).toBe(Number(WATCH_STEP));
});
