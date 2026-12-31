/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CustomMediaAlternative } from "./syntax-parser.js" */

const {
	NESTED_CUSTOM_MEDIA_REFERENCE_RE,
	S,
	asciiLowercaseName,
	queryKeyword,
	spendCustomExpansion,
	splitTopLevelArguments
} = require("./syntax-core");
const { ALLOWS_CUSTOM_MEDIA } = require("./syntax-targets");
const {
	CC_LEFT_PARENTHESIS,
	CC_RIGHT_PARENTHESIS,
	CC_SPACE,
	isAsciiWhitespace
} = require("./syntax-tokenizer");

// One condition asking for a `@custom-media` name, as printed.
const CUSTOM_MEDIA_REFERENCE_RE = /^\(\s*(--[^\s()]+)\s*\)$/;

// A media type: an identifier, which no keyword between conditions is.
const MEDIA_TYPE_RE = /^-?[a-zA-Z_\u0080-\uFFFF][\w\u0080-\uFFFF-]*$/;

/**
 * @param {string} token a printed query token
 * @returns {boolean} true where it is `and`, `or`, `not` or `only`
 */
const isQueryKeyword = (token) => {
	const keyword = queryKeyword(token);
	return (
		keyword === "and" ||
		keyword === "or" ||
		keyword === "not" ||
		keyword === "only"
	);
};

/**
 * Split a printed media query into its top-level tokens: a `(...)` group is one,
 * and a keyword whose comment was kept is one apart from the `(` it precedes.
 * @param {string} query one printed media query
 * @returns {string[]} its tokens
 */
const queryTokens = (query) => {
	/** @type {Mutable<string[]>} */
	const tokens = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i <= query.length; i++) {
		const code = i === query.length ? CC_SPACE : query.charCodeAt(i);
		if (code === CC_LEFT_PARENTHESIS) {
			if (depth === 0 && i > start && query.endsWith("/**/", i)) {
				tokens.push(query.slice(start, i));
				start = i;
			}
			depth++;
		} else if (code === CC_RIGHT_PARENTHESIS) {
			depth--;
		} else if (depth <= 0 && isAsciiWhitespace(code)) {
			if (i > start) tokens.push(query.slice(start, i));
			start = i + 1;
		}
	}
	return tokens;
};

/**
 * @param {string[]} tokens a query's tokens
 * @returns {string} them printed, spaced but where a kept comment parts them
 */
const joinQueryTokens = (tokens) => {
	let out = tokens[0];
	for (let i = 1; i < tokens.length; i++) {
		out += tokens[i - 1].endsWith("/**/") ? tokens[i] : ` ${tokens[i]}`;
	}
	return out;
};

/**
 * @param {string} text one alternative of a printed `@custom-media` query
 * @returns {CustomMediaAlternative} it, read
 */
const customMediaAlternative = (text) => {
	/** @type {Mutable<string[]>} */
	const tokens = queryTokens(text);
	/** @type {Mutable<CustomMediaAlternative>} */
	const read = {
		kind: "other",
		prefix: [],
		type: "",
		tokens: [],
		written: tokens
	};
	if (tokens.length === 0) return read;
	const first = queryKeyword(tokens[0]);
	if (tokens.length === 1 && (first === "true" || first === "false")) {
		read.kind = first;
		return read;
	}
	if (
		tokens[0].charCodeAt(0) === CC_LEFT_PARENTHESIS ||
		(first === "not" &&
			tokens.length > 1 &&
			tokens[1].charCodeAt(0) === CC_LEFT_PARENTHESIS)
	) {
		read.kind = "condition";
		read.tokens = tokens;
		return read;
	}
	let at = 0;
	if (first === "only" || first === "not") {
		read.prefix = [tokens[0]];
		at = 1;
	}
	const type = tokens[at];
	if (
		type === undefined ||
		!MEDIA_TYPE_RE.test(type) ||
		isQueryKeyword(type) ||
		(at + 1 < tokens.length && queryKeyword(tokens[at + 1]) !== "and")
	) {
		return read;
	}
	read.kind = first === "not" ? "negated" : "typed";
	read.type = type;
	read.tokens = tokens.slice(at + 2);
	return read;
};

/**
 * A condition's tokens as a `(...)` group, the one form every place in a
 * condition reads.
 * @param {string[]} tokens the condition's tokens
 * @returns {string} it as one group
 */
const conditionGroup = (tokens) =>
	tokens.length === 1 ? tokens[0] : `(${joinQueryTokens(tokens)})`;

/**
 * A condition's tokens as they may stand in a chain of `and`: as written where
 * each is joined by `and` alone, else as one group.
 * @param {string[]} tokens the condition's tokens
 * @returns {string[]} what to write in the chain
 */
const andChainTokens = (tokens) => {
	for (const token of tokens) {
		const keyword = queryKeyword(token);
		if (keyword === "or" || keyword === "not") {
			return [conditionGroup(tokens)];
		}
	}
	return tokens;
};

