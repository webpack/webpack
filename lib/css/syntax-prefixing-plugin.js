/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CssPath, Node, PrintContext, PrintVisitor, PrintVisitorMap } from "./syntax-parser.js" */
/** @import { PrefixScope } from "./syntax-core.js" */
/** @import LoweringPlugin from "./syntax-lowering-plugin.js" */

/**
 * One selector of a rule's prelude: the tokens it spans, and the sole prefixable
 * pseudo in it - `-1` where it has none, `-2` where it has more than one, which
 * leaves the whole rule alone.
 * @typedef {object} PrefixableSelector
 * @property {number} start its first prelude token
 * @property {number} end one past its last
 * @property {number} at the prefixable pseudo's token, or -1 / -2
 */

const {
	LEGACY_BOX_DISPLAYS,
	PREFIXED_AT_RULES,
	PREFIXED_SELECTORS,
	getPrefixedProperties,
	getPrefixedValues
} = require("./data");
const {
	NODE_TYPE_AT_RULE,
	NODE_TYPE_DECLARATION,
	NODE_TYPE_QUALIFIED_RULE,
	OWN_PRELUDE,
	S,
	SEP,
	TRIM_COMBINATORS,
	VENDOR_PREFIX,
	atKeyword,
	canonicalSelectorList,
	composeBlockBody,
	declarationsOf,
	holdBySignature,
	holdsInvalidSelector,
	isImportant,
	join,
	laterWriteWins,
	nameShapeSlot,
	neededPrefixes,
	prefixRemovable,
	prefixScope,
	prefixedDeclaration,
	prefixedPropertyName,
	prefixedPropertyRemovable,
	prefixedValueKeyword,
	printedProperty,
	printedValue,
	printedValueEnd,
	rawName,
	rulesOf,
	setBodySpelling,
	spendExpansion,
	splitSelectorList,
	toLowerCaseIfNeeded,
	withPrintVisitors
} = require("./syntax-core");
const { CC_HYPHEN_MINUS } = require("./syntax-tokenizer");

// WHY: the shape of every name some engine spells its own way - one bit per
// length, under the pair of letters it starts with. A declaration whose first
// two letters and length are not among those can be neither prefixed nor
// value-spelled, so its name is never read, which covers most of them,
// `content`, `opacity` and `margin-left` among the commonest. 676 slots, filled
// the first time a parse prefixes for a target and kept after.
/** @type {Int32Array | null} */
let prefixableNameShapes = null;

/**
 * @returns {Int32Array} the lengths, by the two letters a name starts with
 */
const prefixableNames = () => {
	if (prefixableNameShapes === null) {
		const shapes = new Int32Array(26 * 26);
		for (const table of [getPrefixedProperties(), getPrefixedValues()]) {
			for (const name of table.keys()) {
				// Every name here opens on two letters and is shorter than 31 (a
				// test pins both), so it has a slot and a bit of its own.
				const slot = nameShapeSlot(name.charCodeAt(0), name.charCodeAt(1));
				shapes[slot] |= 1 << name.length;
			}
		}
		prefixableNameShapes = shapes;
	}
	return prefixableNameShapes;
};

/**
 * Whether a printed declaration's name is worth reading - one some engine
 * spells its own way, or a spelling itself.
 * @param {string} text the declaration's printed text
 * @param {number} colon where its `:` sits
 * @returns {boolean} true when the name may take part in prefixing
 */
const mayPrefixDeclaration = (text, colon) => {
	// A spelling to drop leads with `-`; a custom property leads with `--` and is
	// neither prefixed nor spelled.
	if (text.charCodeAt(0) === CC_HYPHEN_MINUS) {
		return text.charCodeAt(1) !== CC_HYPHEN_MINUS;
	}
	const slot = nameShapeSlot(text.charCodeAt(0), text.charCodeAt(1));
	if (slot === -1) return false;
	const lengths = prefixableNames();
	return ((lengths[slot] >>> (colon < 0 || colon > 31 ? 31 : colon)) & 1) !== 0;
};

// The shape of every name whose declaration the selection may write a prefixed
// copy of, kept until the selection changes.
/** @type {Int32Array | null} */
let neededNameShapes = null;
/** @type {(number[] | undefined)[] | null} */
let neededNamesFor = null;

/**
 * @returns {Int32Array} the lengths, by the two letters a name starts with
 */
const neededNames = () => {
	const selected = S._prefixBrowsers;
	if (neededNameShapes === null || neededNamesFor !== selected) {
		const shapes = new Int32Array(26 * 26);
		/**
		 * @param {string} name a property a target needs a prefixed copy of
		 * @returns {void}
		 */
		const add = (name) => {
			shapes[nameShapeSlot(name.charCodeAt(0), name.charCodeAt(1))] |=
				1 << name.length;
		};
		const properties = getPrefixedProperties();
		for (const name of properties.keys()) {
			if (neededPrefixes(properties, name) !== null) add(name);
		}
		for (const [name, values] of getPrefixedValues()) {
			for (const value of values.keys()) {
				if (neededPrefixes(values, value) !== null) add(name);
			}
		}
		neededNameShapes = shapes;
		neededNamesFor = selected;
	}
	return neededNameShapes;
};

