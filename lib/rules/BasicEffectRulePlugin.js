/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/** @import { RuleSetRule } from "../../declarations/WebpackOptions.js" */
/** @import RuleSetCompiler from "./RuleSetCompiler.js" */

/**
 * The rule properties that become a basic effect: the rule's value is passed on
 * as the effect's value.
 * @typedef {keyof Pick<RuleSetRule, "type" | "sideEffects" | "parser" | "generator" | "resolve" | "layer" | "extractSourceMap" | "threads">} BasicEffectRuleKeys
 */

const PLUGIN_NAME = "BasicEffectRulePlugin";

class BasicEffectRulePlugin {
	/**
	 * Creates an instance of BasicEffectRulePlugin.
	 * @param {BasicEffectRuleKeys} ruleProperty the rule property
	 * @param {string=} effectType the effect type
	 */
	constructor(ruleProperty, effectType = ruleProperty) {
		/** @type {BasicEffectRuleKeys} */
		this.ruleProperty = ruleProperty;
		/** @type {string | BasicEffectRuleKeys} */
		this.effectType = effectType;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {RuleSetCompiler} ruleSetCompiler the rule set compiler
	 * @returns {void}
	 */
	apply(ruleSetCompiler) {
		ruleSetCompiler.hooks.rule.tap(
			PLUGIN_NAME,
			(path, rule, unhandledProperties, result) => {
				if (unhandledProperties.has(this.ruleProperty)) {
					unhandledProperties.delete(this.ruleProperty);

					const value = rule[this.ruleProperty];

					result.effects.push({
						type: this.effectType,
						value
					});
				}
			}
		);
	}
}

module.exports = BasicEffectRulePlugin;
