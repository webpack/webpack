"use strict";

/** @import { IFs } from "memfs" */

const { Volume, createFsFromVolume } = require("memfs");
const PackFileCacheStrategy = require("../../lib/cache/PackFileCacheStrategy");
const { Logger } = require("../../lib/logging/Logger");

/** @typedef {import("../../lib/fs/fs").IntermediateFileSystem} IntermediateFileSystem */
/** @typedef {InstanceType<typeof import("../../lib/fs/FileSystemInfo").Snapshot>} Snapshot */

describe("PackFileCacheStrategy snapshot", () => {
	it("takes an unmanaged path inside a managed package as unmanaged", (done) => {
		const fs = createFsFromVolume(new Volume());
		fs.mkdirSync("/project/node_modules/package/src", { recursive: true });
		fs.writeFileSync("/project/node_modules/package/src/index.js", "");
		/** @type {Logger} */
		const logger = new Logger(
			() => {},
			() => logger
		);
		const strategy = new PackFileCacheStrategy({
			compiler: /** @type {import("../../lib/Compiler")} */ ({
				options: { output: { hashFunction: "md4" } }
			}),
			fs: /** @type {IntermediateFileSystem & IFs} */ (fs),
			context: "/project",
			cacheLocation: "/project/.cache",
			version: "test",
			logger,
			snapshot: {
				unmanagedPaths: ["/project/node_modules/package/src"],
				managedPaths: ["/project/node_modules"],
				immutablePaths: []
			},
			maxAge: 1000 * 60
		});
		const file = "/project/node_modules/package/src/index.js";
		strategy.fileSystemInfo.createSnapshot(
			Date.now() + 10000,
			[file],
			[],
			[],
			{ timestamp: true },
			(err, snapshot) => {
				if (err) return done(err);
				const created = /** @type {Snapshot} */ (snapshot);
				expect([...created.getFileIterable()]).toEqual([file]);
				expect(created.managedFiles).toBeUndefined();
				done();
			}
		);
	});
});
