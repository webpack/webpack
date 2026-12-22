/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { CSS_WIDE_KEYWORDS } = require("./data");
const {
	KEYFRAMES_AT_RULE_RE,
	NodeType,
	S,
	asciiLowercaseName,
	atKeyword,
	atKeywordOf,
	printedAtKeywordEnd,
	printedSource,
	setSpelling,
	unescapeStringValue,
	withPrintVisitors
} = require("./syntax-core");
const {
	TT_AT_KEYWORD,
	TT_COLON,
	TT_COMMA,
	TT_COMMENT,
	TT_DELIM,
	TT_EOF,
	TT_FUNCTION,
	TT_IDENTIFIER,
	TT_LEFT_CURLY_BRACKET,
	TT_LEFT_PARENTHESIS,
	TT_LEFT_SQUARE_BRACKET,
	TT_NUMBER,
	TT_RIGHT_CURLY_BRACKET,
	TT_RIGHT_PARENTHESIS,
	TT_RIGHT_SQUARE_BRACKET,
	TT_SEMICOLON,
	TT_STRING,
	TT_WHITESPACE,
	asciiCaseInsensitiveMatch,
	createToken,
	readToken,
	unescapeIdentifier
} = require("./syntax-tokenizer");

/** @import { CssPath, PrintVisitor, PrintVisitorMap } from "./syntax-parser.js" */
/** @import { MutableToken } from "./syntax-tokenizer.js" */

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

// A `z-index` the rebase can read: an integer, or a keyword naming no level.
const Z_INDEX_INTEGER_RE = /^[+-]?\d+$/;

/**
 * Whether a function token calls a substitution: `var()` and its kin in any
 * spelling, or a custom function, whose result the print cannot see.
 * @param {string} text the function token's text, its `(` included
 * @returns {boolean} true when the call substitutes a value
 */
