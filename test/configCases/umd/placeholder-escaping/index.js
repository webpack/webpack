const fs = require("fs");

let external;
let partial;
try {
	external = require("external");
} catch (_err) {
	// the external doesn't exist, only the emitted code matters
}
try {
	partial = require("partial");
} catch (_err) {
	// a record without `amd` and `root` must still build
}

it("should escape placeholder values inside string literals", () => {
	expect(external).toBeUndefined();
	expect(partial).toBeUndefined();
	const source = fs.readFileSync(__filename, "utf8");
	expect(source).toContain('require("external-a\\"b")');
	expect(source).toContain('require("partial-a\\"b")');
	expect(source).toContain('root["Library"]["a\\"b"] = factory(');
});
