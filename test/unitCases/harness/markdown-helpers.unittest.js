"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { fixture } = require("../../helpers/fixture");
const {
	parseCommonmark,
	semanticTree
} = require("../../helpers/markdownCommonmark");
const { collectMarkdownCases } = require("../../helpers/markdownCorpus");
const {
	normalizeInlineCodeValue,
	stripPositions,
	toMdast
} = require("../../helpers/markdownMdast");
const {
	loadMarkdownReference,
	normalizeHtml
} = require("../../helpers/markdownReference");
const { requireEsmPackage } = require("../../helpers/requireEsmPackage");

/** @import { JsonValue } from "../../helpers/fixture.js" */
/** @import { MarkdownCorpusCase } from "../../helpers/markdownCorpus.js" */
/** @typedef {Awaited<ReturnType<typeof import("../../helpers/markdownReference").loadMarkdownReference>>} MarkdownReference */
/** @typedef {{ finding: string, body: string }} MarkdownFuzzReport */

/**
 * Restore the four fuzz controls even when an assertion fails.
 * @param {() => Promise<void>} run the isolated check
 * @returns {Promise<void>} once the controls are restored
 */
const withFuzzEnvironment = async (run) => {
	const previous = {
		FUZZ_SEED: process.env.FUZZ_SEED,
		FUZZ_RUNS: process.env.FUZZ_RUNS,
		FUZZ_FINDINGS: process.env.FUZZ_FINDINGS,
		FUZZ_REPORT: process.env.FUZZ_REPORT
	};
	try {
		process.env.FUZZ_SEED = "7";
		process.env.FUZZ_RUNS = "50";
		process.env.FUZZ_FINDINGS = "2";
		delete process.env.FUZZ_REPORT;
		await run();
	} finally {
		for (const [name, value] of Object.entries(previous)) {
			if (value === undefined) delete process.env[name];
			else process.env[name] = value;
		}
	}
};

/**
 * Keep the real generator while replacing its corpus before destructuring.
 * @param {(fuzz: typeof import("../../helpers/markdownFuzz")) => Promise<void>} run the check
 * @returns {Promise<void>} once the corpus is restored
 */
const withTinyCorpus = async (run) => {
	await jest.isolateModulesAsync(async () => {
		/** @type {typeof import("../../helpers/markdownCorpus")} */
		const corpusModule = require("../../helpers/markdownCorpus");
		const corpus = corpusModule.loadMarkdownCorpus();
		const template = corpus.cases[0];
		if (template === undefined) throw new Error("Missing corpus template");
		/** @type {MarkdownCorpusCase[]} */
		const cases = [];
		for (const name of ["editor-old", "editor-body"]) {
			cases.push({
				...template,
				source: "commonmark",
				example: cases.length + 1,
				markdown: fixture("markdown", name)
			});
		}
		const corpusLoader = jest
			.spyOn(corpusModule, "loadMarkdownCorpus")
			.mockReturnValue({ ...corpus, cases });
		try {
			/** @type {typeof import("../../helpers/markdownFuzz")} */
			const fuzz = require("../../helpers/markdownFuzz");
			await run(fuzz);
		} finally {
			corpusLoader.mockRestore();
		}
	});
};

/**
 * Reject any oracle method these controlled comparisons should not call.
 * @returns {never} an unexpected method never supplies a value
 */
const unusedReference = () => {
	throw new Error("Unused Markdown reference method");
};

/**
 * Provide parser and HTML differences without loading ESM reference packages.
 * @param {(source: string) => boolean} parserMismatch which inputs fail parsing
 * @param {boolean=} confirmed whether commonmark.js reads each input as webpack does
 * @returns {MarkdownReference} the complete controlled reference
 */
const controlledReference = (parserMismatch, confirmed = false) => {
	/** @type {import("mdast").Root} */
	const tree = { type: "root", children: [] };
	/** @type {MarkdownReference} */
	const reference = {
		parse: unusedReference,
		parserDifference: unusedReference,
		render: unusedReference,
		renderProfile: unusedReference,
		renderPublished: unusedReference,
		canonicalHtml: unusedReference,
		confirms: () => confirmed,
		rendersAlike: () => confirmed,
		compare: (source) => ({
			tree,
			html: source,
			difference: parserMismatch(source) ? "controlled parser mismatch" : null
		})
	};
	return reference;
};

