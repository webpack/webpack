"use strict";

const { execFileSync } = require("child_process");
const fs = require("fs");

/** @type {jest.Mock<Promise<string>, [string]>} */
const installed = jest.fn((/** @type {string} */ _name) =>
	Promise.resolve("markdown-tool-comparison")
);

jest.mock("../../../tooling/compare-tools-harness", () => ({
	...jest.requireActual("../../../tooling/compare-tools-harness"),
	installPackages: installed
}));

const {
	CACHE,
	fixtures,
	invariants,
	runMode,
	toolsFor
} = require("../../../tooling/compare-markdown-tools");
const { SourceProcessor } = require("../../../lib/markdown/syntax");
const { toMdast, mdastEqual } = require("../../helpers/markdownMdast");
const { fixture } = require("../../helpers/fixture");

/** @import { Measurement } from "../../../tooling/compare-tools-harness" */

/**
 * Run the Node benchmark worker with an isolated package loader.
 * @param {"setup" | "missing" | "fallback"} mode isolated dependency condition
 * @param {string=} tool adapter measured in the child
 * @param {string=} stage measured operation
 * @returns {string} worker output, with unhandled rejections failing the test
 */
const isolatedWorker = (mode, tool = "", stage = "print:beautify") =>
	execFileSync(
		"node",
		[
			"-e",
			`const Module = require("module");
const path = require("path");
const [entry, mode, tool, stage] = process.argv.slice(1);
const cache = path.join(path.dirname(entry), "../node_modules/.cache/markdown-tool-comparison");
const resolve = Module._resolveFilename;
const fallback = require.resolve("prettier");
Module._resolveFilename = function (request, parent, main, options) {
	if (request === "webpack") throw new Error("no webpack self-link");
	if (options && options.paths && options.paths[0] === cache) {
		if (mode === "missing") throw new Error("missing pinned package: " + request);
		if (mode === "fallback" && request === "prettier") return fallback;
	}
	return resolve.apply(this, arguments);
};
require(path.join(path.dirname(entry), "compare-tools-harness")).installPackages =
	() => Promise.resolve("setup reached");
const comparison = require(entry);
process.argv = [process.execPath, entry, "--measure", stage, tool];
comparison.runMode(mode === "setup" ? "--setup" : "--measure").then(
	value => { if (mode === "setup") process.stdout.write(value); },
	error => { console.error(error); process.exitCode = 1; }
);`,
			require.resolve("../../../tooling/compare-markdown-tools"),
			mode,
			tool,
			stage
		],
		{ input: fixture("markdown", "editor-body"), encoding: "utf8" }
	);

describe("the Markdown tool comparison", () => {
	it("reaches setup without a webpack self-link", () => {
		expect(isolatedWorker("setup")).toBe("setup reached");
	});

	it("rejects a root dependency substituted for the missing corpus package", () => {
		expect(
			/** @type {Measurement} */ (
				JSON.parse(isolatedWorker("fallback", "prettier (GFM)", "beautify"))
			)
		).toHaveProperty(
			"error",
			expect.stringContaining("not installed in the Markdown corpus")
		);
	});

	it.each([
		["micromark (GFM)", "parse"],
		["remark (CommonMark)", "print:beautify"],
		["remark (CommonMark)", "beautify"],
		["mdast-util-to-markdown (CommonMark)", "print:beautify"],
		["mdast-util-to-markdown (CommonMark)", "beautify"],
		["ProseMirror (CommonMark)", "print:beautify"],
		["ProseMirror (CommonMark)", "beautify"],
		["ironmark block AST (CommonMark)", "print:beautify"],
		["ironmark block AST (CommonMark)", "beautify"]
	])("reports a missing %s loader as a %s row error", (tool, stage) => {
		expect(
			/** @type {Measurement} */ (
				JSON.parse(isolatedWorker("missing", tool, stage))
			)
		).toHaveProperty(
			"error",
			expect.stringContaining("missing pinned package")
		);
	});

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
		"prints and releases the prepared webpack tree under %s",
		async (dialect) => {
			const tool = toolsFor("print:beautify", dialect).find(({ name }) =>
				name.startsWith("webpack")
			);
			if (!tool || !tool.prepare) throw new Error("missing prepared adapter");
			const source = fixture(
				"markdown",
				"atx-heading-paragraph-emphasis-and-fenced-code"
			);
			const prepared = await tool.prepare(source);
			try {
				expect(prepared.run()).toBe(await tool.create()(source));
			} finally {
				if (prepared.dispose) prepared.dispose();
			}
			expect(() => prepared.run()).toThrow(/released/);
		}
	);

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

	it.each(
		["idempotence", "meaning"].flatMap((relation) =>
			["minify", "beautify", "copy"].map((mode) => [relation, mode])
		)
	)("reports %s failures under %s", (relation, mode) => {
		const printer =
			/** @type {{ process: (source: string, options: { mode: "minify" | "beautify" | "copy" }) => { code: string } }} */ (
				SourceProcessor.prototype
			);
		const print = jest.spyOn(printer, "process");
		const previousRelation = process.env.RELATION;
		const previousPreset = process.env.PRESET;
		process.env.RELATION = relation;
		process.env.PRESET = mode;
		print.mockImplementation((source) => ({ code: `${source} changed` }));
		try {
			const findings = invariants([
				{
					label: "broken",
					dialect: "gfm",
					source: fixture("markdown", "editor-body")
				}
			]);
			expect(findings.filter(({ label }) => label === "broken")).toEqual([
				{
					label: "broken",
					preset: `gfm/${mode}`,
					report: expect.objectContaining({ relation })
				}
			]);
			expect(findings.every(({ preset }) => preset === `gfm/${mode}`)).toBe(
				true
			);
		} finally {
			print.mockRestore();
			if (previousRelation === undefined) delete process.env.RELATION;
			else process.env.RELATION = previousRelation;
			if (previousPreset === undefined) delete process.env.PRESET;
			else process.env.PRESET = previousPreset;
		}
	});

	it("fails a required corpus sweep when pinned READMEs are missing", async () => {
		const exists = fs.existsSync;
		const read = jest
			.spyOn(fs, "existsSync")
			.mockImplementation((file) =>
				typeof file === "string" &&
				file.startsWith(CACHE) &&
				file.endsWith("README.md")
					? false
					: exists(file)
			);
		const previousArgv = process.argv;
		// WHY: Bun's sandboxed `process.exitCode` accessor drops every write, so a
		// plain property stands in for it while the sweep runs.
		const exitCodeDescriptor = /** @type {PropertyDescriptor} */ (
			Object.getOwnPropertyDescriptor(process, "exitCode")
		);
		Object.defineProperty(process, "exitCode", {
			value: undefined,
			writable: true,
			configurable: true
		});
		process.argv = [
			process.execPath,
			"compare-markdown-tools.js",
			"--require-corpus",
			"--invariants"
		];
		try {
			await runMode("--invariants");
			expect(process.exitCode).toBe(1);
		} finally {
			read.mockRestore();
			process.argv = previousArgv;
			Object.defineProperty(process, "exitCode", exitCodeDescriptor);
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
