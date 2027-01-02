/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { CSS_WIDE_KEYWORDS } = require("./data");
const {
	A,
	Flag,
	HAS_CHILD_LIST,
	KEYFRAMES_AT_RULE_RE,
	NodeType,
	S,
	T,
	asciiLowercaseName,
	atKeywordOf,
	declarationsOf,
	makeToken,
	materializeList,
	replaceChildren,
	rulesOf,
	setSpelling,
	withPrintVisitors
} = require("./syntax-core");
const { asciiCaseInsensitiveMatch } = require("./syntax-tokenizer");

/** @import { CssPath, Node, PrintContext, PrintVisitor, PrintVisitorMap } from "./syntax-parser.js" */

// The words an `animation` value spells with, which a keyframes name standing
// beside them is never renamed to or from.
const ANIMATION_KEYWORDS = new Set([
	"alternate",
	"alternate-reverse",
	"auto",
	"backwards",
	"both",
	"default",
	"ease",
	"ease-in",
	"ease-in-out",
	"ease-out",
	"forwards",
	"infinite",
	"inherit",
	"initial",
	"linear",
	"none",
	"normal",
	"paused",
	"reverse",
	"revert",
	"revert-layer",
	"running",
	"step-end",
	"step-start",
	"unset"
]);

// The words a `transition` value spells besides the property it names.
const TRANSITION_KEYWORDS = new Set([
	"allow-discrete",
	"ease",
	"ease-in",
	"ease-in-out",
	"ease-out",
	"linear",
	"none",
	"normal",
	"step-end",
	"step-start"
]);

// The calls a value is substituted through, whose contents the print leaves be.
const SUBSTITUTION_CALLS = new Set(["attr", "env", "if", "var"]);

const ANIMATION_PROPERTY_RE = /^(?:-[a-z]+-)?animation(?:-name)?$/;
const TRANSITION_PROPERTY_RE = /^(?:-[a-z]+-)?transition(?:-property)?$/;

/**
 * Whether a node is a call the print cannot see the result of: `var()` and its
 * kin in any spelling, or a custom function.
 * @param {Node} node a value's node
 * @returns {boolean} true when it substitutes a value
 */
const isSubstitution = (node) => {
	if (T._types[node] !== NodeType.Function) return false;
	const name = A.name(node);
	return (
		name.startsWith("--") || SUBSTITUTION_CALLS.has(asciiLowercaseName(name))
	);
};

/**
 * @param {string} name a property name, its escapes resolved
 * @returns {string} it as names are compared: lowercased, but for a custom property's
 */
const comparedName = (name) =>
	name.startsWith("--") ? name : asciiLowercaseName(name);

/**
 * @param {Node} rule an at-rule
 * @returns {boolean} whether it defines keyframes
 */
const isKeyframes = (rule) => KEYFRAMES_AT_RULE_RE.test(atKeywordOf(rule));

/**
 * @param {Node[]} nodes nodes
 * @returns {Node[]} them, whitespace and comments left out
 */
const significant = (nodes) =>
	nodes.filter(
		(node) =>
			T._types[node] !== NodeType.Whitespace &&
			T._types[node] !== NodeType.Comment
	);

/**
 * Hand over each rule and declaration of a tree, in no set order.
 * @param {Node[]} nodes rules and declarations
 * @param {(node: Node, animated: boolean) => void} visit called for each, told whether keyframes hold it
 * @param {boolean=} animated whether keyframes hold them
 * @returns {void}
 */
const eachStatement = (nodes, visit, animated = false) => {
	for (const node of nodes) {
		visit(node, animated);
		const type = T._types[node];
		if (type !== NodeType.AtRule && type !== NodeType.QualifiedRule) continue;
		const inner = animated || (type === NodeType.AtRule && isKeyframes(node));
		eachStatement(declarationsOf(node) || [], visit, inner);
		eachStatement(rulesOf(node) || [], visit, inner);
	}
};

/**
 * Hand over each node of a value, and each one a call or a block in it holds.
 * @param {Node[]} nodes the value's nodes
 * @param {(node: Node) => void} visit called for each
 * @returns {void}
 */
const eachValueNode = (nodes, visit) => {
	for (const node of nodes) {
		visit(node);
		if (HAS_CHILD_LIST[T._types[node]] === 1) {
			eachValueNode(materializeList(node), visit);
		}
	}
};

/**
 * The short name for the `index`th renamed keyframes: `a` to `Z`, then two
 * letters and on, every one an identifier.
 * @param {number} index the position in renaming order
 * @returns {string} the name
 */
