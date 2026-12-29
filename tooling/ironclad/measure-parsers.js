/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Measures each parser on Node.js against its facade compiled to WebAssembly,
 * on the parser benchmarks' inputs: `node tooling/ironclad/measure-parsers.js [runs]`.
 * Each measurement runs in a fresh process, so its peak memory is the parse's own.
 */

const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { Worker } = require("worker_threads");
const { compileCssParser, loadCssParser } = require("./css-parser");
const { compileHtmlParser, loadHtmlParser } = require("./html-parser");
const { compileJsParser, loadJsParser } = require("./js-parser");
const {
	compileMarkdownParser,
	loadMarkdownParser
} = require("./markdown-parser");
const { makeHtml, makeSvg, median } = require("./measure-html");

/** @import { CompiledModule } from "./instantiate.js" */

/** @typedef {"html" | "css" | "javascript" | "markdown"} Language */
/** @typedef {(input: string) => unknown} Parse */

/**
 * @typedef {object} Input
 * @property {string} name what it is
 * @property {Language} language which parser reads it
 * @property {() => string} source its text
 * @property {Record<string, unknown>} options what it is parsed with
 */

/**
 * @param {string} name a package
 * @param {string} file a file in it, past its `exports`
 * @returns {string} its text
 */
const packageFile = (name, file) =>
	fs.readFileSync(
		path.join(__dirname, "../../node_modules", name, file),
		"utf8"
	);

/** @type {Input[]} */
const INPUTS = [
	{
		name: "HTML, 7000 sections",
		language: "html",
		source: () => makeHtml(7000),
		options: {}
	},
	{
		name: "HTML fragment, `tr` context",
		language: "html",
		source: () => '<td class="c">cell <b>one</b> &amp; two</td>'.repeat(6000),
		options: { fragmentContext: "tr" }
	},
	{
		name: "SVG, 4000 groups",
		language: "html",
		source: () => makeSvg(4000),
		options: { xml: true }
	},
	{
		name: "tailwind.min.css",
		language: "css",
		source: () =>
			fs.readFileSync(
				path.join(
					__dirname,
					"../../test/configCases/css/large/tailwind.min.css"
				),
				"utf8"
			),
		options: {}
	},
	{
		name: "typescript.js",
		language: "javascript",
		source: () => packageFile("typescript6", "lib/typescript.js"),
		options: { sourceType: "script" }
	},
	{
		name: "three.module.js",
		language: "javascript",
		source: () => packageFile("three", "build/three.module.js"),
		options: { sourceType: "module" }
	},
	{
		name: "react-dom.development.js",
		language: "javascript",
		source: () => packageFile("react-dom", "cjs/react-dom.development.js"),
		options: { sourceType: "script" }
	},
	{
		name: "lodash.js",
		language: "javascript",
		source: () => packageFile("lodash", "lodash.js"),
		options: { sourceType: "script" }
	},
	{
		name: "lodash-es/lodash.js",
		language: "javascript",
		source: () => packageFile("lodash-es", "lodash.js"),
		options: { sourceType: "module" }
	},
	{
		name: "rxjs/CHANGELOG.md",
		language: "markdown",
		source: () => packageFile("rxjs", "CHANGELOG.md"),
		options: {}
	}
];

const COMPILERS = {
	html: compileHtmlParser,
	css: compileCssParser,
	javascript: compileJsParser,
	markdown: compileMarkdownParser
};

/**
 * @param {Language} language the parser
 * @param {Record<string, unknown>} options what each input is parsed with
 * @returns {Parse} the parse on Node.js
 */
const nodeParse = (language, options) => {
	switch (language) {
		case "html": {
			const { parseHtml } = require("../../lib/html/syntax-parser");

			return (input) => parseHtml(input, 0, options);
		}
		case "css": {
			const { parseAStylesheet } = require("../../lib/css/syntax-parser");

			return (input) => parseAStylesheet(input, 0, options);
		}
		case "markdown": {
			const { parseMarkdown } = require("../../lib/markdown/syntax-parser");

			return (input) => parseMarkdown(input, 0, options);
		}
		default: {
			const { parseProgram } = require("../../lib/javascript/syntax-parser");

			return (input) => parseProgram(input, 0, options);
		}
	}
};

/**
 * @param {Language} language the parser
 * @param {CompiledModule} compiled its facade's module
 * @param {Record<string, unknown>} options what each input is parsed with
 * @returns {Promise<Parse>} the parse in WebAssembly
 */
const compiledParse = async (language, compiled, options) => {
	switch (language) {
		case "html": {
			const { parseHtml } = await loadHtmlParser(compiled);
			return (input) => parseHtml(input, 0, options);
		}
		case "css": {
			const { parseAStylesheet } = await loadCssParser(compiled);
			return (input) => parseAStylesheet(input, 0, options);
		}
		case "markdown": {
			const { parseMarkdown } = await loadMarkdownParser(compiled);
			return (input) => parseMarkdown(input, 0, options);
		}
		default: {
			const { parseProgram } = await loadJsParser(compiled);
			return (input) => parseProgram(input, 0, options);
		}
	}
};

