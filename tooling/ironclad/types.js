/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What a JSDoc type stands for, across files: the members of its union once
 * every `@typedef`, `@import`, `import("…")` and indexed type `T["key"]` in it
 * is followed. Only what the checks need: a member it cannot read stays as written.
 */

const path = require("path");
const {
	hasTypes,
	isFile,
	isTypeScript,
	readSource,
	resolveSource,
	wantTypes
} = require("./externals");
const { compiledAsOf, withoutOwnership } = require("./markers");

/**
 * @typedef {object} Property
 * @property {string} type its type
 * @property {boolean} optional whether it may be left out, so read as `undefined`
 */

/**
 * @typedef {object} FileTypes
 * @property {string} filename the file's absolute path
 * @property {Map<string, string>} aliases each `@typedef {T} Name`, by name
 * @property {Map<string, Map<string, Property>>} properties each `@typedef {object}`'s `@property` tags, by name
 * @property {Map<string, { request: string, name: string }>} imports each name an `@import` brings in, by its local name
 * @property {Map<string, Set<string>>} cells each `@typedef`'s fields its comment types `Cell<T>` or `RefCell<T>`, by name
 * @property {Map<string, string[]>} templates each generic `@typedef`'s `@template` names, in order, by name
 * @property {Map<string, { request: string, name: string }>} required each name a top-level `require` brings in, by its local name
 * @property {Set<string>} classes each class it declares at its top level, by name
 * @property {string | null} exported the one binding it exports whole, `module.exports = Module`
 * @property {Map<string, string>} compiled each `@typedef {CompiledAs<T, C>}`, with the class `C` its values compile as, by name
 */

// A class at the top of a file, and the one binding a file exports whole.
const CLASS_REGEXP = /^class ([A-Za-z_$][\w$]*)/gm;
const EXPORTED_REGEXP = /^module\.exports = ([A-Za-z_$][\w$]*);/m;

/** @type {Map<string, FileTypes | null>} */
const cache = new Map();

// Nested deeper than this, a type is left as written.
const MAX_DEPTH = 16;

// Where the compiler's number types (`i32`, `u8`, `f64`, …) are declared.
const DECLARATIONS_FILE = path.join(__dirname, "ironclad.d.ts");

/**
 * @param {string} text text holding a `{` at `start`
 * @param {number} start where the `{` is
 * @returns {[string, number] | null} what the braces hold, and the offset past them
 */
const braced = (text, start) => {
	let depth = 0;
	for (let index = start; index < text.length; index++) {
		const char = text[index];
		if (char === '"' || char === "'") {
			// A string literal type's braces are its text, `"{"`.
			const close = text.indexOf(char, index + 1);
			if (close !== -1) index = close;
		} else if (char === "{") {
			depth++;
		} else if (char === "}" && --depth === 0) {
			return [text.slice(start + 1, index).trim(), index + 1];
		}
	}
	return null;
};

/**
 * @param {string} text a JSDoc comment's text
 * @param {string} tag the tag, such as `type`
 * @returns {string | null} the type the first such tag writes
 */
const tagType = (text, tag) => {
	const match = new RegExp(`@${tag}\\s*(?=\\{)`).exec(text);
	if (match === null) return null;
	const found = braced(text, match.index + match[0].length);
	// `Borrowed<T>` is `T` whose owner lends it: the marker it stands for is read apart.
	return found && withoutOwnership(found[0]);
};

/**
 * @param {string} text a JSDoc comment's text
 * @param {string} tag the tag, such as `param`
 * @returns {number} the offset past the braces of the first such tag, `-1` for none
 */
const tagEnd = (text, tag) => {
	const match = new RegExp(`@${tag}\\s*(?=\\{)`).exec(text);
	if (match === null) return -1;
	const found = braced(text, match.index + match[0].length);
	return found === null ? -1 : found[1];
};

/**
 * @param {string} type a type
 * @param {string} separator `|` for a union
 * @returns {string[]} its parts at the top level, outside every bracket and string
 */
