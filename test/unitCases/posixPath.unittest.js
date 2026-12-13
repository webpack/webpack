"use strict";

const nodePath = require("path").posix;
const url = require("url");
const {
	fileURLToPath,
	path,
	pathToFileURL
} = require("../../lib/util/posixPath");

const TOKENS = ["", "/", "//", ".", "..", "a", "b.c", ".d", "e.", "..f"];

/**
 * @param {number} maxTokens most tokens in one path
 * @returns {string[]} every distinct path built from up to `maxTokens` tokens
 */
const buildCorpus = (maxTokens) => {
	/** @type {Set<string>} */
	const corpus = new Set([""]);
	/** @type {string[]} */
	let layer = [""];
	for (let size = 1; size <= maxTokens; size++) {
		/** @type {string[]} */
		const next = [];
		for (const prefix of layer) {
			for (const token of TOKENS) {
				const value = prefix + token;
				if (!corpus.has(value)) {
					corpus.add(value);
					next.push(value);
				}
			}
		}
		layer = next;
	}
	return [...corpus];
};

const CORPUS = buildCorpus(5);
const PAIR_CORPUS = buildCorpus(3);

/**
 * @param {(value: string) => unknown} actual our result
 * @param {(value: string) => unknown} expected Node.js result
 * @returns {string[]} inputs where they differ
 */
const mismatches = (actual, expected) =>
	CORPUS.filter((value) => actual(value) !== expected(value));

/**
 * @param {(from: string, to: string) => unknown} actual our result
 * @param {(from: string, to: string) => unknown} expected Node.js result
 * @returns {string[]} input pairs where they differ
 */
const pairMismatches = (actual, expected) => {
	/** @type {string[]} */
	const result = [];
	for (const from of PAIR_CORPUS) {
		for (const to of PAIR_CORPUS) {
			if (actual(from, to) !== expected(from, to)) {
				result.push(`${from} -> ${to}`);
			}
		}
	}
	return result;
};

describe("posixPath", () => {
	it("should cover a large corpus", () => {
		expect(CORPUS.length).toBeGreaterThan(10000);
	});

	it.each(["normalize", "isAbsolute", "dirname", "basename", "extname"])(
		"should match path.posix.%s",
		(name) => {
			const method = /** @type {"normalize"} */ (name);
			expect(
				mismatches(path[method], (value) => nodePath[method](value))
			).toEqual([]);
		}
	);

	it.each(["", ".c", "a", "e.", "/", "b.c"])(
		"should match path.posix.basename with suffix %j",
		(suffix) => {
			expect(
				mismatches(
					(value) => path.basename(value, suffix),
					(value) => nodePath.basename(value, suffix)
				)
			).toEqual([]);
		}
	);

	it("should match path.posix.join", () => {
		expect(pairMismatches(path.join, nodePath.join)).toEqual([]);
		expect(path.join()).toBe(nodePath.join());
		expect(path.join("a", "", "b")).toBe(nodePath.join("a", "", "b"));
	});

	it("should match path.posix.resolve from /", () => {
		expect(
			pairMismatches(path.resolve, (from, to) =>
				nodePath.resolve("/", from, to)
			)
		).toEqual([]);
		expect(path.resolve()).toBe("/");
	});

	it("should match path.posix.relative from /", () => {
		expect(
			pairMismatches(path.relative, (from, to) =>
				nodePath.relative(
					nodePath.resolve("/", from),
					nodePath.resolve("/", to)
				)
			)
		).toEqual([]);
	});

	it("should expose posix and refuse win32", () => {
		expect(path.sep).toBe("/");
		expect(path.delimiter).toBe(":");
		expect(path.posix.join("a", "b")).toBe("a/b");
		expect(() => path.win32.relative("C:\\a", "C:\\b")).toThrow(
			"Windows paths need the Node.js API"
		);
	});

	it.each([
		"/",
		"/a/b",
		"/a/b/",
		"/a b",
		"/a%b",
		"/a#b",
		"/a?b",
		"/a\\b",
		"/a\nb\rc\td",
		"/ü/日本",
		"/a/../b/./c",
		"relative/file.js"
	])("should match url.pathToFileURL and url.fileURLToPath for %j", (input) => {
		const absolute = input.startsWith("/") ? input : `/${input}`;
		const ours = pathToFileURL(absolute);
		expect(ours.href).toBe(url.pathToFileURL(absolute).href);
		expect(fileURLToPath(ours)).toBe(url.fileURLToPath(ours));
		expect(fileURLToPath(ours.href)).toBe(url.fileURLToPath(ours.href));
	});

	it("should resolve a relative path from / for pathToFileURL", () => {
		expect(pathToFileURL("a/b.js").href).toBe("file:///a/b.js");
	});

	it.each([
		["http://example.com/a", "The URL must be of scheme file"],
		["file://host/a", 'File URL host must be "localhost" or empty'],
		["file:///a%2fb", "File URL path must not include encoded / characters"]
	])("should refuse %j as url.fileURLToPath does", (input, message) => {
		expect(() => url.fileURLToPath(input)).toThrow(/./);
		expect(() => fileURLToPath(input)).toThrow(message);
	});
});
