/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Markdown has no minifier: compare parsing and readable Markdown printing.
// Each fixture names its dialect; HTML rendering is a different operation.
// FIXTURE=, TOOL=, STAGE= and PROFILE= work as in the other comparisons.

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { markdown } = require("..");
const { mdastFirstDiff, toMdast } = require("../test/helpers/markdownMdast");
const {
	STAGES,
	comparisonHeader,
	comparisonRow,
	comparisonTools,
	compress,
	filterFrom,
	findingGroups,
	idempotence,
	installPackages,
	kb,
	log,
	measure,
	measureInWorker,
	missingReport,
	purityRelation,
	sweepExitCode,
	sweepMode,
	wantedRespelling,
	withPrintStages
} = require("./compare-tools-harness");

/** @import { Root } from "mdast" */
/** @import { Plugin } from "unified" */
/** @typedef {NonNullable<import("../lib/markdown/syntax-parser").MarkdownParseOptions["dialect"]>} MarkdownDialect */
/** @import { Tool } from "./compare-tools-harness.js" */
/** @typedef {{ label: string, source: string, dialect: MarkdownDialect }} Fixture */
/** @typedef {{ type: { name: string }, childCount: number, textContent: string }} EditorDocument */
/**
 * Ironmark exposes block nodes; inline Markdown remains in each node's raw text.
 * @typedef {{ BlockQuote: { children: IronmarkNode[] } } | { List: { kind: { Bullet: number } | { Ordered: number }, start: number, tight: boolean, children: IronmarkNode[] } } | { ListItem: { children: IronmarkNode[], checked: boolean | null } } | { Paragraph: { raw: string } } | { Heading: { level: 1 | 2 | 3 | 4 | 5 | 6, raw: string } } | { CodeBlock: { info: string, literal: string } } | { HtmlBlock: { literal: string } } | { MdxFlow: { literal: string } } | { MdxEsm: { literal: string } } | { FootnoteDefinition: { label: string, children: IronmarkNode[] } } | { Table: { alignments: ("None" | "Left" | "Center" | "Right")[], num_cols: number, header: string[], rows: string[] } } | "ThematicBreak"} IronmarkNode
 */
/** @typedef {{ Document: { children: IronmarkNode[] } }} IronmarkAst */
/**
 * Only the external APIs used by the comparison, installed in its own cache.
 * @typedef {{
 * unified: typeof import("unified"),
 * micromark: typeof import("micromark"),
 * "micromark-extension-gfm": typeof import("micromark-extension-gfm"),
 * "mdast-util-from-markdown": typeof import("mdast-util-from-markdown"),
 * "mdast-util-to-markdown": typeof import("mdast-util-to-markdown"),
 * "mdast-util-gfm": typeof import("mdast-util-gfm"),
 * commonmark: { default: { Parser: new () => { parse: (source: string) => { type: string } } } },
 * "@markdoc/markdoc": { default: { parse: (source: string) => { type: string } } },
 * "@lezer/markdown": { parser: { parse: (source: string) => { length: number, toString(): string } } },
 * "@textlint/markdown-to-ast": { parse: (source: string) => { type: string, range: [number, number] } },
 * "markdown-exit": { createMarkdownExit: (preset: "commonmark") => { parse: (source: string, env: Record<string, never>) => { type: string }[] } },
 * "@dprint/markdown": { getPath: () => string },
 * "@dprint/formatter": { createFromBuffer: (buffer: Uint8Array) => { setConfig: (global: { lineWidth: number }, plugin: { textWrap: "maintain" }) => void, formatText: (request: { filePath: string, fileText: string }) => string } },
 * "prosemirror-markdown": { defaultMarkdownParser: { parse: (source: string) => EditorDocument }, defaultMarkdownSerializer: { serialize: (tree: EditorDocument) => string } },
 * "ironmark/ast": { markdownToAst: (source: string, options: Record<string, boolean>) => IronmarkAst, astToMarkdown: (tree: IronmarkAst) => string },
 * "remark-parse": typeof import("remark-parse"),
 * "remark-gfm": typeof import("remark-gfm"),
 * "remark-stringify": { default: Plugin<[], Root, string> },
 * prettier: { default: typeof import("prettier") },
 * marked: { marked: { lexer: (source: string, options: { gfm: boolean }) => { toString(): string }[] } },
 * "markdown-it": { default: new (preset: "commonmark") => { parse: (source: string, env: Record<string, never>) => { toString(): string }[] } },
 * }} MarkdownModules
 */

