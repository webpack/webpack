// a minimizer renames the runtime, so match its shape
const globalThisAccess = /\bglobalThis\.fromEntry\b/;
const runtimeGlobalAccess = /[\w$]\.g\.fromEntry\b/;
const runtimeGlobalDefinition = /[\w$]\.g\s*=/;
const has = (source, needle) => needle.test(source);

it("should spell the global object as globalThis", () => {
	const source = require("fs").readFileSync(__filename, "utf8");

	expect(has(source, globalThisAccess)).toBe(true);
	expect(has(source, runtimeGlobalAccess)).toBe(false);
	// a target that has the binding pays for no runtime module either
	expect(has(source, runtimeGlobalDefinition)).toBe(false);
});

this.fromEntry = "entry";

it("should read the global object at the top level of the entry", () => {
	// bracket access, so the assertion is not itself a match above
	expect(globalThis["fromEntry"]).toBe("entry");
});
