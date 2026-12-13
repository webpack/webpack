"use strict";

const loadWithoutNodeApi = require("../helpers/loadWithoutNodeApi");
const {
	RECORDED,
	RECORDED_GROUPS,
	WIN32_QUIRKS
} = require("../helpers/recordedPathCases");
const ours = require("../../lib/util/path");

/** @typedef {import("../helpers/recordedPathCases").RecordedCase} RecordedCase */

const PLATFORMS = /** @type {const} */ (["posix", "win32"]);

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
