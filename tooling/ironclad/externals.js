/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The files of a program that exist only while it compiles: the entry of one
 * that mixes strict and dynamic files, and, for each dynamic file a strict one
 * requires, a file declaring the functions it takes with the types the strict
 * one gives them. Those functions are imports of the module.
 */

const fs = require("fs");
const path = require("path");
const LocConverter = require("../../lib/util/LocConverter");
const { asStrict, isModulePath, taggedFile } = require("./tags");

/** @import { EditedSource } from "./typescript/edits.js" */
/** @import { TypeScriptFile } from "./typescript/index.js" */

/** @typedef {InstanceType<typeof EditedSource>} Edited */

/** @type {Map<string, string>} each such file's source by its path, which its source alone decides */
const sources = new Map();

/** @type {Set<string>} */
const externals = new Set();

/** @type {Map<string, string>} */
let redirects = new Map();

// The types of the compiler, wherever a program has them, are read as they are written.
const DECLARATIONS_FILE = path.join("ironclad", "ironclad.d.ts");

/**
 * @param {string} filename a file's path
 * @returns {boolean} whether it is TypeScript, which is read as the JavaScript with JSDoc that means the same
 */
const isTypeScript = (filename) =>
	/\.[cm]?ts$/.test(filename) && !filename.endsWith(DECLARATIONS_FILE);

// Each file's source and whether a path names a file, once neither is to change.
/** @type {{ sources: Map<string, string>, found: Map<string, boolean>, read: Set<string> } | null} */
let kept = null;

/**
 * Reads each file once from here on, for a program that changes none of its own.
 * @returns {void}
 */
const keepFiles = () => {
	if (kept === null) {
		kept = { sources: new Map(), found: new Map(), read: new Set() };
	}
};

/**
 * @returns {boolean} whether each file is read once: see `keepFiles`
 */
const keepsFiles = () => kept !== null;

/**
 * @returns {string[]} each file read since `keepFiles`, by its absolute path
 */
const filesRead = () => (kept === null ? [] : [...kept.read]);

/**
 * @param {string} filename the absolute path of a file about to be read
 * @returns {void}
 */
const noteRead = (filename) => {
	if (kept !== null) kept.read.add(filename);
};

/**
 * @param {string} file a path
 * @returns {boolean} whether the disk has a file there
 */
const findFile = (file) => {
	try {
		return fs.statSync(file).isFile();
	} catch (_err) {
		return false;
	}
};

/**
 * @param {string} file a path
 * @returns {boolean} whether a file is there
 */
const isFile = (file) => {
	if (kept === null) return findFile(file);
	let found = kept.found.get(file);
	if (found === undefined) kept.found.set(file, (found = findFile(file)));
	return found;
};

/**
 * Finds the file an import names by a path: one of a TypeScript file as
 * TypeScript does, one of a JavaScript file as Node.js does, then as TypeScript.
 * @param {string} from the importing file's path
 * @param {string} base the path it names, absolute
 * @returns {string | null} the file, `null` for none
 */
const resolveSource = (from, base) => {
	const script = [`${base}.js`, base];
	const stem = base.replace(/\.([cm]?)js$/, ".$1ts");
	const typed = [
		...(stem === base ? [] : [stem]),
		`${base}.ts`,
		`${base}.mts`,
		`${base}.cts`,
		`${base}.d.ts`,
		path.join(base, "index.ts")
	];
	const index = path.join(base, "index.js");
	const candidates = /\.[cm]?ts$/.test(from)
		? [...typed, ...script, index]
		: [...script, index, ...typed];
	return candidates.find(isFile) || null;
};

/**
 * @param {string} from the importing file's path
 * @param {string} request what it imports
 * @returns {string | null} the file, `null` for none, and for a name that is no path
 */
const resolvePath = (from, request) =>
	request.startsWith(".") || path.isAbsolute(request)
		? resolveSource(from, path.resolve(path.dirname(from), request))
		: null;