/**
 * Whether a block may gain a prefixed copy or lose a prefixed declaration: it
 * writes a vendor spelling, or a name or value a target still reads prefixed.
 * @param {CssPath} path the walk's accessors
 * @param {Node[]} items the block's declarations and rules
 * @param {string[]} texts each item's printed text
 * @returns {boolean} false when no declaration of it takes part in prefixing
 */
const mayPrefixBlock = (path, items, texts) => {
	const shapes = neededNames();
	for (let i = 0; i < texts.length; i++) {
		const text = texts[i];
		const first = text.charCodeAt(0);
		if (first === CC_HYPHEN_MINUS) {
			if (text.charCodeAt(1) !== CC_HYPHEN_MINUS) return true;
			continue;
		}
		const slot = nameShapeSlot(first, text.charCodeAt(1));
		if (slot === -1 || path.type(items[i]) !== NODE_TYPE_DECLARATION) continue;
		const colon = text.indexOf(":");
		// Every vendor spelling of a value leads with `-`, as a negative number does.
		if (
			text.charCodeAt(colon + 1) !== CC_HYPHEN_MINUS &&
			((shapes[slot] >>> (colon < 0 || colon > 31 ? 31 : colon)) & 1) === 0
		) {
			continue;
		}
		const property = printedProperty(text, colon);
		if (neededPrefixes(getPrefixedProperties(), property) !== null) return true;
		const values = getPrefixedValues().get(property);
		if (values === undefined) continue;
		const value = printedValue(text, colon);
		if (
			value.charCodeAt(0) === CC_HYPHEN_MINUS ||
			neededPrefixes(values, value) !== null
		) {
			return true;
		}
	}
	return false;
};

/**
 * Note that a piece was taken back, where a top-level prefixed rule went out as it.
 * @param {number} piece the piece taken back
 * @returns {void}
 */
const noteRetractedPiece = (piece) => {
	if (S._prefixPieces === null) return;
	const taken = S._prefixPieces.get(piece);
	if (taken !== undefined) taken.text = "";
};

/**
 * The base an at-rule's vendor spelling belongs to. Every at-rule spelling is
 * its base with a prefix on it, so the prefix comes off again.
 * @param {string} name a prefixed at-rule name, lowercased
 * @returns {string} the unprefixed name
 */
const unprefixedAtRule = (name) =>
	name.slice(
		/** @type {RegExpExecArray} */ (VENDOR_PREFIX.exec(name))[1].length
	);

/**
 * Drop the prefixed rule this one is the unprefixed twin of. The pair is usually
 * adjacent - every stylesheet writes the prefixed spelling first - but nothing
 * in between matters: a piece stays retractable until the stylesheet ends, and a
 * nested rule until its parent assembles its body.
 * @param {PrefixScope} scope the block's running sibling state
 * @param {string} signature the unprefixed rule's sibling signature
 * @returns {void}
 */
const dropPrefixTwin = (scope, signature) => {
	// Both ways it is held, never one: a rule written out leaves `pending` as its
	// piece is noted, so one signature's twins are split across the two.
	const retractable = scope.retractable;
	if (retractable !== null) {
		const pieces = retractable.get(signature);
		if (pieces !== undefined) {
			for (const at of pieces) {
				/** @type {PrintContext} */ (S._stream.writer).retract(at);
				noteRetractedPiece(at);
			}
			retractable.delete(signature);
		}
	}
	const covering = scope.covering;
	if (covering !== null) {
		for (let i = covering.length - 1; i >= 0; i--) {
			const one = covering[i];
			if (!one.missing.delete(signature) || one.missing.size !== 0) continue;
			covering.splice(i, 1);
			if (one.piece !== -1) {
				/** @type {PrintContext} */ (S._stream.writer).retract(one.piece);
				noteRetractedPiece(one.piece);
			} else {
				// Held as a node until a streamed parent gives it a piece, so one
				// with no piece has its node.
				if (scope.dead === null) scope.dead = new Set();
				scope.dead.add(/** @type {Node} */ (one.node));
			}
		}
	}
	const pending = scope.pending;
	if (pending === null) return;
	const nodes = pending.get(signature);
	if (nodes === undefined) return;
	pending.delete(signature);
	if (scope.dead === null) scope.dead = new Set();
	for (const node of nodes) scope.dead.add(node);
};

/**
 * Remember a prefixed rule an unprefixed twin later in its block would make dead
 * weight, both ways it can be dropped: as the rule just printed, which whoever
 * writes it out takes as a piece of its own, and - for a nested one - as the
 * node its parent skips while assembling its body, for the parents that do.
 * @param {PrefixScope} scope the block's running sibling state
 * @param {string} signature the rule's sibling signature
 * @param {boolean} top whether the rule is the stylesheet's own
 * @param {Set<string> | null} missing the per-selector signatures a list is still
 * short of, or null where one twin of the whole rule is what it waits for
 * @returns {void}
 */
