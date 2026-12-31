/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { SyncHook } = require("tapable");
const { compileGlobList } = require("../util/globUtils");
const {
	RELATIVE_PATH_PREFIX_REGEXP,
	fileUrlToPath
} = require("../util/identifier");

/** @import { ResolveRequest } from "enhanced-resolve" */
/** @import { JsonValue } from "../fs/fs.js" */
/** @import { BasicEffectRuleKeys } from "./BasicEffectRulePlugin.js" */
/**
 * @import {
 * 	Falsy,
 * 	RuleSetUseItem,
 * 	RuleSetLoaderOptions,
 * 	RuleSetRule,
 * 	RuleSetConditionAbsolute,
 * 	RuleSetConditionOrConditions,
 * 	RuleSetConditionOrConditionsAbsolute,
 * 	RuleSetLogicalConditions,
 * 	RuleSetGlob,
 * 	RuleSetGlobs, RuleSetRules as WebpackOptionsRuleSetRules
 * } from "../../declarations/WebpackOptions.js"
 */

/** @typedef {(Falsy | RuleSetRule)[]} RuleSetRules */

/**
 * Defines the rule condition function type used by this module.
 * @typedef {(value: EffectData[keyof EffectData]) => boolean} RuleConditionFunction
 */

/**
 * Defines the rule condition type used by this module.
 * @typedef {object} RuleCondition
 * @property {string | string[]} property
 * @property {boolean} matchWhenEmpty
 * @property {RuleConditionFunction} fn
 */

/**
 * Defines the condition type used by this module.
 * @typedef {object} Condition
 * @property {boolean} matchWhenEmpty
 * @property {RuleConditionFunction} fn
 */

/**
 * Defines the effect data type used by this module.
 * @typedef {object} EffectData
 * @property {string=} resource
 * @property {string=} realResource
 * @property {string=} resourceQuery
 * @property {string=} resourceFragment
 * @property {string=} scheme
 * @property {ImportAttributes=} attributes
 * @property {string=} mimetype
 * @property {string} dependency
 * @property {ResolveRequest["descriptionFileData"]=} descriptionData
 * @property {ResolveRequest["relativePath"]=} descriptionRelativePath
 * @property {string=} compiler
 * @property {string} issuer
 * @property {string} issuerLayer
 * @property {string=} phase
 */

/**
 * Defines the compiled rule type used by this module.
 * @typedef {object} CompiledRule
 * @property {string} path
 * @property {RuleSetRule} raw
 * @property {boolean} used
 * @property {RuleCondition[]} conditions
 * @property {(Effect | ((effectData: EffectData) => Effect[]))[]} effects
 * @property {CompiledRule[]=} rules
 * @property {CompiledRule[]=} oneOf
 */

/** @typedef {"use" | "use-pre" | "use-post"} EffectUseType */

/**
 * Defines the effect use type used by this module.
 * @typedef {object} EffectUse
 * @property {EffectUseType} type
 * @property {{ loader: string, options?: RuleSetLoaderOptions | null, ident?: string, sourceTest?: (value: string) => boolean }} value
 */

/**
 * Defines the effect basic type used by this module.
 * @typedef {object} EffectBasic
 * @property {string} type
 * @property {RuleSetRule[BasicEffectRuleKeys]} value the rule's value of the setting the effect is named for
 */

/** @typedef {EffectUse | EffectBasic} Effect */

/** @typedef {Map<string, RuleSetLoaderOptions>} References */

/**
 * Defines the rule set type used by this module.
 * @typedef {object} RuleSet
 * @property {References} references map of references in the rule set (may grow over time)
 * @property {(effectData: EffectData) => Effect[]} exec execute the rule set
 * @property {(usedElsewhere?: Set<RuleSetRule>) => CompiledRule[]} unusedRules the rules that never matched, outermost first, without those another rule set used
 * @property {(result: Set<RuleSetRule>) => void} collectUsedRules adds the configured rules that matched
 */

