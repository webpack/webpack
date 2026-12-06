const { execFileSync } = require("child_process");
const { join } = require("path");

it("should keep native ESM bindings on node and the getter on universal targets", () => {
	if (typeof window !== "undefined") return;
	const output = execFileSync(process.execPath, [
		join(__dirname, `native${__STATS_I__}.mjs`)
	]);
	expect(JSON.parse(output.toString())).toEqual({
		// the universal target reads the builtin through process.getBuiltinModule()
		beforeSync: __STATS_I__ < 4 ? [true, true] : [false, false],
		afterSync: [true, true]
	});
});