const ROOT = path.resolve(__dirname, "..");
const CACHE_NAME = "markdown-tool-comparison";
const CACHE = path.join(ROOT, "node_modules/.cache", CACHE_NAME);
const { SourceProcessor, parser } = markdown.syntax;
/** @type {string[]} */
let missingFixtures = [];

const IRONMARK_OPTIONS = {
	hardBreaks: false,
	enableHighlight: false,
	enableStrikethrough: false,
	enableUnderline: false,
	enableTables: false,
	enableAutolink: false,
	enableTaskLists: false
};

/**
 * Resolve ESM packages from the isolated corpus, including their exports map.
 * @template {keyof MarkdownModules} K
 * @param {K} name package name
 * @returns {Promise<MarkdownModules[K]>} package namespace
 */
const importPackage = async (name) => {
	const file = require.resolve(name, { paths: [CACHE] });
	if (!file.startsWith(`${path.join(CACHE, "node_modules")}${path.sep}`)) {
		throw new Error(`${name} is not installed in the Markdown corpus`);
	}
	return import(pathToFileURL(file).href);
};

/**
 * @returns {Promise<string>} the installed cache directory
 */
const setup = () => installPackages(CACHE_NAME);

/**
 * Read the fixture's dialect without loading a Markdown printer.
 * @param {MarkdownDialect} dialect fixture dialect
 * @returns {Promise<import("unified").Processor<Root>>} remark parser
 */
const remarkFor = async (dialect) => {
	const [unified, parse] = await Promise.all([
		importPackage("unified"),
		importPackage("remark-parse")
	]);
	const processor = unified.unified().use(parse.default);
	if (dialect === "gfm") {
		processor.use((await importPackage("remark-gfm")).default);
	}
	return processor;
};

/**
 * @param {MarkdownDialect} dialect fixture dialect
 * @returns {Promise<(source: string) => Root>} standalone mdast parser
 */
const mdastFor = async (dialect) => {
	const { fromMarkdown } = await importPackage("mdast-util-from-markdown");
	if (dialect === "commonmark") return (source) => fromMarkdown(source);
	const [{ gfm }, { gfmFromMarkdown }] = await Promise.all([
		importPackage("micromark-extension-gfm"),
		importPackage("mdast-util-gfm")
	]);
	return (source) =>
		fromMarkdown(source, {
			extensions: [gfm()],
			mdastExtensions: [gfmFromMarkdown()]
		});
};

/**
 * @param {MarkdownDialect} dialect fixture dialect
 * @returns {Promise<(tree: Root) => string>} standalone mdast printer
 */
const mdastPrinterFor = async (dialect) => {
	const { toMarkdown } = await importPackage("mdast-util-to-markdown");
	if (dialect === "commonmark") return (tree) => toMarkdown(tree);
	const { gfmToMarkdown } = await importPackage("mdast-util-gfm");
	return (tree) => toMarkdown(tree, { extensions: [gfmToMarkdown()] });
};

