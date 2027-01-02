/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// What the minifier's plugins ask of a selector list, read from its nodes: the
// first plugin asking loads it.

const {
	LEGACY_PSEUDO_ELEMENTS,
	NTH_PSEUDO_FUNCTIONS,
	getSelectorSupportedFrom
} = require("./data");
const {
	A,
	ANY_SUBJECT,
	ATTRIBUTE_MATCHERS,
	HAS_CHILD_LIST,
	KEPT_APART,
	LIST_KIND_KEYFRAME,
	LIST_KIND_NESTED,
	NodeType,
	S,
	T,
	VENDOR_PREFIX,
	asciiLowercaseName,
	blockTokenOf,
	delimCode,
	materializeList,
	numberEnd,
	prefixIsLive,
	printedSource,
	readsPseudo,
	splitsAttributeToken,
	startsName,
	subjectFacts
} = require("./syntax-core");
const {
	CC_ASTERISK,
	CC_EQUALS_SIGN,
	CC_FULL_STOP,
	CC_GREATER_THAN_SIGN,
	CC_HYPHEN_MINUS,
	CC_PLUS_SIGN,
	CC_TILDE,
	CC_VERTICAL_LINE,
	isDigit,
	unescapeIdentifier
} = require("./syntax-tokenizer");

/** @import { Node } from "./syntax-parser.js" */
/** @import { SelectorFacts } from "./syntax-core.js" */

const CC_AMPERSAND = 0x26;

const INTEGER_NUMBER_RE = /^[+-]?\d+$/;

// The `n` of an `An+B`, with the sign before it and what its token holds after:
// `n-1` and `2n-1` are one token each.
const NTH_STEP_RE = /^(-?)n(-\d*)?$/i;

// A vendor's pseudo-element, which an engine of that vendor may read whatever
// the data says.
const VENDOR_NAME_RE = /^-(?:webkit|moz|ms|o)-./;

// The functions whose own arguments an unknown pseudo makes invalid, as they
// forgive none.
const UNFORGIVING_FUNCTIONS = new Set([
	"has",
	"not",
	"nth-child",
	"nth-last-child"
]);

/**
 * @param {number} code a delim's character
 * @returns {boolean} whether it is a combinator
 */
const isCombinator = (code) =>
	code === CC_GREATER_THAN_SIGN || code === CC_PLUS_SIGN || code === CC_TILDE;

/**
 * @param {Node | undefined} node what stands after a pseudo's colons
 * @returns {string} the name it gives the pseudo, lowercased, or `""` for no name
 */
const pseudoName = (node) => {
	if (node === undefined) return "";
	const type = T._types[node];
	if (type === NodeType.Function) return asciiLowercaseName(A.name(node));
	return type === NodeType.Ident
		? asciiLowercaseName(/** @type {string} */ (A.value(node)))
		: "";
};

/**
 * @param {Node[]} nodes nodes
 * @returns {Node[]} them without the whitespace around them
 */
const trimmed = (nodes) => {
	let from = 0;
	let to = nodes.length;
	while (from < to && T._types[nodes[from]] === NodeType.Whitespace) from++;
	while (from < to && T._types[nodes[to - 1]] === NodeType.Whitespace) to--;
	return from === 0 && to === nodes.length ? nodes : nodes.slice(from, to);
};

/**
 * @param {Node[]} nodes a selector list's nodes
 * @returns {Node[][]} each selector's, without the whitespace around them
 */
const splitSelectors = (nodes) => {
	/** @type {Node[][]} */
	const selectors = [];
	let from = 0;
	for (let i = 0; i <= nodes.length; i++) {
		if (i !== nodes.length && T._types[nodes[i]] !== NodeType.Comma) continue;
		selectors.push(trimmed(nodes.slice(from, i)));
		from = i + 1;
	}
	return selectors;
};

/**
 * An `An+B`'s step and offset (CSS Syntax 3 §9), read from its tokens.
 * @param {Node[]} nodes the argument's nodes, without the whitespace around them
 * @returns {[number, number] | null} the two, or null for anything else
 */
