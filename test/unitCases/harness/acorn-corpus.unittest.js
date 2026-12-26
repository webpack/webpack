"use strict";

/** @typedef {import("../../../tooling/compare-js-tools").AstValue} AstValue */
/** @typedef {{ type: { label: string }, value: AstValue, start: number, end: number, loc?: import("acorn").SourceLocation, range?: [number, number] }} TokenLike */
/** @typedef {string | number | boolean | null | undefined | import("acorn").Comment[] | TokenLike[] | ((...args: never[]) => void)} OptionValue an option acorn's suite or a run hands a parser */
/** @typedef {Record<string, OptionValue>} Options */
/** @typedef {Options & { ecmaVersion: import("acorn").ecmaVersion }} CaseOptions the options a corpus case parses with, its edition always named */
/** @typedef {{ file: string, code: string, options: CaseOptions, commonjs?: false, error?: string }} Corpus */
/** @typedef {{ file: string, code: string, options?: Options, error?: string }} RecordedCase */

const fs = require("fs");
const os = require("os");
const path = require("path");
const acorn = require("acorn");
const { acornFindings } = require("../../helpers/acornAgreement");
const { plainText, samePlainText } = require("../../helpers/javascriptParse");

// webpack's JavaScript parser is a port of acorn, so acorn's own test suite is
// the corpus it owes the same answers on. What each case expects comes from
// acorn itself, parsed side by side below.

const CORPUS_FILE = path.resolve(
	__dirname,
	"../../fixtures/javascript/_shared/acorn-corpus.json"
);
const ACORN_VERSION = require("acorn/package.json").version;
// acorn ships no tests in its npm tarball, so the corpus is vendored. Refresh
// it by cloning acorn at this version here, then re-running this file with
// WEBPACK_UPDATE_ACORN_CORPUS=1 set.
const ACORN_CHECKOUT = path.resolve(
	__dirname,
	"../../../node_modules/.cache",
	`acorn-${ACORN_VERSION}`
);

const corpus = /** @type {{ acornVersion: string, cases: Corpus[] }} */ (
	JSON.parse(fs.readFileSync(CORPUS_FILE, "utf8"))
);

// Options acorn's own driver reads rather than passes on: they pick which of
// its parsers a case runs under, so only the commonjs filter survives here.
const DRIVER_OPTIONS = new Set(["loose", "commonjs"]);
// Options whose value is a callback, which no vendored corpus can carry.
const CALLBACK_OPTIONS = new Set(["onInsertedSemicolon", "onTrailingComma"]);
// Options acorn's driver hands an array of expectations and reads back after
// the parse. The corpus records that the case asked for them, not what it
// expected, because the run below diffs both parsers' output instead.
const COLLECTOR_OPTIONS = new Set(["onComment", "onToken"]);

/**
 * Load every `tests*.js` of an acorn checkout against a driver that records
 * each case instead of running it. Each file runs as the script it is, against
 * a `require` of this module's own, because a source checkout has no built
 * entry point for the one test file that reads token types off it.
 * @param {string} tests the checkout's `test` directory
 * @returns {RecordedCase[]} every case, in upstream order
 */
const collectAcornCases = (tests) => {
	/** @type {RecordedCase[]} */
	const cases = [];
	let file = "";
	const driver = {
		/**
		 * @param {string} code the source
		 * @param {AstValue} _ast the tree acorn expects, which this file takes from acorn itself instead
		 * @param {Options=} options what the case parses with
		 * @returns {void}
		 */
		test: (code, _ast, options) => {
			cases.push({ file, code, options });
		},
		/**
		 * @param {string} code the source
		 * @param {string} error the message acorn expects, `~`-prefixed when only a substring
		 * @param {Options=} options what the case parses with
		 * @returns {void}
		 */
		testFail: (code, error, options) => {
			cases.push({ file, code, options, error });
		},
		/**
		 * @param {string} code the source
		 * @param {(ast: import("acorn").Program) => string | null} _assert what upstream asserts over the tree, which no corpus can carry
		 * @param {Options=} options what the case parses with
		 * @returns {void}
		 */
		testAssert: (code, _assert, options) => {
			cases.push({ file, code, options });
		}
	};

	/**
	 * @param {string} request what the test file asked for
	 * @returns {typeof driver | typeof acorn} the driver, or the acorn it reads token types from
	 */
	const resolve = (request) => (request.endsWith("driver.js") ? driver : acorn);

	for (const entry of fs.readdirSync(tests).sort()) {
		if (!/^tests.*\.js$/.test(entry)) continue;
		file = entry;
		const source = fs.readFileSync(path.join(tests, entry), "utf8");
		// eslint-disable-next-line no-new-func
		new Function("require", "exports", "module", source)(resolve, {}, {});
	}

	return cases;
};

