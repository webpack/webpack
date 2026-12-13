require("./common");

const realGlobal = require("./real-global");

// a minimizer renames the runtime, so match its shape
const globalThisAccess = /\bglobalThis\.fromEntry\b/;
const runtimeGlobalAccess = /[\w$]\.g\.fromEntry\b/;
const runtimeGlobalDefinition = /[\w$]\.g\s*=/;
const has = (source, needle) => needle.test(source);

it("should spell the global object as __webpack_require__.g", () => {
	const source = require("fs").readFileSync(__filename, "utf8");

	expect(has(source, runtimeGlobalAccess)).toBe(true);
	expect(has(source, globalThisAccess)).toBe(false);
	// and a target without the binding carries the polyfill
	expect(has(source, runtimeGlobalDefinition)).toBe(true);
});

this.fromEntry = "entry";

it("should read the global object at the top level of the entry", () => {
	expect(realGlobal.fromEntry).toBe("entry");
});