const readAnPlusB = (nodes) => {
	if (nodes.length === 0) return null;
	// A `+` no whitespace follows is the sign of the `n` after it.
	const signed = delimCode(nodes[0]) === CC_PLUS_SIGN && nodes.length > 1;
	const first = nodes[signed ? 1 : 0];
	const type = T._types[first];
	const text = printedSource(first);
	let step = 1;
	/** @type {RegExpExecArray | null} */
	let found = null;
	if (type === NodeType.Ident) {
		const name = pseudoName(first);
		if (nodes.length === 1 && name === "even") return [2, 0];
		if (nodes.length === 1 && name === "odd") return [2, 1];
		found = NTH_STEP_RE.exec(name);
		if (found === null || (signed && found[1] !== "")) return null;
		if (found[1] !== "") step = -1;
	} else if (signed) {
		return null;
	} else if (type === NodeType.Number) {
		return nodes.length === 1 && INTEGER_NUMBER_RE.test(text)
			? [0, Number(text)]
			: null;
	} else if (type === NodeType.Dimension) {
		const end = numberEnd(text);
		found = NTH_STEP_RE.exec(unescapeIdentifier(text.slice(end)));
		if (
			found === null ||
			found[1] !== "" ||
			!INTEGER_NUMBER_RE.test(text.slice(0, end))
		) {
			return null;
		}
		step = Number(text.slice(0, end));
	} else {
		return null;
	}
	const rest = nodes
		.slice(signed ? 2 : 1)
		.filter((node) => T._types[node] !== NodeType.Whitespace);
	const held = found[2] === undefined ? "" : found[2];
	if (held.length > 1) return rest.length === 0 ? [step, Number(held)] : null;
	let sign = held === "-" ? -1 : 0;
	if (sign === 0) {
		if (rest.length === 0) return [step, 0];
		const code = delimCode(rest[0]);
		if (code === CC_PLUS_SIGN || code === CC_HYPHEN_MINUS) {
			sign = code === CC_PLUS_SIGN ? 1 : -1;
			rest.shift();
		}
	}
	if (rest.length !== 1 || T._types[rest[0]] !== NodeType.Number) return null;
	const offset = printedSource(rest[0]);
	// The sign stands once, before the offset or in its token.
	return INTEGER_NUMBER_RE.test(offset) &&
		isDigit(offset.charCodeAt(0)) === (sign !== 0)
		? [step, (sign || 1) * Number(offset)]
		: null;
};

/**
 * Whether a `[...]` block is an attribute selector: a name, its namespace before
 * it, and an optional matcher, value and case flag (Selectors 4 §6).
 * @param {Node} block the block
 * @param {boolean=} everywhere whether every engine has to read it, which drops the `s` flag and a namespace of no name
 * @returns {boolean} true when it is one
 */
const isAttributeBlock = (block, everywhere = false) => {
	if (blockTokenOf(block) !== "[") return false;
	let split = false;
	const held = trimmed(materializeList(block));
	const nodes = held.filter((node, i) => {
		if (T._types[node] !== NodeType.Whitespace) return true;
		// The space splits a name from its namespace, or a matcher in two.
		if (splitsAttributeToken(held, i)) split = true;
		return false;
	});
	if (split) return false;
	/** @type {(at: number) => boolean} */
	const isName = (at) =>
		at < nodes.length && T._types[nodes[at]] === NodeType.Ident;
	/** @type {(at: number) => number} */
	const code = (at) => (at < nodes.length ? delimCode(nodes[at]) : 0);
	let at = 0;
	if (code(0) === CC_VERTICAL_LINE) {
		if (everywhere) return false;
		at = 1;
	} else if (
		(isName(0) || (!everywhere && code(0) === CC_ASTERISK)) &&
		code(1) === CC_VERTICAL_LINE &&
		isName(2)
	) {
		at = 2;
	}
	if (!isName(at)) return false;
	at++;
	if (at === nodes.length) return true;
	if (ATTRIBUTE_MATCHERS.has(code(at))) at++;
	if (code(at) !== CC_EQUALS_SIGN) return false;
	at++;
	if (
		!isName(at) &&
		!(at < nodes.length && T._types[nodes[at]] === NodeType.String)
	) {
		return false;
	}
	at++;
	if (at === nodes.length) return true;
	const flag = pseudoName(nodes[at]);
	return (
		at === nodes.length - 1 &&
		isName(at) &&
		(flag === "i" || (!everywhere && flag === "s"))
	);
};

