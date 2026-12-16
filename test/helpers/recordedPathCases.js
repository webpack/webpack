"use strict";

const fs = require("fs");
const path = require("path");

/** @import { JsonValue } from "../../lib/fs/fs.js" */
/** @typedef {[string, string, JsonValue[], JsonValue]} RecordedCase module, function, arguments and the result, as recorded in JSON */

/** @type {{ node: string, cases: RecordedCase[] }} */
const RECORDED = JSON.parse(
	fs.readFileSync(path.join(__dirname, "../unitCases/path/cases.json"), "utf8")
);

/** @type {Map<string, RecordedCase[]>} */
const RECORDED_GROUPS = new Map();
for (const recorded of RECORDED.cases) {
	const key = `${recorded[0]}.${recorded[1]}`;
	const group = RECORDED_GROUPS.get(key);
	if (group) group.push(recorded);
	else RECORDED_GROUPS.set(key, [recorded]);
}

/**
 * Windows quirks of `path.win32` in Node.js 22 and later, which the recorded cases reach only by chance.
 * @type {[string, string[], string][]}
 */
const WIN32_QUIRKS = [
	["normalize", ["CON"], "CON"],
	["normalize", ["CONa"], ".\\CONa"],
	["normalize", ["con.txt:"], ".\\con.txt:"],
	["normalize", ["COM1:"], ".\\COM1:."],
	["normalize", ["COM1:x"], ".\\COM1:x"],
	["normalize", ["lpt\u00B3:"], ".\\lpt\u00B3:."],
	["normalize", ["nul:x"], ".\\nul:x"],
	["normalize", ["aux:"], ".\\aux:."],
	["normalize", ["x\\COM1:"], ".\\x\\COM1:"],
	["normalize", ["a/CON:b"], "a\\CON:b"],
	["normalize", ["C:"], "C:."],
	["normalize", ["c:x"], "c:x"],
	["normalize", ["a:"], "a:."],
	["normalize", ["a:b"], "a:b"],
	["normalize", ["a:\\b"], "a:\\b"],
	["normalize", ["a\\b:"], ".\\a\\b:"],
	["normalize", ["a\\b:\\c"], ".\\a\\b:\\c"],
	["normalize", ["\\\\?\\COM1:\\x"], "\\\\?\\COM1:\\x"],
	["normalize", ["\\\\.\\COM1:"], "\\\\?\\COM1:\\"],
	["normalize", ["\\\\.\\PHYSICALDRIVE0"], "\\\\.\\PHYSICALDRIVE0"],
	["normalize", ["\\\\?\\C:\\a\\..\\b"], "\\\\?\\C:\\b"],
	["normalize", ["\\\\server\\share"], "\\\\server\\share\\"],
	["normalize", ["\\\\server\\share\\a\\.."], "\\\\server\\share\\"],
	["normalize", ["//server/share/a"], "\\\\server\\share\\a"],
	["join", ["a", "CON:b"], "a\\CON:b"],
	["join", ["COM1:", "x"], "COM1:\\x"],
	["join", ["x", "c:"], ".\\x\\c:"],
	["join", ["\\\\server", "share"], "\\\\server\\share\\"],
	["join", ["//", "a"], "\\a"],
	["join", ["\\\\\\a", "b"], "\\a\\b"],
	["join", ["", "C:", "x"], "C:\\x"],
	["relative", ["C:\\a", "C:\\A\\b"], "b"],
	["relative", ["C:\\a\\b", "D:\\a"], "D:\\a"],
	["relative", ["\\\\server\\share\\a", "\\\\server\\share\\b"], "..\\b"],
	["relative", ["C:\\", "C:\\x"], "x"],
	["relative", ["C:\\x\\y", "C:\\"], "..\\.."],
	["relative", ["C:\\\u0130", "C:\\i\u0307\\x"], "x"],
	["dirname", ["C:\\a\\"], "C:\\"],
	["basename", ["C:\\a\\"], "a"],
	["extname", ["C:\\a\\.js"], ""],
	["dirname", ["C:"], "C:"],
	["basename", ["C:"], ""],
	["extname", ["C:.js"], ""],
	["dirname", ["\\\\server\\share\\"], "\\\\server\\share\\"],
	["basename", ["\\\\server\\share\\"], "share"],
	["extname", ["\\\\server\\share\\.js"], ""],
	["dirname", ["\\\\server\\share"], "\\\\server\\share"],
	["basename", ["\\\\server\\share"], "share"],
	["extname", ["\\\\server\\share.js"], ".js"],
	["dirname", ["c:x\\y"], "c:x"],
	["basename", ["c:x\\y"], "y"],
	["extname", ["c:x\\y.js"], ".js"]
];

module.exports = { RECORDED, RECORDED_GROUPS, WIN32_QUIRKS };
