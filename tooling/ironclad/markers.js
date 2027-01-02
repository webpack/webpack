/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The marker vocabulary, kept apart from `instrument.js` so every tool that
 * reads markers shares one definition of what each spelling means.
 */

// Each tag that ownership was once written with, and what replaced it.
const REMOVED_MARKERS = new Map([
	["b", "type it `Borrowed<T>`"],
	["bm", "type it `MutablyBorrowed<T>`"],
	["borrow", "type it `Borrowed<T>`"],
	["borrowMut", "type it `MutablyBorrowed<T>`"],
	[
		"cell",
		"type it `Cell<T>` for a string, number or boolean, else `RefCell<T>`"
	],
	[
		"drop",
		"write the method as `[Symbol.dispose]() {…}`, run by `x[Symbol.dispose]()` or by `using x = …` at the scope's end"
	],
	[
		"m",
		"drop it, as what says nothing is moved, or cast a closure to `Move<F>`"
	],
	[
		"move",
		"drop it, as what says nothing is moved, or cast a closure to `Move<F>`"
	],
	["mut", "type it `Mutable<T>`"],
	["o", "type it `FnOnce<F>`"],
	["once", "type it `FnOnce<F>`"],
	["outlives", 'name the bound in the lifetime, `Borrowed<T, "a: b">`'],
	["shared", "type it `Rc<T>`"],
	["unsafe", "type a field `RawPointer<T>`"]
]);

// A JSDoc tag, so `@mut` counts and `docs@mut` does not; longest first, so `borrowMut` is never read as `borrow` followed by `Mut`.
const REMOVED_MARKER_REGEXP = new RegExp(
	`(?:^|[\\s*])@(${[...REMOVED_MARKERS.keys()]
		.sort((a, b) => b.length - a.length)
		.join("|")})\\b`,
	"g"
);

// `@ironclad`, once a file's mode or what a value compiled as.
const COMPILED_TAG_REGEXP = /(?:^|[\s*])@ironclad[ \t]+([^\s*]+)/g;

// Rust's `'static`: a borrow that outlives the program, so nothing local may
// satisfy it.
const STATIC_LIFETIME = "'static";

// A lifetime once written on its own before a declaration: `/** 'static */`.
const BARE_LIFETIME_REGEXP = /(?:^|[\s*])'static(?![\w$'])/g;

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
 * @param {string} text a JSDoc comment's text
 * @returns {{ tag: string, at: number, hint: string }[]} each `Mutable<T>` a `@param` writes: a parameter is moved in or borrowed, as in Rust, and what it moves in is the function's to write
 */