/**
 * @param {string} source a TypeScript file's source
 * @param {string} filename its absolute path
 * @param {boolean} isStrict whether the strict mode reads it
 * @returns {TypeScriptFile} it, converted
 */
const convert = (source, filename, isStrict) => {
	const { convertTypeScript } = require("./typescript");

	const file = convertTypeScript(source, filename, isStrict);
	if (!isStrict || converted.has(filename)) return file;
	converted.add(filename);
	for (const request of file.requests) {
		const target = resolvePath(filename, request);
		if (target !== null && !hasTypes(target)) readSource(target);
	}
	return file;
};

/** @type {Set<string>} the TypeScript files the strict mode has read, by their paths */
const converted = new Set();

/**
 * Reading a type walks a tree, in which no other file is parsed: a TypeScript
 * file is read before, with those it imports, or gives no types.
 * @param {string} filename a file's absolute path
 * @returns {boolean} whether its types can be read
 */
const hasTypes = (filename) =>
	!isTypeScript(filename) || converted.has(filename);

// Each TypeScript file a type was asked of before it was read, during a walk.
/** @type {Set<string>} */
const wantedTypes = new Set();
/** @type {Set<string>} */
const withoutTypes = new Set();
let wantedCount = 0;

/**
 * Notes that a type of a TypeScript file is wanted where that cannot be read.
 * @param {string} filename its absolute path
 * @returns {void}
 */
const wantTypes = (filename) => {
	if (withoutTypes.has(filename)) return;
	wantedTypes.add(filename);
	wantedCount++;
};

/**
 * @returns {number} how often a type was wanted of a file not read so far
 */
const wantedSoFar = () => wantedCount;

/**
 * Reads each TypeScript file a type was wanted of, once no walk is on.
 * @param {number} before how often one was wanted before what is done again now
 * @returns {void}
 */
const readWantedTypes = (before) => {
	wantedCount = before;
	for (const filename of wantedTypes) {
		if (hasTypes(filename)) continue;
		try {
			readSource(filename);
		} catch (_err) {
			// One that does not parse gives no types.
			withoutTypes.add(filename);
		}
	}
	wantedTypes.clear();
};

