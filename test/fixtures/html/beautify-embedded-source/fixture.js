"use strict";

const { builtinEmbeddedRenderer, syntax: { SourceProcessor } } = require("webpack").html;

/** @type {import("../../../helpers/fixture").Check} */
const stable = (result, { spec }) => {
	if (result === undefined || Array.isArray(result) || result.code === undefined) throw new Error("Expected printed HTML");
	const code = new SourceProcessor().process(result.code, {
		mode: "beautify",
		printWidth: /** @type {{ printWidth?: number }} */ (spec).printWidth,
		tabWidth: /** @type {{ tabWidth?: number }} */ (spec).tabWidth,
		renderEmbeddedSource: builtinEmbeddedRenderer()
	}).code;
	if (code !== result.code) throw new Error("Embedded formatting must be stable");
	return { stable: true };
};

/** @type {import("../../../helpers/fixture").Check} */
const reuse = () => {
	const render = builtinEmbeddedRenderer();
	const source = "color: RED; margin: 0  1px";
	const context = { type: "css", hostType: "html", as: "block-contents" };
	return {
		legacy: render(source, context),
		beautify: render(source, { ...context, mode: "beautify", printWidth: 20, tabWidth: 4 }),
		minifyAgain: render(source, { ...context, mode: "minify" }),
		beautifyAgain: render(source, { ...context, mode: "beautify", printWidth: 80, tabWidth: 2 })
	};
};

module.exports = { stable, reuse };