/**
 * What a `@custom-media` name stands for as one condition, which only a query of
 * bare conditions has: alternatives are one `or`.
 * @param {CustomMediaAlternative[]} alternatives the query's alternatives
 * @returns {string | null} the condition as one group, or null
 */
const customMediaCondition = (alternatives) => {
	for (const alternative of alternatives) {
		if (alternative.kind !== "condition") return null;
	}
	if (alternatives.length === 1) {
		return conditionGroup(alternatives[0].tokens);
	}
	return `(${alternatives
		.map((alternative) => conditionGroup(alternative.tokens))
		.join(" or ")})`;
};

/**
 * @param {string} name a `@custom-media` name
 * @returns {CustomMediaAlternative[] | undefined} the query it stands for, read
 */
const customMediaQuery = (name) => {
	const query = S._customMedia.get(name);
	if (query === undefined || !spendCustomExpansion(query.length)) {
		return undefined;
	}
	return splitTopLevelArguments(query).map(customMediaAlternative);
};

/**
 * A media query's tokens with one of them dropped, and the `and` joining it.
 * @param {string[]} tokens the query's tokens
 * @param {number} at the one to drop
 * @returns {string[] | null} what is left, or null where no `and` joins it
 */
const withoutQueryToken = (tokens, at) => {
	const from = at > 0 ? at - 1 : at;
	const joint = tokens[at > 0 ? at - 1 : at + 1];
	if (joint === undefined || queryKeyword(joint) !== "and") return null;
	return [...tokens.slice(0, from), ...tokens.slice(from + 2)];
};

/**
 * Write one media query's `@custom-media` names as the queries they stand for.
 * A name standing for alternatives beside anything else is written as one query
 * per alternative, where each can be; else the query is left as written.
 * @param {MutablyBorrowed<string[]>} tokens the query's tokens
 * @param {number} from the first token not written out already, so what a name
 * stands for is never read for names again
 * @returns {string[][] | null} the queries it is written as, or null for as written
 */
const writeCustomMediaQuery = (tokens, from) => {
	let changed = false;
	// A name inside a group can only be one condition there.
	for (let i = from; i < tokens.length; i++) {
		if (CUSTOM_MEDIA_REFERENCE_RE.test(tokens[i])) continue;
		const written = tokens[i].replace(
			NESTED_CUSTOM_MEDIA_REFERENCE_RE,
			/**
			 * Writes one nested custom media reference as its condition.
			 * @param {string} reference the reference
			 * @param {string} name the custom media's name
			 * @returns {string} the condition, or the reference when it has none
			 */
			(reference, name) => {
				const alternatives = customMediaQuery(name);
				const condition =
					alternatives === undefined
						? null
						: customMediaCondition(alternatives);
				return condition === null ? reference : condition;
			}
		);
		if (written !== tokens[i]) {
			tokens = [...tokens];
			tokens[i] = written;
			changed = true;
		}
	}
	/** @type {CustomMediaAlternative[] | undefined} */
	let alternatives;
	let at = from;
	for (; at < tokens.length; at++) {
		const found = CUSTOM_MEDIA_REFERENCE_RE.exec(tokens[at]);
		if (found === null) continue;
		alternatives = customMediaQuery(found[1]);
		if (alternatives !== undefined) break;
	}
	if (alternatives === undefined) return changed ? [tokens] : null;
	/** @type {Mutable<string[][]>} */
	const queries = [];
	if (tokens.length === 1) {
		for (const alternative of alternatives) {
			if (alternative.kind === "true") {
				queries.push(["all"]);
			} else if (alternative.kind !== "false") {
				queries.push(alternative.written);
			}
		}
		return queries;
	}
	// In a chain of `and` that no `not` turns, each alternative is a query of its
	// own, which every target reads; elsewhere they can only be one condition.
	if (
		queryKeyword(tokens[0]) === "not" ||
		(at > 0 && queryKeyword(tokens[at - 1]) === "not") ||
		tokens.some((token) => queryKeyword(token) === "or")
	) {
		const condition = customMediaCondition(alternatives);
		if (condition === null) return changed ? [tokens] : null;
		const written = [...tokens];
		written[at] = condition;
		return writeCustomMediaQuery(written, at + 1) || [written];
	}
	const typed =
		queryKeyword(tokens[0]) === "only" ||
		!(
			tokens[0].charCodeAt(0) === CC_LEFT_PARENTHESIS ||
			CUSTOM_MEDIA_REFERENCE_RE.test(tokens[0])
		);
	// Each alternative past the first copies the rest of the query.
	let copies = -1;
	for (const alternative of alternatives) {
		if (alternative.kind !== "false") copies++;
	}
	if (copies > 0) {
		let rest = 0;
		for (let i = 0; i < tokens.length; i++) {
			if (i !== at) rest += tokens[i].length + 1;
		}
		if (!spendCustomExpansion(copies * rest)) return changed ? [tokens] : null;
	}
	for (const alternative of alternatives) {
		/** @type {string[]} */
		let written;
		let next = at;
		if (alternative.kind === "false") continue;
		if (alternative.kind === "condition") {
			const inserted = andChainTokens(alternative.tokens);
			written = [...tokens.slice(0, at), ...inserted, ...tokens.slice(at + 1)];
			next = at + inserted.length;
		} else if (alternative.kind === "true" || alternative.kind === "typed") {
			const all =
				alternative.kind === "true" ||
				(alternative.prefix.length === 0 &&
					asciiLowercaseName(alternative.type) === "all");
			if (typed && !all) return changed ? [tokens] : null;
			const inserted = andChainTokens(alternative.tokens);
			const rest =
				inserted.length === 0
					? withoutQueryToken(tokens, at)
					: [...tokens.slice(0, at), ...inserted, ...tokens.slice(at + 1)];
			// Nothing left is a query that was never valid, as is no `and` beside it.
			if (rest === null || rest.length === 0) {
				return changed ? [tokens] : null;
			}
			next = inserted.length === 0 ? Math.max(at - 1, 0) : at + inserted.length;
			if (typed || all) {
				written = rest;
			} else {
				written = [...alternative.prefix, alternative.type, "and", ...rest];
				next += alternative.prefix.length + 2;
			}
		} else {
			return changed ? [tokens] : null;
		}
		const more = writeCustomMediaQuery(written, next);
		if (more === null) queries.push(written);
		else for (const one of more) queries.push(one);
	}
	return queries;
};

