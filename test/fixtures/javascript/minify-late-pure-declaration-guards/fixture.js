"use strict";

/**
 * Checks recovery after ordinary processing and a failed naming run.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print, unused here
 * @param {import("../../../helpers/fixture").CheckContext} context the fixture input
 * @returns {{ normal: boolean, failed: boolean, recovered: boolean }} whether each reuse matched a fresh processor
 */
module.exports.reuse = (_result, context) => {
	const syntax = require("webpack").javascript.syntax;
	const options = {
		mode: /** @type {"minify"} */ ("minify"),
		sourceType: /** @type {"module"} */ ("module"),
		module: true,
		compress: {},
		mangle: true
	};
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	const expected = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin)
		.process(context.source, options).code;
	processor.process(context.source, {
		...options,
		compress: false,
		mangle: false
	});
	const normal = processor.process(context.source, options).code === expected;
	let failed = false;
	try {
		processor.process(context.source, {
			...options,
			mangle: {
				nthIdentifier: {
					/** @returns {string} a name, unless this deliberate failure ends naming */
					get() {
						throw new Error("deliberate naming failure");
					}
				}
			}
		});
	} catch (error) {
		failed =
			error instanceof Error && error.message === "deliberate naming failure";
	}
	const recovered =
		processor.process(context.source, options).code === expected;
	if (!normal || !failed || !recovered)
		throw new Error("processor reuse changed the result");
	return { normal, failed, recovered };
};