/**
 * Remove only the one report file this check creates.
 * @param {(file: string) => Promise<void>} run the report check
 * @returns {Promise<void>} once the file is gone
 */
const withReportFile = async (run) => {
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-markdown-fuzz-")
	);
	const file = path.join(directory, "report.json");
	try {
		process.env.FUZZ_REPORT = file;
		await run(file);
	} finally {
		if (fs.existsSync(file)) fs.unlinkSync(file);
		fs.rmdirSync(directory);
	}
};

/**
 * Validate the persisted report without asserting a parsed JSON shape.
 * @param {string} file the report written by the actual fuzz helper
 * @returns {MarkdownFuzzReport[]} its validated records
 */
const readReports = (file) => {
	/** @type {JsonValue} */
	const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
	if (!Array.isArray(parsed)) throw new Error("Expected a report array");
	return parsed.map((entry) => {
		if (
			entry === null ||
			Array.isArray(entry) ||
			typeof entry !== "object" ||
			typeof entry.finding !== "string" ||
			typeof entry.body !== "string"
		) {
			throw new Error("Expected a finding and report body");
		}
		return { finding: entry.finding, body: entry.body };
	});
};

describe("Markdown corpus extraction helpers", () => {
	it("rejects an example without an HTML separator", () => {
		expect(() =>
			collectMarkdownCases(
				fixture("markdown", "_shared/corpus-extract-no-separator"),
				"commonmark"
			)
		).toThrow("commonmark: example at line 2 has no HTML separator");
	});

	it("rejects an unterminated example", () => {
		expect(() =>
			collectMarkdownCases(
				fixture("markdown", "_shared/corpus-extract-unclosed"),
				"gfm"
			)
		).toThrow("gfm: unterminated example at line 2");
	});

	it("keeps metadata and expands arrows in Markdown and HTML", () => {
		expect(
			collectMarkdownCases(
				fixture("markdown", "_shared/corpus-extract-valid"),
				"commonmark"
			)
		).toEqual([
			{
				source: "commonmark",
				example: 1,
				section: "Extraction",
				startLine: 2,
				endLine: 6,
				extensions: ["disabled", "table"],
				markdown: "a\tb\n",
				html: "<p>a\tb</p>\n"
			}
		]);
	});
});

// fast-check is an ES module `require` loads from Node 22.12 onward.
const [nodeMajor, nodeMinor] = process.versions.node.split(".").map(Number);
const testFuzz =
	nodeMajor > 22 || (nodeMajor === 22 && nodeMinor >= 12)
		? describe
		: describe.skip;