const substitutionCall = (text) => {
	const name = unescapeIdentifier(text.slice(0, -1));
	return (
		name.startsWith("--") || SUBSTITUTION_CALLS.has(asciiLowercaseName(name))
	);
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
 * The declarations a source writes whose name `wanted` accepts, each as its
 * lowercased name and the significant tokens of its value. Read off the
 * tokens: a name opening a statement and followed by a `:`.
 * @param {string} input the source
 * @param {(name: string) => boolean} wanted whether a declaration name is read
 * @param {boolean} tested whether one a `(` opens, as a `@supports` test, is read
 * @returns {{ name: string, tokens: { type: number, text: string }[] }[]} the declarations
 */
const scanDeclarations = (input, wanted, tested) => {
	/** @type {Mutable<MutableToken>} */
	const token = createToken();
	/** @type {Mutable<{ name: string, tokens: { type: number, text: string }[] }[]>} */
	const out = [];
	let pos = 0;
	let previous = TT_LEFT_CURLY_BRACKET;
	for (;;) {
		const found = readToken(input, pos, token);
		if (found === undefined) break;
		pos = found.end;
		const type = found.type;
		if (type === TT_WHITESPACE || type === TT_COMMENT) continue;
		// A `}` closes a nested rule, after which its parent's declarations go on.
		const opens =
			previous === TT_LEFT_CURLY_BRACKET ||
			previous === TT_SEMICOLON ||
			previous === TT_RIGHT_CURLY_BRACKET ||
			(tested && previous === TT_LEFT_PARENTHESIS);
		previous = type;
		if (type !== TT_IDENTIFIER || !opens) continue;
		const raw = unescapeIdentifier(input.slice(found.start, found.end));
		const name = raw.startsWith("--") ? raw : asciiLowercaseName(raw);
		if (!wanted(name)) continue;
		let next = readToken(input, pos, token);
		while (
			next !== undefined &&
			(next.type === TT_WHITESPACE || next.type === TT_COMMENT)
		) {
			pos = next.end;
			next = readToken(input, pos, token);
		}
		if (next === undefined || next.type !== TT_COLON) continue;
		pos = next.end;
		/** @type {Mutable<{ type: number, text: string }[]>} */
		const tokens = [];
		let depth = 0;
		for (;;) {
			const value = readToken(input, pos, token);
			if (value === undefined) break;
			const valueType = value.type;
			if (
				depth === 0 &&
				(valueType === TT_SEMICOLON ||
					valueType === TT_RIGHT_CURLY_BRACKET ||
					valueType === TT_RIGHT_PARENTHESIS)
			) {
				break;
			}
			pos = value.end;
			if (
				valueType === TT_FUNCTION ||
				valueType === TT_LEFT_PARENTHESIS ||
				valueType === TT_LEFT_SQUARE_BRACKET ||
				valueType === TT_LEFT_CURLY_BRACKET
			) {
				depth++;
			} else if (
				valueType === TT_RIGHT_PARENTHESIS ||
				valueType === TT_RIGHT_SQUARE_BRACKET ||
				valueType === TT_RIGHT_CURLY_BRACKET
			) {
				depth--;
			}
			if (valueType === TT_WHITESPACE || valueType === TT_COMMENT) continue;
			tokens.push({
				type: valueType,
				text: input.slice(value.start, value.end)
			});
		}
		previous = TT_SEMICOLON;
		out.push({ name, tokens });
	}
	return out;
};

/**
 * The shorter name each `@keyframes` this source defines is renamed to, for
 * `renameKeyframes`. A name a custom property or a substituted `animation`
 * value spells is kept, since the print cannot see where it is read.
 * @param {string} input the source
 * @returns {Map<string, string> | null} old name to new, or null for none
 */
const keyframeRenames = (input) => {
	const token = createToken();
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
	let pos = 0;
	for (;;) {
		const found = readToken(input, pos, token);
		if (found === undefined) break;
		pos = found.end;
		if (found.type !== TT_AT_KEYWORD) continue;
		const kind = atKeyword(input.slice(found.start + 1, found.end));
		if (kind !== "keyframes" && !/^-[a-z]+-keyframes$/.test(kind)) continue;
		let next = readToken(input, pos, token);
		while (
			next !== undefined &&
			(next.type === TT_WHITESPACE || next.type === TT_COMMENT)
		) {
			pos = next.end;
			next = readToken(input, pos, token);
		}
		if (next === undefined) break;
		const text = input.slice(next.start, next.end);
		if (next.type === TT_IDENTIFIER) {
			defined.push(unescapeIdentifier(text));
		} else if (next.type === TT_STRING) {
			// A quoted definition defines the same name, which stays as written.
			const quoted = unescapeStringValue(text.slice(1, -1));
			taken.add(quoted);
			kept.add(quoted);
		}
	}
	if (defined.length === 0) return null;
	const declarations = scanDeclarations(
		input,
		(name) =>
			name.startsWith("--") ||
			name === "animation" ||
			name === "animation-name" ||
			/^-[a-z]+-animation(?:-name)?$/.test(name),
		true
	);
	for (const { name, tokens } of declarations) {
		const custom = name.startsWith("--");
		const substituted = tokens.some(
			(one) => one.type === TT_FUNCTION && substitutionCall(one.text)
		);
		for (const one of tokens) {
			if (one.type !== TT_IDENTIFIER && one.type !== TT_STRING) continue;
			const value =
				one.type === TT_STRING
					? unescapeStringValue(one.text.slice(1, -1))
					: unescapeIdentifier(one.text);
			taken.add(value);
			if (custom || substituted || one.type === TT_STRING) kept.add(value);
		}
	}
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
 * Whether this source may animate a `z-index`: a keyframe declaring one, or a
 * transition of `all`, of `z-index`, or of a property it does not name. A
 * level between two rebased ones then passes others the rebase moved.
 * @param {string} input the source
 * @returns {boolean} true when a `z-index` may be animated
 */
const zIndexAnimated = (input) => {
	const transitions = scanDeclarations(
		input,
		(name) =>
			name === "transition" ||
			name === "transition-property" ||
			/^-[a-z]+-transition(?:-property)?$/.test(name) ||
			name === "z-index",
		false
	);
	for (const { name, tokens } of transitions) {
		if (name === "z-index") continue;
		// A trailing `!important` names no property the transition runs on.
		const important =
			tokens.length >= 2 &&
			tokens[tokens.length - 2].type === TT_DELIM &&
			tokens[tokens.length - 2].text === "!" &&
			asciiCaseInsensitiveMatch(
				unescapeIdentifier(tokens[tokens.length - 1].text),
				"important"
			);
		const end = important ? tokens.length - 2 : tokens.length;
		let named = false;
		for (let i = 0; i <= end; i++) {
			const one = i === end ? undefined : tokens[i];
			if (one === undefined || one.type === TT_COMMA) {
				if (!named) return true;
				named = false;
				continue;
			}
			if (one.type === TT_FUNCTION) return true;
			if (one.type !== TT_IDENTIFIER) continue;
			const word = asciiLowercaseName(unescapeIdentifier(one.text));
			if (word === "all" || word === "z-index" || CSS_WIDE_KEYWORDS.has(word)) {
				return true;
			}
			if (!TRANSITION_KEYWORDS.has(word)) named = true;
		}
	}
	// A keyframe's declarations follow the keyframe selector's `{`, which a
	// rule's own do too: only one inside `@keyframes` counts.
	const token = createToken();
	let pos = 0;
	let depth = 0;
	let inKeyframes = -1;
	let previous = TT_EOF;
	for (;;) {
		const found = readToken(input, pos, token);
		if (found === undefined) return false;
		pos = found.end;
		const type = found.type;
		if (type === TT_WHITESPACE || type === TT_COMMENT) continue;
		if (type === TT_AT_KEYWORD && inKeyframes === -1) {
			const kind = atKeyword(input.slice(found.start + 1, found.end));
			if (kind === "keyframes" || /^-[a-z]+-keyframes$/.test(kind)) {
				inKeyframes = depth;
			}
		} else if (type === TT_LEFT_CURLY_BRACKET) {
			depth++;
		} else if (type === TT_RIGHT_CURLY_BRACKET) {
			depth--;
			if (depth === inKeyframes) inKeyframes = -1;
		} else if (
			type === TT_COLON &&
			inKeyframes !== -1 &&
			depth > inKeyframes + 1 &&
			previous === TT_IDENTIFIER
		) {
			return true;
		}
		if (type === TT_IDENTIFIER) {
			const word = asciiLowercaseName(
				unescapeIdentifier(input.slice(found.start, found.end))
			);
			previous = word === "z-index" ? TT_IDENTIFIER : TT_EOF;
		} else {
			previous = type;
		}
	}
};

/**
 * The smaller level each positive `z-index` this source writes is rebased to,
 * for `rebaseZIndex`: `1`, `2`, ... in the order they stack. Null where one is
 * anything but an integer or a keyword, since its level is then unknown.
 * @param {string} input the source
 * @returns {Map<number, string> | null} old level to new, or null for none
 */
const zIndexRenames = (input) => {
	if (zIndexAnimated(input)) return null;
	/** @type {Set<number>} */
	const levels = new Set();
	for (const { tokens } of scanDeclarations(
		input,
		(name) => name === "z-index",
		false
	)) {
		const important =
			tokens.length === 3 &&
			tokens[1].type === TT_DELIM &&
			tokens[1].text === "!" &&
			asciiCaseInsensitiveMatch(
				unescapeIdentifier(tokens[2].text),
				"important"
			);
		if (tokens.length !== 1 && !important) return null;
		const one = tokens[0];
		if (one.type === TT_IDENTIFIER) {
			const keyword = asciiLowercaseName(one.text);
			if (keyword === "auto" || CSS_WIDE_KEYWORDS.has(keyword)) continue;
			return null;
		}
		if (one.type !== TT_NUMBER || !Z_INDEX_INTEGER_RE.test(one.text)) {
			return null;
		}
		const level = Number(one.text);
		if (level > 0) levels.add(level);
	}
	/** @type {Map<number, string>} */
	const renames = new Map();
	const sorted = [...levels].sort((a, b) => a - b);
	for (let i = 0; i < sorted.length; i++) {
		if (sorted[i] !== i + 1) renames.set(sorted[i], String(i + 1));
	}
	return renames.size === 0 ? null : renames;
};

/**
 * The syntax plugin for `renameKeyframes` and `rebaseZIndex`: it reads which
 * names and levels a stylesheet uses, and writes each in its shorter form.
 */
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
	const rebased = S._zIndexRenames.get(Number(printedSource(node)));
	if (rebased !== undefined) setSpelling(node, rebased);
};

// Each node type this plugin rewrites, with the exit visitor that does it.
/** @type {[number, PrintVisitor][]} */
const OWN_ENTERS = [];
/** @type {[number, PrintVisitor][]} */
const OWN_EXITS = [[NodeType.Number, rebaseZIndex]];

/** @type {WeakMap<PrintVisitorMap, PrintVisitorMap>} */
const visitorMaps = new WeakMap();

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
	 * @param {string} input the stylesheet's source
	 * @returns {Map<string, string> | null} each name's new name, or null where none is renamed
	 */
	keyframeNames(input) {
		return keyframeRenames(input);
	}

	/**
	 * The level each positive `z-index` the stylesheet uses is rebased to.
	 * @param {string} input the stylesheet's source
	 * @returns {Map<number, string> | null} each level's new spelling, or null where none moves
	 */
	zIndexLevels(input) {
		return zIndexRenames(input);
	}

	/**
	 * A `@keyframes` prelude with the name it defines renamed.
	 * @param {CssPath} path the walk's accessors, at the rule
	 * @param {string[]} parts the prelude's printed parts
	 * @param {string} prelude the printed prelude
	 * @returns {string} the prelude to write
	 */
	keyframesPrelude(path, parts, prelude) {
		if (
			path.type() !== NodeType.AtRule ||
			!KEYFRAMES_AT_RULE_RE.test(atKeywordOf(path.node))
		) {
			return prelude;
		}
		const head = printedAtKeywordEnd(parts, path.node);
		const renamed = /** @type {Map<string, string>} */ (S._keyframeRenames).get(
			unescapeIdentifier(prelude.slice(head).trim())
		);
		return renamed === undefined
			? prelude
			: `${prelude.slice(0, head)} ${renamed}`;
	}
}

module.exports = RenamePlugin;
