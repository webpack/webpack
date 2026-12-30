/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore windir

/**
 * `os`, what a program can be told without asking the system for more.
 */

const { env } = require("./process");
const { PLATFORM, askList } = require("./system");

const [platform, arch] = askList(PLATFORM, "");
const isWindows = platform === "win32";

/** @type {Record<string, string>} */
const TYPES = { darwin: "Darwin", linux: "Linux", win32: "Windows_NT" };

module.exports = {
	EOL: isWindows ? "\r\n" : "\n",
	arch: () => arch,
	devNull: isWindows ? "\\\\.\\nul" : "/dev/null",
	endianness: () => "LE",
	homedir: () => env[isWindows ? "USERPROFILE" : "HOME"] || "/",
	platform: () => platform,
	tmpdir: () => {
		const found = isWindows
			? env.TEMP || env.TMP || `${env.SystemRoot || env.windir}\\temp`
			: env.TMPDIR || env.TMP || env.TEMP || "/tmp";
		return found.length > 1 && found.endsWith(isWindows ? "\\" : "/")
			? found.slice(0, -1)
			: found;
	},
	type: () => TYPES[platform] || platform
};