/** @type {Tool[]} */
const TOOLS = [];
for (const dialect of /** @type {MarkdownDialect[]} */ ([
	"commonmark",
	"gfm"
])) {
	const suffix = dialect === "gfm" ? "GFM" : "CommonMark";
	TOOLS.push(
		{
			name: `mdast-util-from-markdown (${suffix})`,
			stage: "parse",
			create: () => {
				const parse = mdastFor(dialect);
				return async (source) => (await parse)(source);
			}
		},
		{
			name: `micromark (${suffix})`,
			stage: "parse",
			create: () => {
				const ready = Promise.all([
					importPackage("micromark"),
					dialect === "gfm"
						? importPackage("micromark-extension-gfm").then(({ gfm }) => [
								gfm()
							])
						: Promise.resolve([])
				]);
				return async (source) => {
					const [{ parse, postprocess, preprocess }, extensions] = await ready;
					return postprocess(
						parse({ extensions })
							.document()
							.write(preprocess()(source, undefined, true))
					);
				};
			}
		},
		{
			name: `mdast-util-to-markdown (${suffix})`,
			stage: "beautify",
			prepare: async (source) => {
				const [parse, print] = await Promise.all([
					mdastFor(dialect),
					mdastPrinterFor(dialect)
				]);
				const tree = parse(source);
				return { run: () => print(tree) };
			},
			create: () => {
				/** @type {Promise<[(source: string) => Root, (tree: Root) => string]> | undefined} */
				let ready;
				return async (source) => {
					if (ready === undefined) {
						ready = Promise.all([mdastFor(dialect), mdastPrinterFor(dialect)]);
					}
					const [parse, print] = await ready;
					return print(parse(source));
				};
			}
		},
		{
			name: `webpack (${suffix})`,
			stage: "parse",
			create: () => (source) => parser.parseMarkdown(source, 0, { dialect })
		},
		{
			name: `remark (${suffix})`,
			stage: "parse",
			create: () => {
				const processor = remarkFor(dialect);
				return async (source) => (await processor).parse(source);
			}
		},
		{
			name: `webpack (${suffix})`,
			stage: "copy",
			prepare: (source) => {
				const {
					SourceProcessor: CopyProcessor
				} = require("../lib/util/SourceProcessor");

				const { grammar, A } = markdown.syntax.parser;
				const { tree } = new SourceProcessor().process(source, {
					dialect,
					tree: true
				});
				/** @type {InstanceType<typeof import("../lib/markdown/syntax").SourceProcessor>} */
				const copier = new CopyProcessor(
					(_source, visitors, writer, options, path) =>
						grammar(tree, visitors, writer, options, path),
					undefined,
					undefined,
					A
				);
				return {
					run: () => copier.process(source, { dialect, mode: "copy" }).code,
					dispose: () => tree.release()
				};
			},
			create: () => {
				const processor = new SourceProcessor();
				return (source) =>
					processor.process(source, { dialect, mode: "copy" }).code;
			}
		},
		{
			name: `webpack (${suffix})`,
			stage: "beautify",
			prepare: (source) => {
				const processor = new SourceProcessor();
				const options = { dialect, mode: /** @type {const} */ ("beautify") };
				const { tree } = processor.process(source, { ...options, tree: true });
				return {
					run: () => processor.process(tree, options).code,
					dispose: () => tree.release()
				};
			},
			create: () => {
				const processor = new SourceProcessor();
				return (source) =>
					processor.process(source, { dialect, mode: "beautify" }).code;
			}
		},
		{
			name: `remark (${suffix})`,
			stage: "beautify",
			prepare: async (source) => {
				const processor = (await remarkFor(dialect)).use(
					(await importPackage("remark-stringify")).default
				);
				const tree = processor.parse(source);
				return { run: () => processor.stringify(tree) };
			},
			create: () => {
				/** @type {Promise<import("unified").Processor<Root, undefined, undefined, Root, string>> | undefined} */
				let processor;
				return async (source) => {
					if (processor === undefined) {
						processor = remarkFor(dialect).then(async (ready) =>
							ready.use((await importPackage("remark-stringify")).default)
						);
					}
					const ready = await processor;
					return ready.stringify(ready.parse(source));
				};
			}
		}
	);
}
TOOLS.push(
	{
		name: "Lezer (CommonMark)",
		stage: "parse",
		create: () => {
			const module = importPackage("@lezer/markdown");
			return async (source) => (await module).parser.parse(source);
		}
	},
	{
		name: "textlint (GFM)",
		stage: "parse",
		create: () => {
			const module = importPackage("@textlint/markdown-to-ast");
			return async (source) => (await module).parse(source);
		}
	},
	{
		name: "markdown-exit (CommonMark)",
		stage: "parse",
		create: () => {
			const parser = importPackage("markdown-exit").then(
				({ createMarkdownExit }) => createMarkdownExit("commonmark")
			);
			return async (source) => (await parser).parse(source, {});
		}
	},
	{
		name: "dprint (GFM)",
		stage: "beautify",
		create: () => {
			const formatter = Promise.all([
				importPackage("@dprint/formatter"),
				importPackage("@dprint/markdown")
			]).then(([{ createFromBuffer }, { getPath }]) => {
				const ready = createFromBuffer(fs.readFileSync(getPath()));
				ready.setConfig({ lineWidth: 80 }, { textWrap: "maintain" });
				return ready;
			});
			return async (source) =>
				(await formatter).formatText({
					filePath: "input.md",
					fileText: source
				});
		}
	},
	{
		name: "ProseMirror (CommonMark)",
		stage: "parse",
		create: () => {
			const module = importPackage("prosemirror-markdown");
			return async (source) =>
				(await module).defaultMarkdownParser.parse(source);
		}
	},
	{
		name: "ProseMirror (CommonMark)",
		stage: "beautify",
		prepare: async (source) => {
			const { defaultMarkdownParser, defaultMarkdownSerializer } =
				await importPackage("prosemirror-markdown");
			const tree = defaultMarkdownParser.parse(source);
			return { run: () => defaultMarkdownSerializer.serialize(tree) };
		},
		create: () => {
			/** @type {Promise<MarkdownModules["prosemirror-markdown"]> | undefined} */
			let module;
			return async (source) => {
				if (module === undefined) {
					module = importPackage("prosemirror-markdown");
				}
				const { defaultMarkdownParser, defaultMarkdownSerializer } =
					await module;
				return defaultMarkdownSerializer.serialize(
					defaultMarkdownParser.parse(source)
				);
			};
		}
	},
	{
		name: "ironmark block AST (CommonMark)",
		stage: "parse",
		create: () => {
			const module = importPackage("ironmark/ast");
			return async (source) =>
				(await module).markdownToAst(source, IRONMARK_OPTIONS);
		}
	},
	{
		name: "ironmark block AST (CommonMark)",
		stage: "beautify",
		prepare: async (source) => {
			const { markdownToAst, astToMarkdown } =
				await importPackage("ironmark/ast");
			const tree = markdownToAst(source, IRONMARK_OPTIONS);
			return { run: () => astToMarkdown(tree) };
		},
		create: () => {
			/** @type {Promise<MarkdownModules["ironmark/ast"]> | undefined} */
			let module;
			return async (source) => {
				if (module === undefined) module = importPackage("ironmark/ast");
				const { markdownToAst, astToMarkdown } = await module;
				return astToMarkdown(markdownToAst(source, IRONMARK_OPTIONS));
			};
		}
	},
	{
		name: "commonmark.js (CommonMark)",
		stage: "parse",
		create: () => {
			const parser = importPackage("commonmark").then(
				({ default: commonmark }) => new commonmark.Parser()
			);
			return async (source) => (await parser).parse(source);
		}
	},
	{
		name: "Markdoc (CommonMark)",
		stage: "parse",
		create: () => {
			const parser = importPackage("@markdoc/markdoc");
			return async (source) => (await parser).default.parse(source);
		}
	},

	{
		name: "markdown-it (CommonMark)",
		stage: "parse",
		create: () => {
			const processor = importPackage("markdown-it").then(
				({ default: MarkdownIt }) => new MarkdownIt("commonmark")
			);
			return async (source) => (await processor).parse(source, {});
		}
	},
	{
		name: "marked (GFM)",
		stage: "parse",
		create: () => {
			const processor = importPackage("marked");
			return async (source) =>
				(await processor).marked.lexer(source, { gfm: true });
		}
	},
	{
		name: "prettier (GFM)",
		stage: "beautify",
		create: () => {
			const processor = importPackage("prettier");
			return async (source) =>
				(await processor).default.format(source, {
					parser: "markdown",
					proseWrap: "preserve",
					embeddedLanguageFormatting: "off"
				});
		}
	}
);