const holdPrefixTwin = (scope, signature, top, missing) => {
	S._prefixDropCandidate = { node: S._walkNode, signature, missing };
	if (top) return;
	if (missing !== null) {
		if (scope.covering === null) scope.covering = [];
		scope.covering.push({ missing, piece: -1, node: S._walkNode });
		return;
	}
	if (scope.pending === null) scope.pending = new Map();
	holdBySignature(scope.pending, signature, S._walkNode);
};

// What a print reports where a rule's prefixed copies, each holding the copies
// of the rules in it, would outgrow the bound `spendExpansion` keeps.
const PREFIX_COPIES_LEFT_OUT =
	"CSS minification: writing every vendor-prefixed copy would grow the stylesheet past its size bound, so some are not written";

/**
 * An at-rule (`@keyframes`), prefixed against the target: a prefixed copy is
 * prepended for each prefix a target still needs, and a prefixed rule no target
 * needs is dropped once its unprefixed twin has been seen. The `@name`'s prefix
 * is stripped for the sibling signature, so `@-webkit-keyframes x` and
 * `@keyframes x` pair up. Siblings are the rules of the block it sits in.
 * @param {CssPath} path the accessor on the at-rule
 * @param {string} ruleText the rule's own serialized text
 * @param {string} prelude the rule's serialized prelude (`@name ...`)
 * @param {string} keyword the `@name` as the prelude prints it
 * @param {PrefixScope} scope the block's running sibling state
 * @param {boolean} top whether the rule is the stylesheet's own, which is the only
 * one whose text is still a piece a twin can take back
 * @returns {string} the rule text, with prefixed copies added or itself dropped
 */
const prefixAtRule = (path, ruleText, prelude, keyword, scope, top) => {
	const seen = scope.seen;
	// The name is read from the source, but cut from the printed text, where a
	// rewritten escape can make it shorter than it was written.
	const name = atKeyword(rawName(path.node));
	const prefixed = VENDOR_PREFIX.test(name);
	const base = prefixed ? unprefixedAtRule(name) : name;
	if (!PREFIXED_AT_RULES.has(base)) return ruleText;
	// This rule's cross-prefix identity: the prelude with the `@name` folded to its
	// unprefixed, lowercased spelling, so a cased `@Keyframes` and a prefixed
	// `@-webkit-keyframes` share it (at-rule names are case-insensitive).
	const signature = `@${base}${prelude.slice(keyword.length)}`;
	if (prefixed) {
		const removable = prefixRemovable(PREFIXED_AT_RULES, base, name);
		if (seen.has(signature) && removable) return "";
		seen.add(`${signature}\0${name}`);
		// Its twin may still be a later rule, which is where it is dropped.
		if (removable) holdPrefixTwin(scope, signature, top, null);
		return ruleText;
	}
	seen.add(signature);
	dropPrefixTwin(scope, signature);
	const needed = neededPrefixes(PREFIXED_AT_RULES, base);
	if (needed === null) return ruleText;
	let out = "";
	for (const spelling of needed) {
		// Skip only a spelling the source already carries, marked when the prefixed
		// at-rule is met. A copy is still added per unprefixed rule of this
		// signature, so a later `@keyframes` keeps its prefixed twin winning.
		if (seen.has(`${signature}\0${spelling}`)) continue;
		const copy = `@${spelling}${ruleText.slice(keyword.length)}`;
		if (!spendExpansion(copy.length, PREFIX_COPIES_LEFT_OUT)) break;
		out += copy;
	}
	return out + ruleText;
};

// The prefixed spelling of a prefixable selector back to `[base, prefix]`, built
// once from the forward table so a prefixed selector is recognized for removal.
// BCD's prefix concatenates onto the base, so the spelling is exact.
/** @type {Map<string, [string, string]> | null} */
let prefixedSelectorNames = null;
/**
 * @param {string} name a selector's pseudo name
 * @returns {[string, string] | undefined} its `[base, prefix]` when prefixed
 */
const prefixedSelectorName = (name) => {
	if (prefixedSelectorNames === null) {
		prefixedSelectorNames = new Map();
		for (const [base, spellings] of PREFIXED_SELECTORS) {
			for (const [spelling] of spellings) {
				prefixedSelectorNames.set(spelling, [base, spelling]);
			}
		}
	}
	return prefixedSelectorNames.get(name);
};

// A selector prelude part split at its `(`: a functional pseudo prints as one
// token (`dir(rtl)`), so its name is matched and rewritten apart from the
// argument that carries over unchanged. A bare pseudo has no `(`.
/**
 * @param {string} part a printed prelude token
 * @returns {string} its name, without any `(argument)`
 */
const selectorPartName = (part) => {
	const paren = part.indexOf("(");
	return paren === -1 ? part : part.slice(0, paren);
};

/**
 * Whether a prelude token is a pseudo some engine spells with a prefix. It must
 * sit right after a `:` for the caller to ask, so a class of the same spelling is
 * not mistaken for it; the name matches ASCII case-insensitively, as property and
 * at-rule names do.
 * @param {string} part a printed prelude token
 * @returns {boolean} true when the table knows it, prefixed or not
 */