const mutableParameters = (text) => {
	/** @type {{ tag: string, at: number, hint: string }[]} */
	const found = [];
	for (const match of text.matchAll(/@param\s*(?=\{)/g)) {
		const open = match.index + match[0].length;
		const end = braceEnd(text, open);
		if (end === -1) continue;
		for (const mutable of text.slice(open, end).matchAll(/\bMutable\s*</g)) {
			found.push({
				tag: "@param {Mutable<T>}",
				at: open + mutable.index,
				hint: "drop the `Mutable`, as a function may write what it takes over, or type it `MutablyBorrowed<T>` when the caller keeps it"
			});
		}
	}
	return found;
};

/**
 * @param {string} text a JSDoc comment's text
 * @returns {{ tag: string, at: number, hint: string }[]} each `Owned<T>` that names no lifetime: owning is what a type says on its own, as in Rust
 */
const plainOwned = (text) => {
	/** @type {{ tag: string, at: number, hint: string }[]} */
	const found = [];
	for (const match of text.matchAll(/@[a-z]+\s*(?=\{)/gi)) {
		const open = match.index + match[0].length;
		const end = braceEnd(text, open);
		if (end === -1) continue;
		const type = text.slice(open, end);
		for (const owned of type.matchAll(/\bOwned\s*</g)) {
			let depth = 1;
			let hasLifetime = false;
			for (let i = owned.index + owned[0].length; depth > 0; i++) {
				const char = type[i];
				if (char === undefined) break;
				if ("<({[".includes(char)) depth++;
				// An arrow's `=>` closes no type argument.
				else if (char === ">" && type[i - 1] === "=") continue;
				else if (">)}]".includes(char)) depth--;
				else if (char === "," && depth === 1) hasLifetime = true;
			}
			if (hasLifetime) continue;
			found.push({
				tag: "Owned<T>",
				at: open + owned.index,
				hint: 'write `T` alone, which is owned as in Rust, or name what it borrows, `Owned<T, "a">`'
			});
		}
	}
	return found;
};

// What stands before a tag on its line: nothing, or other tags.
const TAG_LINE_REGEXP =
	/^[\s/*]*(?:(?:@[\w$]+(?:[ \t]+[\w$.]+)?|'[\w$]+)[ \t]+)*$/;

/**
 * @param {string} text a JSDoc comment's text
 * @returns {{ tag: string, at: number, hint: string }[]} each ownership tag and bare lifetime in it, and the type that says the same
 */
const writtenTags = (text) =>
	[
		...Array.from(text.matchAll(REMOVED_MARKER_REGEXP), (match) => ({
			tag: `@${match[1]}`,
			at: match.index + match[0].indexOf("@"),
			hint: /** @type {string} */ (REMOVED_MARKERS.get(match[1]))
		})),
		...Array.from(text.matchAll(COMPILED_TAG_REGEXP), (match) => ({
			tag: `@ironclad ${match[1]}`,
			at: match.index + match[0].indexOf("@"),
			hint:
				match[1] === "strict" || match[1] === "dynamic"
					? "drop it, as types choose: what is typed with ownership is strict, the rest dynamic, and `--strict` or `--dynamic` decides for all"
					: match[1] === "never"
						? "write `@implements {NodeOnly}` on the class, or `@returns {CompiledAs<T, never>}` on the overload"
						: "type it `CompiledAs<T, U>`, what it is to ironclad second"
		})),
		...Array.from(text.matchAll(BARE_LIFETIME_REGEXP), (match) => ({
			tag: STATIC_LIFETIME,
			at: match.index + match[0].indexOf("'"),
			hint: 'name it as its type\'s second argument, `RefCell<T, "static">`'
		}))
	].filter(({ at }) =>
		// One inside a sentence is prose.
		TAG_LINE_REGEXP.test(text.slice(text.lastIndexOf("\n", at) + 1, at))
	);

/**
 * Each type a comment writes that says no ownership where it is.
 * @param {string} text a JSDoc comment's text
 * @returns {{ tag: string, at: number, hint: string }[]} each as written, where it is, and what to write instead
 */
const removedMarkers = (text) => [
	...mutableParameters(text),
	...plainOwned(text)
];

// Ownership written as a type, `@param {Borrowed<T>} p`, as Rust writes `&T`:
// each wrapper `ironclad.d.ts` declares, and the marker it stands for.
const OWNERSHIP_TYPES = new Map([
	["Borrowed", "borrow"],
	["MutablyBorrowed", "borrowMut"],
	["Mutable", "mut"],
	["Owned", "move"],
	["Rc", "shared"],
	["Weak", null],
	["Cell", "cell"],
	["RefCell", "cell"],
	["RawPointer", "unsafe"],
	["FnOnce", "once"],
	["Move", "move"]
]);

// One of them anywhere in a type: it says who owns something.
const OWNERSHIP_WRAPPER_REGEXP = new RegExp(
	`(?<![\\w$.])(?:${[...OWNERSHIP_TYPES.keys()].join("|")})\\s*<`
);

const OWNERSHIP_TYPE_REGEXP = new RegExp(
	`^\\s*(${[...OWNERSHIP_TYPES.keys()].join("|")})<([^]*)>\\s*(=?)\\s*$`
);

/**
 * @param {string} type a JSDoc type
 * @returns {{ kind: string | null, inner: string, lifetime: string | null, outlives: string | null } | null} the marker an ownership wrapper around the whole type stands for, the type it wraps, `T=` kept optional, the lifetime its second argument names, `Borrowed<T, "a">` as `'a`, and the one that lifetime outlives, `"a: b"` as Rust's `'a: 'b`
 */
const ownershipOf = (type) => {
	const found = OWNERSHIP_TYPE_REGEXP.exec(type);
	if (found === null) return null;
	// `Borrowed<A> | Borrowed<B>` is no one wrapper: its `<` and `>` pair up early.
	let depth = 0;
	let comma = -1;
	for (let index = 0; index < found[2].length; index++) {
		const char = found[2][index];
		if (char === "<" || char === "(" || char === "{" || char === "[") {
			depth++;
		} else if (
			// An arrow's `=>` closes no type argument.
			(char === ">" && found[2][index - 1] !== "=") ||
			char === ")" ||
			char === "}" ||
			char === "]"
		) {
			if (--depth < 0) return null;
		} else if (char === "," && depth === 0) {
			comma = index;
		}
	}
	const named =
		comma === -1
			? null
			: /^\s*["']([A-Za-z_$][\w$]*)(?:\s*:\s*([A-Za-z_$][\w$]*))?["']\s*$/.exec(
					found[2].slice(comma + 1)
				);
	return {
		kind: /** @type {string | null} */ (OWNERSHIP_TYPES.get(found[1])),
		inner: `${(named === null ? found[2] : found[2].slice(0, comma)).trim()}${found[3]}`,
		lifetime: named === null ? null : `'${named[1]}`,
		outlives: named === null || named[2] === undefined ? null : `'${named[2]}`
	};
};

// The method that drops its class, `/** @drop */ close() {}`, where no
// `[Symbol.dispose]()` is written.
const DROP_TAG_REGEXP = /(?:^|[\s*])@drop(?![\w$-])/;

// A class only Node.js runs, which compiled code leaves out: `@implements {NodeOnly}`.
const NODE_ONLY_CLASS_REGEXP = /(?:^|[\s*])@implements\s*\{\s*NodeOnly\s*\}/;

/**
 * @param {string} text a JSDoc comment's text
 * @returns {boolean} whether it is an `@overload` no compiled code calls, `@returns {CompiledAs<T, never>}`
 */
const isNodeOnlyOverload = (text) => {
	if (!text.includes("@overload")) return false;
	const returns = /@returns?\s*(?=\{)/.exec(text);
	if (returns === null) return false;
	const open = returns.index + returns[0].length;
	const end = braceEnd(text, open);
	const compiledAs =
		end === -1 ? null : compiledAsOf(text.slice(open + 1, end - 1));
	return compiledAs !== null && compiledAs.compiled === "never";
};

// A field that is a raw pointer, Rust's `*mut T`: typed `RawPointer<T>`.
const RAW_FIELD_REGEXP = /(?:^|[\s*])@(?:type|satisfies)\s*\{\s*RawPointer\s*</;

// A field written through a shared borrow, Rust's `Cell`: typed `Cell<T>` or
// `RefCell<T>`.
const CELL_FIELD_REGEXP =
	/(?:^|[\s*])@(?:type|satisfies)\s*\{\s*(?:Ref)?Cell\s*</;

// `Weak<C>`, perhaps absent: the whole of a type.
const WEAK_TYPE_REGEXP =
	/^\s*\(?\s*Weak\s*<[^<>{}|]+>\s*\)?\s*(?:\|\s*(?:null|undefined)\s*)*=?\s*$/;

// A field typed `Weak<C>`.
const WEAK_FIELD_REGEXP =
	/(?:^|[\s*])@(?:type|satisfies)\s*\{\s*\(?\s*Weak\s*</;

// `Int32Array<ArrayBuffer>`: TypeScript's buffer argument, which wasm's one
// memory has no use for.
const TYPED_ARRAY_BUFFER_REGEXP =
	/\b((?:Int8|Uint8|Uint8Clamped|Int16|Uint16|Int32|Uint32|Float32|Float64|BigInt64|BigUint64)Array)<\s*(?:ArrayBuffer|ArrayBufferLike|SharedArrayBuffer)\s*>/g;

/**
 * @param {string} type a JSDoc type
 * @returns {{ typescript: string, compiled: string } | null} what `CompiledAs<T, U>` around the whole type says: `T` to TypeScript, `U` to ironclad
 */
const compiledAsOf = (type) => {
	const found = /^\s*CompiledAs\s*<([^]*)>\s*$/.exec(type);
	if (found === null) return null;
	let depth = 0;
	for (let index = 0; index < found[1].length; index++) {
		const char = found[1][index];
		if ("<({[".includes(char)) {
			depth++;
		} else if (">)}]".includes(char) && found[1][index - 1] !== "=") {
			if (--depth < 0) return null;
		} else if (char === "," && depth === 0) {
			return {
				typescript: found[1].slice(0, index).trim(),
				compiled: found[1].slice(index + 1).trim()
			};
		}
	}
	return null;
};

/**
 * A class typed `Rc<C>` or `Weak<C>` somewhere: its
 * instances count their holders, as Rust's `Rc<C>` and `Weak<C>` do.
 * @typedef {object} CountedClass
 * @property {string} name the class
 * @property {boolean} weak whether it is held by a `Weak<C>`
 * @property {string} wrapper the type as written, `Weak`
 * @property {boolean} misplaced whether it is a `Weak<C>` inside another type, or a `@typedef`'s, where no field keeps it alone
 * @property {number} at where it is written
 */

/**
 * @param {string} code a source
 * @returns {CountedClass[]} each class it types `Rc<C>` or `Weak<C>`
 */
const countedClasses = (code) => {
	/** @type {CountedClass[]} */
	const found = [];
	if (!/\b(?:Rc|Weak)\s*</.test(code)) return found;
	for (const block of code.matchAll(/\/\*\*(?:[^*]|\*(?!\/))*\*\//g)) {
		for (const tag of block[0].matchAll(
			/@(type|param|returns?|satisfies|typedef|property)\s*(?=\{)/g
		)) {
			const open = tag.index + tag[0].length;
			const end = braceEnd(block[0], open);
			if (end === -1) continue;
			const type = block[0].slice(open + 1, end - 1);
			for (const use of type.matchAll(
				/\b(Rc|Weak)\s*<\s*([A-Za-z_$][\w$]*)/g
			)) {
				const weak = use[1] === "Weak";
				found.push({
					name: use[2],
					weak,
					wrapper: use[1],
					misplaced:
						weak &&
						(tag[1] === "typedef" ||
							tag[1] === "property" ||
							!WEAK_TYPE_REGEXP.test(type)),
					at: block.index + open + 1 + use.index
				});
			}
		}
	}
	return found;
};

/**
 * Each JSDoc block whose `@returns {CompiledAs<T, V>}` names a constant `V`, an
 * empty array `[]` or `typeof f`: compiled, the function returns it, or `f` of its own arguments.
 * @param {string} code a source
 * @returns {{ value: string, end: number }[]} each constant, and where its block ends
 */
const compiledValues = (code) => {
	/** @type {{ value: string, end: number }[]} */
	const found = [];
	if (!code.includes("CompiledAs")) return found;
	for (const block of code.matchAll(/\/\*\*(?:[^*]|\*(?!\/))*\*\//g)) {
		const returns = /@returns?\s*(?=\{)/.exec(block[0]);
		if (returns === null) continue;
		const open = returns.index + returns[0].length;
		const end = braceEnd(block[0], open);
		if (end === -1) continue;
		const compiledAs = compiledAsOf(block[0].slice(open + 1, end - 1));
		if (
			compiledAs !== null &&
			/^(?:null|undefined|true|false|-?\d+(?:\.\d+)?|\[\]|typeof\s+[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)$/.test(
				compiledAs.compiled
			)
		) {
			found.push({
				value: compiledAs.compiled,
				end: block.index + block[0].length
			});
		}
	}
	return found;
};

/**
 * @param {string} type a JSDoc type
 * @returns {string} it without the ownership wrappers around it, `Borrowed<Node>` as `Node`, `CompiledAs<T, U>` as `T`, and a typed array without its buffer argument
 */
const withoutOwnership = (type) => {
	const compiledAs = compiledAsOf(type);
	if (compiledAs !== null) return withoutOwnership(compiledAs.typescript);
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
 * Each marker a function's JSDoc names a parameter by: the wrapper of its
 * `@param` type, `@param {Borrowed<T>} p`.
 * @param {string} doc a function's JSDoc
 * @returns {{ kind: string, name: string, lifetime: string | null, outlives: string | null }[]} each marker, as the tools spell it, the parameter or `this` it names, its lifetime and the one that outlives
 */
const namedMarkers = (doc) => {
	/** @type {{ kind: string, name: string, lifetime: string | null, outlives: string | null }[]} */
	const found = [];
	for (const match of doc.matchAll(/@param\s*(?=\{)/g)) {
		const open = match.index + match[0].length;
		const end = braceEnd(doc, open);
		if (end === -1) continue;
		const owned = ownershipOf(doc.slice(open + 1, end - 1));
		const name = /^\s*\[?([A-Za-z_$][\w$]*)/.exec(doc.slice(end));
		if (owned !== null && owned.kind !== null && name !== null) {
			found.push({
				kind: owned.kind,
				name: name[1],
				lifetime: owned.lifetime,
				outlives: owned.outlives
			});
		}
	}
	return found;
};

/**
 * @param {string} type a JSDoc type
 * @returns {string | null} the lifetime its ownership wrapper names, `Borrowed<T, "a">` as `'a`
 */
const lifetimeOf = (type) => {
	const owned = ownershipOf(type);
	return owned === null ? null : owned.lifetime;
};

/**
 * @param {string} text a binding's JSDoc
 * @returns {string | null} the marker the wrapper of its `@type` stands for, `@type {Mutable<T>}` Rust's `let mut`; or of its `@satisfies`, which keeps a literal's own type
 */
const typeMarker = (text) => {
	const markers = typeMarkers(text);
	return markers.length === 0 ? null : markers[0];
};

/**
 * @param {string} text a binding's JSDoc
 * @returns {string[]} the marker of each wrapper its `@type` nests, outermost first: `Mutable<Rc<T>>` is `mut` and `shared`, Rust's `let mut x: Rc<T>`
 */
const typeMarkers = (text) => {
	/** @type {string[]} */
	const markers = [];
	const match = /@(?:type|satisfies)\s*(?=\{)/.exec(text);
	if (match === null) return markers;
	const open = match.index + match[0].length;
	const end = braceEnd(text, open);
	if (end === -1) return markers;
	// `MutablyBorrowed<T> | undefined`: Rust's `Option<&mut T>`.
	const type = text
		.slice(open + 1, end - 1)
		.replace(/(?:\s*\|\s*(?:null|undefined))+\s*$/, "");
	for (
		let owned = ownershipOf(type);
		owned !== null;
		owned = ownershipOf(owned.inner)
	) {
		if (owned.kind !== null) markers.push(owned.kind);
	}
	return markers;
};

/**
 * @param {string} text a binding's JSDoc
 * @returns {string | null} the lifetime the wrapper of its `@type` names, `Mutable<T, "static">` as `'static`
 */
const typeLifetime = (text) => {
	const match = /@(?:type|satisfies)\s*(?=\{)/.exec(text);
	if (match === null) return null;
	const open = match.index + match[0].length;
	const end = braceEnd(text, open);
	return end === -1 ? null : lifetimeOf(text.slice(open + 1, end - 1));
};

/**
 * A destructured name's own marker: the wrapper of its field's type, as the
 * type `{ taken: Piece, span: Mutable<Span> }` on `const { taken, span }` writes
 * Rust's `let Rule { taken, mut span }`.
 * @param {string} text a binding's JSDoc
 * @param {string} key the field the name takes
 * @returns {string | null} the marker the wrapper of that field's type stands for
 */
const fieldMarker = (text, key) => {
	const match = /@type\s*(?=\{)/.exec(text);
	if (match === null) return null;
	const open = match.index + match[0].length;
	const end = braceEnd(text, open);
	if (end === -1) return null;
	return typeFieldMarker(text.slice(open + 1, end - 1), key);
};

/**
 * @param {string} written an object type, `{ list: T, cache: Mutable<U> }`, or a
 * tuple, `[T, Mutable<U>]`
 * @param {string} key a field's name, or an element's index
 * @returns {string | null} the marker the wrapper of that field's or element's type stands for
 */
const typeFieldMarker = (written, key) => {
	const type = written.trim();
	const tuple = type.startsWith("[");
	if (!tuple && (!type.startsWith("{") || braceEnd(type, 0) !== type.length)) {
		return null;
	}
	let depth = 0;
	let start = 1;
	let element = 0;
	for (let index = 1; index < type.length; index++) {
		const char = type[index];
		if ("<({[".includes(char)) {
			depth++;
		} else if (">)}]".includes(char) && type[index - 1] !== "=") {
			depth--;
		}
		// A field ends at a top-level `,` or `;`, the last one at the closing bracket.
		if (depth === -1 || (depth === 0 && (char === "," || char === ";"))) {
			const part = type.slice(start, index);
			const field = tuple
				? [part, String(element), part]
				: /^\s*([A-Za-z_$][\w$]*)\??\s*:([^]*)$/.exec(part);
			if (field !== null && field[1] === key) {
				const owned = ownershipOf(field[2]);
				return owned === null ? null : owned.kind;
			}
			element++;
			start = index + 1;
			if (depth === -1) break;
		}
	}
	return null;
};

module.exports = {
	CELL_FIELD_REGEXP,
	DROP_TAG_REGEXP,
	NODE_ONLY_CLASS_REGEXP,
	OBJECT_SITE_TYPES,
	OWNERSHIP_WRAPPER_REGEXP,
	RAW_FIELD_REGEXP,
	STATIC_LIFETIME,
	WEAK_FIELD_REGEXP,
	braceEnd,
	compiledAsOf,
	compiledValues,
	countedClasses,
	fieldMarker,
	isNodeOnlyOverload,
	lifetimeOf,
	namedMarkers,
	removedMarkers,
	typeFieldMarker,
	typeLifetime,
	typeMarker,
	typeMarkers,
	withoutOwnership,
	writtenTags
};