testFuzz("Markdown fuzz-control helpers", () => {
	it.each([
		["FUZZ_SEED", "not-a-number"],
		["FUZZ_RUNS", "0"],
		["FUZZ_FINDINGS", "1.5"]
	])("rejects invalid %s before comparing inputs", async (name, value) => {
		await withFuzzEnvironment(async () => {
			process.env[name] = value;
			await withTinyCorpus(async ({ fuzzMarkdown }) => {
				let comparisons = 0;
				const reference = controlledReference(() => {
					comparisons++;
					return false;
				});
				await expect(fuzzMarkdown(reference, "commonmark")).rejects.toThrow(
					`${name} must be an integer`
				);
				expect(comparisons).toBe(0);
			});
		});
	});

	it("finds two kinds of failure with the actual seeded generator", async () => {
		await withFuzzEnvironment(async () => {
			await withReportFile(async (file) => {
				await withTinyCorpus(async ({ fuzzMarkdown }) => {
					const rejected = fixture("markdown", "editor-old").trimEnd();
					const reference = controlledReference((source) =>
						source.includes(rejected)
					);
					await expect(fuzzMarkdown(reference, "commonmark")).rejects.toThrow(
						"commonmark:"
					);
				});
				const reports = readReports(file);
				expect(reports).toHaveLength(2);
				expect(reports.map((report) => report.finding).sort()).toEqual([
					"commonmark: HTML in beautify",
					"commonmark: parser"
				]);
				for (const report of reports) {
					expect(report.body.split("\n", 1)[0]).toBe(
						"Replay: FUZZ_SEED=7 FUZZ_RUNS=50 FUZZ_FINDINGS=2 yarn test:fuzz --testNamePattern=commonmark"
					);
				}
			});
		});
	});

	it("reports no parser difference commonmark.js confirms", async () => {
		await withFuzzEnvironment(async () => {
			await withTinyCorpus(async ({ fuzzMarkdown }) => {
				const reference = controlledReference(() => true, true);
				await expect(
					fuzzMarkdown(reference, "commonmark")
				).resolves.toBeUndefined();
			});
		});
	});

	it("appends one report without replacing an existing record", async () => {
		await withFuzzEnvironment(async () => {
			process.env.FUZZ_FINDINGS = "1";
			await withReportFile(async (file) => {
				const existing = { finding: "existing", body: "retained report" };
				fs.writeFileSync(file, JSON.stringify([existing]));
				await withTinyCorpus(async ({ fuzzMarkdown }) => {
					const reference = controlledReference(() => true);
					await expect(fuzzMarkdown(reference, "commonmark")).rejects.toThrow(
						"commonmark: parser"
					);
				});
				const reports = readReports(file);
				expect(reports).toHaveLength(2);
				expect(reports[0]).toEqual(existing);
				const added = reports[1];
				if (added === undefined) throw new Error("Missing appended report");
				expect(added.finding).toBe("commonmark: parser");
				expect(added.body).toContain(
					"Replay: FUZZ_SEED=7 FUZZ_RUNS=50 FUZZ_FINDINGS=1"
				);
				expect(added.body).toContain("Shrink path:");
				expect(added.body).toContain("Original input (JSON):");
				expect(added.body).toContain("Minimized input (JSON):");
			});
		});
	});
});

describe("markdownMdast helpers", () => {
	it("normalizes only line endings in inlineCode values", () => {
		expect(normalizeInlineCodeValue("one\ntwo")).toBe("one two");
		expect(normalizeInlineCodeValue("one\r\ntwo")).toBe("one two");
		expect(normalizeInlineCodeValue("one\rtwo")).toBe("one two");
		expect(normalizeInlineCodeValue("  ")).toBe("  ");
		expect(normalizeInlineCodeValue(" a ")).toBe(" a ");
		expect(normalizeInlineCodeValue(" a ")).not.toBe(
			normalizeInlineCodeValue("a")
		);
	});

	it("keeps significant inlineCode padding when stripping positions", () => {
		const padded = stripPositions({
			type: "inlineCode",
			value: " a ",
			position: { start: {}, end: {} }
		});
		const plain = stripPositions({ type: "inlineCode", value: "a" });
		expect(padded).toEqual({ type: "inlineCode", value: " a " });
		expect(padded).not.toEqual(plain);
	});
});

describe("independent CommonMark comparison", () => {
	it("retains image destinations, titles and alternative text", () => {
		const source = fixture("markdown", "reference-commonmark-image-fields");
		const expected = parseCommonmark(source);
		expect(
			(expected.children || []).map((node) => (node.children || [])[0])
		).toEqual([
			{
				type: "image",
				url: "one",
				title: "title",
				alt: "first alt code nested"
			},
			{ type: "image", url: "two", title: null, alt: "soft\nline" },
			{ type: "image", url: "three", title: null, alt: "hardline" },
			{ type: "image", url: "four", title: null, alt: "raw <span>html</span>" },
			{ type: "image", url: "", title: null, alt: "" }
		]);
		expect(semanticTree(toMdast(source))).toEqual(expected);
	});

	it.each([
		"formatted-image-alt",
		"spec-nested-image-alt",
		"spec-nested-image-reference-label"
	])("compares the full image in %s", (name) => {
		const source = fixture("markdown", name);
		expect(semanticTree(toMdast(source))).toEqual(parseCommonmark(source));
	});

	it("keeps the first definition across containers and empty destinations", () => {
		const source = fixture("markdown", "reference-commonmark-first-definition");
		const actual = semanticTree(toMdast(source));
		expect(actual).toEqual(parseCommonmark(source));
		const references = (actual.children || [])
			.filter((node) => node.type === "paragraph")
			.map((node) =>
				(node.children || [])
					.filter((child) => child.type !== "text")
					.map((child) => [child.url, child.title])
			);
		expect(references).toEqual([
			[
				["/first", "first"],
				["/first", "first"]
			],
			[
				["", null],
				["", null]
			]
		]);
	});
});

