const m = require("m");

it("should keep a '!' in an evaluated __dirname or __filename as part of the path", () => {
	expect(m.dirname).toBe("x!y");
	expect(m.dep).toBe("dep");
	expect(m.load("dep")).toBe("dep");
	expect(m.self).toBe(true);
	expect(m.context("./dep.js")).toBe("dep");
	return m.lazy().then((ns) => {
		expect(ns.default).toBe("dep");
	});
});

it("should keep a '!' in an evaluated __dirname in AMD, require.ensure and new URL requests", (done) => {
	expect(require("amd").dep).toBe("dep");
	expect(require("new-url").url.href).toMatch(/\/asset\.txt$/);
	m.ensure((dep) => {
		expect(dep).toBe("dep");
		done();
	});
});

it("should fold a condition on __dirname or __filename with the '!' as written", () => {
	expect(m.dirnameTail).toBe("x!y");
	expect(m.filenameTail).toBe("x!y/m.js");
});
