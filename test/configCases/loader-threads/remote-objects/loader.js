"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	const module = /** @type {import("../../../../").NormalModule} */ (
		this._module
	);
	const compiler = /** @type {import("../../../../").Compiler} */ (
		this._compiler
	);
	const compilation = /** @type {import("../../../../").Compilation} */ (
		this._compilation
	);
	// A write reaches the real module; the plugin checks it after the build
	/** @type {import("../../../../").BuildMeta & { fromThread?: number }} */ (
		module.buildMeta
	).fromThread = 42;
	Object.assign(/** @type {import("../../../../").BuildInfo} */ (module.buildInfo), {
		threadNote: "assigned"
	});
	const rules = /** @type {{ test?: RegExp }[]} */ (compiler.options.module.rules);
	return `module.exports = ${JSON.stringify({
		thread: onPoolThread(),
		resource: module.resource === this.resource,
		type: module.type,
		sameModule: this._module === this._module,
		buildMetaKeys: Object.keys(
			/** @type {import("../../../../").BuildMeta} */ (module.buildMeta)
		).includes("fromThread"),
		rulesIsArray: Array.isArray(rules),
		// A callback stays on the thread: `map` is a generic built-in
		ruleTests: rules.map((rule) => String(rule.test)),
		hashFunction: compilation.options.output.hashFunction,
		compilerName: compiler.name,
		plugins: compiler.options.plugins.length > 0
	})};`;
};