/**
 * The members of `X` that are an open `{ [key: string]: any }` object, which
 * every object type is assignable to and from.
 * @template X
 * @typedef {X extends { [key: string]: infer I } ? 0 extends 1 & I ? X : never : never} OpenObjectMembers
 */

/**
 * The keys of `T` whose value has type `V`. Assignability alone matches too
 * much: a `string` key fits a `V` that holds `string`, and an open object such as `parser` fits any `V`.
 * @template T
 * @template {T[keyof T]} V
 * @typedef {({ [key in keyof Required<T>]: [OpenObjectMembers<Required<T>[key]>] extends [never] ? Required<T>[key] extends V ? [V] extends [Required<T>[key]] ? key : never : never : never })[keyof T]} KeysOfTypes
 */

/** @typedef {Set<string>} UnhandledProperties */

/** @typedef {(data: EffectData) => (RuleSetUseItem | (Falsy | RuleSetUseItem)[])} RuleSetUseFn */
/** @typedef {(value: string) => boolean} RuleSetConditionFn */

/** @typedef {{ apply: (ruleSetCompiler: RuleSetCompiler) => void }} RuleSetPlugin */

class RuleSetCompiler {
	/**
	 * Creates an instance of RuleSetCompiler.
	 * @param {RuleSetPlugin[]} plugins plugins
	 */
	constructor(plugins) {
		this.hooks = Object.freeze({
			/** @type {SyncHook<[string, RuleSetRule, UnhandledProperties, CompiledRule, References]>} */
			rule: new SyncHook([
				"path",
				"rule",
				"unhandledProperties",
				"compiledRule",
				"references"
			])
		});
		for (const plugin of plugins || []) {
			plugin.apply(this);
		}
	}

	/**
	 * Returns compiled RuleSet.
	 * @param {RuleSetRules} ruleSet raw user provided rules
	 * @returns {RuleSet} compiled RuleSet
	 */
	compile(ruleSet) {
		/** @type {References} */
		const refs = new Map();
		const rules = this.compileRules("ruleSet", ruleSet, refs);

		/**
		 * Returns true, if the rule has matched.
		 * @param {EffectData} data data passed in
		 * @param {CompiledRule} rule the compiled rule
		 * @param {Effect[]} effects an array where effects are pushed to
		 * @returns {boolean} true, if the rule has matched
		 */
		const execRule = (data, rule, effects) => {
			for (const condition of rule.conditions) {
				const p = condition.property;
				if (Array.isArray(p)) {
					/** @type {EffectData | EffectData[keyof EffectData] | JsonValue} */
					let current = data;
					for (const subProperty of p) {
						if (
							current &&
							typeof current === "object" &&
							Object.prototype.hasOwnProperty.call(current, subProperty)
						) {
							current = /** @type {Record<string, JsonValue>} */ (current)[
								subProperty
							];
						} else {
							current = undefined;
							break;
						}
					}
					if (current !== undefined) {
						if (
							!condition.fn(
								/** @type {EffectData[keyof EffectData]} */ (current)
							)
						) {
							return false;
						}
						continue;
					}
				} else if (p in data) {
					const value = data[/** @type {keyof EffectData} */ (p)];
					if (value !== undefined) {
						if (!condition.fn(value)) return false;
						continue;
					}
				}
				if (!condition.matchWhenEmpty) {
					return false;
				}
			}
			rule.used = true;
			for (const effect of rule.effects) {
				if (typeof effect === "function") {
					const returnedEffects = effect(data);
					for (const effect of returnedEffects) {
						effects.push(effect);
					}
				} else {
					effects.push(effect);
				}
			}
			for (const childRule of rule.rules || []) {
				execRule(data, childRule, effects);
			}
			for (const childRule of rule.oneOf || []) {
				if (execRule(data, childRule, effects)) {
					break;
				}
			}
			return true;
		};

		return {
			references: refs,
			exec: (data) => {
				/** @type {Effect[]} */
				const effects = [];
				for (const rule of rules) {
					execRule(data, rule, effects);
				}
				return effects;
			},
			unusedRules: (usedElsewhere) => {
				/** @type {CompiledRule[]} */
				const unused = [];
				for (const rule of rules) {
					// `NormalModuleFactory` wraps the configured rules in groups of its own
					collectUnusedRules(
						isGroup(rule) ? /** @type {CompiledRule[]} */ (rule.rules) : [rule],
						unused,
						usedElsewhere
					);
				}
				return unused;
			},
			collectUsedRules: (result) => {
				collectUsedRules(rules, result);
			}
		};
	}

