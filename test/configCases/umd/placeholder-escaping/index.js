const fs = require("fs");

let external;
try {
	external = require("external");
} catch (_err) {
	// the external doesn't exist, only the emitted code matters
}

it("should escape placeholder values inside string literals", () => {
	expect(external).toBeUndefined();
	const source = fs.readFileSync(__filename, "utf8");
	expect(source).toContain('require("external-a\\"b")');
	expect(source).toContain('root["Library"]["a\\"b"] = factory(');
});
