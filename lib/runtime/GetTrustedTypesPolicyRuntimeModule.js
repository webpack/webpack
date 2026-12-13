/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const Template = require("../template/Template");
const HelperRuntimeModule = require("./HelperRuntimeModule");
const RuntimeGlobals = require("./RuntimeGlobals");

/** @import { ReadOnlyRuntimeRequirements } from "../module/Module.js" */
/** @import { Attached } from "./RuntimeModule.js" */

class GetTrustedTypesPolicyRuntimeModule extends HelperRuntimeModule {
	/**
	 * @param {ReadOnlyRuntimeRequirements} runtimeRequirements runtime requirements
	 */
	constructor(runtimeRequirements) {
		super("trusted types policy");
		/** @type {ReadOnlyRuntimeRequirements} */
		this.runtimeRequirements = runtimeRequirements;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<GetTrustedTypesPolicyRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const outputOptions = compilation.options.output;
		const { trustedTypes } = outputOptions;
		const fn = RuntimeGlobals.getTrustedTypesPolicy;
		const wrapPolicyCreationInTryCatch = trustedTypes
			? trustedTypes.onPolicyCreationFailure === "continue"
			: false;

		return Template.asString([
			`${runtimeTemplate.renderRuntimeDeclaration()} policy;`,
			`${fn} = ${runtimeTemplate.basicFunction("", [
				"// Create Trusted Type policy if Trusted Types are available and the policy doesn't exist yet.",
				"if (policy === undefined) {",
				Template.indent([
					"policy = {",
					Template.indent(
						[
							...(this.runtimeRequirements.has(RuntimeGlobals.createScript)
								? [
										`createScript: ${runtimeTemplate.returningFunction(
											"script",
											"script"
										)}`
									]
								: []),
							...(this.runtimeRequirements.has(RuntimeGlobals.createScriptUrl)
								? [
										`createScriptURL: ${runtimeTemplate.returningFunction(
											"url",
											"url"
										)}`
									]
								: [])
						].join(",\n")
					),
					"};",
					...(trustedTypes
						? [
								// Only a `createPolicy` function is called, and the built-in policy
								// stays when the call returns none. A cross-origin frame named
								// `trustedTypes` throws on reads other than its `window`.
								'if (typeof trustedTypes !== "undefined" && trustedTypes.window !== trustedTypes && typeof trustedTypes.createPolicy === "function") {',
								Template.indent([
									...(wrapPolicyCreationInTryCatch ? ["try {"] : []),
									...[
										`policy = trustedTypes.createPolicy(${JSON.stringify(
											trustedTypes.policyName
										)}, policy) || policy;`
									].map((line) =>
										wrapPolicyCreationInTryCatch ? Template.indent(line) : line
									),
									...(wrapPolicyCreationInTryCatch
										? [
												"} catch (e) {",
												Template.indent([
													`console.warn('Could not create trusted-types policy ${JSON.stringify(
														trustedTypes.policyName
													)}');`
												]),
												"}"
											]
										: [])
								]),
								"}"
							]
						: [])
				]),
				"}",
				"return policy;"
			])};`
		]);
	}
}

module.exports = GetTrustedTypesPolicyRuntimeModule;