/**
 * Write each condition naming a `@custom-media` as the query it stands for, in
 * the printed parts, in place; a query left with no alternative is `not all`.
 * @param {MutablyBorrowed<string[]>} parts the prelude's printed parts
 * @returns {void}
 */
const writeCustomMedia = (parts) => {
	/** @type {Mutable<string[][]>} */
	const queries = [[]];
	for (let i = 1; i < parts.length; i++) {
		if (parts[i] === ",") queries.push([]);
		else queries[queries.length - 1].push(parts[i]);
	}
	/** @type {Mutable<string[][]>} */
	const written = [];
	let changed = false;
	for (const query of queries) {
		/** @type {Mutable<string[]>} */
		const tokens = query.filter((part) => part.trim().length !== 0);
		const resolved =
			tokens.length === 0 ? null : writeCustomMediaQuery(tokens, 0);
		if (resolved === null) {
			written.push(query);
			continue;
		}
		changed = true;
		let lead = 0;
		while (lead < query.length && query[lead].trim().length === 0) lead++;
		for (let i = 0; i < resolved.length; i++) {
			/** @type {Mutable<string[]>} */
			const one = i === 0 ? query.slice(0, lead) : [];
			const each = resolved[i];
			for (let j = 0; j < each.length; j++) {
				if (j > 0 && !each[j - 1].endsWith("/**/")) one.push(" ");
				one.push(each[j]);
			}
			written.push(one);
		}
	}
	if (!changed) return;
	const lead = queries[0].length > 0 && queries[0][0].trim().length === 0;
	parts.length = 1;
	if (written.length === 0) {
		if (lead) parts.push(" ");
		parts.push("not", " ", "all");
		return;
	}
	for (let i = 0; i < written.length; i++) {
		if (i > 0) parts.push(",");
		for (const part of written[i]) parts.push(part);
	}
};

// `@custom-media --name <query>`, as printed: the name it states and the query.
const CUSTOM_MEDIA_RE = /^@[^\s]+\s+(--[^\s]+)\s+([^]+)$/;

/**
 * Take down what a `@custom-media` prelude names, so a condition asking for it
 * is written as the query instead. False where the prelude states no query.
 * @param {string} prelude the rule's printed prelude
 * @returns {boolean} true when the name was taken down
 */
const takeCustomMedia = (prelude) => {
	const found = CUSTOM_MEDIA_RE.exec(prelude);
	if (found === null) return false;
	if (!S._customAtRulesFixed) S._customMedia.set(found[1], found[2]);
	return true;
};

/**
 * Writes each `@custom-media` name a media query asks for as the query it
 * stands for. Loaded (`getCustomMediaPlugin` in `syntax-core.js`) by the
 * first print with `transforms.customMedia` that meets one.
 */
class CustomMediaPlugin {
	/**
	 * Write the query each `@custom-media` name a media query asks for stands for,
	 * in the printed parts, in place.
	 * @param {MutablyBorrowed<string[]>} parts a media query's printed parts
	 * @returns {void}
	 */
	query(parts) {
		writeCustomMedia(parts);
	}

	/**
	 * Record what a `@custom-media` rule names, and whether the rule can go.
	 * @param {string} prelude the rule's printed prelude
	 * @returns {boolean} true when no target reads the rule, so it is dropped
	 */
	rule(prelude) {
		return (
			takeCustomMedia(prelude) && (S._targetAllows & ALLOWS_CUSTOM_MEDIA) === 0
		);
	}
}

module.exports = CustomMediaPlugin;