const shortName = (index) => {
	const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
	let name = "";
	let rest = index;
	do {
		name = letters[rest % letters.length] + name;
		rest = Math.floor(rest / letters.length) - 1;
	} while (rest >= 0);
	return name;
};

/**
 * The shorter name each `@keyframes` a stylesheet defines is renamed to, for
 * `renameKeyframes`. A name a custom property or a substituted `animation`
 * value spells is kept, since the print cannot see where it is read.
 * @param {Node[]} nodes the stylesheet's top-level nodes
 * @returns {Map<string, string> | null} old name to new, or null for none
 */
const keyframeRenames = (nodes) => {
	/** @type {string[]} */
	const defined = [];
	/** @type {Set<string>} */
	const taken = new Set(ANIMATION_KEYWORDS);
	/** @type {Set<string>} */
	const kept = new Set();
	// A name `unusedSymbols` lists is read by the unused check as written, so
	// it is never renamed nor given to another.
	if (S._unusedSymbols !== null) {
		for (const name of S._unusedSymbols) {
			taken.add(name);
			kept.add(name);
		}
	}
	/**
	 * @param {string} property a declaration's name
	 * @param {Node[]} value its value
	 * @returns {void}
	 */
	const readValue = (property, value) => {
		const name = comparedName(property);
		let opaque = name.startsWith("--");
		if (!opaque && !ANIMATION_PROPERTY_RE.test(name)) return;
		/** @type {Node[]} */
		const names = [];
		eachValueNode(value, (node) => {
			const type = T._types[node];
			if (type === NodeType.Ident || type === NodeType.String) names.push(node);
			else if (isSubstitution(node)) opaque = true;
		});
		for (const node of names) {
			const written = /** @type {string} */ (A.value(node));
			taken.add(written);
			if (opaque || T._types[node] === NodeType.String) kept.add(written);
		}
	};
	eachStatement(nodes, (node) => {
		const type = T._types[node];
		if (type === NodeType.Declaration) {
			readValue(A.name(node), materializeList(node));
			return;
		}
		if (type !== NodeType.AtRule) return;
		const prelude = materializeList(node);
		if (isKeyframes(node)) {
			const [name] = significant(prelude);
			if (name === undefined) return;
			if (T._types[name] === NodeType.Ident) {
				defined.push(/** @type {string} */ (A.value(name)));
			} else if (T._types[name] === NodeType.String) {
				// A quoted definition defines the same name, which stays as written.
				const quoted = /** @type {string} */ (A.value(name));
				taken.add(quoted);
				kept.add(quoted);
			}
			return;
		}
		// A condition names a declaration in parentheses, as `@supports` does, or
		// in a call, as a container's `style()` does.
		eachValueNode(prelude, (group) => {
			if (HAS_CHILD_LIST[T._types[group]] !== 1) return;
			const [name, colon, ...value] = significant(materializeList(group));
			if (
				colon !== undefined &&
				T._types[name] === NodeType.Ident &&
				T._types[colon] === NodeType.Colon
			) {
				readValue(/** @type {string} */ (A.value(name)), value);
			}
		});
	});
	if (defined.length === 0) return null;
	for (const name of defined) taken.add(name);
	/** @type {Map<string, string>} */
	const renames = new Map();
	let index = 0;
	for (const name of defined) {
		if (
			renames.has(name) ||
			kept.has(name) ||
			ANIMATION_KEYWORDS.has(asciiLowercaseName(name))
		) {
			continue;
		}
		let renamed = shortName(index++);
		while (taken.has(renamed)) renamed = shortName(index++);
		if (renamed.length >= name.length) continue;
		taken.add(renamed);
		renames.set(name, renamed);
	}
	return renames.size === 0 ? null : renames;
};

/**
 * Whether a transition may run on `z-index`: one of `all`, of `z-index`, or of
 * a property it does not name.
 * @param {Node[]} value the value of a `transition` or a `transition-property`
 * @returns {boolean} true when it may
 */
const transitionsZIndex = (value) => {
	let named = false;
	for (const node of significant(value)) {
		const type = T._types[node];
		if (type === NodeType.Comma) {
			if (!named) return true;
			named = false;
			continue;
		}
		if (type === NodeType.Function) return true;
		if (type !== NodeType.Ident) continue;
		const word = asciiLowercaseName(/** @type {string} */ (A.value(node)));
		if (word === "all" || word === "z-index" || CSS_WIDE_KEYWORDS.has(word)) {
			return true;
		}
		if (!TRANSITION_KEYWORDS.has(word)) named = true;
	}
	return !named;
};