/**
 * @param {Node} node a hash
 * @returns {boolean} whether it is an id selector, which a name has to follow
 */
const isId = (node) => startsName(printedSource(node), 1);

/**
 * @param {Node[]} nodes a keyframe's selector list
 * @returns {boolean} whether every engine parses each of them
 */
const isKeyframeList = (nodes) =>
	splitSelectors(nodes).every((one) => {
		if (one.length !== 1) return false;
		if (T._types[one[0]] === NodeType.Percentage) {
			const at = /** @type {number} */ (A.value(one[0]));
			return at >= 0 && at <= 100;
		}
		if (T._types[one[0]] !== NodeType.Ident) return false;
		const word = pseudoName(one[0]);
		return word === "from" || word === "to";
	});

// WHY: a selector every engine parses is compounds of a type, universal, class,
// id or attribute selector and plain pseudos, joined by a combinator. One an
// engine cannot parse invalidates the whole list, so joining it to another loses
// both. `&` passes in a nested rule alone: an engine not reading it cannot read
// the block holding it either.
/**
 * What the joins of rules ask of a rule's selector list, answered in one pass.
 * @param {Node[]} nodes the list's nodes
 * @param {number} listKind which shape its selectors have, one of the `LIST_KIND_*` kinds
 * @returns {SelectorFacts} whether another list may join it, and the element types its subjects are
 */
const selectorFactsOf = (nodes, listKind) => {
	if (listKind === LIST_KIND_KEYFRAME) {
		return isKeyframeList(nodes) ? ANY_SUBJECT : KEPT_APART;
	}
	const count = nodes.length;
	let listable = true;
	/** @type {string[] | null} */
	let types = [];
	// The compound read: whether it is still empty, whether a pseudo-class may
	// stand in it, whether a pseudo-element ended it, and its type.
	let empty = true;
	let named = false;
	let ended = false;
	let type = "";
	for (let i = 0; i <= count; i++) {
		const node = nodes[i];
		const kind = i === count ? NodeType.Comma : T._types[node];
		if (kind === NodeType.Comma) {
			if (empty) return KEPT_APART;
			if (type === "") types = null;
			else if (types !== null) types.push(type);
			empty = true;
			named = ended = false;
			type = "";
			continue;
		}
		if (kind === NodeType.Whitespace) {
			const next = i + 1 === count ? NodeType.Comma : T._types[nodes[i + 1]];
			// Around a comma or another combinator it says nothing.
			if (
				empty ||
				next === NodeType.Comma ||
				isCombinator(delimCode(nodes[i + 1]))
			) {
				continue;
			}
		}
		const code = kind === NodeType.Delim ? delimCode(node) : 0;
		if (kind === NodeType.Whitespace || isCombinator(code)) {
			if (empty || ended) return KEPT_APART;
			empty = true;
			named = false;
			type = "";
			continue;
		}
		if (ended) return KEPT_APART;
		if (kind === NodeType.Colon) {
			if (empty) return KEPT_APART;
			const element = T._types[nodes[i + 1]] === NodeType.Colon;
			if (element) i++;
			const called = nodes[++i];
			const name = pseudoName(called);
			if (name === "") return KEPT_APART;
			ended = element || LEGACY_PSEUDO_ELEMENTS.has(name);
			if (!ended && !named) return KEPT_APART;
			let spelling = `${element ? "::" : ":"}${name}`;
			if (T._types[called] === NodeType.Function) {
				if (
					ended ||
					!NTH_PSEUDO_FUNCTIONS.has(name) ||
					readAnPlusB(trimmed(materializeList(called))) === null
				) {
					return KEPT_APART;
				}
				spelling += "(";
			}
			if (!readsPseudo(spelling)) listable = false;
			continue;
		}
		if (code === CC_AMPERSAND) {
			if (listKind !== LIST_KIND_NESTED || !empty) return KEPT_APART;
			types = null;
		} else if (kind === NodeType.Ident || code === CC_ASTERISK) {
			if (!empty) return KEPT_APART;
			if (kind === NodeType.Ident) type = pseudoName(node);
			named = true;
		} else if (
			code === CC_FULL_STOP
				? T._types[nodes[++i]] === NodeType.Ident
				: kind === NodeType.Hash
					? isId(node)
					: kind === NodeType.SimpleBlock && isAttributeBlock(node, true)
		) {
			named = true;
		} else {
			return KEPT_APART;
		}
		empty = false;
	}
	return subjectFacts(listable, types);
};

