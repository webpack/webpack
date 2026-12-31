const id = require.resolve("./not-run");
const weakId = require.resolveWeak("./weak");

it("should read a member of the id require.resolve gives", () => {
	expect(require.resolve("./not-run").length).toBe(id.length);
	expect(require.resolve("./not-run").toString()).toBe(id.toString());
});

it("should read a member of the id require.resolveWeak gives", () => {
	// Only a request like this one makes it part of the build.
	expect(require("./weak")).toBe("weak");
	expect(require.resolveWeak("./weak").length).toBe(weakId.length);
	expect(require.resolveWeak("./weak").toString()).toBe(weakId.toString());
});

it("should read a member of what require.context gives for a directory alone", () => {
	expect(require.context("./directory").keys()).toContain("./a.js");
	expect(require.context("./directory").resolve("./a.js")).toBe(
		require.resolve("./directory/a")
	);
});

it("should still read a member of a required module", () => {
	expect(require("./value").value).toBe("value");
	expect(module.require("./value").value).toBe("value");
	expect(require("./value").value.toUpperCase()).toBe("VALUE");
	expect(require.main.require("./value").value).toBe("value");
});
