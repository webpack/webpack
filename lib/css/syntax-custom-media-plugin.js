/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Node } from "./syntax-parser.js" */

const {
	NodeType,
	S,
	T,
	asciiLowercaseName,
	copyContainer,
	customNameOf,
	keepNodes,
	makeAdded,
	makeGroup,
	makeKeptNodes,
	materializeList,
	printedSource,
	rawName,
	spendCustomExpansion,
	textLength
} = require("./syntax-core");
const { ALLOWS_CUSTOM_MEDIA } = require("./syntax-targets");
const { unescapeIdentifier } = require("./syntax-tokenizer");

/**
 * One alternative of a `@custom-media` query, read as what it can be written as:
 * `true` / `false`, a bare condition, a media type with the conditions after it
 * (`negated` where a `not` turns the whole query), or none of these.
 * @typedef {object} CustomMediaAlternative
 * @property {"true" | "false" | "condition" | "typed" | "negated" | "other"} kind what it is
 * @property {Node[]} type the media type, after the `only` where one is written
 * @property {Node[]} tokens the condition's tokens
 * @property {Node[]} written every token, as written
 */

/**
 * @param {Node} node a node
 * @returns {boolean} true for whitespace
 */
const isWhitespace = (node) => T._types[node] === NodeType.Whitespace;

/**
 * @param {Node} node a node
 * @returns {string} the word an identifier spells, lowercased, or `""`
 */
const wordOf = (node) =>
	T._types[node] === NodeType.Ident
		? asciiLowercaseName(unescapeIdentifier(printedSource(node)))
		: "";

/**
 * @param {string} word a query's word
 * @returns {boolean} true where it is `and`, `or`, `not` or `only`
 */
const isQueryKeyword = (word) =>
	word === "and" || word === "or" || word === "not" || word === "only";

/**
 * @param {Node | undefined} node a query's token
 * @returns {boolean} true for a `(...)` group
 */
const isGroup = (node) =>
	node !== undefined &&
	T._types[node] === NodeType.SimpleBlock &&
	S._input[T._starts[node]] === "(";

/**
 * @param {Node} node a node
 * @returns {string} the name a `(--name)` asks for, or `""`: `(--name: 1px)` is a feature
 */
const referenceOf = (node) => {
	if (!isGroup(node)) return "";
	let name = "";
	for (const child of materializeList(node)) {
		if (isWhitespace(child)) continue;
		if (name !== "") return "";
		name = customNameOf(child);
		if (name === "") return "";
	}
	return name;
};

/**
 * Parts a list of nodes at its commas.
 * @param {Node[]} nodes the nodes
 * @returns {Node[][]} what stands between them
 */
const splitQueries = (nodes) => {
	/** @type {Node[][]} */
	const queries = [[]];
	for (const node of nodes) {
		if (T._types[node] === NodeType.Comma) queries.push([]);
		else queries[queries.length - 1].push(node);
	}
	return queries;
};

/** @type {Set<Node>} the tokens no whitespace follows, as one write reads them */
const tightTokens = new Set();

/**
 * @param {Node[]} nodes a query's nodes
 * @returns {Node[]} its tokens, whitespace aside
 */
const queryTokens = (nodes) => {
	/** @type {Node[]} */
	const tokens = [];
	for (let i = 0; i < nodes.length; i++) {
		if (isWhitespace(nodes[i])) continue;
		tokens.push(nodes[i]);
		if (i + 1 < nodes.length && !isWhitespace(nodes[i + 1])) {
			tightTokens.add(nodes[i]);
		}
	}
	return tokens;
};

/**
 * @param {Node[]} tokens a query's tokens
 * @returns {Node[]} them parted by whitespace, but where none stood beside a
 * group: after a keyword `keepKeywordComments` in `syntax-core.js` says why
 */
const spacedTokens = (tokens) => {
	/** @type {Node[]} */
	const nodes = [];
	for (let i = 0; i < tokens.length; i++) {
		if (
			i !== 0 &&
			(!tightTokens.has(tokens[i - 1]) ||
				isGroup(tokens[i - 1]) === isGroup(tokens[i]))
		) {
			nodes.push(makeAdded(NodeType.Whitespace, " "));
		}
		nodes.push(tokens[i]);
	}
	return nodes;
};

