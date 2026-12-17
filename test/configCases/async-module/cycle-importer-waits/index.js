import { log } from "./log.js";

// An import cycle is evaluated as one unit: a module outside of it that imports
// a member has to wait until the whole cycle is done, otherwise it reads the
// bindings of the cycle before they are initialized.

it("should make an importer of a cycle member wait for the cycle", async () => {
	log.length = 0;
	const [a, c] = await Promise.all([
		import("./two/a.js"),
		import("./two/c.js")
	]);
	expect(a.a).toBe("at");
	expect(c.fromC).toBe("at");
	expect(log).toEqual(["b", "a", "c"]);
});

it("should make an importer of a larger cycle's member wait for the cycle", async () => {
	log.length = 0;
	const [a, c] = await Promise.all([
		import("./three/a.js"),
		import("./three/c.js")
	]);
	expect(a.a).toBe("at");
	expect(c.fromC).toBe("at");
	expect(log).toEqual(["b", "x", "a", "c"]);
});