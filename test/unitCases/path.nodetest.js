"use strict";

// WHY: this file holds our path and file URL functions to the running Node.js,
// so it runs on the latest LTS (`yarn test:node`, the `node` job of CI); the
// unit test holds them to cases recorded from Node.js and runs everywhere.

const nodePath = require("path");
const url = require("url");
const loadWithoutNodeApi = require("../helpers/loadWithoutNodeApi");
const {
	RECORDED,
	RECORDED_GROUPS,
	WIN32_QUIRKS
} = require("../helpers/recordedPathCases");
const ours = require("../../lib/util/path");

/** @typedef {import("../helpers/recordedPathCases").RecordedCase} RecordedCase */
/** @typedef {import("../../lib/fs/fs").JsonValue} JsonValue */

// the cases were recorded with Node.js 24, which reads some `xn--` hosts unlike 22
const OLDEST_NODE_MAJOR = 24;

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
 * @returns {string | boolean} its result, or the error it threw: name, code, message and URL parts
 */
const outcome = (run) => {
	try {
		return run();
	} catch (err) {
		const error =
			/** @type {Error & { code?: string, input?: string, base?: string }} */
			(err);
		return `throws ${JSON.stringify([
			error.name,
			error.code,
			error.message,
			error.input,
			error.base
		])}`;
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

/**
 * @param {RecordedCase} recorded case to run
 * @returns {JsonValue} what Node.js returns now, in the recorded form
 */
const runNode = ([moduleName, name, args]) => {
	try {
		if (moduleName === "url") {
			const result =
				name === "pathToFileURL"
					? url.pathToFileURL(
							.../** @type {Parameters<typeof url.pathToFileURL>} */ (args)
						)
					: url.fileURLToPath(
							.../** @type {Parameters<typeof url.fileURLToPath>} */ (args)
						);
			return typeof result === "string" ? result : result.href;
		}
		const functions = nodePath[/** @type {"posix" | "win32"} */ (moduleName)];
		return /** @type {(...args: JsonValue[]) => JsonValue} */ (
			functions[/** @type {"join"} */ (name)]
		)(...args);
	} catch (err) {
		return { throws: /** @type {Error} */ (err).name };
	}
};

// short tokens whose every combination is checked, not only a random sample
const SHORT_ALPHABET = [
	...["/", "\\", "//", "\\\\", ".", "..", "a", "a.b", ".x", " ", ":", "%2f"],
	...["%", "?", "#", "~", "C:", "c:", "UNC", "\\\\?\\", "\\\\.\\", "CON", "COM1:"],
	...["\u00fc", "\ud83d\ude00"]
];

/**
 * @param {number} maxLength most tokens in one string
 * @returns {string[]} every string of up to `maxLength` tokens of the short alphabet
 */
const allShortStrings = (maxLength) => {
	/** @type {string[]} */
	const strings = [""];
	let previous = strings;
	for (let length = 1; length <= maxLength; length++) {
		/** @type {string[]} */
		const next = [];
		for (const prefix of previous) {
			for (const token of SHORT_ALPHABET) next.push(prefix + token);
		}
		strings.push(...next);
		previous = next;
	}
	return strings;
};

/**
 * @param {string} name function to call
 * @param {string[]} args arguments
 * @returns {string} call as JavaScript, to name a difference
 */
const describeCall = (name, args) =>
	`${name}(${args.map((arg) => JSON.stringify(arg)).join(", ")})`;

describe("path against the running Node.js", () => {
	it(`should run on Node.js ${OLDEST_NODE_MAJOR} or later`, () => {
		expect(
			Number(process.versions.node.split(".")[0])
		).toBeGreaterThanOrEqual(OLDEST_NODE_MAJOR);
	});

	it.each([...RECORDED_GROUPS.keys()])(
		"should still record what Node.js returns for %s",
		(key) => {
			const group =
				/** @type {import("../helpers/recordedPathCases").RecordedCase[]} */ (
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

	it(`should record ${RECORDED.cases.length} cases`, () => {
		expect(RECORDED.cases.length).toBeGreaterThan(4000);
	});

	it.each(WIN32_QUIRKS)(
		"should match Node.js for win32.%s(%j)",
		(name, args, expected) => {
			const method = /** @type {"join"} */ (name);
			expect(nodePath.win32[method](...args)).toBe(expected);
			expect(ours.win32[method](...args)).toBe(expected);
		}
	);

	describe.each(PLATFORMS)("%s with every short path", (platform) => {
		const functions = ours[platform];
		const node = nodePath[platform];

		it.each(SINGLE)("should match %s", (name) => {
			const method = /** @type {"normalize"} */ (name);
			/** @type {string[]} */
			const differences = [];
			for (const value of allShortStrings(3)) {
				if (
					outcome(() => functions[method](value)) !==
					outcome(() => node[method](value))
				) {
					differences.push(describeCall(method, [value]));
				}
			}
			expect(differences).toEqual([]);
		});

		it.each(["join", "resolve", "relative"])("should match %s", (name) => {
			const method = /** @type {"relative"} */ (name);
			const values = allShortStrings(2);
			/** @type {string[]} */
			const differences = [];
			for (const from of values) {
				for (const to of values) {
					if (
						outcome(() => functions[method](from, to)) !==
						outcome(() => node[method](from, to))
					) {
						differences.push(describeCall(method, [from, to]));
					}
				}
			}
			expect(differences).toEqual([]);
		});
	});

	it.each([false, true])(
		"should match the file URL functions with every short path and windows: %s",
		(windows) => {
			/** @type {string[]} */
			const differences = [];
			const values = allShortStrings(3);
			for (const value of values) {
				if (
					outcome(() => ours.pathToFileURL(value, { windows }).href) !==
					outcome(() => url.pathToFileURL(value, { windows }).href)
				) {
					differences.push(describeCall("pathToFileURL", [value]));
				}
			}
			for (const host of ["", "localhost", "server", "xn--mnchen-3ya"]) {
				for (const value of values) {
					const input = `file://${host}/${value}`;
					if (
						outcome(() => ours.fileURLToPath(input, { windows })) !==
						outcome(() => url.fileURLToPath(input, { windows }))
					) {
						differences.push(describeCall("fileURLToPath", [input]));
					}
				}
			}
			expect(differences).toEqual([]);
		}
	);

	describe("fuzzed", () => {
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

		it("should quote a refused UNC path in its error as Node.js does", () => {
			const random = createRandom(7);
			const tokens = ALPHABET.filter(
				(token) => !token.includes("/") && !token.includes("\\")
			);
			/** @type {string[]} */
			const differences = [];
			for (let i = 0; i < RUNS / 10; i++) {
				let value = "\\\\";
				const length = Math.floor(random() * (random() < 0.2 ? 120 : 8));
				for (let token = 0; token < length; token++) {
					value += tokens[Math.floor(random() * tokens.length)];
				}
				if (
					outcome(() => ours.pathToFileURL(value, { windows: true }).href) !==
					outcome(() => url.pathToFileURL(value, { windows: true }).href)
				) {
					differences.push(describeCall("pathToFileURL", [value]));
				}
			}
			expect(differences).toEqual([]);
		});

		it("should decode the punycode of a UNC host as Node.js does", () => {
			const random = createRandom(8);
			const ascii = "abcdefghijklmnopqrstuvwxyz0123456789-";
			const unicode = ["é", "ß", "́", "и", "א"];
			unicode.push("‍", "。", "ａ", "日", "💩");
			// Node.js before 26.15.1 decodes a delimiter after no ASCII part
			const decodesEmptyPart = url.domainToUnicode("xn---fiw") !== "xn---fiw";
			/** @type {string[]} */
			const differences = [];
			for (let i = 0; i < RUNS; i++) {
				/** @type {string[]} */
				const labels = [];
				for (let label = random() < 0.8 ? 1 : 2; label > 0; label--) {
					let text = "";
					const length = 1 + Math.floor(random() * 8);
					const tokens = random() < 0.5 ? ascii : unicode.concat("a", "-");
					for (let index = 0; index < length; index++) {
						text += tokens[Math.floor(random() * tokens.length)];
					}
					/** @type {string} */
					let encoded;
					try {
						encoded =
							tokens === ascii
								? `xn--${text}`
								: new URL(`http://${text}/`).hostname;
					} catch (_err) {
						continue;
					}
					labels.push(encoded);
				}
				if (
					decodesEmptyPart &&
					labels.some((label) => /^xn---[^-]*$/.test(label))
				) {
					continue;
				}
				const input = `file://${labels.join(".")}/a`;
				if (
					outcome(() => ours.fileURLToPath(input, { windows: true })) !==
					outcome(() => url.fileURLToPath(input, { windows: true }))
				) {
					differences.push(describeCall("fileURLToPath", [input]));
				}
			}
			expect(differences).toEqual([]);
		});

		// cspell:ignore bcher
		it("should map the host of a URL-like object as Node.js does", () => {
			const random = createRandom(9);
			const pieces = ["xn--", "XN--", "a", "B", "0", "9", "-", "_", ".", "ü"];
			pieces.push("Ü", "ß", "É", "ﬁ", "Ａ", "İ", "bcher-kva", "BCHER-KVA");
			pieces.push("ls8h", "dca", ":", "@", "%41", "/", "?", "#", " ", "[");
			/** @type {string[]} */
			const differences = [];
			for (let i = 0; i < RUNS; i++) {
				let hostname = "";
				for (let length = 1 + Math.floor(random() * 6); length > 0; length--) {
					hostname += pieces[Math.floor(random() * pieces.length)];
				}
				const fileUrl = /** @type {URL} */ ({
					href: `file://${hostname}/a`,
					protocol: "file:",
					hostname,
					pathname: "/a"
				});
				if (
					outcome(() => ours.fileURLToPath(fileUrl, { windows: true })) !==
					outcome(() => url.fileURLToPath(fileUrl, { windows: true }))
				) {
					differences.push(JSON.stringify(hostname));
				}
			}
			expect(differences).toEqual([]);
		});

		it("should refuse what isn't a string or URL as Node.js does", () => {
			class Custom {}
			const values = [
				...[null, undefined, 0, -0, 1.5, NaN, BigInt(1), true, Symbol("s")],
				...[() => {}, function named() {}, {}, [], new Custom()],
				...[Object.create(null), new URL("http://a/"), { href: "x" }],
				...[{ constructor: "x" }, { constructor: { name: "" } }, new (class {})()]
			];
			/** @type {string[]} */
			const differences = [];
			for (const value of values) {
				const input = /** @type {string} */ (value);
				for (const [name, ourFunction, nodeFunction] of [
					["fileURLToPath", ours.fileURLToPath, url.fileURLToPath],
					["pathToFileURL", ours.pathToFileURL, url.pathToFileURL],
					["normalize", ours.posix.normalize, nodePath.posix.normalize]
				]) {
					const call = /** @type {(value: string) => string | URL} */ (ourFunction);
					const nodeCall = /** @type {(value: string) => string | URL} */ (
						nodeFunction
					);
					if (
						outcome(() => String(call(input))) !==
						outcome(() => String(nodeCall(input)))
					) {
						differences.push(`${name}(${String(value)})`);
					}
				}
			}
			expect(differences).toEqual([]);
		});

		it("should read every ASCII character in a file URL as Node.js does", () => {
			/** @type {string[]} */
			const differences = [];
			for (let code = 0; code < 128; code++) {
				const char = String.fromCharCode(code);
				for (const windows of [false, true]) {
					for (const href of [
						`file:///C:/a${char}b`,
						`file:///a/${char}`,
						`file:///${char}/b`,
						`file:///a/.${char}/b`,
						`file:///a/${char}./b`
					]) {
						if (
							outcome(() => ours.fileURLToPath(href, { windows })) !==
							outcome(() => url.fileURLToPath(href, { windows }))
						) {
							differences.push(describeCall("fileURLToPath", [href]));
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

	describe("without the Node.js API", () => {
		const browser = loadWithoutNodeApi(() => require("../../lib/util/path"));

			it(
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
							// WHY: on Windows, Node.js takes the drive of `win32` paths from the real
							// process, even for `C:a`; the Linux `node` job covers them instead
							if (platform === "win32" && process.platform === "win32") continue;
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
	});
});