/**
 * @param {Node[]} nodes one alternative of a `@custom-media` query
 * @returns {CustomMediaAlternative} it, read
 */
const customMediaAlternative = (nodes) => {
	const tokens = queryTokens(nodes);
	/** @type {CustomMediaAlternative} */
	const read = { kind: "other", type: [], tokens: [], written: tokens };
	if (tokens.length === 0) return read;
	const first = wordOf(tokens[0]);
	if (tokens.length === 1 && (first === "true" || first === "false")) {
		read.kind = first;
		return read;
	}
	if (isGroup(tokens[0]) || (first === "not" && isGroup(tokens[1]))) {
		read.kind = "condition";
		read.tokens = tokens;
		return read;
	}
	const at = first === "only" || first === "not" ? 1 : 0;
	const type = wordOf(tokens[at]);
	if (
		type === "" ||
		type.startsWith("--") ||
		isQueryKeyword(type) ||
		(at + 1 < tokens.length && wordOf(tokens[at + 1]) !== "and")
	) {
		return read;
	}
	read.tokens = tokens.slice(at + 2);
	// `all and (...)` is what `(...)` alone is.
	if (type === "all" && at === 0 && read.tokens.length !== 0) {
		read.kind = "condition";
		return read;
	}
	read.kind = first === "not" ? "negated" : "typed";
	read.type = tokens.slice(0, at + 1);
	return read;
};

/**
 * A condition's tokens as a `(...)` group, the one form every place in a
 * condition reads.
 * @param {Node[]} tokens the condition's tokens
 * @returns {Node} it as one group
 */
const conditionGroup = (tokens) =>
	tokens.length === 1 ? tokens[0] : makeGroup(spacedTokens(tokens));

/**
 * A condition's tokens as they may stand in a chain of `and`: as written where
 * each is joined by `and` alone, else as one group.
 * @param {Node[]} tokens the condition's tokens
 * @returns {Node[]} what to write in the chain
 */
const andChainTokens = (tokens) =>
	tokens.some((token) => {
		const word = wordOf(token);
		return word === "or" || word === "not";
	})
		? [conditionGroup(tokens)]
		: tokens;

/**
 * What a `@custom-media` name stands for as one condition, which only a query of
 * bare conditions has: alternatives are one `or`.
 * @param {CustomMediaAlternative[]} alternatives the query's alternatives
 * @returns {Node | null} the condition as one group, or null
 */
const customMediaCondition = (alternatives) => {
	/** @type {Node[]} */
	const tokens = [];
	for (const alternative of alternatives) {
		if (alternative.kind !== "condition") return null;
	}
	if (alternatives.length === 1) return conditionGroup(alternatives[0].tokens);
	for (const alternative of alternatives) {
		if (tokens.length !== 0) tokens.push(makeAdded(NodeType.Ident, "or"));
		tokens.push(conditionGroup(alternative.tokens));
	}
	return makeGroup(spacedTokens(tokens));
};

/**
 * @param {string} name a `@custom-media` name
 * @returns {CustomMediaAlternative[] | undefined} the query it stands for, read
 */
const customMediaQuery = (name) => {
	const stated =
		/** @type {import("./syntax-core").CustomNames} */
		(S._customNames).media.get(name);
	return stated === undefined || !spendCustomExpansion(stated.length)
		? undefined
		: splitQueries(makeKeptNodes(stated.nodes)).map(customMediaAlternative);
};

/**
 * Put the condition each name asked for inside a node stands for there: a name
 * inside a group can only be one condition.
 * @param {Node} node a query's token
 * @returns {Node} the node, a copy where a name in it was written out
 */
const writeConditions = (node) => {
	const type = T._types[node];
	if (type !== NodeType.SimpleBlock && type !== NodeType.Function) return node;
	const held = materializeList(node);
	let changed = false;
	for (let i = 0; i < held.length; i++) {
		const name = referenceOf(held[i]);
		/** @type {Node | null} */
		let written;
		if (name === "") {
			written = writeConditions(held[i]);
		} else {
			const alternatives = customMediaQuery(name);
			written =
				alternatives === undefined ? null : customMediaCondition(alternatives);
		}
		if (written !== null && written !== held[i]) {
			held[i] = written;
			changed = true;
		}
	}
	return changed ? copyContainer(node, held) : node;
};

