"use strict";

const loadWithoutNodeApi = require("../helpers/loadWithoutNodeApi");
const {
	RECORDED,
	RECORDED_GROUPS,
	WIN32_QUIRKS
} = require("../helpers/recordedPathCases");
const ours = require("../../lib/util/path");

/** @typedef {import("../helpers/recordedPathCases").RecordedCase} RecordedCase */
/** @import { JsonValue } from "../../lib/fs/fs.js" */
/** @typedef {import("../../lib/util/path").FileUrlOptions} FileUrlOptions */
/** @typedef {string | boolean | import("path").ParsedPath} PathResult */

const PLATFORMS = /** @type {const} */ (["posix", "win32"]);

/**
 * @param {typeof import("../../lib/util/path")} module our path module
 * @param {RecordedCase} recorded case to run
 * @returns {PathResult | { throws: string }} the result, the href of a URL, or the name of the error thrown
 */
const runRecorded = (module, [moduleName, name, args]) => {
	try {
		if (moduleName === "url") {
			const input = /** @type {string} */ (args[0]);
			const options = /** @type {FileUrlOptions | undefined} */ (args[1]);
			const result =
				name === "pathToFileURL"
					? module.pathToFileURL(input, options)
					: module.fileURLToPath(input, options);
			return typeof result === "string" ? result : result.href;
		}
		const functions = module[/** @type {"posix" | "win32"} */ (moduleName)];
		return /** @type {(...args: JsonValue[]) => PathResult} */ (
			functions[/** @type {"join"} */ (name)]
		)(...args);
	} catch (err) {
		return { throws: /** @type {Error} */ (err).name };
	}
};

// WHY: the `URL` of Deno departs from the URL standard for `file:` URLs (it drops an
// empty segment, keeps `C|` and refuses some hosts) and the `URL` of Bun refuses the
// host `xn----`, so cases that reach them can't match what Node.js recorded
const URL_FOLLOWS_STANDARD =
	new URL("file:////a").pathname === "//a" &&
	(() => {
		try {
			return new URL("file://xn----/a").hostname === "xn----";
		} catch (_err) {
			return false;
		}
	})();
const NONSTANDARD_URL_CASES = new Set(
	[
		["fileURLToPath", "file:///C|/a", false],
		["fileURLToPath", "file:///C|/a", true],
		["fileURLToPath", "file:////a", false],
		["fileURLToPath", "file://xn----/a", true],
		["pathToFileURL", "\\\\a\\\\b\\c", true]
	].map(([name, input, windows]) =>
		JSON.stringify(["url", name, [input, { windows }]])
	)
);

/**
 * @param {typeof import("../../lib/util/path")} module our path module
 * @param {RecordedCase[]} group cases to run
 * @returns {string[]} the cases where `module` returns something else
 */
const recordedDifferences = (module, group) =>
	group
		.filter(
			(recorded) =>
				(URL_FOLLOWS_STANDARD ||
					!NONSTANDARD_URL_CASES.has(JSON.stringify(recorded.slice(0, 3)))) &&
				JSON.stringify(runRecorded(module, recorded)) !==
					JSON.stringify(recorded[3])
		)
		.map((recorded) => JSON.stringify(recorded));

