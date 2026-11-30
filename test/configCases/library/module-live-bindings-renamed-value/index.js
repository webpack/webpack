import * as library from "./library.mjs";

it("should keep a binding live when it is assigned a renamed value", () => {
	expect(library.value).toBe(0);
	library.setOne();
	expect(library.value).toBe(1);
	library.setEnv();
	expect(library.value).toBe(process.env);
});