const ALL_TOOLS = withPrintStages(TOOLS);

/**
 * @param {string} stage table name
 * @param {MarkdownDialect} dialect fixture dialect
 * @returns {Tool[]} rows implementing that stage and dialect
 */
const toolsFor = (stage, dialect) => {
	const suffix = dialect === "gfm" ? "(GFM)" : "(CommonMark)";
	return ALL_TOOLS.filter(
		(tool) => tool.stage === stage && tool.name.endsWith(suffix)
	);
};

/**
 * @returns {Fixture[]} built documents and shipped READMEs with pinned versions
 */
const fixtures = () => {
	/** @type {Fixture[]} */
	const documents = [
		{
			label: "CommonMark guide",
			dialect: "commonmark",
			source: Array.from(
				{ length: 64 },
				(_, i) =>
					`## Section ${i + 1}\n\nRead **bold**, *emphasis* and \`inline code\` with [links](https://webpack.js.org/).\n\n> A quoted paragraph.\n>\n> Another paragraph with &amp; and \\*literal stars\\*.\n\n- first item\n- second item\n\n\`\`\`js\nconst value = ${i};\n\`\`\`\n\n`
			).join("")
		},
		{
			label: "GFM release notes",
			dialect: "gfm",
			source: Array.from(
				{ length: 32 },
				(_, i) =>
					`## Release ${i + 1}\n\n- [x] Parse ~~old~~ new Markdown\n- [ ] Read https://webpack.js.org/\n\n| Feature | Status |\n| :--- | ---: |\n| Parser ${i} | ready |\n| Printer | ready |\n\nA footnote[^note-${i}].\n\n[^note-${i}]: Release details.\n\n`
			).join("")
		},
		{
			label: "webpack README",
			dialect: "gfm",
			source: fs.readFileSync(path.join(ROOT, "README.md"), "utf8")
		}
	];
	missingFixtures = [];
	for (const name of ["markdown-it", "marked", "prettier"]) {
		const file = path.join(CACHE, "node_modules", name, "README.md");
		if (fs.existsSync(file)) {
			documents.push({
				label: `${name} README`,
				dialect: "gfm",
				source: fs.readFileSync(file, "utf8")
			});
		} else {
			missingFixtures.push(`${name} README`);
		}
	}
	return documents;
};

