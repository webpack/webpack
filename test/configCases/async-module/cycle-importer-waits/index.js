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
// Each graph below is loaded by one `import()` and imports its modules
// statically, so Node.js fixes the order and the expectations are its output.

it("should make importers of two members of one cycle wait for it", async () => {
	const { log, fromC, fromD } = await import("./static/two-importers/entry.js");
	expect(fromC).toBe("at");
	expect(fromD).toBe("at");
	expect(log).toEqual(["b", "a", "c", "d"]);
});

it("should make an importer of two cycles wait for both", async () => {
	const { log, fromC } = await import("./static/two-cycles/entry.js");
	expect(fromC).toBe("atxt");
	expect(log).toEqual(["b", "y", "t1", "t2", "a", "x", "c"]);
});

it("should order a cycle reached through its importer first", async () => {
	const { log, fromC } = await import("./static/outside-first/entry.js");
	expect(fromC).toBe("at");
	expect(log).toEqual(["a", "b", "c"]);
});

it("should not make a cycle member wait on its own cycle through a self-import", async () => {
	const { log, fromSelf, fromB } = await import("./static/self-import/entry.js");
	expect(fromSelf).toBe("at");
	expect(fromB).toBe("at");
	expect(log).toEqual(["b", "a"]);
});
