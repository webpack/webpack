/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CssPath, Node, PrintContext, PrintVisitor, PrintVisitorMap } from "./syntax-parser.js" */
/** @import { PrefixScope, Written } from "./syntax-core.js" */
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
	join,
	laterWriteWins,
	neededPrefixes,
	prefixRemovable,
	prefixScope,
	prefixedDeclaration,
	prefixedPropertyName,
	prefixedPropertyRemovable,
	prefixedValueKeyword,
	rawName,
	readComponents,
	rulesOf,
	setBodySpelling,
	spendExpansion,
	splitSelectorList,
	toLowerCaseIfNeeded,
	vendorCopyDead,
	withPrintVisitors
} = require("./syntax-core");
const { CC_HYPHEN_MINUS } = require("./syntax-tokenizer");

/**
 * Whether the prefix pass has anything to say about a declaration: a vendor
 * spelling it may drop, or a name or keyword a target needs one of.
 * @param {Written} written the declaration
 * @returns {boolean} true when it has
 */
const mayPrefix = (written) => {
	const { property } = written;
	if (written.prefixed === undefined) {
		const values = getPrefixedValues().get(property);
		written.prefixed =
			!written.custom &&
			(property.charCodeAt(0) === CC_HYPHEN_MINUS ||
				neededPrefixes(getPrefixedProperties(), property) !== null ||
				(values !== undefined &&
					(written.words.charCodeAt(0) === CC_HYPHEN_MINUS ||
						neededPrefixes(values, written.words) !== null)));
	}
	return written.prefixed;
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
	 * What the prefix pass does to the declarations of a block: the vendor copies
	 * no target needs, and the ones it has to write.
	 * @param {(Written | string)[]} entries the block's children
	 * @param {Set<number> | null} superseded the children a later one leaves dead
	 * @returns {{ dropped: Set<number> | null, added: Map<number, Written[]> | null } | null} the children dropped and the copies written before one, or null for neither
	 */
	declarations(entries, superseded) {
		if (entries.every((one) => typeof one === "string" || !mayPrefix(one))) {
			return null;
		}
		/** @type {Set<number>} */
		const dropped = new Set();
		/** @type {Map<number, Written[]>} */
		const added = new Map();
		/** @type {Set<string>} */
		const present = new Set();
		/** @type {Map<string, number>} */
		const plainAt = new Map();
		/** @type {Map<string, number>} */
		const importantAt = new Map();
		/** @type {(one: Written) => string} */
		const valueKey = (one) => `${one.property}\0${one.words}`;
		for (let i = 0; i < entries.length; i++) {
			const entry = entries[i];
			if (typeof entry === "string" || entry.custom) continue;
			const { property } = entry;
			const at = entry.important ? importantAt : plainAt;
			present.add(property);
			if (superseded === null || !superseded.has(i)) at.set(property, i);
			if (getPrefixedValues().has(property)) {
				const key = valueKey(entry);
				present.add(key);
				at.set(key, i);
			}
		}
		for (let i = 0; i < entries.length; i++) {
			const entry = entries[i];
			if (typeof entry === "string" || !mayPrefix(entry)) continue;
			const { important, property, words } = entry;
			/** @type {Written[]} */
			const copies = [];
			const valueTable = getPrefixedValues().get(property);
			if (valueTable !== undefined) {
				const keyword = prefixedValueKeyword(valueTable, words);
				if (keyword !== undefined) {
					const twin = `${property}\0${keyword}`;
					const importantTwin = importantAt.get(twin);
					const plainTwin = plainAt.get(twin);
					// An old box after its twin is the one an engine reading both takes.
					const legacyBox = LEGACY_BOX_DISPLAYS.has(words);
					const twinWins = important
						? importantTwin !== undefined && (importantTwin > i || !legacyBox)
						: importantTwin !== undefined ||
							(plainTwin !== undefined && (plainTwin > i || !legacyBox));
					if (twinWins && prefixRemovable(valueTable, keyword, words)) {
						dropped.add(i);
						continue;
					}
				} else {
					const spellings = neededPrefixes(valueTable, words);
					if (spellings !== null) {
						for (const spelling of spellings) {
							if (present.has(`${property}\0${spelling}`)) continue;
							copies.push(entry.valued(readComponents(spelling)));
						}
					}
				}
			}
			const base =
				property.charCodeAt(0) === CC_HYPHEN_MINUS
					? prefixedPropertyName(property)
					: undefined;
			if (base !== undefined) {
				if (
					prefixedPropertyRemovable(base, property) &&
					vendorCopyDead(
						entries,
						i,
						base,
						importantAt.get(base),
						plainAt.get(base),
						superseded
					)
				) {
					dropped.add(i);
					continue;
				}
			} else {
				const needed = neededPrefixes(getPrefixedProperties(), property);
				if (needed !== null) {
					for (const spelling of needed) {
						if (present.has(spelling)) continue;
						const copy = prefixedDeclaration(spelling, entry);
						if (copy !== null) copies.push(copy);
					}
				}
			}
			if (copies.length !== 0) added.set(i, copies);
		}
		return dropped.size === 0 && added.size === 0
			? null
			: {
					dropped: dropped.size === 0 ? null : dropped,
					added: added.size === 0 ? null : added
				};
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
			!(
				body.length === 0 &&
				path.parent === null &&
				S._prologueOpen &&
				path.type() === NODE_TYPE_QUALIFIED_RULE
			)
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
	 * Drop the author's vendor copies a lowered `text-decoration` writes again.
	 * @param {(Written | string)[]} entries the block's children
	 * @param {boolean} keyframe whether the block is a keyframe's
	 * @param {Set<number> | null} droppedPrefix the copies already dropped
	 * @param {LoweringPlugin} lowering the lowering plugin
	 * @returns {Set<number> | null} the copies dropped
	 */
	dropShadowedByLowered(entries, keyframe, droppedPrefix, lowering) {
		let dropped = droppedPrefix;
		for (let i = 1; i < entries.length; i++) {
			const entry = entries[i];
			if (typeof entry === "string" || entry.property !== "text-decoration") {
				continue;
			}
			const expanded = lowering.shorthand(entry);
			if (expanded === null) continue;
			for (const one of expanded) {
				const needed = neededPrefixes(getPrefixedProperties(), one.property);
				if (needed === null) continue;
				for (const spelling of needed) {
					const copy = prefixedDeclaration(spelling, one);
					if (copy === null) continue;
					for (let at = 0; at < i; at++) {
						const earlier = entries[at];
						if (
							typeof earlier !== "string" &&
							earlier.property === copy.property &&
							laterWriteWins(copy, copy, earlier, false, keyframe)
						) {
							if (dropped === null) dropped = new Set();
							dropped.add(at);
						}
					}
				}
			}
		}
		return dropped;
	}
}

module.exports = PrefixingPlugin;