const splitTopLevel = (type, separator) => {
	if (!type.includes(separator)) return [type.trim()];
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	/** @type {string | null} */
	let quote = null;
	let part = "";
	for (const char of type) {
		if (quote !== null) {
			if (char === quote) quote = null;
		} else if (char === '"' || char === "'" || char === "`") {
			quote = char;
		} else if ("{<([".includes(char)) {
			depth++;
		} else if ("}>)]".includes(char)) {
			depth--;
		} else if (depth === 0 && char === separator) {
			parts.push(part.trim());
			part = "";
			continue;
		}
		part += char;
	}
	parts.push(part.trim());
	return parts;
};

/**
 * @param {string} text a file's source
 * @returns {string[]} each JSDoc block, one for each `@typedef` where a block has more than one
 */
const typedefsOf = (text) => {
	/** @type {string[]} */
	const blocks = [];
	for (const comment of text.match(/\/\*\*[\s\S]*?\*\//g) || []) {
		let from = 0;
		let next = comment.indexOf("@typedef");
		while (
			next !== -1 &&
			(next = comment.indexOf("@typedef", next + 8)) !== -1
		) {
			blocks.push(comment.slice(from, next));
			from = next;
		}
		blocks.push(comment.slice(from));
	}
	return blocks;
};

/**
 * @param {string} text a file's source
 * @returns {Map<string, { request: string, name: string }>} each name a `require` at its top level brings in, `default` for all it exports
 */
const requiredNames = (text) => {
	/** @type {Map<string, { request: string, name: string }>} */
	const names = new Map();
	for (const [, listed, whole, request] of text.matchAll(
		/^const (?:\{([^{}=]*)\}|([A-Za-z_$][\w$]*)) = require\("(\.[^"]*)"\)/gm
	)) {
		if (whole !== undefined) {
			names.set(whole, { request, name: "default" });
			continue;
		}
		for (const [, name, , local = name] of listed
			.replace(/\/\/[^\n]*/g, "")
			.matchAll(/([A-Za-z_$][\w$]*)(\s*:\s*([A-Za-z_$][\w$]*))?/g)) {
			names.set(local, { request, name });
		}
	}
	return names;
};

/**
 * @param {string} filename a file's absolute path
 * @returns {FileTypes | null} the types it declares and imports, `null` when unreadable
 */
