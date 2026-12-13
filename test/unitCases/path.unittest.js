"use strict";

const fs = require("fs");
const nodePath = require("path");
const url = require("url");
const loadWithoutNodeApi = require("../helpers/loadWithoutNodeApi");
const ours = require("../../lib/util/path");

const NODE_MAJOR = Number(process.versions.node.split(".")[0]);
// WHY: the Windows path and file URL behavior we match is that of Node.js 22,
// security fixes included; older versions differ on reserved names and lack
// the `windows` option of the url functions, so only the fixed tables run there.
const describeAgainstNode = NODE_MAJOR >= 22 ? describe : describe.skip;
// the recorded cases also hold `xn--` hosts, which Node.js 24 reads differently
const describeAgainstRecordingNode =
	NODE_MAJOR >= 24 ? describe : describe.skip;

/**
 * @param {number} seed starting state
 * @returns {() => number} seeded pseudo-random numbers in [0, 1), the same on every run
 */
const createRandom = (seed) => {
	let state = seed;
	return () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648;
};

const ALPHABET = [
	...["/", "/", "//", "\\", "\\", "\\\\", ".", ".", "..", "a", "B", "~"],
	...[" ", "%", "%2f", "%5C", "%41", "#", "?", ":", "@", "'", "`", "[", "]"],
	...["^", "|", "{", "}", "<", ">", "\t", "\n", "\r", "\0", "\u0001", "\u007f"],
	...["\u00a0", "\u00fc", "\u0130", "\u212a", "\u65e5\u672c", "\ud83d\ude00"],
	...["C:", "c:", "d:", "UNC", "\\\\?\\", "\\\\.\\", "\\\\?\\UNC\\", "server"],
	...["CON", "nul", "COM1", "LPT\u00b3", "aux.js", "COM1:", "con:", ".txt"]
];

/**
 * @param {() => number} random random numbers
 * @param {number} maxLength most alphabet entries in one string
 * @returns {string} random string from the alphabet
 */
const randomString = (random, maxLength) => {
	let value = "";
	const length = Math.floor(random() * (maxLength + 1));
	for (let i = 0; i < length; i++) {
		value += ALPHABET[Math.floor(random() * ALPHABET.length)];
	}
	return value;
};

const RUNS = 20000;

/**
 * @param {() => string | boolean} run call to make
 * @returns {string | boolean} its result, or the name of the error it threw
 */
const outcome = (run) => {
	try {
		return run();
	} catch (err) {
		return `throws ${/** @type {Error} */ (err).name}`;
	}
};

// WHY: url.pathToFileURL() of Node.js 22 loses a trailing control character it
// doesn't escape ("/a\x1f" gives "file:///a"); ours keeps and round-trips it.
const LOSSY_IN_NODE = /[\x01-\x08\x0b\x0c\x0e-\x1f]$/;

const PLATFORMS = /** @type {const} */ (["posix", "win32"]);
const SINGLE = /** @type {const} */ ([
	"normalize",
	"isAbsolute",
	"dirname",
	"basename",
	"extname"
]);