/**
 * The same parser and printer relations as the fixture runner, over the corpus.
 * @param {Fixture[]} documents benchmark inputs
 * @returns {import("../test/helpers/syntaxInvariants").InvariantFinding[]} findings with their source and preset
 */
const invariants = (documents) => {
	const {
		invariantsFor
	} = require("../test/helpers/syntaxInvariants/markdown");
	const { INVARIANT_BUDGET } = require("../test/helpers/fixture");

	const wantedRelation = filterFrom("RELATION");
	const wantedPreset = filterFrom("PRESET");
	const wantsIdempotence = wantedRelation("idempotence");
	const wantsMeaning = wantedRelation("meaning");
	const wantsRespellings = wantedRespelling("thematic-break");
	/** @type {import("../test/helpers/syntaxInvariants").InvariantFinding[]} */
	const findings = [];
	/**
	 * @param {string} label source label
	 * @param {string} preset parser or printer preset
	 * @param {import("../test/helpers/syntaxInvariants/relations").Report[] | null} reports relation findings
	 * @returns {void}
	 */
	const add = (label, preset, reports) => {
		for (const report of reports || []) {
			findings.push({ label, preset, report });
		}
	};
	for (const { label, source, dialect } of documents) {
		const syntax = invariantsFor({ dialect });
		const large = source.length > INVARIANT_BUDGET;
		if (wantedRelation("spans")) add(label, "parse", syntax.spans(source));
		if (!large && wantedRelation("slices")) {
			add(label, "parse", syntax.slices(source));
		}
		/**
		 * @param {string} text whole source or truncated prefix
		 * @param {string} at report label
		 * @param {boolean=} cut whether only idempotence is asked
		 * @returns {void}
		 */
		const print = (text, at, cut = false) => {
			const printers = syntax
				.printers(text)
				.filter(({ name }) => wantedPreset(`${dialect}/${name}`));
			for (let index = 0; index < printers.length; index++) {
				const printer = printers[index];
				const preset = `${dialect}/${printer.name}`;
				const { printed, reports } = wantsIdempotence
					? idempotence({ ...printer, source: text })
					: { printed: printer.minify(text), reports: [] };
				add(at, preset, reports);
				if (printed === null || cut) continue;
				if (wantsMeaning && printer.keeps !== undefined) {
					add(at, preset, printer.keeps(text, printed));
				}
				if (!large && wantsRespellings && index === 0) {
					add(at, preset, syntax.respellings(printer, text, printed));
				}
			}
		};
		if (wantsIdempotence || wantsMeaning || wantsRespellings) {
			print(source, label);
		}
		if (large) continue;
		const cutSpans = wantedRelation("cut spans");
		const cutSlices = wantedRelation("cut slices");
		if (!wantsIdempotence && !cutSpans && !cutSlices) continue;
		for (const [where, cut] of syntax.cuts(source)) {
			const at = `${label}, cut ${where}`;
			if (cutSpans) {
				add(
					at,
					"parse",
					(syntax.spans(cut) || []).map((report) => ({
						...report,
						relation: "cut spans"
					}))
				);
			}
			if (cutSlices) {
				add(
					at,
					"parse",
					(syntax.slices(cut) || []).map((report) => ({
						...report,
						relation: "cut slices"
					}))
				);
			}
			if (wantsIdempotence) print(cut, at, true);
		}
	}
	if (wantedRelation("purity")) {
		const { reports } = purityRelation(
			documents.map(({ label, source, dialect }) => ({
				what: label,
				digest: () => invariantsFor({ dialect }).digest(source)
			}))
		);
		for (const report of reports) add(report.repro.trim(), "parse", [report]);
	}
	return findings;
};