	/**
	 * Returns rules.
	 * @param {string} path current path
	 * @param {RuleSetRules} rules the raw rules provided by user
	 * @param {References} refs references
	 * @returns {CompiledRule[]} rules
	 */
	compileRules(path, rules, refs) {
		return rules
			.filter(Boolean)
			.map((rule, i) =>
				this.compileRule(
					`${path}[${i}]`,
					/** @type {RuleSetRule} */ (rule),
					refs
				)
			);
	}

	/**
	 * Returns normalized and compiled rule for processing.
	 * @param {string} path current path
	 * @param {RuleSetRule} rule the raw rule provided by user
	 * @param {References} refs references
	 * @returns {CompiledRule} normalized and compiled rule for processing
	 */
	compileRule(path, rule, refs) {
		/** @type {UnhandledProperties} */
		const unhandledProperties = new Set(
			Object.keys(rule).filter(
				(key) => rule[/** @type {keyof RuleSetRule} */ (key)] !== undefined
			)
		);

		/** @type {CompiledRule} */
		const compiledRule = {
			path,
			raw: rule,
			used: false,
			conditions: [],
			effects: [],
			rules: undefined,
			oneOf: undefined
		};

		this.hooks.rule.call(path, rule, unhandledProperties, compiledRule, refs);

		if (unhandledProperties.has("rules")) {
			unhandledProperties.delete("rules");
			const rules = rule.rules;
			if (!Array.isArray(rules)) {
				throw this.error(path, rules, "Rule.rules must be an array of rules");
			}
			compiledRule.rules = this.compileRules(`${path}.rules`, rules, refs);
		}

		if (unhandledProperties.has("oneOf")) {
			unhandledProperties.delete("oneOf");
			const oneOf = rule.oneOf;
			if (!Array.isArray(oneOf)) {
				throw this.error(path, oneOf, "Rule.oneOf must be an array of rules");
			}
			compiledRule.oneOf = this.compileRules(`${path}.oneOf`, oneOf, refs);
		}

		if (unhandledProperties.size > 0) {
			throw this.error(
				path,
				rule,
				`Properties ${[...unhandledProperties].join(", ")} are unknown`
			);
		}

		return compiledRule;
	}

