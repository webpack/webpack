/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Gives both modes the TypeScript files of a program as the JavaScript with
 * JSDoc they compile, and the places of an error back in the file as written.
 * Nothing of it is loaded for a program without such a file.
 */

const fs = require("fs");
const path = require("path");
const syntax = require("../../../lib/javascript/syntax");
const { blankTypeScript } = require("../../../lib/typescript/blankTypeScript");
const LocConverter = require("../../../lib/util/LocConverter");
const { mayBeModule, unnamedClass } = require("../esm");
const { isTypeScript, resolvePath } = require("../externals");
const { Converter, readModuleNames } = require("./convert");
const { EditedSource } = require("./edits");

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { CollectedComment as Comment } from "../../../lib/javascript/syntax-parser.js" */
/** @import { ModuleLinks } from "../esm.js" */
/** @import { SourceOrigin } from "../dynamic/lower.js" */
/** @import { Problem } from "../typecheck.js" */
/** @import { ModuleNames, TypeScriptProblem } from "./convert.js" */

/**
 * A TypeScript file, converted.
 * @typedef {object} TypeScriptFile
 * @property {string} source it as written
 * @property {string} code the JavaScript with JSDoc
 * @property {InstanceType<typeof EditedSource>} edited what tells where that comes from
 * @property {LocConverter} locations the lines of the source
 * @property {Set<string>} requests the files it imports, for types too
 * @property {TypeScriptProblem[]} problems what its mode has no way to say
 * @property {ModuleLinks | null} links what it imported and exported, when it was a module and is none now
 */

/**
 * What is wrong with a TypeScript file, each with its place.
 */
class TypeScriptError extends Error {
	/**
	 * @param {string} filename the file's absolute path
	 * @param {string} source its source
	 * @param {{ at: number, message: string, rule: string }[]} problems each, by where it is in that
	 */
	constructor(filename, source, problems) {
		super();
		const locations = new LocConverter(source, "javascript");
		/** @type {string} */
		this.name = "TypeScriptError";
		/** @type {string} */
		this.filename = filename;
		/** @type {string[]} what is wrong, each with its line and column */
		this.places = problems.map(({ at, message, rule }) => {
			const { line, column } = locations.get(at);
			return `${line}:${column + 1}: ${message} (${rule})`;
		});
		this.nameFile(path.relative(process.cwd(), filename));
	}

	/**
	 * @param {string} name what a message calls the file
	 * @returns {void}
	 */
	nameFile(name) {
		/** @type {string} */
		this.message = this.places.map((place) => `${name}:${place}`).join("\n");
	}
}

/**
 * @param {unknown} error what compiling a program threw
 * @param {string} file the name of its first file, for messages
 * @param {string} filename that one's absolute path
 * @returns {unknown} it, an error in a TypeScript file named as the compiler names those of the program
 */
const namedFrom = (error, file, filename) => {
	if (error instanceof TypeScriptError) {
		error.nameFile(
			error.filename === filename
				? file
				: path.relative(path.dirname(filename), error.filename)
		);
	}
	return error;
};

/** @type {Map<string, TypeScriptFile>} each converted file, by its mode and path */
const files = new Map();

/** @type {Map<string, { source: string, names: ModuleNames }>} what each file gives, by its path */
const moduleNames = new Map();

/**
 * @param {string} source a source
 * @param {number} at where the parser stopped
 * @param {string} message what it says
 * @returns {string} what is wrong, where TypeScript has it and this has not
 */
const reasonOf = (source, at, message) => {
	if (source[at] === "@") return "decorators are not supported";
	// `</`, `/>` and `<Name attribute` stand in no TypeScript but JSX.
	const before = source.slice(0, at);
	const opened = before.lastIndexOf("<");
	if (
		before.endsWith("</") ||
		source.startsWith("/>", at) ||
		(opened !== -1 && /^<[A-Za-z][\w.]*\s+$/.test(before.slice(opened)))
	) {
		return "JSX is not supported";
	}
	return message.replace(/ \(\d+:\d+\)$/, "");
};

