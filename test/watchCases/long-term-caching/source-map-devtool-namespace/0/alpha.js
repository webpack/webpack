const fs = require("fs");
const first = require("./shared.js?1");
const second = require("./shared.js?22");
const step = require("./step-alpha");

it("should name shared modules after alpha when only some maps are rebuilt", () => {
	expect(first).toBe(42);
	expect(second).toBe(42);
	expect(step).toBe(WATCH_STEP === "2" ? 1 : 0);
	const { sources } = JSON.parse(fs.readFileSync(`${__filename}.map`, "utf8"));
	const shared = sources.filter((source) => source.includes("shared.js"));
	expect(shared.sort()).toEqual([
		"webpack://library-alpha/./shared.js",
		expect.stringMatching(/^webpack:\/\/library-alpha\/\.\/shared\.js\?[0-9a-f]{4}$/)
	]);
});
