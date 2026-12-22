/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// `yarn tsc`: the installed `typescript` package's `tsc`. The `typescript6`
// alias installs a `tsc` bin too, so `node_modules/.bin/tsc` may be either.
// TODO when nothing needs TypeScript 6's JavaScript API: remove this.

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