describe("path", () => {
	describe(`recorded from Node.js (${RECORDED.cases.length} cases)`, () => {
		const browser = loadWithoutNodeApi(() => require("../../lib/util/path"));
		/** @type {typeof import("../../lib/util/path")} */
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
			// `Reflect.apply` passes the number the signatures refuse.
			expect(() => Reflect.apply(functions.normalize, functions, [42])).toThrow(
				TypeError
			);
			expect(() => Reflect.apply(functions.join, functions, ["a", 42])).toThrow(
				TypeError
			);
			expect(() => Reflect.apply(functions.resolve, functions, [42])).toThrow(
				TypeError
			);
			expect(() =>
				Reflect.apply(functions.relative, functions, ["a", 42])
			).toThrow(TypeError);
			expect(() =>
				Reflect.apply(functions.basename, functions, ["a", 42])
			).toThrow(
				expect.objectContaining({
					code: "ERR_INVALID_ARG_TYPE",
					message:
						'The "suffix" argument must be of type string. Received type number (42)'
				})
			);
		}
		expect(() => Reflect.apply(ours.pathToFileURL, ours, [null])).toThrow(
			'The "path" argument must be of type string. Received null'
		);
	});

	it.each([
		[null, "null"],
		[undefined, "undefined"],
		[-0, "type number (-0)"],
		[BigInt(1), "type bigint (1n)"],
		[true, "type boolean (true)"],
		[Symbol("s"), "type symbol (Symbol(s))"],
		[function named() {}, "function named"],
		[new (class Custom {})(), "an instance of Custom"],
		[Object.create(null), "[Object: null prototype] {}"],
		[Object.assign(Object.create(null), { a: 1 }), "[Object: null prototype]"],
		[{ constructor: "x" }, "[Object]"],
		[{ constructor: { name: "" } }, "[Object]"],
		[new (class {})(), "{}"]
	])("should describe %p as Node.js does", (value, received) => {
		expect(() =>
			Reflect.apply(ours.posix.normalize, ours.posix, [value])
		).toThrow(
			expect.objectContaining({
				code: "ERR_INVALID_ARG_TYPE",
				message: `The "path" argument must be of type string. Received ${received}`
			})
		);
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
		[
			"\\\\server",
			"ERR_INVALID_ARG_VALUE",
			"The argument 'path' Missing UNC resource path. Received '\\\\\\\\server'"
		],
		[
			"\\\\\\it's",
			"ERR_INVALID_ARG_VALUE",
			"The argument 'path' Empty UNC servername. Received \"\\\\\\\\\\\\it's\""
		],
		["\\\\C:\\a", "ERR_INVALID_URL", "Invalid URL"],
		["\\\\ a\\b", "ERR_INVALID_URL", "Invalid URL"],
		["\\\\a b\\c", "ERR_INVALID_URL", "Invalid URL"]
	])("should refuse the UNC path %j with %s", (input, code, message) => {
		expect(() => ours.pathToFileURL(input, { windows: true })).toThrow(
			expect.objectContaining({ code, message })
		);
	});

	it.each([
		["\\\\a\"b'c", "`\\\\\\\\a\"b'c`"],
		["\\\\a`b\"c'", "'\\\\\\\\a`b\"c\\''"],
		["\\\\a\"b'c`${", "'\\\\\\\\a\"b\\'c`${'"],
		[
			"\\\\\t\u0001\u007f\u0085\ud800\ud83d\ude00\b\f\r\u000b",
			"'\\\\\\\\\\t\\x01\\x7F\\x85\\ud800\ud83d\ude00\\b\\f\\r\\x0B'"
		],
		[
			`\\\\${"x".repeat(40)}\n${"y".repeat(40)}\n`,
			`'\\\\\\\\${"x".repeat(40)}\\n' +\n  '${"y".repeat(40)}\\n'`
		],
		[`\\\\${"z".repeat(200)}`, `'\\\\\\\\${"z".repeat(123)}...`]
	])(
		"should quote the refused UNC path %j as Node.js does",
		(input, received) => {
			expect(() => ours.pathToFileURL(input, { windows: true })).toThrow(
				expect.objectContaining({
					message: `The argument 'path' Missing UNC resource path. Received ${received}`
				})
			);
		}
	);

	it.each([
		[
			"http://example.com/a",
			false,
			"ERR_INVALID_URL_SCHEME",
			"must be of scheme"
		],
		[
			"file://host/a",
			false,
			"ERR_INVALID_FILE_URL_HOST",
			'"localhost" or empty'
		],
		[
			"file:///a%2fb",
			false,
			"ERR_INVALID_FILE_URL_PATH",
			"encoded / characters"
		],
		["file:///C:/a%5Cb", true, "ERR_INVALID_FILE_URL_PATH", "encoded \\ or /"],
		["file:///a/b", true, "ERR_INVALID_FILE_URL_PATH", "path must be absolute"]
	])("should refuse %j with windows: %s", (input, windows, code, message) => {
		expect(() => ours.fileURLToPath(input, { windows })).toThrow(
			expect.objectContaining({
				code,
				message: expect.stringContaining(message)
			})
		);
	});

	it("should give the parts of a refused UNC URL as Node.js does", () => {
		expect(() => ours.pathToFileURL("\\\\a b\\c", { windows: true })).toThrow(
			expect.objectContaining({ input: "\\c", base: "a b" })
		);
	});

	it("should give a refused file URL path as Node.js does", () => {
		expect(() => ours.fileURLToPath(new URL("file:///a%2F"))).toThrow(
			expect.objectContaining({ input: "file:///a%2F" })
		);
		expect(() => Reflect.apply(ours.fileURLToPath, ours, [42])).toThrow(
			expect.objectContaining({ code: "ERR_INVALID_ARG_TYPE" })
		);
	});

	it("should read a UNC file URL as a UNC path", () => {
		expect(
			ours.fileURLToPath("file://server/share/a%20b", { windows: true })
		).toBe("\\\\server\\share\\a b");
	});

	// cspell:ignore aagokeh dqo историк bcher bücher
	/**
	 * Tells whether the running URL parser accepts a host, as `url.domainToUnicode()` asks it to.
	 * @param {string} hostname host
	 * @returns {boolean} true when the hostname setter takes it
	 */
	const parserAcceptsHost = (hostname) => {
		const parsed = new URL("ws://a");
		parsed.hostname = hostname;
		return parsed.hostname !== "a";
	};

	it.each([
		["xn--h1aagokeh", "\\\\историк\\a"],
		["a.xn--ls8h", "\\\\a.💩\\a"],
		// an ASCII part before the last `-`
		["xn--bcher-kva", "\\\\bücher\\a"],
		// mapped to lowercase before decoding
		["XN--BCHER-KVA", "\\\\bücher\\a"],
		["Bücher", "\\\\bücher\\a"],
		["ＡＢＣ", "\\\\abc\\a"],
		// read as an IPv4 address
		["0", "\\\\0.0.0.0\\a"],
		// a code point no host may hold
		["a@b", "\\\\\\a"],
		// non-canonical punycode, which Node.js still decodes
		["xn---dqo34k", "\\\\䫔䖱\\a"],
		// decodes to U+0080, which UTS #46 refuses
		["xn--abc", "\\\\xn--abc\\a"],
		// decodes to the mapped `É`
		["xn--dca", "\\\\xn--dca\\a"],
		// decodes past U+10FFFF
		["xn--g4953g", "\\\\xn--g4953g\\a"],
		// ends inside a number
		["xn--9", "\\\\xn--9\\a"],
		// holds a character that isn't a punycode digit
		["xn--a-!", "\\\\xn--a-!\\a"]
	])(
		"should decode the UNC host %s as Node.js 24 does",
		(hostname, expected) => {
			// a URL-like object, since only newer URL parsers accept some of these hosts
			const fileUrl = {
				href: `file://${hostname}/a`,
				protocol: "file:",
				hostname,
				pathname: "/a"
			};
			// like Node.js, a host the running URL parser refuses becomes empty
			/** @type {string} */
			const filePath = Reflect.apply(ours.fileURLToPath, ours, [
				fileUrl,
				{ windows: true }
			]);
			expect(filePath).toBe(parserAcceptsHost(hostname) ? expected : "\\\\\\a");
		}
	);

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

		it("should accept a localhost host that the URL of Chromium keeps", () => {
			const chromiumUrl = new URL("file:///a%20b");
			Object.defineProperty(chromiumUrl, "hostname", { value: "localhost" });
			expect(browser.fileURLToPath(chromiumUrl)).toBe("/a b");
		});
	});

	describe("on Windows", () => {
		/** @type {typeof import("../../lib/util/path")} */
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
