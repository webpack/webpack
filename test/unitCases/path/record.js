"use strict";

// Records what Node.js returns for every case below into cases.json, which
// path.unittest.js holds lib/util/path.js to on every Node.js version; run it
// with Node.js 24 or newer: node test/unitCases/path/record.js

const fs = require("fs");
const os = require("os");
const nodePath = require("path");
const url = require("url");

const COMMON = [
	...["", ".", "..", "...", "/", "//", "///", "./", "../", ".../", "/./"],
	...["/../", "a", "a/", "a//", "/a", "//a", "///a", "a/b", "a//b", "a///b"],
	...["a/./b", "a/../b", "a/b/..", "a/b/../..", "a/b/../../..", "../a"],
	...["../../a", "./a", "./../a", "a/..", "/..", "/../a", "/a/b/../../.."],
	...["a/.", "a/./", "a/...", "a/.../b", "..../", "a/....", ".a", "a.", ".a."],
	...["..a", "a..", "a.b.c", ".b.c", "a/.b", "a/b.", "a/b.c/", "a/b.c//"],
	...["/a/b.c", "file.tar.gz", "dir.d/file", "dir.d/", "/dir.d/.file"],
	...[" ", "a b/c d.e", " /a ", "~", "~/a", "a/~", "%2e%2e/a", "a%2fb"],
	...["a?b#c", "a\\b", "a\\b.c", "a\\..\\b", "\\a", "\\\\a\\b"],
	...["\u00fc/\u65e5\u672c.txt", "a/\ud83d\ude00.js", "a\u0000b", "a\tb.c"],
	...["/home/user/project/src/index.js", "node_modules/lodash/lodash.js"]
];

const WINDOWS = [
	...["C:", "C:.", "C:..", "C:a", "C:a\\b", "C:\\", "C:/", "C:\\\\", "C:\\a"],
	...["C:\\a\\", "C:\\a\\b", "C:/a/b", "C:\\a/b\\c", "c:\\a\\..\\..", "C:a\\..\\.."],
	...["C:..\\a", "C:\\..\\a", "C:file.txt", "C:\\file.", "C:\\.file", "1:\\a"],
	...[":\\a", "::", "a:", "a:b", "a:b:c", "a\\b:c", "a\\b:", "a:\\b", "ab:\\c"],
	...["\\", "\\\\", "\\\\\\", "\\\\\\\\", "\\a\\", "\\\\a", "\\\\a\\", "\\\\a\\b"],
	...["\\\\a\\b\\", "\\\\a\\b\\c", "\\\\a\\b\\c\\", "\\\\a\\b\\c\\..\\..", "//a/b/c"],
	...["/\\a\\b", "\\/a/b/c", "\\\\server\\share\\file.txt", "\\\\a\\\\b\\c"],
	...["\\\\?\\C:\\a", "\\\\?\\C:\\a\\..\\b", "\\\\?\\UNC\\s\\x\\y", "\\\\.\\pipe\\x"],
	...["\\\\.\\PHYSICALDRIVE0", "\\\\?\\", "\\\\.\\", "\\\\?\\a", "\\\\.\\a\\b"],
	...["CON", "CONa", "CON:", "con.txt", "con.txt:", "nul:x", "aux:", "PRN"],
	...["COM1", "COM1:", "COM1:x", "com9:", "LPT1:\\a", "lpt\u00b3:", "COM0:"],
	...["a\\CON:b", "a/CON:b", "x\\COM1:", "CON:x", "COM1:\\.?", "\\\\?\\COM1:\\x"],
	...["\\\\.\\COM1:", "\\\\.\\CON", "NUL.txt:x", "nul.:", "AUX.d.e:"]
];

const SUFFIXES = ["", ".c", "b.c", "/", ".", "e."];

/**
 * @param {string[]} values paths
 * @returns {[string, string][]} each pair of two paths among the first 12 values
 */
const pairs = (values) => {
	/** @type {[string, string][]} */
	const result = [];
	const head = values.slice(0, 12);
	for (const a of head) for (const b of head) result.push([a, b]);
	return result;
};

/**
 * @param {() => unknown} run call to make
 * @returns {unknown} its result, or the name of the error it threw
 */
const outcome = (run) => {
	try {
		return run();
	} catch (err) {
		return { throws: /** @type {Error} */ (err).name };
	}
};

/** @type {[string, string, unknown[], unknown][]} */
const cases = [];

/**
 * @param {string} module `posix`, `win32` or `url`
 * @param {string} name function name
 * @param {unknown[]} args arguments
 * @param {(...args: EXPECTED_ANY[]) => unknown} run Node.js function
 */
const record = (module, name, args, run) => {
	const result = outcome(() => run(...args));
	// a drive-relative path on another drive reads the current directory
	const cwd = process.cwd();
	process.chdir(OTHER_CWD);
	try {
		if (JSON.stringify(outcome(() => run(...args))) !== JSON.stringify(result)) {
			return;
		}
	} finally {
		process.chdir(cwd);
	}
	cases.push([module, name, args, result]);
};