	/**
	 * Returns compiled condition.
	 * @param {string} path current path
	 * @param {RuleSetConditionOrConditions | RuleSetConditionOrConditionsAbsolute} condition user provided condition value
	 * @returns {Condition} compiled condition
	 */
	compileCondition(path, condition) {
		if (condition === "") {
			return {
				matchWhenEmpty: true,
				fn: (str) => str === ""
			};
		}
		if (!condition) {
			throw this.error(
				path,
				condition,
				"Expected condition but got falsy value"
			);
		}
		if (typeof condition === "string") {
			const prefix = fileUrlToPath(condition);
			return {
				matchWhenEmpty: prefix.length === 0,
				fn: (str) => typeof str === "string" && str.startsWith(prefix)
			};
		}
		if (typeof condition === "function") {
			try {
				return {
					matchWhenEmpty: condition(""),
					fn: /** @type {RuleConditionFunction} */ (condition)
				};
			} catch (_err) {
				throw this.error(
					path,
					condition,
					"Evaluation of condition function threw error"
				);
			}
		}
		if (condition instanceof RegExp) {
			if (condition.global || condition.sticky) {
				// A global or sticky regexp resumes at `lastIndex`, so each match starts over.
				/** @type {RuleConditionFunction} */
				const fn = (v) => {
					if (typeof v !== "string") return false;
					condition.lastIndex = 0;
					return condition.test(v);
				};
				return { matchWhenEmpty: fn(""), fn };
			}
			return {
				matchWhenEmpty: condition.test(""),
				fn: (v) => typeof v === "string" && condition.test(v)
			};
		}
		if (Array.isArray(condition)) {
			const items = condition.map((c, i) =>
				this.compileCondition(`${path}[${i}]`, c)
			);
			return this.combineConditionsOr(items);
		}

		if (typeof condition !== "object") {
			throw this.error(
				path,
				condition,
				`Unexpected ${typeof condition} when condition was expected`
			);
		}

		/** @type {Condition[]} */
		const conditions = [];
		for (const key of Object.keys(condition)) {
			const value =
				condition[/** @type {keyof RuleSetLogicalConditions} */ (key)];
			switch (key) {
				case "or":
					if (value) {
						if (!Array.isArray(value)) {
							throw this.error(
								`${path}.or`,
								condition.or,
								"Expected array of conditions"
							);
						}
						conditions.push(this.compileCondition(`${path}.or`, value));
					}
					break;
				case "and":
					if (value) {
						if (!Array.isArray(value)) {
							throw this.error(
								`${path}.and`,
								condition.and,
								"Expected array of conditions"
							);
						}
						let i = 0;
						for (const item of value) {
							conditions.push(this.compileCondition(`${path}.and[${i}]`, item));
							i++;
						}
					}
					break;
				case "glob":
					if (value) {
						conditions.push(
							this.compileGlobCondition(
								`${path}.glob`,
								/** @type {RuleSetGlob | RuleSetGlobs} */ (value)
							)
						);
					}
					break;
				case "not":
					if (value) {
						const matcher = this.compileCondition(`${path}.not`, value);
						const fn = matcher.fn;
						conditions.push({
							matchWhenEmpty: !matcher.matchWhenEmpty,
							fn: /** @type {RuleConditionFunction} */ ((v) => !fn(v))
						});
					}
					break;
				default:
					throw this.error(
						`${path}.${key}`,
						condition[/** @type {keyof RuleSetLogicalConditions} */ (key)],
						`Unexpected property ${key} in condition`
					);
			}
		}
		if (conditions.length === 0) {
			throw this.error(
				path,
				condition,
				"Expected condition, but got empty thing"
			);
		}
		return this.combineConditionsAnd(conditions);
	}

	/**
	 * Returns a compiled glob condition. Unlike a regexp it matches the same way
	 * on every OS: `\` is a path separator in both the pattern and the tested
	 * value, and a relative pattern matches at any depth. Patterns are OR-ed,
	 * a `!` prefix subtracts, and a list of only `!` patterns subtracts from
	 * everything.
	 * @param {string} path current path
	 * @param {string | string[]} glob user provided glob pattern(s)
	 * @returns {Condition} compiled condition
	 */
	compileGlobCondition(path, glob) {
		const globs = Array.isArray(glob) ? glob : [glob];
		if (globs.length === 0) {
			throw this.error(path, glob, "Expected glob pattern, but got empty list");
		}
		/**
		 * @param {number} i pattern index
		 * @returns {string} path of the pattern
		 */
		const patternPath = (i) => (Array.isArray(glob) ? `${path}[${i}]` : path);
		for (let i = 0; i < globs.length; i++) {
			if (typeof globs[i] !== "string") {
				throw this.error(
					patternPath(i),
					globs[i],
					`Unexpected ${typeof globs[i]} when glob pattern was expected`
				);
			}
		}
		const match = compileGlobList(globs, (pattern, i) => {
			throw this.error(patternPath(i), pattern, "Invalid glob pattern");
		});
		return {
			matchWhenEmpty: match(""),
			// a relative value starts where its `./` and `../` end, as a relative
			// pattern matches at any depth
			fn: (v) =>
				typeof v === "string" &&
				match(v.replace(RELATIVE_PATH_PREFIX_REGEXP, ""))
		};
	}