/**
 * A media query's tokens with one of them dropped, and the `and` joining it.
 * @param {Node[]} tokens the query's tokens
 * @param {number} at the one to drop
 * @returns {Node[] | null} what is left, or null where no `and` joins it
 */
const withoutQueryToken = (tokens, at) => {
	const from = at > 0 ? at - 1 : at;
	const joint = at > 0 ? at - 1 : at + 1;
	if (joint >= tokens.length || wordOf(tokens[joint]) !== "and") return null;
	return [...tokens.slice(0, from), ...tokens.slice(from + 2)];
};

/**
 * Put the query each `@custom-media` name one media query asks for stands for in
 * it. A name standing for alternatives beside anything else makes one query per
 * alternative, where each can be; else the query is left as written.
 * @param {Node[]} tokens the query's tokens
 * @param {number} from the first token not written out already, so what a name
 * stands for is never read for names again
 * @returns {Node[][] | null} the tokens of the queries it is written as, or null for as written
 */
const writeCustomMediaQuery = (tokens, from) => {
	let changed = false;
	for (let i = from; i < tokens.length; i++) {
		if (referenceOf(tokens[i]) !== "") continue;
		const written = writeConditions(tokens[i]);
		if (written === tokens[i]) continue;
		tokens = [...tokens];
		tokens[i] = written;
		changed = true;
	}
	/** @type {CustomMediaAlternative[] | undefined} */
	let alternatives;
	let at = from;
	for (; at < tokens.length; at++) {
		const name = referenceOf(tokens[at]);
		if (name === "") continue;
		alternatives = customMediaQuery(name);
		if (alternatives !== undefined) break;
	}
	if (alternatives === undefined) return changed ? [tokens] : null;
	/** @type {Node[][]} */
	const queries = [];
	if (tokens.length === 1) {
		for (const alternative of alternatives) {
			if (alternative.kind === "true") {
				queries.push([makeAdded(NodeType.Ident, "all")]);
			} else if (alternative.kind !== "false") {
				queries.push(alternative.written);
			}
		}
		return queries;
	}
	// In a chain of `and` that no `not` turns, each alternative is a query of its
	// own, which every target reads; elsewhere they can only be one condition.
	if (
		wordOf(tokens[0]) === "not" ||
		(at > 0 && wordOf(tokens[at - 1]) === "not") ||
		tokens.some((token) => wordOf(token) === "or")
	) {
		const condition = customMediaCondition(alternatives);
		if (condition === null) return changed ? [tokens] : null;
		const written = [...tokens];
		written[at] = condition;
		return writeCustomMediaQuery(written, at + 1) || [written];
	}
	const typed = !isGroup(tokens[0]);
	// Each alternative past the first copies the rest of the query.
	let copies = -1;
	for (const alternative of alternatives) {
		if (alternative.kind !== "false") copies++;
	}
	/** @type {Int32Array | null} */
	let rest = null;
	if (copies > 0) {
		const others = tokens.filter((token, i) => i !== at);
		if (!spendCustomExpansion(copies * (textLength(others) + others.length))) {
			return changed ? [tokens] : null;
		}
		rest = keepNodes(spacedTokens(tokens));
	}
	for (const alternative of alternatives) {
		if (alternative.kind === "false") continue;
		if (alternative.kind === "negated" || alternative.kind === "other") {
			return changed ? [tokens] : null;
		}
		const all =
			alternative.kind === "true" ||
			(alternative.type.length === 1 && wordOf(alternative.type[0]) === "all");
		if (typed && alternative.kind === "typed" && !all) {
			return changed ? [tokens] : null;
		}
		// A pass over one query drops nodes from it, so no two share one.
		const own =
			queries.length === 0 || rest === null
				? tokens
				: queryTokens(makeKeptNodes(rest));
		const inserted = andChainTokens(alternative.tokens);
		const written =
			inserted.length === 0
				? withoutQueryToken(own, at)
				: [...own.slice(0, at), ...inserted, ...own.slice(at + 1)];
		// Nothing left is a query that was never valid, as is no `and` beside it.
		if (written === null || written.length === 0) {
			return changed ? [tokens] : null;
		}
		let next =
			inserted.length === 0 ? Math.max(at - 1, 0) : at + inserted.length;
		if (alternative.kind === "typed" && !all) {
			written.unshift(...alternative.type, makeAdded(NodeType.Ident, "and"));
			next += alternative.type.length + 1;
		}
		const more = writeCustomMediaQuery(written, next);
		if (more === null) queries.push(written);
		else for (const one of more) queries.push(one);
	}
	return queries;
};