/**
 * @template T
 * @param {string} source a TypeScript file's source
 * @param {string} filename its absolute path
 * @param {(site: SyntaxTree, root: number, comments: Comment[]) => T} read reads its tree
 * @returns {T} what that returned
 */
const withTree = (source, filename, read) => {
	/** @type {Comment[]} */
	const comments = [];
	/** @type {number} */
	let root;
	try {
		root = /** @type {number} */ (
			/** @type {unknown} */ (
				syntax.parser.parseProgram(source, 0, {
					sourceType: "auto",
					typescript: isTypeScript(filename),
					comments
				})
			)
		);
	} catch (err) {
		const { message, pos } = /** @type {SyntaxError & { pos?: number }} */ (
			err
		);
		if (pos === undefined) throw err;
		throw new TypeScriptError(filename, source, [
			{
				at: pos,
				message: reasonOf(source, pos, message),
				rule: "typescript-syntax"
			}
		]);
	}
	const site = /** @type {SyntaxTree} */ (syntax.parser.takeParsedTree());
	try {
		return read(site, root, comments);
	} finally {
		site.release();
	}
};

/**
 * @param {string} filename a file's absolute path
 * @param {Set<string>=} seen the files that export all of this one
 * @returns {ModuleNames | null} what it gives, all it exports of others too, `null` for one that cannot be read, or is JavaScript and no module
 */
const namesOfModule = (filename, seen = new Set()) => {
	/** @type {string} */
	let source;
	try {
		source = fs.readFileSync(filename, "utf8");
	} catch (_err) {
		return null;
	}
	if (
		!isTypeScript(filename) &&
		(!/\.[cm]?js$/.test(filename) || !mayBeModule(source))
	) {
		return null;
	}
	const known = moduleNames.get(filename);
	const names =
		known !== undefined && known.source === source
			? known.names
			: withTree(source, filename, readModuleNames);
	moduleNames.set(filename, { source, names });
	if (!isTypeScript(filename) && !names.isModule) return null;
	if (
		names.all.length === 0 &&
		names.forwards.size === 0 &&
		names.classes.get("default") !== ""
	) {
		return names;
	}
	seen.add(filename);
	const classes = new Map(names.classes);
	if (classes.get("default") === "") {
		classes.set("default", unnamedClass(filename));
	}
	for (const [name, from] of names.forwards) {
		const target = resolvePath(filename, from.request);
		if (target === null || seen.has(target)) continue;
		const theirs = namesOfModule(target, new Set(seen));
		const own = theirs === null ? undefined : theirs.classes.get(from.name);
		if (own !== undefined) classes.set(name, own);
	}
	const values = new Set(names.values);
	const types = new Set(names.types);
	const enums = new Set(names.enums);
	for (const request of names.all) {
		const target = resolvePath(filename, request);
		if (target === null || seen.has(target)) continue;
		const theirs = namesOfModule(target, seen);
		if (theirs === null) continue;
		for (const name of theirs.values) if (name !== "default") values.add(name);
		for (const name of theirs.types) if (name !== "default") types.add(name);
		for (const name of theirs.enums) enums.add(name);
		for (const [name, own] of theirs.classes) {
			if (name !== "default" && !classes.has(name)) classes.set(name, own);
		}
	}
	return { ...names, values, types, enums, classes };
};

/**
 * @param {string} source a TypeScript file's source, or what it was converted to
 * @param {string} filename its absolute path
 * @param {boolean} isStrict whether the strict mode reads it
 * @returns {TypeScriptFile} it, converted; a syntax it has and this has not is thrown
 */