/**
 * @param {Fixture[]} documents selected benchmark inputs
 * @returns {void}
 */
const reportInvariants = (documents) => {
	process.stdout.write(
		"\ninvariants — what the Markdown parser and printer owe their input and output\n"
	);
	log(`sweeping ${documents.length} Markdown documents …`);
	const groups = findingGroups();
	for (const { label, preset, report } of invariants(documents)) {
		groups.add(report, preset, label);
	}
	const found = groups.write((text) => process.stdout.write(text));
	const missing = missingFixtures.filter(filterFrom("FIXTURE"));
	process.stdout.write(missingReport(missing));
	process.stdout.write(`\n${found} finding${found === 1 ? "" : "s"}\n`);
	process.exitCode = sweepExitCode(found, missing, process.argv);
};

/**
 * The reference reads both source and output, independently of the printer.
 * @param {Fixture} fixture benchmark input
 * @returns {Promise<void>} resolves after both tables are printed
 */
const reportFixture = async ({ label, source, dialect }) => {
	const reference = await remarkFor(dialect);
	const before = reference.parse(source);
	const input = await compress(Buffer.from(source));
	process.stdout.write(
		`\n${label} [${dialect}] — ${kb(input.raw)} (${kb(input.gzip)} gzip, ${kb(input.brotli)} brotli, ${kb(input.zstd)} zstd)\n`
	);
	const tools = comparisonTools(
		STAGES.filter(filterFrom("STAGE"))
			.flatMap((stage) => toolsFor(stage, dialect))
			.filter((tool) => filterFrom("TOOL")(tool.name))
	);
	if (tools.length === 0) return;
	process.stdout.write(comparisonHeader("remark"));
	for (const tool of tools) {
		const stage = tool.stage;
		const result = await measureInWorker(__filename, stage, tool.name, source);
		let difference = "own dialect/tree";
		if (!("error" in result)) {
			if (stage === "parse") {
				if (tool.name.startsWith("webpack")) {
					difference =
						mdastFirstDiff(before, toMdast(source, { dialect })) || "-";
				} else if (tool.name.startsWith("remark")) {
					difference = "reference";
				} else if (tool.name.startsWith("mdast-util-from-markdown")) {
					difference =
						mdastFirstDiff(before, (await mdastFor(dialect))(source)) || "-";
				}
			} else {
				difference =
					mdastFirstDiff(
						before,
						reference.parse(/** @type {string} */ (result.code))
					) || "-";
			}
		}
		process.stdout.write(await comparisonRow(tool, result, difference));
	}
};

/**
 * @param {string=} mode entry point
 * @returns {Promise<string | void>} cache directory for setup, nothing otherwise
 */
const runMode = async (mode = "") => {
	if (mode === "--setup") return setup();
	if (mode === "--measure") return measure(ALL_TOOLS);
	if (mode !== "--invariants") await setup();
	const documents = fixtures().filter(({ label }) =>
		filterFrom("FIXTURE")(label)
	);
	if (documents.length === 0) throw new Error("no Markdown fixtures matched");
	reportInvariants(documents);
	if (mode === "--invariants") return;
	for (const fixture of documents) await reportFixture(fixture);
};

if (require.main === module) {
	runMode(sweepMode(process.argv)).catch((error) => {
		log(String(error && error.stack ? error.stack : error));
		process.exitCode = 1;
	});
}

module.exports = { CACHE, fixtures, invariants, runMode, toolsFor };