// Samples the resident set each millisecond into a shared slot, as its peak.
const SAMPLER = `
const { workerData } = require("worker_threads");
const peak = new Float64Array(workerData);
const wait = new Int32Array(new SharedArrayBuffer(4));
for (;;) {
	const rss = process.memoryUsage.rss();
	if (rss > peak[0]) peak[0] = rss;
	Atomics.wait(wait, 0, 0, 1);
}`;

/**
 * One measurement, in its own process: how far the resident set grows over
 * the first parse, sampled by a worker, then the median time of later ones.
 * @param {number} index which input
 * @param {string | undefined} modulePath the compiled module's file, none for Node.js
 * @param {number} runs how many timed runs
 * @returns {Promise<void>} once its result is printed
 */
const child = async (index, modulePath, runs) => {
	const { language, source, options } = INPUTS[index];
	const input = source();
	/** @type {Parse} */
	let parse;
	if (modulePath === undefined) {
		parse = nodeParse(language, options);
	} else {
		const compiled = JSON.parse(fs.readFileSync(modulePath, "utf8"));
		compiled.binary = new Uint8Array(Buffer.from(compiled.binary, "base64"));
		parse = await compiledParse(language, compiled, options);
	}
	const shared = new SharedArrayBuffer(8);
	const sampled = new Float64Array(shared);
	const sampler = new Worker(SAMPLER, { eval: true, workerData: shared });
	await new Promise((resolve) => {
		sampler.once("online", resolve);
	});
	/** @type {() => void} */ (global.gc)();
	const before = process.memoryUsage.rss();
	sampled[0] = before;
	const result = parse(input);
	// Lets the sampler see what the parse left before it is read.
	await new Promise((resolve) => {
		setTimeout(resolve, 5);
	});
	const peak = sampled[0] - before;
	await sampler.terminate();
	const time = median(() => parse(input), runs);
	process.stdout.write(JSON.stringify({ result, peak, time }));
};

/**
 * @param {number} runs how many timed runs each measurement takes
 * @returns {Promise<void>} once the table is printed
 */
const main = async (runs) => {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-"));
	try {
		/** @type {Partial<Record<Language, string>>} */
		const modules = {};
		for (const language of /** @type {Language[]} */ (Object.keys(COMPILERS))) {
			const start = process.hrtime.bigint();
			const compiled = await COMPILERS[language]();
			const seconds = Number(process.hrtime.bigint() - start) / 1e9;
			const file = path.join(directory, `${language}.json`);
			fs.writeFileSync(
				file,
				JSON.stringify({
					...compiled,
					binary: Buffer.from(compiled.binary).toString("base64")
				})
			);
			modules[language] = file;
			console.log(
				`${language}: ${compiled.binary.length} bytes, compiled in ${seconds.toFixed(1)} s`
			);
		}
		console.log("");
		console.log("| Input | Size | Node.js | Wasm | Node.js peak | Wasm peak |");
		console.log("| --- | --- | --- | --- | --- | --- |");
		for (let index = 0; index < INPUTS.length; index++) {
			const { name, language, source } = INPUTS[index];
			/**
			 * @param {string[]} extra the module's file, none for Node.js
			 * @returns {{ result: unknown, peak: number, time: number }} what the child measured
			 */
			const measure = (extra) =>
				JSON.parse(
					execFileSync(
						process.execPath,
						[
							"--expose-gc",
							__filename,
							"--child",
							String(index),
							String(runs),
							...extra
						],
						{ encoding: "utf8", maxBuffer: 1 << 20 }
					)
				);
			const node = measure([]);
			const wasm = measure([/** @type {string} */ (modules[language])]);
			if (node.result !== wasm.result) {
				throw new Error(`${name}: the compiled parse returns ${wasm.result}`);
			}
			console.log(
				`| ${name} | ${(source().length / 1e6).toFixed(2)} M units | ${node.time.toFixed(
					1
				)} ms | ${wasm.time.toFixed(1)} ms | ${(node.peak / 1e6).toFixed(
					0
				)} MB | ${(wasm.peak / 1e6).toFixed(0)} MB |`
			);
		}
	} finally {
		fs.rmSync(directory, { recursive: true, force: true });
	}
};

if (require.main === module) {
	const [first, index, runs, modulePath] = process.argv.slice(2);
	(first === "--child"
		? child(Number(index), modulePath, Number(runs))
		: main(Number(first) || 10)
	).catch((err) => {
		console.error(err.stack);
		process.exitCode = 1;
	});
}

module.exports = { main };
