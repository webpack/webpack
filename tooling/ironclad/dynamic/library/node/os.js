/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore windir loadavg

/**
 * `os`: what the program can be told without asking the system, and what the
 * host says of it.
 */

const process = require("./process");
const { FACT, PLATFORM, askList, askValue } = require("./system");

const { env } = process;
const [platform, arch] = askList(PLATFORM, "");
const isWindows = platform === "win32";

/** @type {Record<string, string>} */
const TYPES = { darwin: "Darwin", linux: "Linux", win32: "Windows_NT" };

/**
 * @param {string} name a function of `os`
 * @returns {() => EXPECTED_ANY} it, as the host answers
 */
const fact = (name) => () => askValue(FACT, name, `os.${name}`);

const os = {
	EOL: isWindows ? "\r\n" : "\n",
	arch: () => arch,
	availableParallelism: () => Math.max(os.cpus().length, 1),
	cpus: fact("cpus"),
	devNull: isWindows ? "\\\\.\\nul" : "/dev/null",
	endianness: () => "LE",
	freemem: fact("freemem"),
	homedir: () =>
		env[isWindows ? "USERPROFILE" : "HOME"] ||
		askValue(FACT, "homedir", "os.homedir"),
	hostname: fact("hostname"),
	loadavg: fact("loadavg"),
	machine: fact("machine"),
	networkInterfaces: fact("networkInterfaces"),
	platform: () => platform,
	release: fact("release"),
	tmpdir: () => {
		const found = isWindows
			? env.TEMP || env.TMP || `${env.SystemRoot || env.windir}\\temp`
			: env.TMPDIR || env.TMP || env.TEMP || "/tmp";
		return found.length > 1 && found.endsWith(isWindows ? "\\" : "/")
			? found.slice(0, -1)
			: found;
	},
	totalmem: fact("totalmem"),
	type: () => TYPES[platform] || platform,
	uptime: fact("uptime"),
	userInfo: fact("userInfo"),
	version: fact("version")
};
/** @type {object | undefined} */
let constants;
Object.defineProperty(os, "constants", {
	// Asked for once: most programs that ask `os` something never read them.
	get() {
		if (constants === undefined) {
			constants = askValue(FACT, "constants", "os.constants");
		}
		return constants;
	},
	configurable: true,
	enumerable: true
});

module.exports = os;
