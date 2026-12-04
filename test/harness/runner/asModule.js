"use strict";

/** @import { ImportAttributes } from "module" */
/** @import { ModuleExports } from "./index.js" */

const vm = require("vm");
const { ESModuleStatus, getNodeVersion } = require("./RunnerHelpers");

const [major] = getNodeVersion();

const SYNTHETIC_MODULES_STORE = "__SYNTHETIC_MODULES_STORE";
/**
 * Links a module that imports nothing, so it is never called.
 * @type {vm.ModuleLinker}
 */
const LINKER = () => {
	throw new Error("A synthetic module has no imports to link");
};

/**
 * @param {vm.Module | ModuleExports} something module or object
 * @param {vm.Context} context context
 * @param {{ esmReturnStatus?: string }=} options options
 * @param {ImportAttributes=} importAttributes import attributes
 * @returns {Promise<vm.SourceTextModule | vm.SyntheticModule>} module
 */
module.exports = async (
	something,
	context,
	options = {},
	importAttributes = {}
) => {
	if (
		something instanceof (vm.Module || /* node.js 10 */ vm.SourceTextModule)
	) {
		return /** @type {vm.SourceTextModule} */ (something);
	}

	if (importAttributes && importAttributes.type === "bytes") {
		const byteModule = new vm.SyntheticModule(
			["default"],
			function evaluateCallback() {
				this.setExport("default", something);
			},
			{ context }
		);

		await byteModule.link(LINKER);
		await byteModule.evaluate();

		return byteModule;
	}

	context[SYNTHETIC_MODULES_STORE] = context[SYNTHETIC_MODULES_STORE] || [];
	const i = context[SYNTHETIC_MODULES_STORE].length;
	context[SYNTHETIC_MODULES_STORE].push(something);
	const code = [...new Set(["default", ...Object.keys(something)])]
		.map(
			(name, index) =>
				`const _${index} = ${SYNTHETIC_MODULES_STORE}[${i}]${
					name === "default" ? "" : `[${JSON.stringify(name)}]`
				}; export { _${index} as ${
					/^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name)
				}};`
		)
		.join("\n");

	const esm = new vm.SourceTextModule(code, {
		context
	});
	if (options.esmReturnStatus === ESModuleStatus.Unlinked) return esm;

	if (major === 10) {
		// Node.js 10 reports the link state as `linkingStatus`
		const legacyEsm =
			/** @type {vm.SourceTextModule & { linkingStatus?: string }} */ (esm);
		if (legacyEsm.linkingStatus === ESModuleStatus.Unlinked) {
			await esm.link(LINKER);
		}
		if (legacyEsm.linkingStatus === ESModuleStatus.Linked) {
			esm.instantiate();
		}
	} else if (esm.status === ESModuleStatus.Unlinked) {
		await esm.link(LINKER);
	}

	await esm.evaluate();
	return esm;
};