const convertTypeScript = (source, filename, isStrict) => {
	const key = `${isStrict ? "strict" : "dynamic"} ${filename}`;
	const known = files.get(key);
	if (
		known !== undefined &&
		(known.source === source || known.code === source)
	) {
		return known;
	}
	const { edits, links, problems, requests } = withTree(
		source,
		filename,
		(site, root, comments) =>
			new Converter(site, root, source, comments, {
				isStrict,
				filename,
				namesOf: (request) => {
					const target = resolvePath(filename, request);
					return target === null ? null : namesOfModule(target);
				}
			}).convert()
	);
	const refused = problems.filter(({ rule }) => rule === "typescript-syntax");
	if (refused.length > 0) {
		throw new TypeScriptError(
			filename,
			source,
			refused.sort((a, b) => a.at - b.at)
		);
	}
	const edited = new EditedSource(source, edits);
	/** @type {TypeScriptFile} */
	const made = {
		source,
		code: edited.code,
		edited,
		locations: new LocConverter(source, "javascript"),
		requests,
		problems,
		links
	};
	files.set(key, made);
	return made;
};

/**
 * @param {string} filename a TypeScript file's absolute path
 * @param {boolean} isStrict whether the strict mode reads it
 * @returns {TypeScriptFile | undefined} it, when it was converted
 */
const convertedFile = (filename, isStrict) =>
	files.get(`${isStrict ? "strict" : "dynamic"} ${filename}`);

/**
 * @param {string} filename a module's absolute path
 * @returns {Set<string>} the values it exports
 */
const exportedNames = (filename) => {
	const names = namesOfModule(filename);
	return names === null ? new Set() : names.values;
};

/**
 * @param {string} filename a TypeScript file's absolute path
 * @param {string} compiled what the strict mode compiles of it, blank where plain code is
 * @returns {Problem[]} what that mode has no way to say of it, each at the declaration it is about
 */
const problemsOf = (filename, compiled) => {
	const file = convertedFile(filename, true);
	if (file === undefined || file.problems.length === 0) return [];
	const { code, edited, locations } = file;
	const lines = new LocConverter(code, "javascript");
	const compiledLines = compiled.split("\n");
	return file.problems.flatMap(({ rule, at, owner, message }) => {
		const { line, column } = lines.get(edited.placeOf(owner));
		const text = compiledLines[line - 1];
		if (text !== undefined && text.trim() === "") return [];
		const written = locations.get(at);
		return {
			rule,
			line,
			column: column + 1,
			message,
			written: { line: written.line, column: written.column + 1 }
		};
	});
};

/**
 * The text `toString` gives a function of a file: the source without its types,
 * as Node.js runs it, or what it became where that is not enough.
 * @param {string} filename a TypeScript file's absolute path
 * @returns {{ text: string, placeOf: (start: number, end: number) => [number, number] } | null} it, and the range in it of one in the JavaScript, `null` when that is what the text is
 */
const readableSource = (filename) => {
	const file = convertedFile(filename, false);
	if (file === undefined) return null;
	/** @type {number[]} */
	const typeRanges = [];
	try {
		syntax.parser.parseProgram(file.source, 0, {
			sourceType: "auto",
			typescript: "strip",
			typeRanges
		});
		/** @type {SyntaxTree} */ (syntax.parser.takeParsedTree()).release();
	} catch (_err) {
		// An enum or a parameter property, which Node.js rewrites as well.
		return null;
	}
	return {
		text: blankTypeScript(file.source, typeRanges),
		placeOf: (start, end) => [
			file.edited.originOf(start),
			file.edited.originOf(end - 1) + 1
		]
	};
};

/**
 * @param {string} filename a TypeScript file's absolute path
 * @returns {SourceOrigin | undefined} what it was before the dynamic mode's JavaScript, `undefined` when another loader made that
 */
const originOf = (filename) => {
	const file = convertedFile(filename, false);
	if (file === undefined) return undefined;
	return {
		locate: (offset) => {
			const { line, column } = file.locations.get(file.edited.originOf(offset));
			return `${line}:${column + 1}`;
		},
		readable: () => readableSource(filename)
	};
};

module.exports = {
	TypeScriptError,
	convertTypeScript,
	convertedFile,
	exportedNames,
	namedFrom,
	namesOfModule,
	originOf,
	problemsOf
};
