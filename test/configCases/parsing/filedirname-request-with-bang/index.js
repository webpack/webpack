const m = require("m");

it("should keep a '!' in an evaluated __dirname or __filename as part of the path", () => {
	expect(m.dirname).toBe("x!y");
	expect(m.dep).toBe("dep");
	expect(m.load("dep")).toBe("dep");
	expect(m.self).toBe(true);
});
