"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {(env: Env, options: TestOptions) => Configuration[]} */
module.exports = (env, { testPath }) =>
	[
		{ name: "locked", upgrade: false, frozen: false },
		{ name: "upgrade", upgrade: true, frozen: false },
		{ name: "frozen", upgrade: true, frozen: true }
	].map(({ name, upgrade, frozen }) => {
		const lockfileLocation = path.join(testPath, `${name}.webpack.lock`);
		const urls = [
			"http://localhost:9990/folder/sub-dependency.js?no-cache",
			"http://localhost:9990/folder/sub-dependency.js?no-store"
		];
		const entry = {
			integrity: `sha512-${crypto
				.createHash("sha512")
				.update("export const value = 1;")
				.digest("base64")}`,
			contentType: "text/javascript"
		};
		const lockfile = {
			version: 1,
			[urls[0]]: entry,
			[urls[1]]: entry
		};
		const canUpgrade = upgrade && !frozen;
		return {
			name,
			mode: "development",
			entry: canUpgrade ? "./upgrade.js" : "./index.js",
			experiments: {
				buildHttp: {
					allowedUris: ["http://localhost:9990/"],
					lockfileLocation,
					cacheLocation: false,
					upgrade,
					frozen
				}
			},
			plugins: [
				(compiler) => {
					compiler.hooks.beforeRun.tap("SeedLockfile", () => {
						fs.mkdirSync(testPath, { recursive: true });
						fs.writeFileSync(lockfileLocation, JSON.stringify(lockfile));
					});
					compiler.hooks.done.tap("CheckLockfile", () => {
						expect(
							/** @type {typeof lockfile} */ (
								JSON.parse(fs.readFileSync(lockfileLocation, "utf8"))
							)
						).toEqual(
							canUpgrade
								? { version: 1, [urls[0]]: "no-cache", [urls[1]]: "no-cache" }
								: lockfile
						);
					});
				}
			]
		};
	});
