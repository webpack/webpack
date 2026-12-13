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

/**
 * @param {number} seed starting state
 * @returns {() => number} seeded pseudo-random numbers in [0, 1), the same on every run
 */
const createRandom = (seed) => {
	let state = seed;
	return () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648;
};

const FUZZ_ALPHABET = [
	...["/", "/", "//", ".", ".", "..", "a", "b", "-", "~", "+", "&", "="],
	...[" ", "%", "%2f", "%2F", "%41", "#", "?", "\\", ":", "@", ";", ","],
	...["'", '"', "`", "[", "]", "^", "|", "{", "}", "<", ">"],
	...["\n", "\r", "\t", "\0", "\u007f", "\u00a0", "ü", "日本", "😀"]
];

/**
 * @param {() => number} random random numbers
 * @param {number} maxLength most alphabet entries in one string
 * @returns {string} random string from the fuzz alphabet
 */
const randomString = (random, maxLength) => {
	let value = "";
	const length = Math.floor(random() * (maxLength + 1));
	for (let i = 0; i < length; i++) {
		value += FUZZ_ALPHABET[Math.floor(random() * FUZZ_ALPHABET.length)];
	}
	return value;
};

const FUZZ_RUNS = 50000;

// WHY: Node.js 22 escapes these in url.pathToFileURL() and so do we; older
// versions keep them, so their output is escaped the same way before comparing.
const NODE_ESCAPES_ALL = url.pathToFileURL("/~").href.endsWith("%7E");

/**
 * @param {string} href URL from url.pathToFileURL()
 * @returns {string} the URL with the escapes of Node.js 22
 */
const withNodeEscapes = (href) =>
	NODE_ESCAPES_ALL
		? href
		: href.replace(
				/[[\]^|~]/g,
				(char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`
			);

// WHY: url.pathToFileURL() of Node.js 22 loses a trailing control character it
// doesn't escape ("/a\x1f" gives "file:///a"); ours keeps and round-trips it.
const LOSSY_IN_NODE = /[\x01-\x08\x0b\x0c\x0e-\x1f]$/;

/**
 * @param {() => string} run call to make
 * @returns {string} its result, or the name of the error it threw
 */
const outcome = (run) => {
	try {
		return run();
	} catch (err) {
		return `throws ${/** @type {Error} */ (err).name}`;
	}
};

describe("posixPath", () => {
	describe("fuzzed against Node.js", () => {
		it.each(["normalize", "isAbsolute", "dirname", "basename", "extname"])(
			"should match path.posix.%s",
			(name) => {
				const method = /** @type {"normalize"} */ (name);
				const random = createRandom(1);
				/** @type {string[]} */
				const differences = [];
				for (let i = 0; i < FUZZ_RUNS; i++) {
					const value = randomString(random, 12);
					if (path[method](value) !== nodePath[method](value)) {
						differences.push(value);
					}
				}
				expect(differences).toEqual([]);
			}
		);

		it("should match path.posix.basename with a suffix", () => {
			const random = createRandom(2);
			/** @type {string[][]} */
			const differences = [];
			for (let i = 0; i < FUZZ_RUNS; i++) {
				const value = randomString(random, 10);
				const suffix =
					random() < 0.5
						? value.slice(Math.floor(random() * (value.length + 1)))
						: randomString(random, 3);
				if (path.basename(value, suffix) !== nodePath.basename(value, suffix)) {
					differences.push([value, suffix]);
				}
			}
			expect(differences).toEqual([]);
		});

		it("should match path.posix.join, resolve and relative with up to five arguments", () => {
			const random = createRandom(3);
			/** @type {string[][]} */
			const differences = [];
			for (let i = 0; i < FUZZ_RUNS; i++) {
				const args = Array.from({ length: Math.floor(random() * 6) }, () =>
					randomString(random, 6)
				);
				const [from = "", to = ""] = args;
				if (
					path.join(...args) !== nodePath.join(...args) ||
					path.resolve(...args) !== nodePath.resolve("/", ...args) ||
					path.relative(from, to) !==
						nodePath.relative(
							nodePath.resolve("/", from),
							nodePath.resolve("/", to)
						)
				) {
					differences.push(args);
				}
			}
			expect(differences).toEqual([]);
		});

		it("should match url.pathToFileURL and round-trip through url.fileURLToPath", () => {
			const random = createRandom(4);
			/** @type {string[]} */
			const differences = [];
			for (let i = 0; i < FUZZ_RUNS; i++) {
				const value = `/${randomString(random, 12)}`;
				const href = pathToFileURL(value).href;
				if (
					(!LOSSY_IN_NODE.test(value) &&
						href !== withNodeEscapes(url.pathToFileURL(value).href)) ||
					fileURLToPath(href) !== url.fileURLToPath(href) ||
					nodePath.resolve(fileURLToPath(href)) !== nodePath.resolve(value)
				) {
					differences.push(value);
				}
			}
			expect(differences).toEqual([]);
		});

		it("should match every ASCII and some non-ASCII characters in url.pathToFileURL", () => {
			/** @type {string[]} */
			const differences = [];
			const characters = Array.from({ length: 128 }, (_, code) =>
				String.fromCharCode(code)
			).concat(["\u0080", "\u00ff", "\u2028", "\ud83d\ude00"]);
			// a lone surrogate becomes U+FFFD in both, so it can't round-trip
			characters.push("\ud800");
			for (const char of characters) {
				for (const value of [`/a${char}b`, `/a${char}b/`]) {
					const href = pathToFileURL(value).href;
					if (
						href !== withNodeEscapes(url.pathToFileURL(value).href) ||
						fileURLToPath(href) !== url.fileURLToPath(href) ||
						(char !== "\ud800" && fileURLToPath(href) !== value)
					) {
						differences.push(value);
					}
				}
			}
			expect(differences).toEqual([]);
		});

		it("should accept a localhost host that the URL of Chromium keeps", () => {
			const chromiumUrl = new URL("file:///a%20b");
			Object.defineProperty(chromiumUrl, "hostname", { value: "localhost" });
			expect(fileURLToPath(chromiumUrl)).toBe("/a b");
		});

		it("should keep a trailing control character that Node.js 22 loses", () => {
			const value = "/a\x1f";
			expect(pathToFileURL(value).href).toBe("file:///a%1F");
			expect(fileURLToPath(pathToFileURL(value))).toBe(value);
		});

		it("should match url.fileURLToPath for raw file URLs, refusals included", () => {
			const random = createRandom(5);
			const hosts = ["", "", "", "localhost", "LOCALHOST", "example.com"];
			/** @type {string[]} */
			const differences = [];
			for (let i = 0; i < FUZZ_RUNS; i++) {
				const host = hosts[Math.floor(random() * hosts.length)];
				const input = `file://${host}/${randomString(random, 10)}`;
				if (
					outcome(() => fileURLToPath(input)) !==
					outcome(() => url.fileURLToPath(input))
				) {
					differences.push(input);
				}
			}
			expect(differences).toEqual([]);
		});
	});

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