/**
 * One case as the corpus records it: the source, the options that survive
 * vendoring, and acorn's own verdict.
 * @param {RecordedCase} testCase what the driver recorded
 * @returns {Corpus} the corpus entry
 */
const corpusEntryOf = ({ file, code, options, error }) => {
	/** @type {Options} */
	const kept = {};

	for (const [name, value] of Object.entries(options || { locations: true })) {
		if (CALLBACK_OPTIONS.has(name)) continue;
		if (COLLECTOR_OPTIONS.has(name)) {
			kept[name] = true;
			continue;
		}
		if (!DRIVER_OPTIONS.has(name)) kept[name] = value;
	}
	/** @type {Corpus} */
	const entry = {
		file,
		code,
		options: {
			...kept,
			// acorn's driver parses at ES5 wherever a case named no version.
			ecmaVersion: /** @type {import("acorn").ecmaVersion} */ (
				kept.ecmaVersion || 5
			)
		}
	};

	// `sourceType: "commonjs"` is a second goal symbol acorn runs its script
	// cases under; a case that opts out says so where the run below reads it.
	if (options && options.commonjs === false) entry.commonjs = false;
	if (error !== undefined) entry.error = error;

	return entry;
};

/**
 * The corpus as it is written: one case per line, so a refreshed corpus diffs
 * as the cases that moved.
 * @param {string} version the acorn the cases came from
 * @param {Corpus[]} entries every case
 * @returns {string} the file's contents
 */
const renderCorpus = (version, entries) =>
	[
		"{",
		`"acornVersion": ${JSON.stringify(version)},`,
		'"cases": [',
		entries.map((entry) => JSON.stringify(entry)).join(",\n"),
		"]",
		"}",
		""
	].join("\n");

// Every case is parsed by both parsers under each option set, and coverage
// instrumentation makes the parser several times slower than jest's default.
const CORPUS_TIMEOUT = 300000;

describe("acorn corpus", () => {
	it("is vendored from the acorn webpack is compared against", () => {
		// The corpus carries acorn's own error messages, so a bumped
		// devDependency needs the refresh below run against the new version.
		expect(corpus.acornVersion).toBe(ACORN_VERSION);
		expect(corpus.cases.length).toBeGreaterThan(3000);
	});

	it("still says what acorn's checked-out suite says", () => {
		// Only where acorn's sources were checked out, which is the one place the
		// vendored corpus can be checked against what it came from.
		const tests = path.join(ACORN_CHECKOUT, "test");
		if (!fs.existsSync(path.join(tests, "driver.js"))) return;
		const refreshed = renderCorpus(
			ACORN_VERSION,
			collectAcornCases(tests).map((testCase) => corpusEntryOf(testCase))
		);
		if (process.env.WEBPACK_UPDATE_ACORN_CORPUS) {
			fs.writeFileSync(CORPUS_FILE, refreshed);
			return;
		}
		expect(refreshed).toBe(fs.readFileSync(CORPUS_FILE, "utf8"));
	});

	it(
		"parses every case as acorn does",
		() => {
			expect(
				corpus.cases.flatMap(({ code, options }) =>
					acornFindings(code, [["its own options", options]])
				)
			).toEqual([]);
		},
		CORPUS_TIMEOUT
	);
});