/**
 * Whether nodes hold a token no selector does at any depth: a string a newline
 * broke, or a closer no block waits for.
 * @param {Node[]} nodes the nodes
 * @returns {boolean} true when they do
 */
const holdsStrayToken = (nodes) => {
	for (const node of nodes) {
		const type = T._types[node];
		if (
			type === NodeType.BadString ||
			type === NodeType.RightParenthesis ||
			type === NodeType.RightSquareBracket ||
			type === NodeType.RightCurlyBracket ||
			(HAS_CHILD_LIST[type] === 1 && holdsStrayToken(materializeList(node)))
		) {
			return true;
		}
	}
	return false;
};

/**
 * Whether one selector is invalid, which makes its whole list so. What a
 * function holds is not read, as a forgiving one drops its own.
 * @param {Node[]} nodes the selector's nodes, without the whitespace around them
 * @returns {boolean} true when it is
 */
const isInvalidSelector = (nodes) => {
	const count = nodes.length;
	// Whether the compound read is still empty, and whether a combinator wants one.
	let empty = true;
	let wanted = true;
	for (let i = 0; i < count; i++) {
		const node = nodes[i];
		const type = T._types[node];
		const code = type === NodeType.Delim ? delimCode(node) : 0;
		if (type === NodeType.Whitespace) {
			empty = true;
			continue;
		}
		if (isCombinator(code)) {
			// The first one starts a selector relative to the rule around it.
			if (wanted && i !== 0) return true;
			empty = wanted = true;
			continue;
		}
		if (
			type === NodeType.Ident ||
			code === CC_ASTERISK ||
			code === CC_VERTICAL_LINE
		) {
			if (!empty) return true;
			// `a|b`, `*|b` and `|b`.
			const bar =
				code === CC_VERTICAL_LINE
					? i
					: delimCode(nodes[i + 1] || 0) === CC_VERTICAL_LINE
						? i + 1
						: -1;
			if (bar !== -1) {
				i = bar + 1;
				if (
					i === count ||
					(T._types[nodes[i]] !== NodeType.Ident &&
						delimCode(nodes[i]) !== CC_ASTERISK)
				) {
					return true;
				}
			}
		} else if (type === NodeType.Percentage) {
			// A keyframe's.
			if (!empty) return true;
		} else if (type === NodeType.Colon) {
			if (T._types[nodes[i + 1]] === NodeType.Colon) i++;
			if (pseudoName(nodes[++i]) === "") return true;
		} else if (code === CC_FULL_STOP) {
			if (T._types[nodes[++i]] !== NodeType.Ident) return true;
		} else if (
			code !== CC_AMPERSAND &&
			!(type === NodeType.Hash && isId(node)) &&
			!(type === NodeType.SimpleBlock && isAttributeBlock(node))
		) {
			return true;
		}
		empty = wanted = false;
	}
	return wanted;
};

/**
 * Whether a selector list holds a selector that makes it invalid.
 * @param {Node[]} nodes the list's nodes
 * @returns {boolean} true when it does
 */
const holdsInvalidSelector = (nodes) =>
	holdsStrayToken(nodes) || splitSelectors(nodes).some(isInvalidSelector);

/**
 * Whether a test holds for a pseudo a selector list names, outside its functions.
 * @param {Node[]} nodes the list's nodes
 * @param {(name: string, element: boolean, node: Node | undefined) => boolean} test the test, given the pseudo's lowercased name, whether two colons stand before it, and its node
 * @returns {boolean} true when it holds for one
 */