/**
 * @param {Node} token a query's token
 * @returns {Node} the `(--name)` a group holds nothing beside, however deep, or the token
 */
const unwrappedReference = (token) => {
	let held = token;
	while (isGroup(held) && referenceOf(held) === "") {
		const tokens = materializeList(held).filter((node) => !isWhitespace(node));
		if (tokens.length !== 1) return token;
		held = tokens[0];
	}
	if (held === token || !isGroup(held)) return token;
	if (tightTokens.has(token)) tightTokens.add(held);
	return held;
};

/**
 * A query's tokens without a name it asks for again, which says nothing where
 * one word joins them all.
 * @param {Node[]} tokens the query's tokens
 * @returns {Node[]} the tokens
 */
const withoutRepeatedNames = (tokens) => {
	let joiner = "";
	for (const token of tokens) {
		const word = wordOf(token);
		if (word === "not") return tokens;
		if (word !== "and" && word !== "or") continue;
		// A keyword a comment follows is kept, as `dropRepeatedConditions` does.
		if ((joiner !== "" && joiner !== word) || tightTokens.has(token)) {
			return tokens;
		}
		joiner = word;
	}
	/** @type {Set<string>} */
	const names = new Set();
	/** @type {Node[]} */
	const out = [];
	for (const token of tokens) {
		const name = referenceOf(token);
		if (
			name !== "" &&
			names.has(name) &&
			joiner !== "" &&
			wordOf(out[out.length - 1]) === joiner
		) {
			out.pop();
			continue;
		}
		names.add(name);
		out.push(token);
	}
	return out;
};

/**
 * Put the query each `@custom-media` name a list of media queries asks for
 * stands for in it; one left with no alternative is `not all`.
 * @param {Node[]} nodes the list's nodes
 * @returns {Node[] | null} the nodes to stand for them, or null where none changes
 */
const writeCustomMedia = (nodes) => {
	/** @type {Node[][]} */
	const written = [];
	let changed = false;
	tightTokens.clear();
	for (const query of splitQueries(nodes)) {
		const tokens = withoutRepeatedNames(
			queryTokens(query).map(unwrappedReference)
		);
		const resolved =
			tokens.length === 0 ? null : writeCustomMediaQuery(tokens, 0);
		if (resolved === null) {
			written.push(query);
			continue;
		}
		changed = true;
		for (const one of resolved) written.push(spacedTokens(one));
	}
	if (!changed) return null;
	if (written.length === 0) {
		written.push(
			spacedTokens([
				makeAdded(NodeType.Ident, "not"),
				makeAdded(NodeType.Ident, "all")
			])
		);
	}
	/** @type {Node[]} */
	const out = [];
	for (let i = 0; i < written.length; i++) {
		if (i !== 0) out.push(makeAdded(NodeType.Comma, ","));
		for (const node of written[i]) out.push(node);
	}
	return out;
};

/**
 * Where an `@import`'s media query starts: past the URL, then a `layer` and a
 * `supports()` where written.
 * @param {Node[]} prelude the rule's prelude
 * @returns {number} the index of the query's first node, or -1 when it has none
 */
