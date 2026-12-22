/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// `yarn tsc` and `lint:types*`: the installed `typescript` package's `tsc`. The `typescript6`
// alias installs a `tsc` bin too, so `node_modules/.bin/tsc` may be either.
// TODO when the benchmarks stop reading `typescript6` as input: remove this.

// WHY: no `--incremental`. After an edit under `lib/`, TypeScript 7.1 grows past
// 13 GB on `tsconfig.types.test.json` from the last build info and never ends;
// a full check takes seconds.
// TODO when https://github.com/microsoft/TypeScript/issues/66040 is fixed: try it again.

const { spawnSync } = require("child_process");
const path = require("path");

const manifest = require.resolve("typescript/package.json");
const { status } = spawnSync(
	process.execPath,
	[
		path.join(
			path.dirname(manifest),
			/** @type {{ bin: { tsc: string } }} */ (require(manifest)).bin.tsc
		),
		...process.argv.slice(2)
	],
	{ stdio: "inherit" }
);
process.exitCode = status === null ? 1 : status;