const prefixablePseudo = (part) => {
	const name = toLowerCaseIfNeeded(selectorPartName(part));
	return (
		PREFIXED_SELECTORS.has(name) || prefixedSelectorName(name) !== undefined
	);
};

/**
 * Split a prelude into its selectors, marking the prefixable pseudo in each.
 * @param {string[]} parts the printed prelude tokens
 * @returns {PrefixableSelector[] | null} the selectors, or null when none carries one
 */
const prefixableSelectors = (parts) => {
	// Nothing is built for a prelude that carries no prefixable pseudo, which is
	// nearly every one: the scan below only reads the tokens after a `:`.
	let any = false;
	for (let i = 1; i < parts.length; i++) {
		if (parts[i - 1] === ":" && prefixablePseudo(parts[i])) {
			any = true;
			break;
		}
	}
	if (!any) return null;
	/** @type {PrefixableSelector[]} */
	const selectors = [];
	let start = 0;
	let at = -1;
	for (let i = 0; i <= parts.length; i++) {
		if (i === parts.length || parts[i] === ",") {
			// Whitespace around the comma says nothing, and would print back as a
			// space inside a rewritten list.
			let from = start;
			let to = i;
			while (from < to && parts[from] === SEP) from++;
			while (to > from && parts[to - 1] === SEP) to--;
			selectors.push({ start: from, end: to, at });
			start = i + 1;
			at = -1;
			continue;
		}
		if (i !== 0 && parts[i - 1] === ":" && prefixablePseudo(parts[i])) {
			at = at === -1 ? i : -2;
		}
	}
	return selectors;
};

/**
 * A qualified rule prefixed against the target, for each selector of its list
 * that is a prefixable pseudo (`::placeholder`): a copy carrying the pseudo's
 * engine spelling is prepended for each prefix a target needs, and a
 * prefixed-only rule no target needs is dropped once its unprefixed twin has
 * been seen. A copy holds only the selectors that need that one prefix - an
 * engine drops a whole list over one selector it cannot parse, so a copy must
 * never mix spellings. The author's colons carry over.
 * @param {string} ruleText the rule's own serialized text
 * @param {string[]} parts the printed prelude tokens
 * @param {string} block the block each copy writes, `{` and the space before it included
 * @param {PrefixScope} scope the block's running sibling state
 * @param {boolean} top whether the rule is the stylesheet's own, which is the only
 * one whose text is still a piece a twin can take back
 * @returns {string} the rule text, with prefixed copies added or itself dropped
 */
