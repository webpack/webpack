import { d } from "./dep";

var error = 1;
try {
	throw new Error("f");
} catch (error) {
	var error = 2;
}

it("should keep a catch parameter's assignment when a var of its name is renamed", () => {
	expect(d).toBe(3);
	expect(error).toBe(1);
});
