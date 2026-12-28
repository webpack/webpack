const fs = require("fs");
const first = require("./shared.js?1");
const second = require("./shared.js?22");
const step = require("./step-beta");

it("should name shared modules after beta when only some maps are rebuilt", () => {
	expect(first).toBe(42);
	expect(second).toBe(42);
	expect(step).toBe(WATCH_STEP === "0" ? 0 : 1);
	const { sources } = JSON.parse(fs.readFileSync(`${__filename}.map`, "utf8"));
	const shared = sources.filter((source) => source.includes("shared.js"));
	expect(shared.sort()).toEqual([
		"webpack://library-beta/./shared.js",
		expect.stringMatching(/^webpack:\/\/library-beta\/\.\/shared\.js\?[0-9a-f]{4}$/)
	]);
});