const prefixQualifiedRule = (ruleText, parts, block, scope, top) => {
	S._prefixCopyPreludes = [];
	const seen = scope.seen;
	const selectors = prefixableSelectors(parts);
	if (selectors === null) return ruleText;
	// A copy of a list an engine drops would apply what the author's rule never
	// did, as the copy leaves out the selector that makes the list invalid.
	if (holdsInvalidSelector(join(parts, false, TRIM_COMBINATORS))) {
		return ruleText;
	}
	// A functional pseudo (`dir(rtl)`) keeps its argument; only the name is
	// matched and swapped, and the argument is part of the sibling signature so
	// `:dir(rtl)` and `:dir(ltr)` stay distinct.
	/** @type {string[]} */
	const bases = [];
	/** @type {string[]} */
	const args = [];
	/** @type {(string | undefined)[]} */
	const carried = [];
	/** @type {string | undefined} */
	let listPrefix;
	for (const selector of selectors) {
		const at = selector.at;
		if (at === -2) return ruleText;
		if (at === -1) {
			bases.push("");
			args.push("");
			carried.push(undefined);
			continue;
		}
		const raw = parts[at];
		const nameOnly = toLowerCaseIfNeeded(selectorPartName(raw));
		const found = prefixedSelectorName(nameOnly);
		// One spelling for the whole list: a list mixing a vendor-spelled pseudo
		// with a plainly spelled one, or with a second spelling, is neither this
		// rule's twin nor a copy of it.
		if (found !== undefined) {
			if (listPrefix !== undefined && listPrefix !== found[1]) return ruleText;
			listPrefix = found[1];
		}
		bases.push(found === undefined ? nameOnly : found[0]);
		args.push(raw.slice(selectorPartName(raw).length));
		carried.push(found === undefined ? undefined : found[1]);
	}
	/**
	 * @param {(index: number) => string | null} spell each selector's pseudo, or null to leave it out
	 * @returns {string} the prelude those selectors print as
	 */
	const preludeOf = (spell) => {
		/** @type {string[]} */
		const out = [];
		for (let i = 0; i < selectors.length; i++) {
			const name = spell(i);
			if (name === null) continue;
			if (out.length !== 0) out.push(",");
			const { start, end, at } = selectors[i];
			for (let j = start; j < end; j++) out.push(j === at ? name : parts[j]);
		}
		return join(out, false, TRIM_COMBINATORS);
	};
	// This rule's cross-prefix identity: every prefixable pseudo folded to its
	// unprefixed spelling, so a prefixed list and its twin pair up - in sorted
	// order, since a list is a set and the printer writes either one ordered.
	/** @type {string[]} */
	const unprefixed = [];
	for (let i = 0; i < selectors.length; i++) {
		unprefixed.push(
			preludeOf((j) =>
				j !== i ? null : selectors[i].at === -1 ? "" : bases[i] + args[i]
			)
		);
	}
	const signature = `s${unprefixed.sort().join(",")}`;
	// The same identity per selector, so the rules writing them cover the list
	// between them. Only where every selector is one a prefix can be dropped from.
	/** @type {string[] | null} */
	let apart = null;
	if (selectors.length > 1 && selectors.every((one) => one.at !== -1)) {
		apart = [];
		for (let i = 0; i < selectors.length; i++) {
			apart.push(`s${preludeOf((j) => (j === i ? bases[i] + args[i] : null))}`);
		}
	}
	if (listPrefix !== undefined) {
		// Every pseudo of the list carries that spelling, and each is dead weight on
		// its own.
		const removable = bases.every(
			(base, i) =>
				selectors[i].at === -1 ||
				prefixRemovable(PREFIXED_SELECTORS, base, listPrefix)
		);
		// Covered when every selector is: a list of twins says the same as one twin
		// of the list, and the rules writing them need not be one rule.
		const missing =
			apart === null ? null : new Set(apart.filter((one) => !seen.has(one)));
		const covered = missing === null ? seen.has(signature) : missing.size === 0;
		if (covered && removable) return "";
		seen.add(`${signature}\0${listPrefix}`);
		// Its twin may still be a later rule, which is where it is dropped.
		if (removable) holdPrefixTwin(scope, signature, top, missing);
		return ruleText;
	}
	seen.add(signature);
	dropPrefixTwin(scope, signature);
	// Each selector on its own as well: this rule writes every one of them, so a
	// prefixed list waiting on any is that much nearer covered.
	if (apart !== null) {
		for (const one of apart) {
			seen.add(one);
			dropPrefixTwin(scope, one);
		}
	}
	/** @type {(Set<string> | null)[]} */
	// WHY: one copy per spelling, never per engine. An engine not knowing one of a
	// list's selectors drops the list whole, and two names of one engine arrived in
	// different versions - `::-webkit-input-placeholder` in Chrome 6 and
	// `:-webkit-full-screen` in 15, so a list of both is nothing to Chrome 6
	// through 14. Selectors taking the same spelling take the same versions with
	// it, so those do share a copy.
	/** @type {(Set<string> | null)[]} */
	const needed = [];
	/** @type {Set<string> | null} */
	let spellings = null;
	for (let i = 0; i < selectors.length; i++) {
		const one =
			selectors[i].at === -1
				? null
				: neededPrefixes(PREFIXED_SELECTORS, bases[i]);
		needed.push(one);
		if (one === null) continue;
		if (spellings === null) spellings = new Set();
		for (const spelling of one) spellings.add(spelling);
	}
	if (spellings === null) return ruleText;
	let out = "";
	for (const spelling of spellings) {
		// Skip only a spelling the source already carries, marked above when the
		// vendor-spelled rule is met. A copy is still added per unprefixed rule of
		// this signature, so a later one keeps its prefixed twin winning.
		if (seen.has(`${signature}\0${spelling}`)) continue;
		// Ordered as the rule it copies prints, and as it prints read back.
		const list = canonicalSelectorList(
			preludeOf((i) => {
				const one = needed[i];
				return one === null ||
					!one.has(spelling) ||
					!vendorArgumentsKeepSpecificity(spelling, args[i])
					? null
					: spelling + args[i];
			})
		);
		// Every selector of it was left out: there is nothing to copy.
		if (list.length === 0) continue;
		// The copy names fewer selectors than the list where some take no such
		// spelling, and the source may carry that copy as its own rule.
		/** @type {string[]} */
		const copied = [];
		for (let i = 0; i < selectors.length; i++) {
			const one = needed[i];
			if (one === null || !one.has(spelling)) continue;
			copied.push(preludeOf((j) => (j === i ? bases[i] + args[i] : null)));
		}
		if (seen.has(`s${copied.sort().join(",")}\0${spelling}`)) continue;
		if (!spendExpansion(list.length + block.length, PREFIX_COPIES_LEFT_OUT)) {
			break;
		}
		S._prefixCopyPreludes.push(list);
		out += list + block;
	}
	return out + ruleText;
};

// One class, attribute or plain pseudo-class: the specificity a vendor
// `:-webkit-any()` or `:-moz-any()` counts itself as, whatever it holds.
const ONE_CLASS_SELECTOR_RE =
	/^(?:\.(?:[-\w\u0080-\uFFFF]|\\.)+|\[[^\]]*\]|:[-\w\u0080-\uFFFF]+)$/;

/**
 * Whether a vendor spelling of a functional pseudo-class matches as specifically
 * as the standard one: `:is()` takes its most specific argument's weight, and
 * its vendor `-any()` forms one pseudo-class's, so each argument has to be that.
 * @param {string} spelling the vendor spelling the copy writes
 * @param {string} args the pseudo-class's arguments, parentheses included, or ""
 * @returns {boolean} true when the copy cascades as the rule it copies
 */