// What a JSDoc takes types from.
const TYPE_REQUEST =
	/(?:@import\s[^"']*?\sfrom\s+|\bimport\(\s*)["'](\.[^"']+)["']/g;

// Each file a script's JSDoc takes types from, by the path it asks for.
/** @type {Map<string, string | null>} */
const typeFiles = new Map();

/**
 * Reads the TypeScript files a JavaScript file takes types from: `./a.js` is
 * `./a.ts` where no such script is there.
 * @param {string} code its source
 * @param {string} filename its absolute path
 * @returns {void}
 */
const readImportedTypes = (code, filename) => {
	if (isTypeScript(filename)) return;
	for (const [, request] of code.matchAll(TYPE_REQUEST)) {
		const asked = path.resolve(path.dirname(filename), request);
		let target = typeFiles.get(asked);
		if (target === undefined) {
			target = resolvePath(filename, request);
			typeFiles.set(asked, target);
		}
		if (target !== null && !hasTypes(target)) readSource(target);
	}
};

/**
 * @param {string} filename a file's absolute path
 * @returns {string} its source, of one on disk or of one made for this compilation, a TypeScript file's as the strict mode reads it, a JavaScript file's with types for its ownership tags and no `import` or `export`
 */
const readSource = (filename) => {
	const added = redirects.get(redirectKey("", filename));
	const made = added === undefined ? sources.get(filename) : added;
	if (made !== undefined) return made;
	const before = kept === null ? undefined : kept.sources.get(filename);
	if (before !== undefined) return before;
	noteRead(filename);
	const source = fs.readFileSync(filename, "utf8");
	const read = isTypeScript(filename)
		? convert(source, filename, true).code
		: asStrict(source, filename, true);
	if (kept !== null) kept.sources.set(filename, read);
	return read;
};

// What some code was before a mode's own changes to it, by what it became.
/** @type {Map<string, Edited>} */
const editedCode = new Map();

/**
 * @param {Edited} edited code with changes made to it
 * @returns {string} what it became, whose places `locationsOf` tells as the file has them
 */
const addEdited = (edited) => {
	if (edited.code !== edited.source) editedCode.set(edited.code, edited);
	return edited.code;
};

/**
 * @param {string} code what a mode compiles of a file
 * @param {string} filename its absolute path
 * @param {boolean=} isStrict whether the strict mode does, as by default
 * @returns {{ get: (offset: number) => { line: number, column: number } }} the line, 1-based, and column, 0-based, of a place in it, those of the file as written
 */
const locationsOf = (code, filename, isStrict = true) => {
	const before = editedCode.get(code);
	if (before !== undefined) {
		const places = locationsOf(before.source, filename, isStrict);
		return { get: (offset) => places.get(before.originOf(offset)) };
	}
	const file = isTypeScript(filename)
		? require("./typescript").convertedFile(filename, isStrict)
		: taggedFile(filename);
	if (file === undefined || code === file.source) {
		return new LocConverter(code, "javascript");
	}
	const { edited, locations } = file;
	return { get: (offset) => locations.get(edited.originOf(offset)) };
};

/**
 * @param {string} filename a file's absolute path
 * @returns {boolean} whether what is compiled of it is not what was written: TypeScript, ownership tags, or an ES module
 */
const isRewritten = (filename) =>
	isTypeScript(filename) || taggedFile(filename) !== undefined;

/**
 * @param {string} filename a file's absolute path
 * @returns {boolean} whether it was an ES module, whose exports always have the value their names have
 */
const wasModule = (filename) => {
	if (!isTypeScript(filename)) return isModulePath(filename);

	const made = require("./typescript").convertedFile(filename, true);

	return made !== undefined && made.links !== null;
};

/**
 * @param {string} filename the absolute path of a file that requires another
 * @param {string} required the other's
 * @returns {string} what `redirectOf` finds that by
 */
const redirectKey = (filename, required) => `${filename}\0${required}`;

/**
 * @param {string} filename the absolute path of a file that requires another
 * @param {string} required the other's
 * @returns {string | undefined} the file declaring what it takes of a dynamic one
 */
const redirectOf = (filename, required) =>
	redirects.get(redirectKey(filename, required));

/**
 * @returns {Map<string, string>} what `withRedirects` gives now, one object as long as it does
 */
const currentRedirects = () => redirects;

/**
 * @param {string} filename a file's absolute path
 * @returns {boolean} whether its functions are a dynamic file's, imported by the module
 */
const isExternal = (filename) => externals.has(filename);

/**
 * @param {string} filename the path of a file no disk has
 * @param {string} source its source
 * @param {boolean} hasImports whether its functions are imports of the module
 * @returns {void}
 */
const addSource = (filename, source, hasImports) => {
	sources.set(filename, source);
	if (hasImports) externals.add(filename);
};

/**
 * @template T
 * @param {Map<string, string>} used by `redirectKey`, the file read in place of a dynamic one; from no file, the source read in place of a file's
 * @param {() => T} run what reads them
 * @returns {T} what it returned
 */
const withRedirects = (used, run) => {
	const before = redirects;
	redirects = used;
	try {
		return run();
	} finally {
		redirects = before;
	}
};

module.exports = {
	addEdited,
	addSource,
	convert,
	currentRedirects,
	filesRead,
	hasTypes,
	isExternal,
	isFile,
	isRewritten,
	isTypeScript,
	keepFiles,
	keepsFiles,
	locationsOf,
	noteRead,
	readImportedTypes,
	readSource,
	readWantedTypes,
	redirectKey,
	redirectOf,
	resolvePath,
	resolveSource,
	wantTypes,
	wantedSoFar,
	wasModule,
	withRedirects
};