/** @type {[string, string[], string][]} */
const WIN32_QUIRKS = [
	["normalize", ["CON"], "CON"],
	["normalize", ["CONa"], ".\\CONa"],
	["normalize", ["con.txt:"], ".\\con.txt:"],
	["normalize", ["COM1:"], ".\\COM1:."],
	["normalize", ["COM1:x"], ".\\COM1:x"],
	["normalize", ["lpt\u00b3:"], ".\\lpt\u00b3:."],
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

/** @typedef {[string, string, EXPECTED_ANY[], unknown]} RecordedCase module, function, arguments: any values as recorded in JSON, and the result */

/** @type {{ node: string, cases: RecordedCase[] }} */
const RECORDED = JSON.parse(
	fs.readFileSync(
		nodePath.join(__dirname, "../fixtures/path/cases.json"),
		"utf8"
	)
);

/**
 * @param {import("../../lib/util/path")} module our path module
 * @param {RecordedCase} recorded case to run
 * @returns {unknown} the result, the href of a URL, or the name of the error thrown
 */
const runRecorded = (module, [moduleName, name, args]) => {
	try {
		if (moduleName === "url") {
			const result =
				name === "pathToFileURL"
					? module.pathToFileURL(args[0], args[1])
					: module.fileURLToPath(args[0], args[1]);
			return typeof result === "string" ? result : result.href;
		}
		const functions = module[/** @type {"posix" | "win32"} */ (moduleName)];
		return /** @type {(...args: EXPECTED_ANY[]) => unknown} */ (
			functions[/** @type {"join"} */ (name)]
		)(...args);
	} catch (err) {
		return { throws: /** @type {Error} */ (err).name };
	}
};

/**
 * @param {RecordedCase} recorded case to run
 * @returns {unknown} what Node.js returns now, in the recorded form
 */
const runNode = ([moduleName, name, args]) => {
	try {
		if (moduleName === "url") {
			const result =
				name === "pathToFileURL"
					? url.pathToFileURL(args[0], args[1])
					: url.fileURLToPath(args[0], args[1]);
			return typeof result === "string" ? result : result.href;
		}
		const functions = nodePath[/** @type {"posix" | "win32"} */ (moduleName)];
		return /** @type {(...args: EXPECTED_ANY[]) => unknown} */ (
			functions[/** @type {"join"} */ (name)]
		)(...args);
	} catch (err) {
		return { throws: /** @type {Error} */ (err).name };
	}
};

/** @type {Map<string, RecordedCase[]>} */
const RECORDED_GROUPS = new Map();
for (const recorded of RECORDED.cases) {
	const key = `${recorded[0]}.${recorded[1]}`;
	const group = RECORDED_GROUPS.get(key);
	if (group) group.push(recorded);
	else RECORDED_GROUPS.set(key, [recorded]);
}

/**
 * @param {import("../../lib/util/path")} module our path module
 * @param {RecordedCase[]} group cases to run
 * @returns {string[]} the cases where `module` returns something else
 */
const recordedDifferences = (module, group) =>
	group
		.filter(
			(recorded) =>
				JSON.stringify(runRecorded(module, recorded)) !==
				JSON.stringify(recorded[3])
		)
		.map((recorded) => JSON.stringify(recorded));

describe("path", () => {
	describe(`recorded from Node.js (${RECORDED.cases.length} cases)`, () => {
		const browser = loadWithoutNodeApi(() => require("../../lib/util/path"));
		/** @type {import("../../lib/util/path")} */
		let windows;
		beforeAll(() => {
			const platform =
				/** @type {PropertyDescriptor} */
				(Object.getOwnPropertyDescriptor(process, "platform"));
			Object.defineProperty(process, "platform", { value: "win32" });
			try {
				jest.isolateModules(() => {
					windows = require("../../lib/util/path");
				});
			} finally {
				Object.defineProperty(process, "platform", platform);
			}
		});

		it("should record many cases of every function", () => {
			expect(RECORDED.cases.length).toBeGreaterThan(4000);
			expect([...RECORDED_GROUPS.keys()].sort()).toEqual([
				"posix.basename",
				"posix.dirname",
				"posix.extname",
				"posix.isAbsolute",
				"posix.join",
				"posix.normalize",
				"posix.relative",
				"posix.resolve",
				"url.fileURLToPath",
				"url.pathToFileURL",
				"win32.basename",
				"win32.dirname",
				"win32.extname",
				"win32.isAbsolute",
				"win32.join",
				"win32.normalize",
				"win32.relative",
				"win32.resolve"
			]);
		});

		it.each([...RECORDED_GROUPS.keys()])("should match %s", (key) => {
			const group = /** @type {RecordedCase[]} */ (RECORDED_GROUPS.get(key));
			expect(recordedDifferences(ours, group)).toEqual([]);
		});

		it.each([...RECORDED_GROUPS.keys()])(
			"should match %s without the Node.js API",
			(key) => {
				const group = /** @type {RecordedCase[]} */ (RECORDED_GROUPS.get(key));
				expect(recordedDifferences(browser, group)).toEqual([]);
			}
		);

		it.each([...RECORDED_GROUPS.keys()])(
			"should match %s on Windows",
			(key) => {
				const group = /** @type {RecordedCase[]} */ (RECORDED_GROUPS.get(key));
				expect(recordedDifferences(windows, group)).toEqual([]);
			}
		);

		describeAgainstRecordingNode("against the running Node.js", () => {
			it.each([...RECORDED_GROUPS.keys()])(
				"should still record what Node.js returns for %s",
				(key) => {
					const group = /** @type {RecordedCase[]} */ (
						RECORDED_GROUPS.get(key)
					);
					expect(
						group
							.filter(
								(recorded) =>
									JSON.stringify(runNode(recorded)) !==
									JSON.stringify(recorded[3])
							)
							.map((recorded) => JSON.stringify(recorded))
					).toEqual([]);
				}
			);
		});
	});

	it("should pick the functions of the platform", () => {
		expect(ours.path).toBe(
			process.platform === "win32" ? ours.win32 : ours.posix
		);
		expect(ours.posix.sep).toBe("/");
		expect(ours.posix.delimiter).toBe(":");
		expect(ours.win32.sep).toBe("\\");
		expect(ours.win32.delimiter).toBe(";");
		expect(ours.posix.win32).toBe(ours.win32);
		expect(ours.win32.posix).toBe(ours.posix);
	});

	it("should refuse a value that isn't a string, as Node.js does", () => {
		for (const platform of PLATFORMS) {
			const functions = ours[platform];
			const invalid = /** @type {string} */ (/** @type {unknown} */ (42));
			expect(() => functions.normalize(invalid)).toThrow(TypeError);
			expect(() => functions.join("a", invalid)).toThrow(TypeError);
			expect(() => functions.resolve(invalid)).toThrow(TypeError);
			expect(() => functions.relative("a", invalid)).toThrow(TypeError);
			expect(() => functions.basename("a", invalid)).toThrow(
				'The "suffix" argument must be of type string. Received number'
			);
		}
		expect(() =>
			ours.pathToFileURL(/** @type {string} */ (/** @type {unknown} */ (null)))
		).toThrow('The "path" argument must be of type string. Received null');
	});

	it.each(WIN32_QUIRKS)(
		"should match Node.js 22 for win32.%s(%j)",
		(name, args, expected) => {
			const method = /** @type {"join"} */ (name);
			expect(ours.win32[method](...args)).toBe(expected);
		}
	);

	it("should resolve a drive-relative path from the directory of its drive", () => {
		const env = process.env;
		process.env = { ...env, "=D:": "D:\\work" };
		const cwd = jest.spyOn(process, "cwd").mockReturnValue("C:\\home");
		try {
			expect(ours.win32.resolve("D:a")).toBe("D:\\work\\a");
			expect(ours.win32.resolve("E:a")).toBe("E:\\a");
			expect(ours.win32.resolve("d:a", "D:b")).toBe("D:\\work\\a\\b");
		} finally {
			process.env = env;
			cwd.mockRestore();
		}
	});

	describeAgainstNode("fuzzed against Node.js", () => {
		describe.each(PLATFORMS)("%s", (platform) => {
			const functions = ours[platform];
			const node = nodePath[platform];

			it.each(SINGLE)("should match %s", (name) => {
				const method = /** @type {"normalize"} */ (name);
				const random = createRandom(name.length);
				/** @type {string[]} */
				const differences = [];
				for (let i = 0; i < RUNS; i++) {
					const value = randomString(random, 8);
					if (
						outcome(() => functions[method](value)) !==
						outcome(() => node[method](value))
					) {
						differences.push(value);
					}
				}
				expect(differences).toEqual([]);
			});

			it("should match basename with a suffix", () => {
				const random = createRandom(2);
				/** @type {string[][]} */
				const differences = [];
				for (let i = 0; i < RUNS; i++) {
					const value = randomString(random, 8);
					const suffix =
						random() < 0.5
							? value.slice(Math.floor(random() * (value.length + 1)))
							: randomString(random, 2);
					if (
						functions.basename(value, suffix) !== node.basename(value, suffix)
					) {
						differences.push([value, suffix]);
					}
				}
				expect(differences).toEqual([]);
			});

			it("should match join, resolve and relative with up to four arguments", () => {
				const random = createRandom(3);
				/** @type {string[][]} */
				const differences = [];
				for (let i = 0; i < RUNS; i++) {
					const args = Array.from({ length: Math.floor(random() * 5) }, () =>
						randomString(random, 5)
					);
					const [from = "", to = ""] = args;
					if (
						functions.join(...args) !== node.join(...args) ||
						functions.resolve(...args) !== node.resolve(...args) ||
						functions.relative(from, to) !== node.relative(from, to)
					) {
						differences.push(args);
					}
				}
				expect(differences).toEqual([]);
			});
		});

		it.each([false, true])(
			"should match url.pathToFileURL and url.fileURLToPath with windows: %s",
			(windows) => {
				const random = createRandom(windows ? 5 : 4);
				const hosts = ["", "", "", "localhost", "server", "C:", "?"];
				/** @type {string[]} */
				const differences = [];
				for (let i = 0; i < RUNS; i++) {
					const value = randomString(random, 8);
					const href = outcome(
						() => ours.pathToFileURL(value, { windows }).href
					);
					if (
						!LOSSY_IN_NODE.test(value) &&
						href !== outcome(() => url.pathToFileURL(value, { windows }).href)
					) {
						differences.push(value);
					}
					const input = `file://${hosts[Math.floor(random() * hosts.length)]}/${randomString(random, 6)}`;
					if (
						outcome(() => ours.fileURLToPath(input, { windows })) !==
						outcome(() => url.fileURLToPath(input, { windows }))
					) {
						differences.push(input);
					}
				}
				expect(differences).toEqual([]);
			}
		);

		it("should match every ASCII and some non-ASCII characters in file URLs", () => {
			/** @type {string[]} */
			const differences = [];
			const characters = Array.from({ length: 128 }, (_, code) =>
				String.fromCharCode(code)
			).concat(["\u0080", "\u00ff", "\u2028", "\ud83d\ude00", "\ud800"]);
			for (const char of characters) {
				for (const windows of [false, true]) {
					for (const value of [`/a${char}b`, `/a${char}b/`, `C:\\a${char}b`]) {
						const href = outcome(
							() => ours.pathToFileURL(value, { windows }).href
						);
						if (
							href !== outcome(() => url.pathToFileURL(value, { windows }).href)
						) {
							differences.push(value);
						}
					}
				}
			}
			expect(differences).toEqual([]);
		});

		it("should use the current directory and platform of Node.js", () => {
			expect(ours.path.resolve("a")).toBe(nodePath.resolve("a"));
			expect(ours.path.resolve()).toBe(nodePath.resolve());
			expect(ours.posix.resolve("a")).toBe(nodePath.posix.resolve("a"));
			expect(ours.win32.resolve("a")).toBe(nodePath.win32.resolve("a"));
			expect(ours.pathToFileURL("a/").href).toBe(url.pathToFileURL("a/").href);
			expect(ours.fileURLToPath(ours.pathToFileURL("a"))).toBe(
				nodePath.resolve("a")
			);
		});
	});

	it("should keep a trailing control character that Node.js 22 loses", () => {
		const value = "/a\x1f";
		expect(ours.pathToFileURL(value, { windows: false }).href).toBe(
			"file:///a%1F"
		);
		expect(
			ours.fileURLToPath(ours.pathToFileURL(value, { windows: false }), {
				windows: false
			})
		).toBe(value);
	});

	it.each([
		["C:\\a b\\#?.js", "file:///C:/a%20b/%23%3F.js", "C:\\a b\\#?.js"],
		[
			"\\\\server\\share\\a.js",
			"file://server/share/a.js",
			"\\\\server\\share\\a.js"
		],
		[
			"\\\\?\\UNC\\server\\share\\a.js",
			"file://server/share/a.js",
			"\\\\server\\share\\a.js"
		],
		["C:\\a\\", "file:///C:/a/", "C:\\a\\"]
	])(
		"should convert the Windows path %j to %j and back to %j",
		(input, expected, back) => {
			const href = ours.pathToFileURL(input, { windows: true }).href;
			expect(href).toBe(expected);
			expect(ours.fileURLToPath(href, { windows: true })).toBe(back);
		}
	);

	it("should drop a localhost UNC host as Node.js does", () => {
		expect(ours.pathToFileURL("\\\\localhost\\a", { windows: true }).href).toBe(
			"file:///a"
		);
	});

	it.each([
		["\\\\server", "Missing UNC resource path"],
		["\\\\\\a", "Empty UNC servername"],
		["\\\\C:\\a", "Invalid URL"],
		["\\\\ a\\b", "Invalid URL"]
	])("should refuse the UNC path %j", (input, message) => {
		expect(() => ours.pathToFileURL(input, { windows: true })).toThrow(message);
	});

	it.each([
		["http://example.com/a", false, "The URL must be of scheme file"],
		["file://host/a", false, 'File URL host must be "localhost" or empty'],
		["file:///a%2fb", false, "must not include encoded / characters"],
		["file:///C:/a%5Cb", true, "must not include encoded \\ or / characters"],
		["file:///a/b", true, "File URL path must be absolute"]
	])("should refuse %j with windows: %s", (input, windows, message) => {
		expect(() => ours.fileURLToPath(input, { windows })).toThrow(message);
	});

	it("should read a UNC file URL as a UNC path", () => {
		expect(
			ours.fileURLToPath("file://server/share/a%20b", { windows: true })
		).toBe("\\\\server\\share\\a b");
	});

	describe("without the Node.js API", () => {
		const browser = loadWithoutNodeApi(() => require("../../lib/util/path"));

		afterEach(() => {
			jest.restoreAllMocks();
		});

		it("should use the POSIX functions and resolve from the root", () => {
			expect(browser.path).toBe(browser.posix);
			expect(browser.path.resolve("a", "b")).toBe("/a/b");
			expect(browser.path.resolve()).toBe("/");
			expect(browser.win32.resolve("a")).toBe("\\a");
			expect(browser.win32.resolve()).toBe("\\");
			expect(browser.pathToFileURL("a/b.js").href).toBe("file:///a/b.js");
		});

		(NODE_MAJOR >= 22 ? it : it.skip)(
			"should match Node.js with the root as the current directory",
			() => {
				// Node.js reads the cwd of the real process, so pass the root to it instead
				const roots = { posix: "/", win32: "\\" };
				const random = createRandom(6);
				/** @type {string[][]} */
				const differences = [];
				for (let i = 0; i < RUNS; i++) {
					const args = Array.from({ length: Math.floor(random() * 4) }, () =>
						randomString(random, 5)
					);
					const [from = "", to = ""] = args;
					for (const platform of PLATFORMS) {
						const node = nodePath[platform];
						const root = roots[platform];
						if (
							browser[platform].resolve(...args) !==
								node.resolve(root, ...args) ||
							browser[platform].relative(from, to) !==
								node.relative(node.resolve(root, from), node.resolve(root, to))
						) {
							differences.push([platform, ...args]);
						}
					}
				}
				expect(differences).toEqual([]);
			}
		);

		it("should accept a localhost host that the URL of Chromium keeps", () => {
			const chromiumUrl = new URL("file:///a%20b");
			Object.defineProperty(chromiumUrl, "hostname", { value: "localhost" });
			expect(browser.fileURLToPath(chromiumUrl)).toBe("/a b");
		});
	});

	describe("on Windows", () => {
		/** @type {import("../../lib/util/path")} */
		let windows;

		beforeAll(() => {
			const platform =
				/** @type {PropertyDescriptor} */
				(Object.getOwnPropertyDescriptor(process, "platform"));
			Object.defineProperty(process, "platform", { value: "win32" });
			try {
				jest.isolateModules(() => {
					windows = require("../../lib/util/path");
				});
			} finally {
				Object.defineProperty(process, "platform", platform);
			}
		});

		afterEach(() => {
			jest.restoreAllMocks();
		});

		it("should use the Windows functions and file URLs", () => {
			jest.spyOn(process, "cwd").mockReturnValue("C:\\work");
			expect(windows.path).toBe(windows.win32);
			expect(windows.path.resolve("a")).toBe("C:\\work\\a");
			expect(windows.pathToFileURL("a\\").href).toBe("file:///C:/work/a/");
			expect(windows.fileURLToPath("file:///C:/work/a")).toBe("C:\\work\\a");
		});

		it("should resolve POSIX paths from the current directory without its drive", () => {
			jest.spyOn(process, "cwd").mockReturnValue("C:\\work\\dir");
			expect(windows.posix.resolve("a")).toBe("/work/dir/a");
		});
	});
});