const vendorArgumentsKeepSpecificity = (spelling, args) => {
	if (args.length === 0 || !spelling.endsWith("-any")) return true;
	for (const one of splitSelectorList(args.slice(1, -1))) {
		if (!ONE_CLASS_SELECTOR_RE.test(one.trim())) return false;
	}
	return true;
};

/**
 * Give a beautified rule's block its body with the prefixed copies its targets
 * need and without the prefixed declarations none of them reads.
 * @param {CssPath} path the accessor positioned on the rule
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const prefixBlockBody = (path, writer) => {
	const node = path.node;
	const decls = declarationsOf(node);
	if (decls === null) return;
	setBodySpelling(
		node,
		composeBlockBody(path, decls, rulesOf(node), writer, false, "\n", node)
	);
};

/** @type {[number, PrintVisitor][]} */
const OWN_ENTERS = [];
/** @type {[number, PrintVisitor][]} */
const OWN_EXITS = [
	[NODE_TYPE_AT_RULE, prefixBlockBody],
	[NODE_TYPE_QUALIFIED_RULE, prefixBlockBody]
];

/** @type {WeakMap<PrintVisitorMap, PrintVisitorMap>} */
const visitorMaps = new WeakMap();

/**
 * @typedef {object} PrefixDecisions
 * @property {Set<number> | null} dropped the prefixed declarations that go
 * @property {Map<number, string> | null} added the prefixed copies before a declaration
 */

/**
 * Writes the vendor prefixes a print's target browsers still need, and drops
 * the ones none of them does. The parser loads it for a minifying print with a
 * browser selection and `vendorPrefixes` on; the printer reaches it through
 * `SyntaxParser#_prefixing`.
 */
class PrefixingPlugin {
	/**
	 * A beautifying print's visitors with this plugin's after them; a minifying
	 * print's compression composes each block itself.
	 * @param {PrintVisitorMap} visitors the print's visitors
	 * @returns {PrintVisitorMap} them, this plugin's added
	 */
	withVisitors(visitors) {
		return withPrintVisitors(visitorMaps, visitors, OWN_ENTERS, OWN_EXITS);
	}

