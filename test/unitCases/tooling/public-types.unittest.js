"use strict";

const path = require("path");
const { spawnSync } = require("child_process");

it("checks webpack's public declarations with the ESNext library", () => {
	const result = spawnSync(
		process.execPath,
		[
			require.resolve("typescript/bin/tsc"),
			"--ignoreConfig",
			"--noEmit",
			"--strict",
			"--skipLibCheck",
			"false",
			"--module",
			"NodeNext",
			"--target",
			"ESNext",
			"--types",
			"node",
			"types.d.ts"
		],
		{ cwd: path.resolve(__dirname, "../../.."), encoding: "utf8" }
	);
	expect(result.error).toBeUndefined();
	expect(result.stdout + result.stderr).toBe("");
	expect(result.status).toBe(0);
});