const OTHER_CWD = fs.mkdtempSync(nodePath.join(os.tmpdir(), "path-record-"));

/**
 * @param {string} input path given to url.pathToFileURL()
 * @param {boolean} windows whether it is a Windows path
 * @returns {boolean} true when Node.js adds a separator that depends on the platform
 */
const endsWithPlatformSeparator = (input, windows) =>
	windows
		? /[\\/]$/.test(input) && nodePath.win32.resolve(input).endsWith("\\")
		: input.endsWith("/") && nodePath.posix.resolve(input) === "/";

for (const platform of /** @type {const} */ (["posix", "win32"])) {
	const node = nodePath[platform];
	const inputs = platform === "posix" ? COMMON : [...COMMON, ...WINDOWS];
	const root = platform === "posix" ? "/" : "C:\\";
	for (const input of inputs) {
		for (const name of ["normalize", "isAbsolute", "dirname", "basename", "extname"]) {
			record(platform, name, [input], node[/** @type {"normalize"} */ (name)]);
		}
		for (const suffix of SUFFIXES) {
			record(platform, "basename", [input, suffix], node.basename);
		}
		record(platform, "join", [input], node.join);
		record(platform, "join", ["a", input, "b"], node.join);
		record(platform, "join", [input, "..", input], node.join);
		// a root first keeps resolve and relative off the current directory
		record(platform, "resolve", [root, input], node.resolve);
		record(platform, "resolve", [root, "a", input, "b"], node.resolve);
	}
	for (const [a, b] of pairs(platform === "posix" ? COMMON : WINDOWS)) {
		record(platform, "join", [a, b], node.join);
		record(platform, "relative", [node.resolve(root, a), node.resolve(root, b)], node.relative);
	}
	for (const [a, b] of [
		["C:\\a", "C:\\A\\b"],
		["C:\\a\\b", "D:\\a"],
		["C:\\", "C:\\x"],
		["C:\\x\\y", "C:\\"],
		["\\\\s\\share\\a", "\\\\S\\SHARE\\b"],
		["\\\\s\\share", "\\\\s\\share\\a"],
		["\\\\s\\a\\b", "\\\\t\\a\\b"],
		["C:\\\u0130", "C:\\i\u0307\\x"],
		["C:\\\u212a\\a", "C:\\k\\b"],
		["/a/b", "/a/bc"],
		["/a/bc", "/a/b"],
		["/", "/a"],
		["/a", "/"]
	]) {
		record(platform, "relative", [a, b], node.relative);
	}
}

for (const windows of [false, true]) {
	const root = windows ? "C:\\" : "/";
	const inputs = windows ? [...COMMON, ...WINDOWS] : COMMON;
	for (const input of inputs) {
		const absolute = `${root}${input}`;
		// Node.js compares a trailing separator with the one of the platform
		if (!endsWithPlatformSeparator(absolute, windows)) {
			record("url", "pathToFileURL", [absolute, { windows }], (p, o) =>
				url.pathToFileURL(p, o).href
			);
		}
		if (
			windows &&
			input.startsWith("\\\\") &&
			!endsWithPlatformSeparator(input, windows)
		) {
			record("url", "pathToFileURL", [input, { windows }], (p, o) =>
				url.pathToFileURL(p, o).href
			);
		}
	}
	for (const input of [
		...["file:///", "file:///a", "file:///a/", "file:///a%20b", "file:///a%2fb"],
		...["file:///a%2Fb", "file:///a%5Cb", "file:///a%25b", "file:///%E6%97%A5"],
		...["file:///C:/a", "file:///c:/a/b", "file:///C:", "file:///C|/a"],
		...["file:///C:/a%20b/c", "file://localhost/a", "file://LOCALHOST/a"],
		...["file://server/share/a", "file://server/a%20b", "file://xn--tda/a"],
		...["file:///a?b#c", "file:////a", "file:///a/../b", "file:///a/./b"],
		...["http://example.com/a", "file:///%E0", "FILE:///a", "file:a"],
		...["file://xn--tda/a", "file://a.xn--tda/a", "file://xn--mnchen-3ya/a"],
		...["file://xn--fiqs8s/a", "file://xn--ls8h/a", "file://xn----/a"]
	]) {
		record("url", "fileURLToPath", [input, { windows }], url.fileURLToPath);
	}
}

fs.writeFileSync(
	nodePath.join(__dirname, "cases.json"),
	`{\n\t"node": ${JSON.stringify(process.version)},\n\t"cases": [\n${cases
		.map((entry) => `\t\t${JSON.stringify(entry)}`)
		.join(",\n")}\n\t]\n}\n`
);
fs.rmdirSync(OTHER_CWD);
console.log(`${cases.length} cases recorded with Node.js ${process.version}`);
