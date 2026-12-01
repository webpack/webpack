"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

const lockFiles = path.resolve(__dirname, "./lock-files");
const cacheDirectory = path.join(lockFiles, "test");

// codes a machine that cannot make directory symlinks reports
const SYMLINK_UNSUPPORTED = new Set(["EPERM", "EACCES", "ENOSYS", "UNKNOWN"]);

/**
 * Links to the lock files from outside the case. A machine that cannot make
 * the link builds the real directory instead.
 * @returns {string} the cache location through the link, or the real one
 */
const linkCacheLocation = () => {
	// outside the output directories, which the suites empty after this runs
	const directory = path.resolve(
		__dirname,
		"../../../js/build-http-cache-loader-syntax"
	);
	const link = path.join(directory, "lock-files");
	fs.mkdirSync(directory, { recursive: true });
	try {
		fs.symlinkSync(lockFiles, link, "junction");
	} catch (err) {
		const { code } = /** @type {NodeJS.ErrnoException} */ (err);
		if (SYMLINK_UNSUPPORTED.has(/** @type {string} */ (code))) {
			return cacheDirectory;
		}
		if (code !== "EEXIST") throw err;
	}
	return path.join(link, "test");
};

/**
 * @param {string} name name of the configuration
 * @param {string} cacheLocation the cache location as configured
 * @returns {Configuration} configuration
 */
const config = (name, cacheLocation) => ({
	name,
	mode: "development",
	resolve: {
		alias: {
			"remote-cache": cacheDirectory,
			value: path.resolve(__dirname, "./value.js")
		}
	},
	resolveLoader: {
		alias: {
			changer: path.resolve(__dirname, "./changer.js")
		}
	},
	experiments: {
		buildHttp: {
			allowedUris: ["http://localhost:9990/"],
			frozen: true,
			lockfileLocation: path.join(lockFiles, "lock.json"),
			cacheLocation
		}
	}
});

const localDirectory = path.resolve(__dirname, "./local");
// a case-insensitive file system has no other directory named `LOCAL`
const caseSensitive = !fs.existsSync(localDirectory.toUpperCase());

/** @type {Configuration[]} */
module.exports = [
	config("canonical", cacheDirectory),
	// the same directory, spelled through a directory and back out of it
	config("non-canonical", [lockFiles, "unused", "..", "test"].join(path.sep)),
	config("symlinked", linkCacheLocation()),
	...(caseSensitive
		? [
				{
					...config(
						"case-sensitive",
						path.join(__dirname, path.basename(localDirectory).toUpperCase())
					),
					entry: "./local.js"
				}
			]
		: [])
];