const importQueryStart = (prelude) => {
	// 0: the URL is next, 1: a `layer`, 2: a `supports()`, 3: the query.
	let expecting = 0;
	for (let i = 0; i < prelude.length; i++) {
		const node = prelude[i];
		if (isWhitespace(node)) continue;
		const type = T._types[node];
		const call =
			type === NodeType.Function
				? asciiLowercaseName(unescapeIdentifier(rawName(node)))
				: "";
		if (expecting === 0) {
			// Without a URL first the import is invalid, and so is its query.
			if (
				type !== NodeType.String &&
				type !== NodeType.Url &&
				call !== "url" &&
				call !== "src"
			) {
				return -1;
			}
			expecting = 1;
		} else if (
			expecting === 1 &&
			(call === "layer" || wordOf(node) === "layer")
		) {
			expecting = 2;
		} else if (expecting !== 3 && call === "supports") {
			expecting = 3;
		} else {
			return i;
		}
	}
	return -1;
};

/**
 * Where the query a `@custom-media` prelude states starts: past the name.
 * @param {Node[]} prelude the rule's prelude
 * @returns {number} the index of its first node, or -1 where it states none
 */
const statedQueryStart = (prelude) => {
	const name = prelude.findIndex((node) => !isWhitespace(node));
	if (name === -1 || customNameOf(prelude[name]) === "") return -1;
	return prelude.findIndex((node, i) => i > name && !isWhitespace(node));
};

/**
 * @param {Node[]} nodes a query's nodes
 * @param {string[]} names takes each name they ask for
 * @returns {void}
 */
const collectReferences = (nodes, names) => {
	for (const node of nodes) {
		const type = T._types[node];
		if (type !== NodeType.SimpleBlock && type !== NodeType.Function) continue;
		const name = referenceOf(node);
		if (name !== "") names.push(name);
		else collectReferences(materializeList(node), names);
	}
};

/**
 * Puts the query each `@custom-media` name stands for where a media query asks
 * for it. Loaded (`getCustomMediaPlugin` in `syntax-core.js`) by the first
 * print with `transforms.customMedia` that meets such a rule.
 */
class CustomMediaPlugin {
	/**
	 * Read what a `@custom-media` rule states.
	 * @param {Node[]} prelude the rule's prelude
	 * @returns {{ name: string, nodes: Node[] } | null} the name and its query, or null where it states none
	 */
	statement(prelude) {
		const at = statedQueryStart(prelude);
		return at === -1
			? null
			: {
					name: customNameOf(
						/** @type {Node} */ (prelude.find((node) => !isWhitespace(node)))
					),
					nodes: prelude.slice(at)
				};
	}

	/**
	 * The names a media query asks for.
	 * @param {Node[]} nodes the query's nodes
	 * @returns {string[]} the names
	 */
	references(nodes) {
		/** @type {string[]} */
		const names = [];
		collectReferences(nodes, names);
		return names;
	}

	/**
	 * Put the query each name a list of media queries asks for stands for in it.
	 * @param {Node[]} nodes the list's nodes
	 * @returns {Node[] | null} the nodes to stand for them, or null where none changes
	 */
	write(nodes) {
		return writeCustomMedia(nodes);
	}

	/**
	 * Put the query each name an at-rule's media queries ask for stands for in it.
	 * @param {Node} rule a `@media`, `@import` or `@custom-media` rule
	 * @param {string} name its name
	 * @returns {Node[] | null} the prelude to stand for its own, or null where none changes
	 */
	prelude(rule, name) {
		const nodes = materializeList(rule);
		let at = 0;
		if (name === "import") {
			at = importQueryStart(nodes);
		} else if (name === "custom-media") {
			at = this.drops(rule) ? -1 : statedQueryStart(nodes);
		}
		if (at === -1) return null;
		const query = writeCustomMedia(nodes.slice(at));
		if (query === null) return null;
		// What a query opens with may need parting from what stands before it.
		const lead = nodes.slice(0, at);
		if (!isWhitespace(query[0]) && (at === 0 || !isWhitespace(nodes[at - 1]))) {
			lead.push(makeAdded(NodeType.Whitespace, " "));
		}
		return [...lead, ...query];
	}

	/**
	 * Whether a `@custom-media` rule goes: no target reads one.
	 * @param {Node} rule the rule
	 * @returns {boolean} true when it is dropped
	 */
	drops(rule) {
		return (
			(S._targetAllows & ALLOWS_CUSTOM_MEDIA) === 0 &&
			statedQueryStart(materializeList(rule)) !== -1
		);
	}
}

module.exports = CustomMediaPlugin;