	/**
	 * Combine conditions or.
	 * @param {Condition[]} conditions some conditions
	 * @returns {Condition} merged condition
	 */
	combineConditionsOr(conditions) {
		if (conditions.length === 0) {
			return {
				matchWhenEmpty: false,
				fn: () => false
			};
		} else if (conditions.length === 1) {
			return conditions[0];
		}
		return {
			matchWhenEmpty: conditions.some((c) => c.matchWhenEmpty),
			fn: (v) => conditions.some((c) => c.fn(v))
		};
	}

	/**
	 * Combine conditions and.
	 * @param {Condition[]} conditions some conditions
	 * @returns {Condition} merged condition
	 */
	combineConditionsAnd(conditions) {
		if (conditions.length === 0) {
			return {
				matchWhenEmpty: false,
				fn: () => false
			};
		} else if (conditions.length === 1) {
			return conditions[0];
		}
		return {
			matchWhenEmpty: conditions.every((c) => c.matchWhenEmpty),
			fn: (v) => conditions.every((c) => c.fn(v))
		};
	}

	/**
	 * Returns an error object.
	 * @template T
	 * @param {string} path current path
	 * @param {T} value value at the error location
	 * @param {string} message message explaining the problem
	 * @returns {Error} an error object
	 */
	error(path, value, message) {
		return new Error(
			`Compiling RuleSet failed: ${message} (at ${path}: ${value})`
		);
	}

	/**
	 * Best-effort detection of a user-registered loader (or explicit module type)
	 * for a resource, without building the whole rule set. Used to resolve the
	 * `experiments.css`/`experiments.html`/`experiments.asyncWebAssembly` "auto"
	 * defaults: when the user already handles these files the built-in module type
	 * stays off, so enabling it by default is non-breaking.
	 *
	 * `include`/`exclude` are treated leniently - a matching `test`/`resource`/
	 * `include` with a loader counts even when another condition would narrow it -
	 * so a loader scoped to e.g. `include: /src/` still keeps the built-in type off
	 * and those files are not double-processed. `enforce: "pre"`/`"post"` loaders
	 * are ignored: they don't establish the module type (e.g. a stylelint pre-loader
	 * must not suppress the built-in css type). A `test` regexp that references the
	 * extension (e.g. `/source\.css$/`) also counts even if the sample path itself
	 * doesn't match, so a loader scoped to specific filenames is still detected; a
	 * `glob` condition naming the extension counts the same way.
	 * @param {WebpackOptionsRuleSetRules | undefined} rules user `module.rules`
	 * @param {string} resource sample resource path (e.g. `"/file.css"`)
	 * @param {boolean=} inherited whether an enclosing rule already matched the resource
	 * @returns {boolean} whether a rule assigns a loader or module type to the resource
	 */
	static hasRuleForResource(rules, resource, inherited = false) {
		if (!rules) return false;
		// `\.css` for `/file.css`, `\.wasm` for `/file.wasm`, ...
		const extProbe = `\\.${resource.slice(resource.lastIndexOf(".") + 1)}`;
		for (const rule of rules) {
			if (!rule || typeof rule !== "object") continue;
			const matched =
				inherited ||
				matchesResource(rule.test, resource, extProbe) ||
				matchesResource(rule.resource, resource, extProbe) ||
				matchesResource(rule.include, resource, extProbe) ||
				// the rule-level `glob` selects the resource as well
				matchesResource(
					rule.glob === undefined ? undefined : { glob: rule.glob },
					resource,
					extProbe
				);
			const establishesType =
				rule.type !== undefined ||
				((rule.use !== undefined || rule.loader !== undefined) &&
					rule.enforce === undefined);
			if (matched && establishesType) return true;
			if (
				rule.oneOf &&
				RuleSetCompiler.hasRuleForResource(rule.oneOf, resource, matched)
			) {
				return true;
			}
			if (
				rule.rules &&
				RuleSetCompiler.hasRuleForResource(rule.rules, resource, matched)
			) {
				return true;
			}
		}
		return false;
	}
}