const testReference =
	Number(process.versions.node.split(".")[0]) >= 22 &&
	process.versions.bun === undefined &&
	process.versions.deno === undefined
		? describe
		: describe.skip;

testReference("Markdown reference HTML normalization", () => {
	/** @type {typeof import("parse5").parseFragment} */
	let parseFragment = () => {
		throw new Error("HTML reference was not loaded");
	};
	/** @type {Awaited<ReturnType<typeof loadMarkdownReference>>["canonicalHtml"]} */
	let canonicalHtml = () => {
		throw new Error("HTML reference was not loaded");
	};
	beforeAll(async () => {
		canonicalHtml = (await loadMarkdownReference()).canonicalHtml;
		parseFragment = requireEsmPackage("parse5").parseFragment;
	});

	/**
	 * @param {string} name the normalization fixture suffix
	 * @returns {string} its raw HTML input
	 */
	const source = (name) =>
		fixture("markdown", `_shared/reference-html-normalization-${name}`);

	/**
	 * @param {string} html a raw HTML fragment
	 * @param {"style" | "textarea" | "#comment"} kind its first node
	 * @returns {string} the parsed content, including significant EOF whitespace
	 */
	const content = (html, kind) => {
		const node = parseFragment(html).childNodes[0];
		if (kind === "#comment") {
			if (node === undefined || !("data" in node)) {
				throw new Error("Missing HTML comment");
			}
			return node.data;
		}
		if (node === undefined || !("tagName" in node) || node.tagName !== kind) {
			throw new Error(`Missing ${kind} element`);
		}
		return node.childNodes
			.map((child) => {
				if (!("value" in child)) throw new Error("Expected HTML text");
				return child.value;
			})
			.join("");
	};

	it("ignores a final formatting newline outside a closed element", () => {
		const input = source("closed");
		const withoutNewline = source("closed-no-newline");
		expect(normalizeHtml(input)).toBe(withoutNewline);
		expect(canonicalHtml(input)).toBe(canonicalHtml(withoutNewline));
	});

	it("keeps newline-free HTML unchanged", () => {
		const input = source("closed-no-newline");
		expect(normalizeHtml(input)).toBe(input);
		expect(canonicalHtml(input)).toBe(input);
	});

	/** @type {[string, "style" | "textarea" | "#comment", string][]} */
	const cases = [
		["style", "style", "\nx\n"],
		["textarea", "textarea", "x\n"],
		["comment", "#comment", "x\n"]
	];
	it.each(cases)(
		"preserves the final %s content newline",
		(name, kind, value) => {
			const input = source(name);
			const withoutNewline = source(`${name}-no-newline`);
			expect(content(input, kind)).toBe(value);
			expect(content(withoutNewline, kind)).toBe(value.slice(0, -1));
			expect(normalizeHtml(input)).toBe(input);
			expect(content(normalizeHtml(input), kind)).toBe(value);
			expect(content(canonicalHtml(input), kind)).toBe(value);
			expect(canonicalHtml(input)).not.toBe(canonicalHtml(withoutNewline));
		}
	);

	it("normalizes CRLF without removing an unclosed element's content", () => {
		const input = source("style-crlf");
		expect(content(input, "style")).toBe("\nx\n");
		expect(normalizeHtml(input)).toBe(source("style"));
		expect(content(canonicalHtml(input), "style")).toBe("\nx\n");
		expect(normalizeHtml(source("closed-crlf"))).toBe(
			source("closed-no-newline")
		);
	});

	it("preserves text fostered outside an unclosed table", () => {
		const input = source("fostered");
		const first = parseFragment(input).childNodes[0];
		if (first === undefined || !("value" in first)) {
			throw new Error("Missing fostered HTML text");
		}
		expect(first.value).toBe("x\n");
		expect(normalizeHtml(input)).toBe(input);
		expect(canonicalHtml(input)).not.toBe(
			canonicalHtml(source("fostered-no-newline"))
		);
	});
});
