const utils = require("./utils");
const allUsed = require("./utils-fullref");

// joined in a call: a minimizer folds a constant `join` into one literal
const join = (separator, ...parts) => parts.join(separator);

it("should run the used CommonJS export", () => {
	expect(utils.foo()).toBe(join("_", "USED", "FOO", "MARKER"));
});

it("should keep all exports when the require result is read directly", () => {
	// Reading `allUsed` itself (not through a static member) must keep every
	// export reachable — Object.keys is a side-effecting use of the namespace.
	expect(Object.keys(allUsed).sort()).toEqual(["bar", "foo"]);
});

it("should tree-shake unused CommonJS exports when only static members are accessed", () => {
	const fs = require("fs");
	const content = fs.readFileSync(__filename, "utf-8");
	// Build marker strings at runtime so the assertion source itself does not
	// embed the patterns we are about to look up.
	const usedFoo = join("_", "USED", "FOO", "MARKER");
	const unusedBar = join("_", "UNUSED", "BAR", "MARKER");
	const unusedBaz = join("_", "UNUSED", "BAZ", "MARKER");
	const fullrefFoo = join("_", "FULLREF", "FOO", "MARKER");
	const fullrefBar = join("_", "FULLREF", "BAR", "MARKER");
	expect(content.includes(usedFoo)).toBe(true);
	expect(content.includes(unusedBar)).toBe(false);
	expect(content.includes(unusedBaz)).toBe(false);
	// Counter-test: when the require result is read directly, exports are kept.
	expect(content.includes(fullrefFoo)).toBe(true);
	expect(content.includes(fullrefBar)).toBe(true);
});