/**
 * The smaller level each positive `z-index` a stylesheet writes is rebased to,
 * for `rebaseZIndex`: `1`, `2`, ... in the order they stack. Null where one is
 * no integer or keyword, or may be animated past others, as its level is unknown.
 * @param {Node[]} nodes the stylesheet's top-level nodes
 * @returns {Map<number, string> | null} old level to new, or null for none
 */
const zIndexRenames = (nodes) => {
	/** @type {Set<number>} */
	const levels = new Set();
	let known = true;
	eachStatement(nodes, (node, animated) => {
		if (!known || T._types[node] !== NodeType.Declaration) return;
		const name = comparedName(A.name(node));
		if (TRANSITION_PROPERTY_RE.test(name)) {
			known = !transitionsZIndex(materializeList(node));
			return;
		}
		if (name !== "z-index") return;
		const [level, rest] = significant(materializeList(node));
		known = false;
		if (animated || level === undefined || rest !== undefined) return;
		if (T._types[level] === NodeType.Ident) {
			const keyword = asciiLowercaseName(
				/** @type {string} */ (A.value(level))
			);
			known = keyword === "auto" || CSS_WIDE_KEYWORDS.has(keyword);
		} else if (T._types[level] === NodeType.Number) {
			const value = /** @type {number} */ (A.value(level));
			known = A.flag(Flag.integer, level);
			if (value > 0) levels.add(value);
		}
	});
	if (!known) return null;
	/** @type {Map<number, string>} */
	const renames = new Map();
	const sorted = [...levels].sort((a, b) => a - b);
	for (let i = 0; i < sorted.length; i++) {
		if (sorted[i] !== i + 1) renames.set(sorted[i], String(i + 1));
	}
	return renames.size === 0 ? null : renames;
};

/**
 * Give a `z-index` level its rebased value.
 * @param {CssPath} path the accessor positioned on the number
 * @returns {void}
 */
const rebaseZIndex = (path) => {
	if (
		S._zIndexRenames === null ||
		S._valueDeclaration === null ||
		path.parent !== S._valueDeclaration ||
		S._inSupportsPrelude ||
		S._inCustomProperty ||
		!asciiCaseInsensitiveMatch(path.name(S._valueDeclaration), "z-index")
	) {
		return;
	}
	const node = path.node;
	const rebased = S._zIndexRenames.get(
		/** @type {number} */ (path.value(node))
	);
	if (rebased !== undefined) setSpelling(node, rebased);
};

// Each node type this plugin rewrites, with the exit visitor that does it.
/** @type {[number, PrintVisitor][]} */
const OWN_ENTERS = [];
/** @type {[number, PrintVisitor][]} */
const OWN_EXITS = [[NodeType.Number, rebaseZIndex]];

/** @type {WeakMap<PrintVisitorMap, PrintVisitorMap>} */
const visitorMaps = new WeakMap();

/**
 * The syntax plugin for `renameKeyframes` and `rebaseZIndex`: it reads which
 * names and levels a stylesheet uses, and writes each in its shorter form.
 */
class RenamePlugin {
	/**
	 * A print's visitors with this plugin's after them.
	 * @param {PrintVisitorMap} visitors the print's visitors
	 * @returns {PrintVisitorMap} them, this plugin's added
	 */
	withVisitors(visitors) {
		return withPrintVisitors(visitorMaps, visitors, OWN_ENTERS, OWN_EXITS);
	}

	/**
	 * The shorter name each `@keyframes` the stylesheet defines gets.
	 * @param {Node[]} nodes the stylesheet's top-level nodes
	 * @returns {Map<string, string> | null} each name's new name, or null where none is renamed
	 */
	keyframeNames(nodes) {
		return keyframeRenames(nodes);
	}

	/**
	 * The level each positive `z-index` the stylesheet uses is rebased to.
	 * @param {Node[]} nodes the stylesheet's top-level nodes
	 * @returns {Map<number, string> | null} each level's new spelling, or null where none moves
	 */
	zIndexLevels(nodes) {
		return zIndexRenames(nodes);
	}

	/**
	 * Rename the name a `@keyframes` defines.
	 * @param {CssPath} path the walk's accessors, at the rule
	 * @param {PrintContext} writer the print context
	 * @param {Node} name the name's node
	 * @returns {void}
	 */
	keyframesName(path, writer, name) {
		const renamed = /** @type {Map<string, string>} */ (S._keyframeRenames).get(
			/** @type {string} */ (path.value(name))
		);
		if (renamed === undefined) return;
		replaceChildren(
			path.node,
			path
				.children(path.node)
				.map((node) =>
					node === name
						? makeToken(writer, NodeType.Ident, renamed, name)
						: node
				)
		);
	}
}

module.exports = RenamePlugin;