	/**
	 * Decide, for one block, which vendor-prefixed declarations go and which
	 * prefixed copies a declaration gets, each by the block's item index.
	 * @param {CssPath} path the walk's accessors
	 * @param {Node[]} items the block's declarations and rules, in source order
	 * @param {string[]} texts each item's printed text
	 * @param {string} nl what prefixes each item: nothing minifying, a line break beautifying
	 * @returns {PrefixDecisions | null} the decisions, or null where nothing changes
	 */
	declarations(path, items, texts, nl) {
		if (!mayPrefixBlock(path, items, texts)) return null;
		/** @type {Set<number> | null} */
		let droppedPrefix = null;
		/** @type {Map<number, string> | null} */
		let addedPrefix = null;
		// One pass reads each declaration's property, and only a block writing
		// a property some engine spells with a prefix - few do - is walked
		// again to decide what to add or drop.
		/** @type {string[] | null} */
		let properties = null;
		// The value only where its property has vendor spellings for one, which
		// is what keeps the read off every other declaration.
		/** @type {string[] | null} */
		let values = null;
		let prefixable = false;
		for (let i = 0; i < items.length; i++) {
			const text = texts[i];
			if (path.type(items[i]) !== NODE_TYPE_DECLARATION || text.length === 0) {
				continue;
			}
			// The name is read only where its shape says it could matter, which
			// is what keeps this off the declarations - almost all of them - that
			// no engine ever spelled another way.
			const colon = text.indexOf(":");
			if (!mayPrefixDeclaration(text, colon)) continue;
			if (properties === null || values === null) {
				// One no pass below reads is left as `""`. Pushed, as V8 gives what
				// `map` returns one of two kinds and every use below reads the kind.
				properties = [];
				values = [];
				for (let k = 0; k < texts.length; k++) {
					properties.push("");
					values.push("");
				}
			}
			const property = printedProperty(text, colon);
			properties[i] = property;
			const valueTable = getPrefixedValues().get(property);
			if (valueTable !== undefined) values[i] = printedValue(text, colon);
			if (
				valueTable !== undefined ||
				getPrefixedProperties().has(property) ||
				(property.charCodeAt(0) === CC_HYPHEN_MINUS &&
					VENDOR_PREFIX.test(property))
			) {
				prefixable = true;
			}
		}
		if (prefixable && properties !== null && values !== null) {
			/** @type {Set<string>} */
			const present = new Set();
			// Where each value was last written, plain and important, so a vendor
			// spelling is dropped only for a twin that wins the cascade over it.
			/** @type {Map<string, number>} */
			const plainAt = new Map();
			/** @type {Map<string, number>} */
			const importantAt = new Map();
			for (let i = 0; i < properties.length; i++) {
				if (properties[i].length === 0) continue;
				present.add(properties[i]);
				(isImportant(items[i]) ? importantAt : plainAt).set(properties[i], i);
				// A value is only ever asked for against its own property, so the
				// two share one set.
				if (values[i].length !== 0) {
					const key = `${properties[i]}\0${values[i]}`;
					present.add(key);
					(isImportant(items[i]) ? importantAt : plainAt).set(key, i);
				}
			}
			for (let i = 0; i < properties.length; i++) {
				const property = properties[i];
				if (property.length === 0) continue;
				let add = "";
				const value = values[i];
				if (value.length !== 0) {
					const valueTable = /** @type {Map<string, [string, number][]>} */ (
						getPrefixedValues().get(property)
					);
					const keyword = prefixedValueKeyword(valueTable, value);
					if (keyword !== undefined) {
						// A vendor-spelled value is dead where its keyword wins: an alias
						// means that keyword wherever it parses, so importance decides, but
						// a 2009 box lays out apart, so the keyword must come later too.
						const twin = `${property}\0${keyword}`;
						const legacyBox = LEGACY_BOX_DISPLAYS.has(
							toLowerCaseIfNeeded(value)
						);
						const importantTwin = importantAt.get(twin);
						const plainTwin = plainAt.get(twin);
						const twinWins = isImportant(items[i])
							? importantTwin !== undefined && (importantTwin > i || !legacyBox)
							: importantTwin !== undefined ||
								(plainTwin !== undefined && (plainTwin > i || !legacyBox));
						if (twinWins && prefixRemovable(valueTable, keyword, value)) {
							if (droppedPrefix === null) droppedPrefix = new Set();
							droppedPrefix.add(i);
							continue;
						}
					} else {
						const spellings = neededPrefixes(valueTable, value);
						if (spellings !== null) {
							const colon = property.length;
							for (const spelling of spellings) {
								if (present.has(`${property}\0${spelling}`)) continue;
								add += `${
									nl +
									texts[i].slice(0, colon + 1) +
									spelling +
									texts[i].slice(colon + 1 + value.length)
								}`;
							}
						}
					}
				}
				const base =
					property.charCodeAt(0) === CC_HYPHEN_MINUS
						? prefixedPropertyName(property)
						: undefined;
				if (base !== undefined) {
					// An engine still reading the vendor name as an alias cascades the
					// two as one property, so it is dead only behind a twin that wins.
					const importantBase = importantAt.get(base);
					const plainBase = plainAt.get(base);
					const important = isImportant(items[i]);
					const baseWins = important
						? importantBase !== undefined && importantBase > i
						: importantBase !== undefined ||
							(plainBase !== undefined && plainBase > i);
					// ...or behind one of the same importance saying the same thing.
					const twinAt = important ? importantBase : plainBase;
					const sameTwin =
						twinAt !== undefined &&
						(important || importantBase === undefined) &&
						texts[twinAt].slice(
							base.length + 1,
							printedValueEnd(texts[twinAt], base.length)
						) ===
							texts[i].slice(
								property.length + 1,
								printedValueEnd(texts[i], property.length)
							);
					if (
						(baseWins || sameTwin) &&
						prefixedPropertyRemovable(base, property)
					) {
						if (droppedPrefix === null) droppedPrefix = new Set();
						droppedPrefix.add(i);
						continue;
					}
				} else {
					const needed = neededPrefixes(getPrefixedProperties(), property);
					if (needed !== null) {
						for (const spelling of needed) {
							if (present.has(spelling)) continue;
							const copy = prefixedDeclaration(
								spelling,
								texts[i],
								property.length
							);
							if (copy.length !== 0) add += nl + copy;
						}
					}
				}
				if (add.length !== 0) {
					if (addedPrefix === null) addedPrefix = new Map();
					addedPrefix.set(i, add);
				}
			}
		}
		return droppedPrefix === null && addedPrefix === null
			? null
			: { dropped: droppedPrefix, added: addedPrefix };
	}

	/**
	 * An at-rule with the prefixed copies its targets need, or dropped where a
	 * twin covers it.
	 * @param {CssPath} path the accessor on the at-rule
	 * @param {string} ruleText the rule's own serialized text
	 * @param {string} prelude the rule's serialized prelude (`@name ...`)
	 * @param {string} keyword the `@name` as the prelude prints it
	 * @param {PrefixScope} scope the block's running sibling state
	 * @param {boolean} top whether the rule is the stylesheet's own
	 * @returns {string} the rule text, with prefixed copies added or itself dropped
	 */
	atRule(path, ruleText, prelude, keyword, scope, top) {
		return prefixAtRule(path, ruleText, prelude, keyword, scope, top);
	}

	/**
	 * A qualified rule with the prefixed copies its targets need, or dropped
	 * where a twin covers it.
	 * @param {string} ruleText the rule's own serialized text
	 * @param {string[]} parts the printed prelude tokens
	 * @param {string} block the block each copy writes, `{` and the space before it included
	 * @param {PrefixScope} scope the block's running sibling state
	 * @param {boolean} top whether the rule is the stylesheet's own
	 * @returns {string} the rule text, with prefixed copies added or itself dropped
	 */
	qualifiedRule(ruleText, parts, block, scope, top) {
		return prefixQualifiedRule(ruleText, parts, block, scope, top);
	}

