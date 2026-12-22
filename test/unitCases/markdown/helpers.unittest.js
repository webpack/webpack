"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { fixture } = require("../../helpers/fixture");
const { collectMarkdownCases } = require("../../helpers/markdownCorpus");

/** @import { JsonValue } from "../../helpers/fixture.js" */
/** @import { MarkdownCorpusCase } from "../../helpers/markdownCorpus.js" */
/** @typedef {Awaited<ReturnType<typeof import("../../helpers/markdownReference").loadMarkdownReference>>} MarkdownReference */
/** @typedef {{ finding: string, body: string }} MarkdownFuzzReport */

/**
 * Restore the four fuzz controls even when an assertion fails.
 * @param {() => void} run the isolated check
 * @returns {void}
 */
const withFuzzEnvironment = (run) => {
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
		run();
	} finally {
		for (const [name, value] of Object.entries(previous)) {
			if (value === undefined) delete process.env[name];
			else process.env[name] = value;
		}
	}
};

/**
 * Keep the real generator while replacing its corpus before destructuring.
 * @param {(fuzz: typeof import("../../helpers/markdownFuzz")) => void} run the check
 * @returns {void}
 */
const withTinyCorpus = (run) => {
	jest.isolateModules(() => {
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
			run(fuzz);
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
 * @param {(file: string) => void} run the report check
 * @returns {void}
 */
const withReportFile = (run) => {
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-markdown-fuzz-")
	);
	const file = path.join(directory, "report.json");
	try {
		process.env.FUZZ_REPORT = file;
		run(file);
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

// fast-check's CJS entry supports Node 12.17 onward; no ESM oracle loads here.
const [nodeMajor, nodeMinor] = process.versions.node.split(".").map(Number);
const testFuzz =
	nodeMajor > 12 || (nodeMajor === 12 && nodeMinor >= 17)
		? describe
		: describe.skip;

testFuzz("Markdown fuzz-control helpers", () => {
	it.each([
		["FUZZ_SEED", "not-a-number"],
		["FUZZ_RUNS", "0"],
		["FUZZ_FINDINGS", "1.5"]
	])("rejects invalid %s before comparing inputs", (name, value) => {
		withFuzzEnvironment(() => {
			process.env[name] = value;
			withTinyCorpus(({ fuzzMarkdown }) => {
				let comparisons = 0;
				const reference = controlledReference(() => {
					comparisons++;
					return false;
				});
				expect(() => fuzzMarkdown(reference, "commonmark")).toThrow(
					`${name} must be an integer`
				);
				expect(comparisons).toBe(0);
			});
		});
	});

	it("finds two kinds of failure with the actual seeded generator", () => {
		withFuzzEnvironment(() => {
			withReportFile((file) => {
				withTinyCorpus(({ fuzzMarkdown }) => {
					const rejected = fixture("markdown", "editor-old").trimEnd();
					const reference = controlledReference((source) =>
						source.includes(rejected)
					);
					expect(() => fuzzMarkdown(reference, "commonmark")).toThrow(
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

	it("reports no parser difference commonmark.js confirms", () => {
		withFuzzEnvironment(() => {
			withTinyCorpus(({ fuzzMarkdown }) => {
				const reference = controlledReference(() => true, true);
				expect(() => fuzzMarkdown(reference, "commonmark")).not.toThrow();
			});
		});
	});

	it("appends one report without replacing an existing record", () => {
		withFuzzEnvironment(() => {
			process.env.FUZZ_FINDINGS = "1";
			withReportFile((file) => {
				const existing = { finding: "existing", body: "retained report" };
				fs.writeFileSync(file, JSON.stringify([existing]));
				withTinyCorpus(({ fuzzMarkdown }) => {
					const reference = controlledReference(() => true);
					expect(() => fuzzMarkdown(reference, "commonmark")).toThrow(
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