// Bare compiler reused to match single conditions via `compileCondition`
// (no plugins needed); created lazily on first use.
/** @type {RuleSetCompiler | undefined} */
let conditionCompiler;

/**
 * Matches a single rule condition against a sample string, reusing the ruleset
 * condition logic (string/regexp/function/array/and/or/not).
 * @param {RuleSetConditionAbsolute | undefined} condition condition
 * @param {string} resource sample resource path
 * @returns {boolean} whether the condition matches
 */
const matchRuleSetCondition = (condition, resource) => {
	if (condition === undefined) return false;
	if (conditionCompiler === undefined) {
		conditionCompiler = new RuleSetCompiler([]);
	}
	try {
		return conditionCompiler
			.compileCondition("ruleSet", condition)
			.fn(resource);
	} catch (_err) {
		return false;
	}
};

// Cap on the spellings one pattern is expanded into, so a pattern built from
// many alternations stays cheap to probe.
const MAX_EXPANDED_SPELLINGS = 64;

// A rule naming an extension is short; a pattern generated from a list of paths
// runs to kilobytes and costs more to expand than the answer is worth.
const MAX_EXPANDED_PATTERN_LENGTH = 256;

/**
 * Index of the `]` closing the character class opened at `start`, or the end of
 * the source when it is unterminated.
 * @param {string} source regexp source
 * @param {number} start index of the opening `[`
 * @returns {number} index of the closing `]`
 */
const findCharacterClassEnd = (source, start) => {
	for (let i = start + 1; i < source.length; i++) {
		if (source[i] === "\\") i++;
		else if (source[i] === "]") return i;
	}
	return source.length;
};

/**
 * Index of the `)` closing the group opened at `start`, skipping nested groups
 * and character classes, or the end of the source when it is unterminated.
 * @param {string} source regexp source
 * @param {number} start index of the opening `(`
 * @returns {number} index of the closing `)`
 */
const findGroupEnd = (source, start) => {
	let depth = 0;
	for (let i = start; i < source.length; i++) {
		const char = source[i];
		if (char === "\\") i++;
		else if (char === "[") i = findCharacterClassEnd(source, i);
		else if (char === "(") depth++;
		else if (char === ")" && --depth === 0) return i;
	}
	return source.length;
};

/**
 * Splits a group body on its top-level `|`, skipping nested groups and
 * character classes.
 * @param {string} body group body without the enclosing parentheses
 * @returns {string[]} the alternatives
 */
const splitAlternatives = (body) => {
	/** @type {string[]} */
	const alternatives = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < body.length; i++) {
		const char = body[i];
		if (char === "\\") {
			i++;
		} else if (char === "[") {
			i = findCharacterClassEnd(body, i);
		} else if (char === "(") {
			depth++;
		} else if (char === ")") {
			depth--;
		} else if (char === "|" && depth === 0) {
			alternatives.push(body.slice(start, i));
			start = i + 1;
		}
	}
	alternatives.push(body.slice(start));
	return alternatives;
};

/**
 * The part of a group body that the match spells - past a `?:` or `?<name>`
 * prefix, and nothing at all for a lookaround, which spells nothing.
 * @param {string} body group body without the enclosing parentheses
 * @returns {string | undefined} the spelled part, or `undefined` for a lookaround
 */
const groupContent = (body) => {
	if (!body.startsWith("?")) return body;
	if (body.startsWith("?:")) return body.slice(2);
	const named = /^\?<[^=!][^>]*>/.exec(body);
	return named ? body.slice(named[0].length) : undefined;
};

/**
 * Rewrites the first group, word-character class or optional atom
 * in the source into the spellings it can match, leaving the rest as written.
 * @param {string} source regexp source
 * @returns {string[] | undefined} the rewritten sources, or `undefined` when the source holds no such construct
 */
