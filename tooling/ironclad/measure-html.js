/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Times the HTML tokenizer on Node.js against the same code compiled to
 * WebAssembly, plain and optimized, on the HTML and XML benchmarks' documents:
 * `node tooling/ironclad/measure-html.js [runs]`. Each side runs the checksum
 * consumer of `test/fixtures/ironclad-programs/html-checksum.js`, so both do
 * the same work with no call out per token; the copy of the input into linear
 * memory is timed apart.
 */

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { compile, instantiate } = require("./compile");

const TOKENIZER = path.join(__dirname, "../../lib/html/syntax-tokenizer.js");
const CONSUMER = path.join(
	__dirname,
	"../../test/fixtures/ironclad-programs/html-checksum.js"
);

/**
 * The HTML benchmark's document, as `test/benchmarkCases/html-parser-unit` builds it.
 * @param {number} blocks how many sections
 * @returns {string} the document
 */
const makeHtml = (blocks) => {
	let out =
		"<!DOCTYPE html><html><head><title>Benchmark &amp; Co</title>" +
		"<style>.a{color:red;background:url(x.png)}</style></head><body>";
	for (let i = 0; i < blocks; i++) {
		out +=
			`<section class="c-${i}" id="i-${i}" data-x="${i}" hidden>` +
			`<h2>Heading ${i} &mdash; &#8212;</h2>` +
			`<p>Paragraph ${i} with <a href="/l/${i}?q=1&amp;r=2">a link</a> and <b>bold</b>.</p>` +
			`<!-- comment ${i} -->` +
			"<ul><li>one</li><li>two</li><li>three</li></ul>" +
			"<table><tr><td>a</td><td>b</td></tr></table>" +
			`<script>var x = ${i}; if (x < 2) { x++; }</script>` +
			"</section>\n";
	}
	return `${out}</body></html>`;
};

/**
 * The XML benchmark's document, as `test/benchmarkCases/xml-parser-unit` builds it.
 * @param {number} blocks how many groups
 * @returns {string} the document
 */
const makeSvg = (blocks) => {
	let out =
		'<?xml version="1.0" encoding="UTF-8"?>' +
		'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 1000">' +
		"<defs><style><![CDATA[.a{fill:#ff0000;stroke:none}.b>text{font:12px sans-serif}]]></style>" +
		'<linearGradient id="g"><stop offset="0" stop-color="#000000"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>';
	for (let i = 0; i < blocks; i++) {
		out +=
			`<g id="g-${i}" class="b" transform="translate(${i % 100} ${i % 37})">` +
			`<!-- group ${i} -->` +
			`<path class="a" d="M ${i} 0 L ${i + 10} 10 C 20 20 , 30 30 , 40 ${i} Z"/>` +
			`<rect x="${i}" y="1" width="10" height="10" rx="2" fill="url(#g)"/>` +
			`<circle cx="${i}" cy="5" r="4" fill-opacity="0.50"/>` +
			`<text x="${i}" y="20">Label ${i} &amp; &lt;more&gt;</text>` +
			'<use xlink:href="#g-0"/>' +
			"</g>\n";
	}
	return `${out}</svg>`;
};

/**
 * @param {() => unknown} fn what to time
 * @param {number} runs how many timed runs, after as many warm-up ones
 * @returns {number} the median, in milliseconds
 */
const median = (fn, runs) => {
	for (let i = 0; i < runs; i++) fn();
	/** @type {number[]} */
	const times = [];
	for (let i = 0; i < runs; i++) {
		const start = process.hrtime.bigint();
		fn();
		times.push(Number(process.hrtime.bigint() - start) / 1e6);
	}
	times.sort((a, b) => a - b);
	return times[runs >> 1];
};

/**
 * @param {number} runs how many timed runs each measurement takes
 * @returns {Promise<void>} once the tables are printed
 */
const main = async (runs) => {
	// Until a compiled program links another file, the consumer follows the tokenizer.
	const source = `${fs.readFileSync(TOKENIZER, "utf8")}\n${fs
		.readFileSync(CONSUMER, "utf8")
		.replace(/^const \{ Tokenizer \} = require\([^)]*\);$/m, "")}`;

	const javascript = require(CONSUMER);

	/** @type {[string, Record<string, (...args: unknown[]) => unknown>, number][]} */
	const builds = [];
	for (const optimize of [false, true]) {
		const start = process.hrtime.bigint();
		const compiled = await compile(source, "html-checksum.js", TOKENIZER, {
			optimize
		});
		const seconds = Number(process.hrtime.bigint() - start) / 1e9;
		builds.push([
			optimize ? "optimized" : "plain",
			instantiate(compiled),
			compiled.binary.length
		]);
		console.log(
			`${optimize ? "optimized" : "plain"}: ${compiled.binary.length} bytes, ${
				zlib.gzipSync(compiled.binary).length
			} gzipped, compiled in ${seconds.toFixed(1)} s`
		);
	}
	console.log("");
	console.log("| Document | Node.js | Wasm | Wasm, optimized | Copy in |");
	console.log("| --- | --- | --- | --- | --- |");
	for (const [name, document, run] of /** @type {const} */ ([
		["HTML, 7000 sections", makeHtml(7000), "checksum"],
		["SVG, 4000 groups", makeSvg(4000), "checksumXml"]
	])) {
		const expected = javascript[run](document);
		for (const [build, wasm] of builds) {
			if (wasm[run](document) !== expected) {
				throw new Error(`${build} ${run} differs from Node.js on ${name}`);
			}
		}
		const [plain, optimized] = builds.map(([, wasm]) => wasm);
		console.log(
			`| ${name}, ${(document.length / 1e6).toFixed(2)} M units | ${median(
				() => javascript[run](document),
				runs
			).toFixed(1)} ms | ${median(() => plain[run](document), runs).toFixed(
				1
			)} ms | ${median(() => optimized[run](document), runs).toFixed(
				1
			)} ms | ${median(() => optimized.inputLength(document), runs).toFixed(
				2
			)} ms |`
		);
	}
};

if (require.main === module) {
	main(Number(process.argv[2]) || 15).catch((err) => {
		console.error(err.stack);
		process.exitCode = 1;
	});
}

module.exports = { main };