const fileTypes = (filename) => {
	const cached = cache.get(filename);
	if (cached !== undefined) return cached;
	/** @type {string} */
	let text;
	try {
		text = readSource(filename);
	} catch (_err) {
		cache.set(filename, null);
		return null;
	}
	/** @type {FileTypes} */
	const types = {
		filename,
		aliases: new Map(),
		properties: new Map(),
		imports: new Map(),
		cells: new Map(),
		templates: new Map(),
		compiled: new Map(),
		classes: new Set(
			Array.from(text.matchAll(CLASS_REGEXP), (found) => found[1])
		),
		required: requiredNames(text),
		exported: null
	};
	const exported = EXPORTED_REGEXP.exec(text);
	if (exported !== null) types.exported = exported[1];
	if (filename.endsWith(".d.ts")) {
		const aliasRegexp = /^export type ([A-Za-z_$][\w$]*) = ([^;]+);/gm;
		for (
			let match = aliasRegexp.exec(text);
			match !== null;
			match = aliasRegexp.exec(text)
		) {
			types.aliases.set(match[1], match[2].trim());
		}
	}
	for (const comment of text.match(/\/\*\*[\s\S]*?\*\//g) || []) {
		const importMatch =
			/@import\s+(?:\{([^}]*)\}|([A-Za-z_$][\w$]*))(?:\s*,\s*\{([^}]*)\})?\s+from\s+["']([^"']+)["']/.exec(
				comment
			);
		if (importMatch !== null) {
			const request = importMatch[4];
			if (importMatch[2]) {
				types.imports.set(importMatch[2], { request, name: "default" });
			}
			for (const list of [importMatch[1], importMatch[3]]) {
				if (!list) continue;
				for (const entry of list.split(",")) {
					// a multi-line import keeps each line's leading `*`
					const [name, local = name] = entry
						.replace(/[*\s]+/g, " ")
						.trim()
						.split(/\s+as\s+/, 2);
					if (name) types.imports.set(local, { request, name });
				}
			}
		}
	}
	for (const comment of typedefsOf(text)) {
		const typedef = /@typedef\s*(?=\{)/.exec(comment);
		if (typedef === null) continue;
		const found = braced(comment, typedef.index + typedef[0].length);
		if (found === null) continue;
		const name = /^\s*([A-Za-z_$][\w$]*)/.exec(comment.slice(found[1]));
		if (name === null) continue;
		// `CompiledAs<T, U>`: TypeScript's `T`, compiled as `U`.
		const compiledAs = compiledAsOf(found[0]);
		types.aliases.set(
			name[1],
			compiledAs === null ? found[0] : compiledAs.typescript
		);
		if (compiledAs !== null) types.compiled.set(name[1], compiledAs.compiled);
		// A field typed `Cell<T>` or `RefCell<T>`: written through a shared borrow.
		const cells = !comment.includes("Cell")
			? []
			: [
					...[
						...found[0].matchAll(
							/([A-Za-z_$][\w$]*)\??\s*:\s*(?:Ref)?Cell\s*</g
						)
					].map((cell) => cell[1]),
					...[
						...comment.matchAll(
							/@property\s*\{\s*(?:Ref)?Cell\s*<[^\n]*\}=?\s*\[?([A-Za-z_$][\w$]*)/g
						)
					].map((cell) => cell[1])
				];
		if (cells.length > 0) types.cells.set(name[1], new Set(cells));
		const templates = templateNames(comment);
		if (templates.length > 0) types.templates.set(name[1], templates);
		/** @type {Map<string, Property>} */
		const properties = new Map();
		const propertyRegexp = /@property\s*(?=\{)/g;
		for (
			let match = propertyRegexp.exec(comment);
			match !== null;
			match = propertyRegexp.exec(comment)
		) {
			const property = braced(comment, match.index + match[0].length);
			if (property === null) continue;
			const key = /^\s*(\[)?([A-Za-z_$][\w$]*)/.exec(
				comment.slice(property[1])
			);
			if (key === null) continue;
			properties.set(key[2], {
				type: property[0].replace(/[=]$/, ""),
				optional: Boolean(key[1]) || property[0].endsWith("=")
			});
		}
		if (properties.size > 0) types.properties.set(name[1], properties);
	}
	cache.set(filename, types);
	return types;
};

/**
 * @param {string} comment a JSDoc block
 * @returns {string[]} each name its `@template` tags declare, in order
 */
const templateNames = (comment) =>
	[
		...comment.matchAll(
			/@template\s+(?:\{(?:[^{}]|\{[^{}]*\})*\}\s*)?([A-Za-z_$][\w$]*(?:\s*,\s*[A-Za-z_$][\w$]*)*)/g
		)
	].flatMap((found) => found[1].split(/\s*,\s*/));

/**
 * @param {string} name a generic `@typedef`'s name, perhaps imported
 * @param {string} filename the file it is written in
 * @returns {string[]} its `@template` names, in order; none for one that is not generic
 */
const templatesOf = (name, filename) => {
	const types = fileTypes(filename);
	if (types === null) return [];
	const own = types.templates.get(name);
	if (own !== undefined || types.aliases.has(name)) return own || [];
	const imported = types.imports.get(name);
	if (imported === undefined) return [];
	const target = resolveRequest(filename, imported.request);
	return target === null ? [] : templatesOf(imported.name, target);
};

/**
 * @param {string} name a type name, perhaps imported
 * @param {string} filename the file it is written in
 * @returns {{ className: string, filename: string } | null} the class its values compile as, when the `@typedef` declaring it is `CompiledAs<T, C>`, and the file declaring the typedef
 */
const compiledAs = (name, filename) => {
	const types = fileTypes(filename);
	if (types === null) return null;
	const own = types.compiled.get(name);
	if (own !== undefined) return { className: own, filename };
	if (types.aliases.has(name)) return null;
	const imported = types.imports.get(name);
	if (imported === undefined) return null;
	const target = resolveRequest(filename, imported.request);
	return target === null ? null : compiledAs(imported.name, target);
};

// Each file a request was found as, by the directory asking for it and the request.
/** @type {Map<string, Map<string, string>>} */
const resolved = new Map();

/**
 * @param {string | null} filename a file's absolute path
 * @returns {string | null} it, when its types can be read; else it is wanted, and they can be later
 */
const readable = (filename) => {
	if (filename === null || hasTypes(filename)) return filename;
	wantTypes(filename);
	return null;
};

/**
 * @param {string} from the importing file's absolute path
 * @param {string} request what it imports, as written
 * @returns {string | null} the imported file's absolute path, for a request that is a path
 */
const resolveRequest = (from, request) => {
	if (!request.startsWith(".") && !path.isAbsolute(request)) return null;
	const isTyped = isTypeScript(from);
	const directory = path.dirname(from);
	let requests = resolved.get(directory);
	if (requests === undefined) {
		requests = new Map();
		resolved.set(directory, requests);
	}
	const known = isTyped ? undefined : requests.get(request);
	if (known !== undefined) return known;
	const base = path.resolve(directory, request);
	if (isTyped) return readable(resolveSource(from, base));
	for (const candidate of [
		base,
		`${base}.js`,
		`${base}.d.ts`,
		path.join(base, "index.js")
	]) {
		if (isFile(candidate)) {
			requests.set(request, candidate);
			return candidate;
		}
	}
	return readable(resolveSource(from, base));
};

/**
 * @param {string} name a type name, perhaps imported
 * @param {string} filename the file it is written in
 * @returns {{ name: string, filename: string } | null} the class it names and the file declaring that, `null` when it names none
 */
const classOf = (name, filename) => {
	const types = fileTypes(filename);
	if (types === null || types.aliases.has(name)) return null;
	const own = name === "default" ? types.exported : name;
	if (own === null) return null;
	if (types.classes.has(own)) return { name: own, filename };
	const imported = types.imports.get(own) || types.required.get(own);
	if (imported === undefined) return null;
	const target = resolveRequest(filename, imported.request);
	return target === null ? null : classOf(imported.name, target);
};

// What each file names a type another declares, by that file and its name there.
/** @type {WeakMap<Map<string, { request: string, name: string }>, Map<string, string>>} */
let importedNames = new WeakMap();

/**
 * Names in one file what another declares, as an `@import` of it would:
 * `import("./file").Name`, and a name a type another file writes holds.
 * @param {string} name a type's name in the file declaring or importing it, `default` for what that exports whole
 * @param {string} request that file, as the first one names it
 * @param {string} filename the file to name it in
 * @returns {string} its name there
 */
const importedAs = (name, request, filename) => {
	const types = fileTypes(filename);
	const target = resolveRequest(filename, request);
	if (types === null || target === null) return name;
	let known = importedNames.get(types.imports);
	if (known === undefined) {
		known = new Map();
		for (const [local, imported] of types.imports) {
			const from = resolveRequest(filename, imported.request);
			const place = `${from}\0${imported.name}`;
			if (!known.has(place)) known.set(place, local);
		}
		importedNames.set(types.imports, known);
	}
	const place = `${target}\0${name}`;
	const found = known.get(place);
	if (found !== undefined) return found;
	const local = `$import$${types.imports.size}$${name}`;
	types.imports.set(local, { request, name });
	known.set(place, local);
	return local;
};

/**
 * @param {string} name a type name
 * @param {string} filename the file it is written in
 * @returns {{ type: string, filename: string } | null} what it is declared as, and where
 */
const lookup = (name, filename) => {
	const types = fileTypes(filename);
	if (types === null) return null;
	const alias = types.aliases.get(name);
	if (alias !== undefined) return { type: alias, filename };
	const imported = types.imports.get(name);
	if (imported === undefined) return null;
	const target = resolveRequest(filename, imported.request);
	if (target === null) return null;
	return lookup(imported.name, target);
};

/**
 * @param {string} name a type name
 * @param {string} filename the file it is written in
 * @returns {{ properties: Map<string, Property>, filename: string } | null} its declared properties, and where
 */
const lookupProperties = (name, filename) => {
	const types = fileTypes(filename);
	if (types === null) return null;
	const properties = types.properties.get(name);
	if (properties !== undefined) return { properties, filename };
	const alias = types.aliases.get(name);
	if (alias !== undefined && /^[A-Za-z_$][\w$]*$/.test(alias)) {
		return lookupProperties(alias, filename);
	}
	const imported = types.imports.get(name);
	if (imported === undefined) return null;
	const target = resolveRequest(filename, imported.request);
	return target === null ? null : lookupProperties(imported.name, target);
};

/**
 * @param {string} name a `@typedef {object}` name, perhaps imported
 * @param {string} filename the file it is written in
 * @returns {{ properties: Map<string, string>, filename: string } | null} each property's type as written, `=` after one that may be left out, and the file declaring them
 */
const typedefProperties = (name, filename) => {
	const found = lookupProperties(name, filename);
	if (found === null) return null;
	/** @type {Map<string, string>} */
	const properties = new Map();
	for (const [key, { type, optional }] of found.properties) {
		properties.set(key, optional ? `${type}=` : type);
	}
	return { properties, filename: found.filename };
};

/**
 * @param {string} type a JSDoc type
 * @param {string} filename the absolute path of the file it is written in
 * @param {number=} depth how many names were followed to reach it
 * @returns {string[]} the members of its union, each name followed to what it stands for
 */
const members = (type, filename, depth = 0) => {
	/** @type {string[]} */
	const result = [];
	for (let part of splitTopLevel(type, "|")) {
		if (part.endsWith("=")) {
			result.push("undefined");
			part = part.slice(0, -1).trim();
		}
		while (part.startsWith("(") && part.endsWith(")")) {
			part = part.slice(1, -1).trim();
		}
		if (depth >= MAX_DEPTH) {
			result.push(part);
			continue;
		}
		const indexed = /^(.+)\[\s*(["'])([^"']+)\2\s*\]$/.exec(part);
		if (indexed !== null) {
			const owner = indexed[1].trim();
			const found = /^[A-Za-z_$][\w$]*$/.test(owner)
				? lookupProperties(owner, filename)
				: null;
			const property = found && found.properties.get(indexed[3]);
			if (found && property) {
				if (property.optional) result.push("undefined");
				result.push(...members(property.type, found.filename, depth + 1));
				continue;
			}
		}
		const imported =
			/^import\(\s*["']([^"']+)["']\s*\)(?:\.([A-Za-z_$][\w$]*))?$/.exec(part);
		if (imported !== null && imported[2]) {
			const target = resolveRequest(filename, imported[1]);
			const found = target && lookup(imported[2], target);
			if (found) {
				result.push(...members(found.type, found.filename, depth + 1));
				continue;
			}
		}
		if (/^[A-Za-z_$][\w$]*$/.test(part)) {
			const found = lookup(part, filename);
			if (found && found.type !== part) {
				result.push(...members(found.type, found.filename, depth + 1));
				continue;
			}
		}
		result.push(part);
	}
	return result;
};

/** @type {Map<string, string[] | null>} */
const literalUnions = new Map();

/**
 * @param {string} type a JSDoc type
 * @param {string} filename the absolute path of the file it is written in
 * @returns {string[] | null} its members, when it is a union of two or more string literals only
 */
const literalUnion = (type, filename) => {
	const key = `${filename}\0${type}`;
	const known = literalUnions.get(key);
	if (known !== undefined) return known;
	/** @type {Set<string>} */
	const literals = new Set();
	let isLiteral = true;
	for (const member of members(type, filename)) {
		const match = /^(["'])([^"']*)\1$/.exec(member);
		if (match === null) {
			isLiteral = false;
			break;
		}
		literals.add(match[2]);
	}
	const found = isLiteral && literals.size > 1 ? [...literals] : null;
	literalUnions.set(key, found);
	return found;
};

/** @type {Map<string, boolean>} */
const integerConstants = new Map();

/**
 * @typedef {object} Constants
 * @property {string} source the file's source they were read from
 * @property {Set<string>} integers each top-level constant written as an integer
 * @property {string[]} requests each file it requires or takes types from, as written
 */

/** @type {Map<string, Constants>} by the file's absolute path */
const constantsRead = new Map();

/**
 * @param {string} filename a file's absolute path
 * @returns {Constants} what of it tells an integer constant
 */
const constantsOf = (filename) => {
	const source = readSource(filename);
	const known = constantsRead.get(filename);
	if (known !== undefined && known.source === source) return known;
	const read = {
		source,
		integers: new Set(
			Array.from(
				source.matchAll(/^const ([\w$]+) = -?\d{1,9};/gm),
				([, name]) => name
			)
		),
		requests: Array.from(
			source.matchAll(/(?:require\(|^\/\*\* @import .* from )"(\.[^"]+)"/gm),
			([, request]) => request
		)
	};
	constantsRead.set(filename, read);
	return read;
};

/**
 * Forgets what was found of types while one of a file not read yet was missing.
 * @returns {void}
 */
const forgetFound = () => {
	recursiveRecords.clear();
	literalUnions.clear();
	integerConstants.clear();
	importedNames = new WeakMap();
};

/**
 * @param {string} name a constant
 * @param {string} filename the absolute path of the file naming it
 * @returns {boolean} whether it is written `const NAME = 1;`, there or in a file that one requires or takes types from
 */
const isIntegerConstant = (name, filename) => {
	const key = `${filename}\0${name}`;
	const known = integerConstants.get(key);
	if (known !== undefined) return known;
	// A cycle of files finds it in neither.
	integerConstants.set(key, false);
	const { integers, requests } = constantsOf(filename);
	let found = integers.has(name);
	// Named there by the file it is required from, or one whose types it imports.
	for (const request of requests) {
		if (found) break;
		const from = resolveRequest(filename, request);
		found = from !== null && isIntegerConstant(name, from);
	}
	integerConstants.set(key, found);
	return found;
};

/**
 * @param {string} type a JSDoc type
 * @param {string} filename the absolute path of the file it is written in
 * @returns {boolean} whether it lets the value be `undefined`, Rust's `Option`
 */
const allowsUndefined = (type, filename) =>
	members(type, filename).includes("undefined");

/**
 * @param {string} type a JSDoc type
 * @param {string} filename the absolute path of the file it is written in
 * @param {number=} depth how many names were followed to reach it
 * @returns {string | null} the compiler's number type it names (`i32`, `u8`, …), `f64` for `number`, or `null` for any other type
 */
const numberType = (type, filename, depth = 0) => {
	const written = type.trim();
	if (written === "number") return "f64";
	if (depth > MAX_DEPTH || !/^[A-Za-z_$][\w$]*$/.test(written)) return null;
	const types = fileTypes(filename);
	if (types === null) return null;
	const alias = types.aliases.get(written);
	if (alias !== undefined) {
		// A file's own `@typedef {number} i32` is `i32`, as `ironclad.d.ts` declares
		// it, so code outside `tooling/` needs no import from there.
		const numbers =
			filename === DECLARATIONS_FILE ? null : fileTypes(DECLARATIONS_FILE);
		return filename === DECLARATIONS_FILE ||
			(numbers !== null && numbers.aliases.get(written) === alias.trim())
			? written
			: numberType(alias, filename, depth + 1);
	}
	const imported = types.imports.get(written);
	if (imported === undefined) {
		// Neither declared nor imported: a global, as the repository's
		// `declarations.d.ts` declares each of `ironclad.d.ts` for TypeScript.
		const numbers = fileTypes(DECLARATIONS_FILE);
		return numbers !== null && numbers.aliases.has(written) ? written : null;
	}
	const target = resolveRequest(filename, imported.request);
	return target === null ? null : numberType(imported.name, target, depth + 1);
};

/**
 * @param {string} name a type name
 * @param {string} filename the file it is written in
 * @returns {string | null} the object type it names, `{ a: T, b?: U }`: a `@typedef` of one, or of `{object}` with `@property` tags
 */
const recordType = (name, filename) => {
	const declared = lookup(name, filename);
	if (declared === null) return null;
	if (/^\{[^]*\}$/.test(declared.type)) return declared.type;
	const found = lookupProperties(name, filename);
	if (found === null || declared.type !== "object") return null;
	return `{ ${[...found.properties]
		.map(([key, { type, optional }]) => `${key}${optional ? "?" : ""}: ${type}`)
		.join(", ")} }`;
};

// Each typedef of an object type that was asked about, by file and name: whether
// its fields lead back to it.
/** @type {Map<string, boolean>} */
const recursiveRecords = new Map();

/**
 * @param {string} name a type name
 * @param {string} filename the file it is written in
 * @returns {{ name: string, filename: string } | null} the typedef it names, an object type whose fields lead back to it, as a tree's node holds nodes: its name and the file declaring it
 */
const recursiveRecord = (name, filename) => {
	const declared = declarationOf(name, filename);
	if (declared === null || recordType(name, filename) === null) return null;
	const key = `${declared.filename}\0${declared.name}`;
	const known = recursiveRecords.get(key);
	if (known !== undefined) return known ? declared : null;
	/** @type {Set<string>} */
	const seen = new Set();
	const pending = [declared];
	let isRecursive = false;
	for (
		let at = pending.pop();
		at !== undefined && !isRecursive;
		at = pending.pop()
	) {
		const type =
			recordType(at.name, at.filename) ||
			/** @type {{ type: string }} */ (lookup(at.name, at.filename)).type;
		// A field's name is no type's.
		for (const [word] of type.matchAll(
			/(?<![\w$."'])[A-Za-z_$][\w$]*(?![\w$"'(]|\??\s*:)/g
		)) {
			const next = declarationOf(word, at.filename);
			if (next === null) continue;
			const place = `${next.filename}\0${next.name}`;
			if (place === key) {
				isRecursive = true;
				break;
			}
			if (seen.has(place)) continue;
			seen.add(place);
			pending.push(next);
		}
	}
	recursiveRecords.set(key, isRecursive);
	return isRecursive ? declared : null;
};

/**
 * @param {string} name a type name, perhaps imported
 * @param {string} filename the file it is written in
 * @returns {{ name: string, filename: string } | null} the `@typedef` it names: its name and the file declaring it
 */
const declarationOf = (name, filename) => {
	const types = fileTypes(filename);
	if (types === null) return null;
	if (types.aliases.has(name)) return { name, filename };
	const imported = types.imports.get(name);
	if (imported === undefined) return null;
	const target = resolveRequest(filename, imported.request);
	return target === null ? null : declarationOf(imported.name, target);
};

/**
 * @param {string} name a type name
 * @param {string} filename the file it is written in
 * @returns {{ members: string[], filename: string } | null} its members' names and where they are declared, when it is a `@typedef` of a union of two or more object types
 */
const layoutUnion = (name, filename) => {
	const declared = lookup(name, filename);
	if (declared === null) return null;
	const members = splitTopLevel(declared.type, "|").map((part) => part.trim());
	return members.length > 1 &&
		members.every(
			(member) =>
				/^[A-Za-z_$][\w$]*$/.test(member) &&
				recordType(member, declared.filename) !== null
		)
		? { members, filename: declared.filename }
		: null;
};

/**
 * @param {string} name a type name
 * @param {string} filename the file it is written in
 * @returns {{ type: string, filename: string } | null} what its `@typedef` is written as, and where, when that is no object type: another name, `@typedef {SyntaxPath} HtmlPath`, or what one names, `ReturnType<typeof f>`
 */
const aliasOf = (name, filename) => {
	const declared = lookup(name, filename);
	return declared !== null &&
		declared.type.trim() !== "object" &&
		!/^\{[^]*\}$/.test(declared.type.trim())
		? { type: declared.type.trim(), filename: declared.filename }
		: null;
};

/**
 * @param {string} owner an object type's name
 * @param {string} key one of its properties
 * @param {string} filename the file it is written in
 * @returns {string | null} the property's type as written, `| undefined` when it may be left out
 */
const propertyType = (owner, key, filename) => {
	const found = lookupProperties(owner, filename);
	const property = found && found.properties.get(key);
	if (!property) return null;
	// In parentheses, so `(a: T) => R | undefined` cannot read as returning `R | undefined`.
	return property.optional ? `(${property.type}) | undefined` : property.type;
};

/**
 * @param {string} name a type name, perhaps imported
 * @param {string} filename the file it is written in
 * @returns {Set<string>} the fields its `@typedef` types `Cell<T>` or `RefCell<T>`
 */
const cellFields = (name, filename) => {
	const types = fileTypes(filename);
	if (types === null) return new Set();
	const own = types.cells.get(name);
	if (own !== undefined) return own;
	const imported = types.aliases.has(name)
		? undefined
		: types.imports.get(name);
	if (imported === undefined) return new Set();
	const target = resolveRequest(filename, imported.request);
	return target === null ? new Set() : cellFields(imported.name, target);
};

/**
 * @param {string} filename a file
 * @returns {{ fields: string[], optional: string[], cells: string[] }[]} each object type it declares or imports with a `Cell<T>` or `RefCell<T>` field: its fields, those that may be left out, and those
 */
const cellRecords = (filename) => {
	const types = fileTypes(filename);
	if (types === null) return [];
	/** @type {{ fields: string[], optional: string[], cells: string[] }[]} */
	const records = [];
	const names = new Set(types.cells.keys());
	for (const name of types.imports.keys()) names.add(name);
	for (const name of names) {
		const cells = cellFields(name, filename);
		if (cells.size === 0) continue;
		const declared = typedefProperties(name, filename);
		if (declared !== null) {
			records.push({
				fields: [...declared.properties.keys()],
				optional: [...declared.properties.keys()].filter((key) =>
					/** @type {string} */ (declared.properties.get(key)).endsWith("=")
				),
				cells: [...cells]
			});
			continue;
		}
		const found = lookup(name, filename);
		if (found === null) continue;
		/** @type {string[]} */
		const fields = [];
		/** @type {string[]} */
		const optional = [];
		for (const field of splitTopLevel(
			found.type.trim().replace(/^\{|\}$/g, ""),
			found.type.includes(";") ? ";" : ","
		)) {
			const named = /^[\s*]*([A-Za-z_$][\w$]*)(\??)\s*:/.exec(field);
			if (named === null) continue;
			fields.push(named[1]);
			if (named[2] !== "") optional.push(named[1]);
		}
		records.push({ fields, optional, cells: [...cells] });
	}
	return records;
};

// Each file's object types that a union of them in the same file holds, with that union.
/** @type {Map<string, Map<string, string>>} */
const layoutOwners = new Map();

/**
 * @param {string} name a type name
 * @param {string} filename the file it is written in
 * @returns {string | null} the union of object types in the same file it is a member of, which it compiles as
 */
const layoutOwner = (name, filename) => {
	let owners = layoutOwners.get(filename);
	if (owners === undefined) {
		owners = new Map();
		const types = fileTypes(filename);
		for (const union of types === null ? [] : types.aliases.keys()) {
			const found = layoutUnion(union, filename);
			if (found === null || found.filename !== filename) continue;
			for (const member of found.members) owners.set(member, union);
		}
		layoutOwners.set(filename, owners);
	}
	return owners.get(name) || null;
};

module.exports = {
	aliasOf,
	allowsUndefined,
	cellFields,
	cellRecords,
	classOf,
	compiledAs,
	declarationOf,
	forgetFound,
	importedAs,
	isIntegerConstant,
	layoutOwner,
	layoutUnion,
	literalUnion,
	lookup,
	members,
	numberType,
	propertyType,
	recordType,
	recursiveRecord,
	splitTopLevel,
	tagEnd,
	tagType,
	templateNames,
	templatesOf,
	typedefProperties
};
