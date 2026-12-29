"use strict";

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const identifierUtil = require("../../lib/util/identifier");
const { getScheme } = require("../../lib/util/URLAbsoluteSpecifier");

describe("util/identifier", () => {
	describe("decodeResourcePath", () => {
		/** @type {[string, string][]} */
		const cases = [
			["./a%20b.png", "./a b.png"],
			["./a%2520b.png", "./a%20b.png"],
			["./a%23b.png?x=%23#y%20z", "./a\0#b.png?x=%23#y%20z"],
			["./a%3Fb.png", "./a\0?b.png"],
			["./a%21b.png", "./a\0!b.png"],
			["a%3Ab.png", "a\0:b.png"],
			["./100%.png", "./100%.png"]
		];

		it.each(cases)("decodes %s as %s", (resource, expected) => {
			expect(identifierUtil.decodeResourcePath(resource)).toBe(expected);
		});

		it("should keep a decoded colon from reading as a scheme", () => {
			expect(
				getScheme(identifierUtil.decodeResourcePath("c%3Ad.png"))
			).toBeUndefined();
		});
	});

	describe("escapeUrlRequest", () => {
		/** @type {[string, string, string][]} */
		const cases = [
			["!./a.js!./b.svg", "/project", "\0!./a.js\0!./b.svg"],
			["-!./a.js!./b.svg", "/project", "-\0!./a.js\0!./b.svg"],
			["./a\0!b.svg", "/project", "./a\0!b.svg"],
			["./b.svg", "/project", "./b.svg"],
			["data:text/plain,a!b", "/project", "data:text/plain,a!b"],
			["./a!b.svg", "https://example.com/dir/", "./a!b.svg"]
		];

		it.each(cases)("escapes %s in %s", (url, context, expected) => {
			expect(identifierUtil.escapeUrlRequest(url, context)).toBe(expected);
		});
	});

	describe("contextifySourceUrl", () => {
		/** @type {[string, string, string][]} */
		const cases = [
			["/project", "file:///project/source.js", "webpack://./source.js"],
			["/project", "file:///project/a%20file.js", "webpack://./a file.js"],
			["/project", "file:///shared/source.js", "webpack://../shared/source.js"],
			["/project", "file:///project/a%2520file.js", "webpack://./a%20file.js"],
			["/project", "file:///project/a%23file.js", "webpack://./a#file.js"],
			[
				"/work/a?b/project",
				"file:///work/a%3Fb/project/src/entry.js?query#fragment",
				"webpack://./src/entry.js?query#fragment"
			],
			[
				"C:\\work\\a?b",
				"file:///C:/work/a%3Fb/entry.js",
				"webpack://./entry.js"
			],
			[
				"/project",
				"file:///project/source.js?query=%20#fragment",
				"webpack://./source.js?query=%20#fragment"
			],
			[
				"C:\\project",
				"file:///C:/project/a%20file.js",
				"webpack://./a file.js"
			],
			[
				"/project",
				"file://server/share/source.js",
				"webpack://file://server/share/source.js"
			],
			[
				"/project",
				"file:///project/100%.js",
				"webpack://file:///project/100%.js"
			],
			[
				"/project",
				"file:///project/%FF.js",
				"webpack://file:///project/%FF.js"
			],
			["/project", "webpack://custom/source.js", "webpack://custom/source.js"],
			["/project", "/project/source.js", "webpack://./source.js"]
		];

		it.each(cases)(
			"contextifies %s and %s as %s",
			(context, source, expected) => {
				expect(identifierUtil.contextifySourceUrl(context, source)).toBe(
					expected
				);
			}
		);
	});

	describe("normalizeSourceMapUrl", () => {
		it("should normalize a source map's source as its readers resolve it", () => {
			/** @type {[string, string][]} */
			const cases = [
				["", ""],
				[".", "."],
				["a", "a"],
				["a/", "a/"],
				["a/..", "."],
				["a/../..", ".."],
				["./a/../b.js", "./b.js"],
				["../../x/./y.js", "../../x/y.js"],
				["src//a.js", "src/a.js"],
				["a/b/../../..", ".."],
				["a/./", "a/"],
				["./?q", "?q"],
				["a?q#h", "a?q#h"],
				["?q", "?q"],
				["#h", "#h"],
				["/", "/"],
				["/a//b/../c", "/a/c"],
				["/..", "/"],
				["//host:80/a/../b?q#h", "//host:80/b?q#h"],
				["//", "///"],
				["http://u@h.com:8/x/../y/?q#h", "http://u@h.com:8/y/?q#h"],
				["webpack:///./src/a.js", "webpack:///src/a.js"],
				["file:///C:/a/../b", "file:///C:/b"],
				["file:a/b", "file:///a/b"],
				["file://host/a/./b?q", "file://host/a/b?q"],
				["..a/b", "..a/b"],
				["C:\\a\\b.js", "C:\\a\\b.js"]
			];
			for (const [url, expected] of cases) {
				expect(identifierUtil.normalizeSourceMapUrl(url)).toBe(expected);
			}
		});
	});

	describe("ABSOLUTE_PATH_REGEXP", () => {
		const { ABSOLUTE_PATH_REGEXP } = identifierUtil;

		it("matches POSIX and every Windows absolute path type", () => {
			for (const absolute of [
				"/dir/file",
				"/",
				"C:\\dir\\file",
				"c:/dir/file",
				"C:\\",
				"\\\\server\\share\\file",
				"//server/share",
				"\\dir\\file",
				"\\\\?\\C:\\dir",
				"\\\\.\\C:\\dir"
			]) {
				expect(ABSOLUTE_PATH_REGEXP.test(absolute)).toBe(true);
			}
		});

		it("does not match relative or drive-relative paths", () => {
			for (const relative of [
				"dir\\file",
				"./dir",
				"../dir",
				"C:dir",
				"C:",
				""
			]) {
				expect(ABSOLUTE_PATH_REGEXP.test(relative)).toBe(false);
			}
		});

		it("agrees with path.win32.isAbsolute and path.posix.isAbsolute", () => {
			for (const p of [
				"C:\\dir",
				"c:/dir",
				"C:dir",
				"\\\\server\\share",
				"\\dir",
				"/dir",
				"dir/file",
				"./dir",
				"..",
				""
			]) {
				expect(ABSOLUTE_PATH_REGEXP.test(p)).toBe(
					path.win32.isAbsolute(p) || path.posix.isAbsolute(p)
				);
			}
		});
	});

	describe("WINDOWS_ABS_PATH_REGEXP", () => {
		const { WINDOWS_ABS_PATH_REGEXP } = identifierUtil;

		it("matches only Windows drive-letter absolute paths", () => {
			for (const drive of ["C:\\dir\\file", "c:/dir/file", "C:\\"]) {
				expect(WINDOWS_ABS_PATH_REGEXP.test(drive)).toBe(true);
			}
			// a leading "/" is NOT a drive path: it stays relative to a base (#12759)
			for (const other of [
				"/dir/file",
				"/",
				"\\dir",
				"\\\\server\\share",
				"x"
			]) {
				expect(WINDOWS_ABS_PATH_REGEXP.test(other)).toBe(false);
			}
		});
	});

	describe("makePathsRelative", () => {
		describe("given a context and a pathConstruct", () => {
			it("computes the correct relative results for the path construct", () => {
				for (const [context, pathConstruct, expected] of [
					[
						"/some/dir/",
						"/some/dir/to/somewhere|some/other/dir!../more/dir",
						"./to/somewhere|some/other/dir!../more/dir"
					],
					[
						"/dir/",
						"/dir/to/somewhere|some/other/dir!../more/dir",
						"./to/somewhere|some/other/dir!../more/dir"
					],
					[
						"/",
						"/dir/to/somewhere|some/other/dir!../more/dir",
						"./dir/to/somewhere|some/other/dir!../more/dir"
					],
					[
						"c:\\some\\dir\\",
						"c:\\some\\dir\\to\\somewhere|some/other/dir!../more/dir",
						"./to/somewhere|some/other/dir!../more/dir"
					],
					[
						"c:\\some\\dir\\",
						"C:\\some\\dir\\to\\somewhere|some/other/dir!../more/dir",
						"./to/somewhere|some/other/dir!../more/dir"
					],
					[
						"C:\\some\\dir",
						"C:\\some\\dir\\to\\somewhere|some/other/dir!../more/dir",
						"./to/somewhere|some/other/dir!../more/dir"
					],
					[
						"C:\\\\some\\dir",
						"c:\\some\\\\dir\\to\\\\somewhere|some/other/dir!../more/dir",
						"./to/somewhere|some/other/dir!../more/dir"
					],
					["/dir", "/dir/to/somewhere??ref-123", "./to/somewhere??ref-123"],
					["/dir", "/dir/page.html#x/../q", "./page.html#x/../q"],
					["/dir", "/dir/a.js#http://x", "./a.js#http://x"],
					["/dir", "/dir/a.js#x?y/../z", "./a.js#x?y/../z"],
					["/dir#1", "/dir#1/a.js", "./a.js"],
					["/dir/a", "/dir/a#b/c.js", "../a#b/c.js"],
					["/dir", "/dir/#b/c.js", "./#b/c.js"],
					["/long/context", "/a.js#x/../q", "../../a.js#x/../q"],
					["/dir#1/deep", "/a.js#x/../q", "../../a.js#x/../q"],
					["/dir#1", "/dir#1-other/../q", "../dir#1-other/../q"]
				]) {
					expect(identifierUtil.makePathsRelative(context, pathConstruct)).toBe(
						expected
					);
				}
			});
		});
	});

	describe("getUndoPath", () => {
		/** @type {[string, string, boolean?][]} */
		const cases = [
			["file.js", ""],
			["file.js", "./", true],
			["dir/file.js", "../"],
			["dir/file.js", "../", true],
			["./file.js", ""],
			[".dir/file.js", "../"],
			["./dir/file.js", "../"],
			["./dir/././file.js", "../"],
			["./dir/../file.js", ""],
			["./dir/../file.js", "./", true],
			["../file.js", "d/"],
			["../file.js", "./d/", true],
			["../dir/file.js", "../d/"],
			[".././../dir/file.js", "../c/d/"],
			["./.././../dir/file.js", "../c/d/"],
			["../dir/../file.js", "d/"],
			["../dir/../file.js", "./d/", true],
			["file.js?v=a/b/c", ""],
			["dir/file.js?v=a/b", "../"],
			["dir/file.js#a/b", "../"]
		];
		for (const [filename, expected, enforceRelative] of cases) {
			it(`should handle ${filename} correctly${
				enforceRelative ? " (enforced relative path)" : ""
			}`, () => {
				for (const outputPath of [
					"/a/b/c/d",
					"C:\\a\\b\\c\\d",
					"/a/b/c/d/",
					"C:\\a\\b\\c\\d\\"
				]) {
					expect(
						identifierUtil.getUndoPath(
							filename,
							outputPath,
							/** @type {boolean} */ (enforceRelative)
						)
					).toBe(expected);
				}
			});
		}
	});

	describe("escapeHashInPathRequest", () => {
		// [input, expected]
		/** @type {[string, string][]} */
		const cases = [
			["", ""],
			// without a query, the resolver handles directory `#` itself, so
			// nothing is escaped
			["/home/user/proj#1/file.js", "/home/user/proj#1/file.js"],
			["./proj#1/file.js", "./proj#1/file.js"],
			[
				"./resourceFragment/index#/some/fragment",
				"./resourceFragment/index#/some/fragment"
			],
			["/abs/path/file.js#fragment", "/abs/path/file.js#fragment"],
			// bare module specifiers are not touched
			["module-name?q=1", "module-name?q=1"],
			["module-name#fragment?q=1", "module-name#fragment?q=1"],
			["@scope/pkg#frag?q=1", "@scope/pkg#frag?q=1"],
			// path + query without `#` → unchanged
			["/abs/path/file.js?query", "/abs/path/file.js?query"],
			["./rel/file.js?query", "./rel/file.js?query"],
			// `#` after query is a real fragment, not escaped
			["/abs/path/file.js?query#frag", "/abs/path/file.js?query#frag"],
			// `#` after last path separator (before query) is a fragment, not escaped
			["/abs/path/file.js#frag?q=1", "/abs/path/file.js#frag?q=1"],
			["./rel/file.js#frag?q=1", "./rel/file.js#frag?q=1"],
			// `#` in directory portion with query → escaped
			["/home/user/proj#1/file.js?q=1", "/home/user/proj\0#1/file.js?q=1"],
			["/home/user/a#b/c#d/file.js?q=1", "/home/user/a\0#b/c\0#d/file.js?q=1"],
			["C:\\Users\\proj#1\\file.js?q=1", "C:\\Users\\proj\0#1\\file.js?q=1"],
			["C:/Users/proj#1/file.js?q=1", "C:/Users/proj\0#1/file.js?q=1"],
			[
				"\\\\server\\share\\proj#1\\file.js?q=1",
				"\\\\server\\share\\proj\0#1\\file.js?q=1"
			],
			["\\proj#1\\file.js?q=1", "\\proj\0#1\\file.js?q=1"],
			["./rel/with#hash/file.js?q=1", "./rel/with\0#hash/file.js?q=1"],
			["../parent#dir/file.js?q=1", "../parent\0#dir/file.js?q=1"],
			["./a#b/c#d/file.js?q=1", "./a\0#b/c\0#d/file.js?q=1"],
			[".\\rel#dir\\file.js?q=1", ".\\rel\0#dir\\file.js?q=1"],
			// the exact request webpack-dev-server produces for issue #16819
			[
				"/home/felix/projects/f#/webpack/node_modules/webpack-dev-server/client/index.js?protocol=ws%3A&hostname=0.0.0.0&port=8080",
				"/home/felix/projects/f\0#/webpack/node_modules/webpack-dev-server/client/index.js?protocol=ws%3A&hostname=0.0.0.0&port=8080"
			],
			// pre-escaped `\0#` is preserved (explicit opt-out remains stable)
			["/home/user/proj\0#1/file.js?q=1", "/home/user/proj\0#1/file.js?q=1"],
			[
				"/home/user/proj\0#a/raw#b/file.js?q=1",
				"/home/user/proj\0#a/raw\0#b/file.js?q=1"
			],
			["./proj\0#1/file.js?q=1", "./proj\0#1/file.js?q=1"]
		];
		for (const [input, expected] of cases) {
			it(JSON.stringify(input), () => {
				expect(identifierUtil.escapeHashInPathRequest(input)).toBe(expected);
			});
		}
	});

	describe("parseResource", () => {
		// [input, expectedPath, expectedQuery, expectedFragment]
		/** @type {[string, string, string, string][]} */
		const cases = [
			["path?query#frag", "path", "?query", "#frag"],
			["a\0#b?c", "a#b", "?c", ""],
			// malformed escaping (trailing lone \0) falls back to path
			["a\0", "a\0", "", ""]
		];
		for (const case_ of cases) {
			it(JSON.stringify(case_[0]), () => {
				const { resource, path, query, fragment } =
					identifierUtil.parseResource(case_[0]);
				expect(case_[0]).toBe(resource);
				expect(case_[1]).toBe(path);
				expect(case_[2]).toBe(query);
				expect(case_[3]).toBe(fragment);
			});
		}
	});

	describe("parseResourceWithoutFragment", () => {
		// [input, expectedPath, expectedQuery]
		/** @type {[string, string, string][]} */
		const cases = [
			["path#hash?query", "path#hash", "?query"],
			["path?query#hash", "path", "?query#hash"],
			["\0#path\0??\0#query#hash", "#path?", "?#query#hash"],
			[
				'./loader.js?{"items":["a\0^","b\0!","c#","d"]}',
				"./loader.js",
				'?{"items":["a^","b!","c#","d"]}'
			],
			[
				"C:\\Users\\\0#\\repo\\loader.js?",
				"C:\\Users\\#\\repo\\loader.js",
				"?"
			],
			["/Users/\0#/repo/loader-\0#.js", "/Users/#/repo/loader-#.js", ""],
			// malformed escaping (trailing lone \0) falls back to path
			["a\0", "a\0", ""]
		];
		for (const case_ of cases) {
			it(case_[0], () => {
				const { resource, path, query } =
					identifierUtil.parseResourceWithoutFragment(case_[0]);
				expect(case_[0]).toBe(resource);
				expect(case_[1]).toBe(path);
				expect(case_[2]).toBe(query);
			});
		}
	});

	describe("toJsStringLiteral", () => {
		const { toJsStringLiteral } = identifierUtil;
		const LS = String.fromCharCode(0x2028);
		const PS = String.fromCharCode(0x2029);

		it("quotes a plain string like JSON.stringify", () => {
			expect(toJsStringLiteral("./dynamic.mjs")).toBe('"./dynamic.mjs"');
		});

		it("escapes U+2028 and U+2029 so the literal stays single-line JS", () => {
			const literal = toJsStringLiteral(`./a${LS}b${PS}c.mjs`);
			expect(literal).toBe('"./a\\u2028b\\u2029c.mjs"');
			// The raw separators must not survive into the emitted literal.
			expect(literal).not.toContain(LS);
			expect(literal).not.toContain(PS);
		});
	});

	describe("fileUrlToPath", () => {
		const { fileUrlToPath } = identifierUtil;

		it("converts a file URL back to the path it names", () => {
			const absolute = path.resolve("/dir/file.js");

			expect(fileUrlToPath(pathToFileURL(absolute).href)).toBe(absolute);
		});

		it("decodes the percent-encoding a file URL carries", () => {
			const absolute = path.resolve("/dir/a file.js");

			expect(fileUrlToPath(pathToFileURL(absolute).href)).toBe(absolute);
		});

		it("returns anything that is not a file URL unchanged", () => {
			for (const value of [
				"/dir/file.js",
				"C:\\dir\\file.js",
				"./relative.js",
				"https://example.com/file.js",
				""
			]) {
				expect(fileUrlToPath(value)).toBe(value);
			}
		});
	});
	describe("isOutsideDirectory", () => {
		/** @type {[string, boolean][]} */
		const cases = [
			["", false],
			["file.js", false],
			["nested/file.js", false],
			["..x/file.js", false],
			["..", true],
			["../file.js", true],
			["..\\file.js", true],
			["/file.js", true],
			["C:\\file.js", true]
		];

		for (const [value, expected] of cases) {
			it(`should return ${expected} for ${JSON.stringify(value)}`, () => {
				expect(identifierUtil.isOutsideDirectory(value)).toBe(expected);
			});
		}
	});
	describe("escapeResourcePath", () => {
		for (const value of [
			"images/plain.png",
			"images/photo#1.png",
			"images/photo?1.png",
			"data:image.png",
			"a!b.png"
		]) {
			it(`should keep ${JSON.stringify(value)} whole as a path`, () => {
				const parsed = identifierUtil.parseResource(
					identifierUtil.escapeResourcePath(value)
				);
				expect(parsed.path).toBe(value);
				expect(parsed.query).toBe("");
				expect(parsed.fragment).toBe("");
			});
		}
	});

	describe("toFileUrl", () => {
		it("keeps a filename without a percent sign", () => {
			const filename = "a b.js?v=1#x";
			expect(identifierUtil.toFileUrl(filename)).toBe(filename);
		});

		it("escapes each percent sign of the path", () => {
			expect(identifierUtil.toFileUrl("dir%41/a%2F.js")).toBe(
				"dir%2541/a%252F.js"
			);
		});

		it("keeps the query and fragment as written", () => {
			expect(identifierUtil.toFileUrl("a%41.js?v=%2F#%41")).toBe(
				"a%2541.js?v=%2F#%41"
			);
			expect(identifierUtil.toFileUrl("a%41.js#%41")).toBe("a%2541.js#%41");
		});

		it("puts the base before the file without escaping it", () => {
			expect(identifierUtil.toFileUrl("a%41.js", "/a%20b/")).toBe(
				"/a%20b/a%2541.js"
			);
			expect(identifierUtil.toFileUrl("a.js?v=%41", "/a%20b/")).toBe(
				"/a%20b/a.js?v=%41"
			);
			expect(identifierUtil.toFileUrl("a%41.js?v", "/a%20b/")).toBe(
				"/a%20b/a%2541.js?v"
			);
		});
	});

	describe("getAssetFile", () => {
		/** @type {[string, string | undefined][]} */
		const cases = [
			["main.js", "main.js"],
			["js/main.js", "js/main.js"],
			["./js/main.js", "js/main.js"],
			// the emit's path.join reads a backslash as a separator only on Windows
			["js\\main.js", path.sep === "\\" ? "js/main.js" : "js\\main.js"],
			["main.js?v=1", "main.js"],
			["main.js#top", "main.js"],
			["..x/../main.js", "main.js"],
			["a/..b/../main.js", "a/main.js"],
			["picture.txt?/..a/../../../file.txt", "picture.txt"],
			["..x/../../main.js", undefined],
			["../main.js", undefined],
			["a/..", undefined],
			["media/uploads/", undefined],
			["media/uploads/.", "media/uploads"],
			["media/uploads/./?v=1", undefined],
			["a\0b.js", undefined],
			["/main.js", "main.js"],
			["/js/main.js", "js/main.js"],
			["/../main.js", undefined],
			["C:/main.js", undefined]
		];

		for (const [asset, expected] of cases) {
			it(`should map ${JSON.stringify(asset)} to ${JSON.stringify(expected)}`, () => {
				expect(identifierUtil.getAssetFile(asset)).toBe(expected);
			});
		}
	});

	describe("toFileReference", () => {
		/** @type {[string | number, "url" | "path" | undefined, string | number][]} */
		const cases = [
			["a%41 b.js?v=%41#f", "url", "a%2541 b.js?v=%41#f"],
			["a%41 b.js?v=%41#f", "path", "a%41 b.js"],
			["dir/a.js#f", "path", "dir/a.js"],
			["a%41.js?v=1", undefined, "a%41.js?v=1"],
			[42, "url", 42]
		];
		for (const [filename, reference, expected] of cases) {
			it(`should spell ${filename} for a ${reference} loader as ${expected}`, () => {
				expect(identifierUtil.toFileReference(filename, reference)).toBe(
					expected
				);
			});
		}
	});

	describe("toFileReference contract", () => {
		const { toServedPath } = require("../harness/runner/RunnerHelpers");

		// A URL loader and a disk loader must reach the same emitted file, so the file a
		// server serves for the URL spelling is the path spelling, for every shape.
		for (const filename of [
			"plain.js",
			"a b%41.js",
			"%25 literal.js",
			"100%.js",
			"%zz.js",
			"ü/it's:x.js",
			"l\u2028s.js",
			"dir%41/a.js?v=%41&x#frag%41",
			"a.js#only-fragment",
			"a.js?",
			"s//t.js"
		]) {
			it(`should reach the same file for ${JSON.stringify(filename)}`, () => {
				expect(
					toServedPath(identifierUtil.toFileReference(filename, "url"))
				).toBe(identifierUtil.toFileReference(filename, "path"));
			});
		}
	});

	describe("getFileReference", () => {
		// Each built-in loading type is a `case` of its enabling plugin's switch, so
		// adding a loader there without saying how it reaches a file fails here.
		for (const plugin of [
			"javascript/EnableChunkLoadingPlugin.js",
			"wasm/EnableWasmLoadingPlugin.js"
		]) {
			const source = fs.readFileSync(
				path.resolve(__dirname, "../../lib", plugin),
				"utf8"
			);
			const types = Array.from(
				source.matchAll(/^\s*case "([^"]+)":/gm),
				(match) => match[1]
			);
			it(`should find the loading types of ${plugin}`, () => {
				expect(types.length).toBeGreaterThan(1);
			});
			for (const type of types) {
				it(`should know how ${type} from ${plugin} reaches a file`, () => {
					expect(["url", "path"]).toContain(
						identifierUtil.getFileReference(type)
					);
				});
			}
		}

		it("should leave a custom loading type's filenames as written", () => {
			expect(identifierUtil.getFileReference("custom")).toBeUndefined();
			expect(identifierUtil.getFileReference("constructor")).toBeUndefined();
			expect(identifierUtil.getFileReference(false)).toBeUndefined();
		});
	});
});