const expandFirstConstruct = (source) => {
	for (let i = 0; i < source.length; i++) {
		const char = source[i];
		let end = i + 1;
		/** @type {string[] | undefined} */
		let spellings;
		if (char === "\\") {
			end = i + 2;
		} else if (char === "[") {
			const close = findCharacterClassEnd(source, i);
			end = close + 1;
			const body = source.slice(i + 1, close);
			// only a plain list of word characters spells out safely (no range,
			// no negation, no escape)
			if (/^\w+$/.test(body)) spellings = [...body];
		} else if (char === "(") {
			const close = findGroupEnd(source, i);
			end = close + 1;
			const content = groupContent(source.slice(i + 1, close));
			if (content !== undefined) spellings = splitAlternatives(content);
		}
		// `?` makes the atom optional, so its absence is a spelling as well
		if (source[end] === "?") {
			spellings = [...(spellings || [source.slice(i, end)]), ""];
			end += 1;
		}
		if (spellings) {
			return spellings.map(
				(spelling) => source.slice(0, i) + spelling + source.slice(end)
			);
		}
		i = end - 1;
	}
};

/**
 * Rewrites the first brace alternative in a glob pattern (e.g. `*.{css,scss}`)
 * into the spellings it can match.
 * @param {string} pattern glob pattern
 * @returns {string[] | undefined} the rewritten patterns, or `undefined` when the pattern holds no brace
 */
const expandFirstBrace = (pattern) => {
	const open = pattern.indexOf("{");
	const close = open === -1 ? -1 : pattern.indexOf("}", open);
	if (close === -1) return;
	return pattern
		.slice(open + 1, close)
		.split(",")
		.map(
			(alternative) =>
				pattern.slice(0, open) + alternative + pattern.slice(close + 1)
		);
};

/**
 * Whether `probe` occurs in `pattern` as a subsequence. Expanding a pattern only
 * ever drops characters, so a probe failing this is spelled by none of its
 * spellings and the expansion is not worth starting.
 * @param {string} pattern pattern to search
 * @param {string} probe probe to find
 * @returns {boolean} whether the probe is a subsequence of the pattern
 */
const containsSubsequence = (pattern, probe) => {
	let found = 0;
	for (let i = 0; i < pattern.length && found < probe.length; i++) {
		if (pattern[i] === probe[found]) found++;
	}
	return found === probe.length;
};

/**
 * Whether any spelling of the pattern contains the probe, rewriting one
 * construct at a time until none is left or `MAX_EXPANDED_SPELLINGS` is reached.
 * @param {string} pattern pattern to expand
 * @param {string} probe probe the spellings are searched for
 * @param {(pattern: string) => string[] | undefined} expandFirst rewrites the first expandable construct
 * @returns {boolean} whether a spelling contains the probe
 */
const someSpellingContains = (pattern, probe, expandFirst) => {
	if (pattern.includes(probe)) return true;
	if (pattern.length > MAX_EXPANDED_PATTERN_LENGTH) return false;
	if (!containsSubsequence(pattern, probe)) return false;
	let spellings = [pattern];
	for (;;) {
		/** @type {string[]} */
		const expanded = [];
		for (const spelling of spellings) {
			const rewritten = expandFirst(spelling);
			// every spelling was searched as it was produced, so one with nothing
			// left to rewrite is settled
			if (!rewritten) continue;
			for (const alternative of rewritten) {
				if (alternative.includes(probe)) return true;
				// an alternative that dropped the probe's characters expands no
				// further into it
				if (containsSubsequence(alternative, probe)) expanded.push(alternative);
			}
			if (expanded.length > MAX_EXPANDED_SPELLINGS) return false;
		}
		if (expanded.length === 0) return false;
		spellings = expanded;
	}
};

/**
 * @param {RuleSetGlob | RuleSetGlobs | undefined} glob glob pattern(s)
 * @param {string} extension extension including the dot (e.g. `".css"`)
 * @returns {boolean} whether a pattern targets the extension
 */
