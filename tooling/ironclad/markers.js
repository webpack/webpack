/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The marker vocabulary, kept apart from `instrument.js` so every tool that
 * reads markers shares one definition of what each spelling means.
 */

// Every spelling of a marker, mapped to the one the tools use: the full name,
// or one letter (`bm` for `borrowMut`, which `b` already stands beside).
// `mut` is Rust's own word, and already short.
const MARKER_ALIASES = new Map([
	["b", "borrow"],
	["bm", "borrowMut"],
	["borrow", "borrow"],
	["borrowMut", "borrowMut"],
	["cell", "cell"],
	["drop", "drop"],
	["m", "move"],
	["move", "move"],
	["mut", "mut"],
	["o", "once"],
	["once", "once"],
	["outlives", "outlives"],
	["shared", "shared"],
	["unsafe", "unsafe"]
]);

// Tags the compiler reads that are no ownership marker: `@ironclad <value>`,
// a function compiled as returning that value.
const COMPILER_TAGS = ["ironclad"];

// Longest first, so `borrowMut` is never read as `borrow` followed by `Mut`.
const MARKER_ALTERNATION = [...MARKER_ALIASES.keys()]
	.sort((a, b) => b.length - a.length)
	.join("|");

// A JSDoc tag, so `@move` counts and `docs@move` does not.
const MARKER_REGEXP = new RegExp(`(?:^|[\\s*])@(${MARKER_ALTERNATION})\\b`);

// `@move config` in a function's JSDoc, naming the parameter it applies to.
const NAMED_MARKER_REGEXP = new RegExp(
	`(?:^|[\\s*])@(${MARKER_ALTERNATION})[ \\t]+([A-Za-z_$][\\w$]*)(?:[ \\t]+('?[A-Za-z_$][\\w$]*))?`,
	"g"
);

// Rust's `'static`: a borrow that outlives the program, so nothing local may
// satisfy it.
const STATIC_LIFETIME = "'static";

// A lifetime written beside, or instead of, a marker: `/** @move 'static */`.
const LIFETIME_REGEXP = /(?:^|[\s*])('static)(?![\w$])/;

// Expressions whose value is always an object, so a `FinalizationRegistry` can
// hold them. Everything else is either a primitive — `register` throws on one —
// or not knowable without running the program.
const OBJECT_SITE_TYPES = new Set([
	"ArrayExpression",
	"ArrowFunctionExpression",
	"ClassExpression",
	"FunctionExpression",
	"NewExpression",
	"ObjectExpression"
]);

/**
 * @param {string} alias marker as it was written
 * @returns {string} the spelling the tools use
 */
const marker = (alias) => /** @type {string} */ (MARKER_ALIASES.get(alias));

// Ownership written as a type, `@param {Borrowed<T>} p`, as Rust writes `&T`:
// each wrapper `declarations.d.ts` declares, and the marker it stands for.
const OWNERSHIP_TYPES = new Map([
	["Borrowed", "borrow"],
	["MutablyBorrowed", "borrowMut"],
	["Mutable", "mut"],
	["Owned", "move"],
	["ReferenceCounted", "shared"],
	["WeakReference", null],
	["InteriorMutable", "cell"]
]);

const OWNERSHIP_TYPE_REGEXP = new RegExp(
	`^\\s*(${[...OWNERSHIP_TYPES.keys()].join("|")})<([^]*)>\\s*(=?)\\s*$`
);

/**
 * @param {string} type a JSDoc type
 * @returns {{ kind: string | null, inner: string } | null} the marker an ownership wrapper around the whole type stands for, and the type it wraps, `T=` kept optional
 */
const ownershipOf = (type) => {
	const found = OWNERSHIP_TYPE_REGEXP.exec(type);
	if (found === null) return null;
	// `Borrowed<A> | Borrowed<B>` is no one wrapper: its `<` and `>` pair up early.
	let depth = 0;
	for (const char of found[2]) {
		if (char === "<") depth++;
		else if (char === ">" && --depth < 0) return null;
	}
	return {
		kind: /** @type {string | null} */ (OWNERSHIP_TYPES.get(found[1])),
		inner: `${found[2].trim()}${found[3]}`
	};
};

// `Int32Array<ArrayBuffer>`: TypeScript's buffer argument, which wasm's one
// memory has no use for.
const TYPED_ARRAY_BUFFER_REGEXP =
	/\b((?:Int8|Uint8|Uint8Clamped|Int16|Uint16|Int32|Uint32|Float32|Float64|BigInt64|BigUint64)Array)<\s*(?:ArrayBuffer|ArrayBufferLike|SharedArrayBuffer)\s*>/g;

/**
 * @param {string} type a JSDoc type
 * @returns {string} it without the ownership wrappers around it, `Borrowed<Node>` as `Node`, and a typed array without its buffer argument
 */
const withoutOwnership = (type) => {
	let inner = type;
	for (
		let found = ownershipOf(inner);
		found !== null;
		found = ownershipOf(inner)
	) {
		inner = found.inner;
	}
	return inner.replace(TYPED_ARRAY_BUFFER_REGEXP, "$1");
};

/**
 * @param {string} text a JSDoc comment's text
 * @param {number} start where a `{` is
 * @returns {number} the offset past its `}`, `-1` when it never closes
 */
const braceEnd = (text, start) => {
	let depth = 0;
	for (let index = start; index < text.length; index++) {
		if (text[index] === "{") depth++;
		else if (text[index] === "}" && --depth === 0) return index + 1;
	}
	return -1;
};

/**
 * Each marker a function's JSDoc names a parameter by: a tag, `@borrow p`, or
 * the wrapper of its `@param` type, `@param {Borrowed<T>} p`.
 * @param {string} doc a function's JSDoc
 * @returns {{ kind: string, name: string, lifetime: string | null }[]} each marker, as the tools spell it, the parameter or `this` it names and its lifetime
 */
const namedMarkers = (doc) => {
	/** @type {{ kind: string, name: string, lifetime: string | null }[]} */
	const found = Array.from(
		doc.matchAll(new RegExp(NAMED_MARKER_REGEXP.source, "g")),
		(match) => ({
			kind: marker(match[1]),
			name: match[2],
			lifetime: match[3] || null
		})
	);
	for (const match of doc.matchAll(/@param\s*(?=\{)/g)) {
		const open = match.index + match[0].length;
		const end = braceEnd(doc, open);
		if (end === -1) continue;
		const owned = ownershipOf(doc.slice(open + 1, end - 1));
		const name = /^\s*\[?([A-Za-z_$][\w$]*)/.exec(doc.slice(end));
		if (owned !== null && owned.kind !== null && name !== null) {
			found.push({ kind: owned.kind, name: name[1], lifetime: null });
		}
	}
	return found;
};

/**
 * @param {string} text a binding's JSDoc
 * @returns {string | null} the marker the wrapper of its `@type` stands for, `@type {Mutable<T>}` the one of `@mut`
 */
const typeMarker = (text) => {
	const match = /@type\s*(?=\{)/.exec(text);
	if (match === null) return null;
	const open = match.index + match[0].length;
	const end = braceEnd(text, open);
	if (end === -1) return null;
	const owned = ownershipOf(text.slice(open + 1, end - 1));
	return owned === null ? null : owned.kind;
};

module.exports = {
	COMPILER_TAGS,
	LIFETIME_REGEXP,
	MARKER_ALIASES,
	MARKER_ALTERNATION,
	MARKER_REGEXP,
	NAMED_MARKER_REGEXP,
	OBJECT_SITE_TYPES,
	STATIC_LIFETIME,
	marker,
	namedMarkers,
	typeMarker,
	withoutOwnership
};
