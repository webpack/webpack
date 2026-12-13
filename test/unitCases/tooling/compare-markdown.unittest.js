"use strict";

/** @type {jest.Mock<Promise<string>, [string]>} */
const installed = jest.fn((/** @type {string} */ _name) =>
	Promise.resolve("markdown-tool-comparison")
);

jest.mock("../../../tooling/compare-tools-harness", () => ({
	...jest.requireActual("../../../tooling/compare-tools-harness"),
	installPackages: installed
}));

const {
	fixtures,
	invariants,
	runMode,
	toolsFor
} = require("../../../tooling/compare-markdown-tools");
const { SourceProcessor } = require("../../../lib/markdown/syntax");
const { toMdast, mdastEqual } = require("../../helpers/markdownMdast");
const { fixture } = require("../../helpers/fixture");

describe("the Markdown tool comparison", () => {
	it("should start nothing when required", () => {
		expect(installed).not.toHaveBeenCalled();
	});

	it("should install the pinned corpus and stop on --setup", async () => {
		await expect(runMode("--setup")).resolves.toBe("markdown-tool-comparison");
		expect(installed).toHaveBeenCalledTimes(1);
		expect(installed).toHaveBeenCalledWith("markdown-tool-comparison");
	});

	it("should expose parser, printer and combined rows without inventing unsupported stages", () => {
		expect(toolsFor("parse", "commonmark").map(({ name }) => name)).toEqual(
			expect.arrayContaining([
				"webpack (CommonMark)",
				"remark (CommonMark)",
				"markdown-it (CommonMark)",
				"commonmark.js (CommonMark)",
				"micromark (CommonMark)",
				"Markdoc (CommonMark)",
				"mdast-util-from-markdown (CommonMark)"
			])
		);
		expect(toolsFor("parse", "gfm").map(({ name }) => name)).toEqual(
			expect.arrayContaining([
				"webpack (GFM)",
				"remark (GFM)",
				"marked (GFM)",
				"micromark (GFM)"
			])
		);
		expect(toolsFor("beautify", "gfm").map(({ name }) => name)).toContain(
			"prettier (GFM)"
		);
		expect(toolsFor("print:beautify", "gfm").map(({ name }) => name)).toEqual([
			"mdast-util-to-markdown (GFM)",
			"webpack (GFM)",
			"remark (GFM)"
		]);
		expect(toolsFor("minify", "commonmark")).toEqual([]);
		expect(toolsFor("minify", "gfm")).toEqual([]);
		expect(toolsFor("print:minify", "gfm")).toEqual([]);
	});

	it("should expose only the supported stages of the tools found on GitHub", () => {
		expect(toolsFor("parse", "commonmark").map(({ name }) => name)).toEqual(
			expect.arrayContaining([
				"Lezer (CommonMark)",
				"markdown-exit (CommonMark)",
				"ProseMirror (CommonMark)",
				"ironmark block AST (CommonMark)"
			])
		);
		expect(toolsFor("parse", "gfm").map(({ name }) => name)).toContain(
			"textlint (GFM)"
		);
		expect(toolsFor("beautify", "gfm").map(({ name }) => name)).toContain(
			"dprint (GFM)"
		);
		expect(toolsFor("parse", "gfm").map(({ name }) => name)).not.toContain(
			"dprint (GFM)"
		);
		expect(
			toolsFor("print:beautify", "gfm").map(({ name }) => name)
		).not.toContain("dprint (GFM)");
		expect(
			toolsFor("print:beautify", "commonmark").map(({ name }) => name)
		).toEqual(
			expect.arrayContaining([
				"ProseMirror (CommonMark)",
				"ironmark block AST (CommonMark)"
			])
		);
		for (const stage of ["beautify", "print:beautify"]) {
			const names = toolsFor(stage, "commonmark").map(({ name }) => name);
			expect(names).not.toContain("Lezer (CommonMark)");
			expect(names).not.toContain("markdown-exit (CommonMark)");
			expect(toolsFor(stage, "gfm").map(({ name }) => name)).not.toContain(
				"textlint (GFM)"
			);
		}
	});

	it.each(/** @type {const} */ (["commonmark", "gfm"]))(
		"should benchmark the %s parser without printing",
		async (dialect) => {
			const tool = toolsFor("parse", dialect).filter(({ name }) =>
				name.startsWith("webpack")
			)[0];
			const parse = tool.create();
			expect(
				typeof (await parse(
					fixture("markdown", "atx-heading-paragraph-emphasis-and-fenced-code")
				))
			).toBe("number");
		}
	);

	it.each(/** @type {const} */ (["commonmark", "gfm"]))(
		"should benchmark Markdown printing under %s without rendering HTML",
		async (dialect) => {
			const source = fixture(
				"markdown",
				"atx-heading-paragraph-emphasis-and-fenced-code"
			);
			const tool = toolsFor("beautify", dialect).filter(({ name }) =>
				name.startsWith("webpack")
			)[0];
			const print = tool.create();
			const output = await print(source);
			expect(typeof output).toBe("string");
			const code = /** @type {string} */ (output);
			expect(code).toContain("# Hello");
			expect(
				mdastEqual(toMdast(source, { dialect }), toMdast(code, { dialect }))
			).toBe(true);
			expect(await print(code)).toBe(code);
		}
	);

	it("should hold the built documents to meaning and idempotence", () => {
		const documents = fixtures();
		expect(documents.map(({ label }) => label)).toEqual(
			expect.arrayContaining([
				"CommonMark guide",
				"GFM release notes",
				"webpack README"
			])
		);
		expect(invariants(documents)).toEqual([]);
	});

	it("should report a printer that changes meaning and keeps changing bytes", () => {
		// Select the printing overload rather than the parse-only overload Jest picks.
		const printer =
			/** @type {{ process: (source: string, options: { mode: "beautify" }) => { code: string } }} */ (
				SourceProcessor.prototype
			);
		const print = jest.spyOn(printer, "process");
		print.mockImplementation((source) => ({ code: `${source} changed` }));
		try {
			expect(
				invariants([
					{
						label: "broken",
						dialect: "gfm",
						source: fixture("markdown", "editor-body")
					}
				])
			).toEqual([
				expect.stringContaining("broken: meaning:"),
				"broken: idempotence"
			]);
		} finally {
			print.mockRestore();
		}
	});

	it("should reject a fixture filter matching nothing", async () => {
		const previous = process.env.FIXTURE;
		process.env.FIXTURE = "no-such-markdown-fixture";
		try {
			await expect(runMode("--invariants")).rejects.toThrow(
				"no Markdown fixtures matched"
			);
		} finally {
			if (previous === undefined) delete process.env.FIXTURE;
			else process.env.FIXTURE = previous;
		}
	});
});
