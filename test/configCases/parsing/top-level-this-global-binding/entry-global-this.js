// built rather than written out, so the needle is not in the bundle it reads;
// a local function, so a minimizer can't fold the needle into one literal
const join = (...parts) => parts.join(".");
const globalThisAccess = join("globalThis", "fromEntry");
const runtimeGlobalAccess = join("__webpack_require__", "g", "fromEntry");
const runtimeGlobalDefinition = join("__webpack_require__", "g = ");

// a minimizer renames the runtime, so there match its shape
const MINIMIZE = process.env.WEBPACK_TEST_MINIMIZE;
const minified = {
	[globalThisAccess]: /\bglobalThis\.fromEntry\b/,
	[runtimeGlobalAccess]: /[\w$]\.g\.fromEntry\b/,
	[runtimeGlobalDefinition]: /[\w$]\.g\s*=/
};
const has = (source, needle) =>
	MINIMIZE ? minified[needle].test(source) : source.includes(needle);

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
