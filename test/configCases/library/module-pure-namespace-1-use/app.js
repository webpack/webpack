import { a1 } from "lib-source";

it("should drop a namespace object nothing reads", () => {
	expect(a1()).toBe("a1");
});