const globReferencesExtension = (glob, extension) => {
	// a `!` pattern subtracts the extension instead of targeting it
	if (typeof glob === "string") {
		return (
			!glob.startsWith("!") &&
			someSpellingContains(glob, extension, expandFirstBrace)
		);
	}
	return (
		Array.isArray(glob) &&
		glob.some((pattern) => globReferencesExtension(pattern, extension))
	);
};

/**
 * Whether any regexp or glob in the condition references the extension probe
 * (e.g. `\.css`), i.e. the rule clearly targets that extension even if the
 * generic sample path doesn't match its (possibly filename-scoped) pattern.
 * The extension may be spelled by an alternation (`\.(css|scss)$`) or a
 * character class (`\.[jt]sx?$`), so those are expanded before probing.
 * @param {RuleSetConditionAbsolute | undefined} condition condition
 * @param {string} extProbe escaped extension probe (e.g. `"\\.css"`)
 * @returns {boolean} whether a regexp in the condition targets the extension
 */
const conditionReferencesExtension = (condition, extProbe) => {
	if (condition instanceof RegExp) {
		// an `/i` rule spells the extension in any case; the probe is lower case
		const source = condition.ignoreCase
			? condition.source.toLowerCase()
			: condition.source;
		return someSpellingContains(source, extProbe, expandFirstConstruct);
	}
	if (Array.isArray(condition)) {
		return condition.some((c) => conditionReferencesExtension(c, extProbe));
	}
	if (condition && typeof condition === "object") {
		return (
			// `\.css` -> `.css`
			globReferencesExtension(condition.glob, extProbe.slice(1)) ||
			conditionReferencesExtension(condition.and, extProbe) ||
			conditionReferencesExtension(condition.or, extProbe)
		);
	}
	return false;
};

/**
 * A condition counts as targeting the resource if it matches the sample path or
 * references the extension via a regexp or glob.
 * @param {RuleSetConditionAbsolute | undefined} condition condition
 * @param {string} resource sample resource path
 * @param {string} extProbe escaped extension probe (e.g. `"\\.css"`)
 * @returns {boolean} whether the condition targets the resource's extension
 */
const matchesResource = (condition, resource, extProbe) =>
	condition !== undefined &&
	(matchRuleSetCondition(condition, resource) ||
		conditionReferencesExtension(condition, extProbe));

/**
 * Whether a rule only groups others. At the top level it matches everything,
 * so it is unused only when its rule set never ran.
 * @param {CompiledRule} rule compiled rule
 * @returns {boolean} true when the rule has nothing of its own to report
 */
const isGroup = ({ rules, oneOf, conditions, effects }) =>
	rules !== undefined &&
	oneOf === undefined &&
	conditions.length === 0 &&
	effects.length === 0;

/**
 * Collects the outermost rules that never matched. A rule below an unused one is
 * unused only because of its parent, so its subtree is not descended into.
 * @param {CompiledRule[]} rules compiled rules
 * @param {CompiledRule[]} result where unused rules are collected
 * @param {Set<RuleSetRule>=} usedElsewhere configured rules another rule set used
 * @returns {void}
 */
const collectUnusedRules = (rules, result, usedElsewhere) => {
	for (const rule of rules) {
		if (!rule.used && !(usedElsewhere && usedElsewhere.has(rule.raw))) {
			result.push(rule);
			continue;
		}
		if (rule.rules) collectUnusedRules(rule.rules, result, usedElsewhere);
		if (rule.oneOf) collectUnusedRules(rule.oneOf, result, usedElsewhere);
	}
};

/**
 * Collects the configured rules that matched. A rule below an unused one never ran.
 * @param {CompiledRule[]} rules compiled rules
 * @param {Set<RuleSetRule>} result where the rules are collected
 * @returns {void}
 */
const collectUsedRules = (rules, result) => {
	for (const rule of rules) {
		if (!rule.used) continue;
		result.add(rule.raw);
		if (rule.rules) collectUsedRules(rule.rules, result);
		if (rule.oneOf) collectUsedRules(rule.oneOf, result);
	}
};

module.exports = RuleSetCompiler;