const somePseudo = (nodes, test) => {
	for (let i = 0; i < nodes.length; i++) {
		if (T._types[nodes[i]] !== NodeType.Colon) continue;
		const element = T._types[nodes[i + 1]] === NodeType.Colon;
		if (element) i++;
		const node = nodes[++i];
		if (test(pseudoName(node), element, node)) return true;
	}
	return false;
};

/**
 * Whether a selector can only be read through a vendor pseudo whose engine the
 * selection has left behind.
 * @param {Node[]} nodes the selector's nodes
 * @returns {boolean} true when no target can read it
 */
const needsGoneEngine = (nodes) =>
	somePseudo(nodes, (name, element, node) => {
		const prefix = VENDOR_PREFIX.exec(name);
		if (prefix !== null && !prefixIsLive(prefix[1])) return true;
		if (node === undefined || T._types[node] !== NodeType.Function) {
			return false;
		}
		const held = materializeList(node);
		// A forgiving list keeps every argument it can parse, so it matches
		// nothing only where all of them are dead.
		return name === "is" || name === "where"
			? splitSelectors(held).every(needsGoneEngine)
			: needsGoneEngine(held);
	});

/**
 * Whether a selector list names a pseudo the data knows no engine to parse,
 * outside a forgiving selector list.
 * @param {Node[]} nodes the list's nodes
 * @param {boolean=} held whether a function holds it, where no pseudo-element may stand
 * @returns {boolean} true when it does
 */
const namesUnknownPseudo = (nodes, held = false) =>
	somePseudo(nodes, (name, element, node) => {
		const legacy = LEGACY_PSEUDO_ELEMENTS.has(name);
		if (held && (element || legacy)) return true;
		const called =
			node !== undefined && T._types[node] === NodeType.Function ? "(" : "";
		const table = getSelectorSupportedFrom();
		if (
			!table.has(`${element ? "::" : ":"}${name}${called}`) &&
			!(legacy && table.has(`::${name}${called}`)) &&
			!(element && VENDOR_NAME_RE.test(name))
		) {
			return true;
		}
		return (
			called !== "" &&
			!element &&
			UNFORGIVING_FUNCTIONS.has(name) &&
			namesUnknownPseudo(materializeList(/** @type {Node} */ (node)), true)
		);
	});

/**
 * Whether each selector a pseudo-class holds is one class, attribute or plain
 * pseudo-class: the weight a vendor's `:-webkit-any()` or `:-moz-any()` has,
 * whatever it holds.
 * @param {Node} node the pseudo-class's function
 * @returns {boolean} true when it is
 */
const holdsOneClassEach = (node) =>
	splitSelectors(materializeList(node)).every((one) => {
		if (one.length === 1) {
			return (
				T._types[one[0]] === NodeType.SimpleBlock &&
				blockTokenOf(one[0]) === "["
			);
		}
		return (
			one.length === 2 &&
			T._types[one[1]] === NodeType.Ident &&
			(delimCode(one[0]) === CC_FULL_STOP ||
				T._types[one[0]] === NodeType.Colon)
		);
	});

/**
 * A style rule's prelude where it was read as text alone, with no nodes.
 * @param {Node} node a rule
 * @returns {{ selectors: string | string[], facts: SelectorFacts } | undefined} what its selectors print as, and what the parse read of them
 */
const plainPreludeOf = (node) =>
	S._readsPlainPreludes &&
	T._types[node] === NodeType.QualifiedRule &&
	T._aux0[node] !== 0
		? S._plainPreludes[T._aux0[node] - 1]
		: undefined;

module.exports.holdsInvalidSelector = holdsInvalidSelector;
module.exports.holdsOneClassEach = holdsOneClassEach;
module.exports.isAttributeBlock = isAttributeBlock;
module.exports.namesUnknownPseudo = namesUnknownPseudo;
module.exports.needsGoneEngine = needsGoneEngine;
module.exports.plainPreludeOf = plainPreludeOf;
module.exports.pseudoName = pseudoName;
module.exports.readAnPlusB = readAnPlusB;
module.exports.selectorFactsOf = selectorFactsOf;
module.exports.somePseudo = somePseudo;
