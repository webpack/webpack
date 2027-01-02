// JSON has no syntax tree: `jsonMinify` and `formatJson` read the text itself,
// after `JSON.parse` has told them it is JSON. The first minifies a `.json`
// asset, the second prints JSON a page embeds for reading.

import { createRequire } from "module";

/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

const formatJson = require("../../../lib/json/formatJson.js");
const jsonMinify = require("../../../lib/json/json-minify.js");

const value = Array.from({ length: 4000 }, (_, i) => ({
	id: i,
	label: `Item "${i}" \u00E9`,
	tags: ["a", "b"],
	size: { width: i / 4, height: -i },
	hidden: i % 2 === 0,
	parent: null
}));
const indented = JSON.stringify(value, null, 2);
const compact = JSON.stringify(value.slice(0, 1000));

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	bench.add('unit benchmark "json-minifier-unit", jsonMinify', async () => {
		await jsonMinify({ "data.json": indented });
	});
	bench.add('unit benchmark "json-minifier-unit", formatJson', () => {
		formatJson(compact);
	});
};