describe("acorn agreement", () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	it("reports a tree parting from acorn's in one value", () => {
		const { parse } = acorn;
		jest.spyOn(acorn, "parse").mockImplementation((code, options) => {
			const program = parse(code, options);
			const [statement] = program.body;
			if (statement.type === "VariableDeclaration") statement.kind = "let";
			return program;
		});
		const findings = acornFindings("var a = 1;");
		expect(findings.length).toBeGreaterThan(0);
		for (const { report } of findings) {
			expect(report.what).toBe("parses otherwise");
			expect(report.repro).toContain('"kind":"let"');
		}
	});

	it("reports a token parting from acorn's in its end", () => {
		const { tokenizer } = acorn;
		jest.spyOn(acorn, "tokenizer").mockImplementation((code, options) => {
			const tokens = [...tokenizer(code, options)];
			tokens[tokens.length - 1].end++;
			return /** @type {ReturnType<typeof tokenizer>} */ (
				/** @type {Iterable<import("acorn").Token>} */ (tokens)
			);
		});
		const findings = acornFindings("var a = 1;");
		expect(findings.length).toBeGreaterThan(0);
		for (const { report } of findings) {
			expect(report.what).toBe("tokenizes otherwise");
		}
	});

	it("takes two values as alike only where their text is", () => {
		const { tokTypes } = acorn;
		const values = [
			null,
			0,
			-0,
			"",
			"a",
			BigInt(1),
			/a/,
			/a/g,
			/b/,
			[],
			[1],
			[1, 2],
			{},
			{ a: 1 },
			{ a: 2 },
			{ b: 1 },
			{ a: 1, b: 2 },
			{ b: 2, a: 1 },
			{ a: [{ b: /a/ }] },
			{ a: [{ b: /a/g }] },
			{ type: tokTypes.name },
			{ type: tokTypes.num },
			{ type: "name" },
			{ toJSON: () => 1 }
		];
		for (const [i, a] of values.entries()) {
			for (const [j, b] of values.entries()) {
				if (samePlainText(a, b)) expect(plainText(a)).toBe(plainText(b));
				if (i === j) expect(samePlainText(a, b)).toBe(true);
			}
		}
		expect(
			samePlainText(
				{ type: { ...tokTypes.name }, value: [/a/g, BigInt(1)] },
				{ type: { ...tokTypes.name }, value: [/a/g, BigInt(1)] }
			)
		).toBe(true);
	});
});

describe("acorn corpus recording", () => {
	/**
	 * A checkout holding one test file, written the way acorn writes them.
	 * @param {string} source what the file calls the driver with
	 * @returns {string} the directory to collect from
	 */
	const checkoutWith = (source) => {
		const dir = fs.mkdtempSync(path.join(os.tmpdir(), "acorn-corpus-"));
		fs.writeFileSync(path.join(dir, "tests-fake.js"), source);
		// only `tests*.js` is read, so a sibling the collector must skip
		fs.writeFileSync(path.join(dir, "driver.js"), "throw new Error('read')");
		return dir;
	};

	it("records what acorn's driver would have run", () => {
		const dir = checkoutWith(
			[
				'var driver = require("./driver.js");',
				'var acorn = require("../../acorn");',
				'driver.test("var x", { type: "Program" }, { ecmaVersion: 2015 });',
				'driver.testFail("var", "Unexpected token (1:3)");',
				'driver.testAssert("x", function (ast) { return ast ? null : "no"; });',
				'if (!acorn.tokTypes) throw new Error("no token types");'
			].join("\n")
		);

		expect(collectAcornCases(dir)).toEqual([
			{
				file: "tests-fake.js",
				code: "var x",
				options: { ecmaVersion: 2015 }
			},
			{
				file: "tests-fake.js",
				code: "var",
				options: undefined,
				error: "Unexpected token (1:3)"
			},
			{ file: "tests-fake.js", code: "x", options: undefined }
		]);
		fs.rmSync(dir, { recursive: true });
	});

	it("keeps only the options a vendored case can carry", () => {
		expect(
			corpusEntryOf({
				file: "tests-fake.js",
				code: "x",
				options: {
					ecmaVersion: 2020,
					sourceType: "module",
					onComment: [],
					onToken: [],
					onTrailingComma() {},
					loose: false,
					commonjs: false
				},
				error: "~boom"
			})
		).toEqual({
			file: "tests-fake.js",
			code: "x",
			options: {
				ecmaVersion: 2020,
				sourceType: "module",
				onComment: true,
				onToken: true
			},
			commonjs: false,
			error: "~boom"
		});
	});

	it("parses a case naming no version as acorn's driver does", () => {
		expect(corpusEntryOf({ file: "f.js", code: "x" }).options).toEqual({
			locations: true,
			ecmaVersion: 5
		});
	});

	it("writes one case per line under the version they came from", () => {
		/**
		 * @param {string} code the case's source
		 * @returns {Corpus} the entry
		 */
		const entry = (code) => ({
			file: "f.js",
			code,
			options: { ecmaVersion: 5 }
		});

		expect(renderCorpus("8.0.0", [entry("a"), entry("b")])).toBe(
			[
				"{",
				'"acornVersion": "8.0.0",',
				'"cases": [',
				'{"file":"f.js","code":"a","options":{"ecmaVersion":5}},',
				'{"file":"f.js","code":"b","options":{"ecmaVersion":5}}',
				"]",
				"}",
				""
			].join("\n")
		);
	});
});
