const { execFileSync } = require("child_process");
const { join } = require("path");

it("should synchronize native ESM bindings only when requested", () => {
	if (typeof window !== "undefined") return;
	const output = execFileSync(process.execPath, [
		join(__dirname, `native${__STATS_I__}.mjs`)
	]);
	expect(JSON.parse(output.toString())).toEqual({
		beforeSync: [true, true],
		afterSync: [true, true]
	});
});