	/**
	 * Write a rule's vendor-prefixed copies, and the dark-scheme rules each carries.
	 * @param {CssPath} path the walk's accessors, at the rule
	 * @param {string} text the rule's own text
	 * @param {string} prelude the rule's printed prelude
	 * @param {string[]} preludeParts the prelude's printed parts
	 * @param {string} body the block's printed body
	 * @param {string} scheme the body with its color-scheme toggles
	 * @param {string} schemeCopy the dark-scheme rules written with it, if any
	 * @param {string} copyBlock the block each copy carries
	 * @returns {{ out: string, schemeOwn: string }} what the rule prints, and its own text where a dark-scheme query follows its copies
	 */
	rule(path, text, prelude, preludeParts, body, scheme, schemeCopy, copyBlock) {
		let out = text;
		let schemeOwn = "";
		// One empty rule closes the namespace prologue; prefix copies add nothing.
		if (
			S._prefixing !== null &&
			(!(
				body.length === 0 &&
				path.parent === null &&
				S._namespacePrologueOpen &&
				path.type() === NODE_TYPE_QUALIFIED_RULE
			) ||
				(S._lowering !== null && S._lowering.holdsNested(S._walkNode)))
		) {
			// Read and clear here, so the lookahead is the one rule the writer
			// holds - which only a top-level rule ever is - and never a rule
			// further back.
			const parent = path.parent;
			const top = parent === null;
			const scope = prefixScope(parent);
			if (path.type() === NODE_TYPE_AT_RULE) {
				out = this.atRule(path, text, prelude, preludeParts[0], scope, top);
			} else if (schemeCopy === "") {
				out = this.qualifiedRule(text, preludeParts, copyBlock, scope, top);
			} else {
				// Every copy's dark-scheme rule goes in the one query the rule's own
				// is in, as a second pass would join them.
				const own = `${prelude}{${scheme}}`;
				schemeOwn = own;
				const prefixed = this.qualifiedRule(
					own,
					preludeParts,
					copyBlock,
					scope,
					top
				);
				if (prefixed !== own && prefixed !== "") {
					const dark = schemeCopy.slice(
						schemeCopy.indexOf(OWN_PRELUDE) + OWN_PRELUDE.length,
						-1
					);
					let rules = "";
					for (const copy of S._prefixCopyPreludes) rules += copy + dark;
					out = `${prefixed}${schemeCopy.replace(
						OWN_PRELUDE,
						() => rules + prelude
					)}`;
				} else if (prefixed !== own) {
					out = prefixed;
				}
			}
		}
		return { out, schemeOwn };
	}

	/**
	 * Drop a prefixed declaration a lowered `text-decoration` shorthand later in
	 * the block writes again, since the lowered longhands carry their own prefixes.
	 * @param {CssPath} path the walk's accessors, at the block's owner
	 * @param {Node[]} items the block's children
	 * @param {string[]} texts each child's printed text
	 * @param {boolean} keyframe whether the block is a keyframe's
	 * @param {Set<number> | null} droppedPrefix the prefixed children already dropped
	 * @param {LoweringPlugin} lowering the lowering plugin, which expands the shorthand
	 * @returns {Set<number> | null} the prefixed children to drop
	 */
	dropShadowedByLowered(path, items, texts, keyframe, droppedPrefix, lowering) {
		for (let i = 0; i < items.length; i++) {
			const text = texts[i];
			if (text.length === 0 || path.type(items[i]) !== NODE_TYPE_DECLARATION) {
				continue;
			}
			const expanded = lowering.shorthand(text);
			if (expanded === null || !expanded.startsWith("text-decoration:")) {
				continue;
			}
			for (const declaration of expanded.split(";")) {
				const colon = declaration.indexOf(":");
				if (colon <= 0) continue;
				const property = printedProperty(declaration, colon);
				const needed = neededPrefixes(getPrefixedProperties(), property);
				if (needed === null) continue;
				for (const spelling of needed) {
					const copy = prefixedDeclaration(spelling, declaration, colon);
					if (copy.length === 0) continue;
					const prefixedProperty = printedProperty(copy, copy.indexOf(":"));
					const value = printedValue(copy, copy.indexOf(":"));
					for (let earlier = 0; earlier < i; earlier++) {
						const earlierText = texts[earlier];
						const earlierColon = earlierText.indexOf(":");
						if (
							earlierColon > 0 &&
							printedProperty(earlierText, earlierColon) === prefixedProperty &&
							laterWriteWins(
								path,
								items[i],
								value,
								items[earlier],
								printedValue(earlierText, earlierColon),
								prefixedProperty,
								false,
								keyframe
							)
						) {
							if (droppedPrefix === null) droppedPrefix = new Set();
							droppedPrefix.add(earlier);
						}
					}
				}
			}
		}
		return droppedPrefix;
	}
}

module.exports = PrefixingPlugin;
