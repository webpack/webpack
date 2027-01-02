// The whole HTML minifier, as `js-minifier-unit` is JavaScript's: the printer
// with its compression plugin, and each language the page embeds minified by its
// own minifier. CSS and JSON are minified by default, JavaScript and SVG `data:`
// URLs only when asked for. `html-printer-unit` measures the HTML alone.

import { createRequire } from "module";

/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

const { htmlMinify, xmlMinify } = require("../../../lib/index.js").html;

let page = "<!DOCTYPE html><html><head><title>Benchmark</title></head><body>";
let image = '<svg xmlns="http://www.w3.org/2000/svg"><style>';
for (let i = 0; i < 200; i++) {
	page +=
		`<section id="s-${i}"><h2 style="color: #ff0000; margin: 0px">Heading ${i}</h2>` +
		`<style>.s-${i} > p { color: rgb(255, 0, 0); margin: 0px 0px 0px 0px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3C!-- icon --%3E%3Cpath d='M 0 0 L ${i} 10 Z' /%3E%3C/svg%3E") }</style>` +
		`<svg viewBox="0 0 10 10"><!-- icon --><path d="M 0 0 L ${i} 10 Z" /></svg>` +
		`<p onclick="return select( ${i} )">Paragraph ${i}</p>` +
		`<script>(function () { var total = ${i} + 1; if (total > 2) { console.log(total); } })();</script>` +
		`<script type="application/json">{ "id": ${i}, "tags": [ "a", "b" ] }</script>` +
		"</section>\n";
	image += `.c-${i} { fill: #ff0000; stroke-width: 0.50px }`;
}
page += "</body></html>";
image += "</style>";
for (let i = 0; i < 2000; i++) {
	image += `<path class="c-${
		i % 200
	}" style="opacity: 0.50" d="M ${i} 0 L ${i} 10 Z" />`;
}
image += "</svg>";

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	bench.add(
		'unit benchmark "html-minifier-unit", default options (page)',
		async () => {
			await htmlMinify({ "page.html": page });
		}
	);
	bench.add(
		'unit benchmark "html-minifier-unit", with javascript and svg (page)',
		async () => {
			await htmlMinify({ "page.html": page }, undefined, {
				javascript: {},
				svg: true
			});
		}
	);
	bench.add(
		'unit benchmark "html-minifier-unit", xml with css (svg)',
		async () => {
			await xmlMinify({ "image.svg": image }, undefined, { css: {} });
		}
	);
};
