/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Makes the files to compile from a program's module graph, with what of
 * Node.js they need.
 */

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { graphOf } = require("./graph");
const { importKey, moduleOfText } = require("./modules");

/** @import { Configuration } from "../../../" */
/** @import { GraphFile } from "./graph.js" */
/** @import { Unit } from "./lower.js" */

// A file that asks for a mode itself, before its first statement.
const PRAGMA =
	/^(?:#!.*\n)?(?:\s|\/\/.*\n|\/\*(?:[^*]|\*(?!\/))*\*\/)*?\/\*\*\s*@ironclad\s+(dynamic|strict)\b/;

const NODE_LIBRARY = path.join(__dirname, "library", "node");

// The globals of Node.js that a program naming them is linked with, by the
// module of `library/node/` that has each.
/** @type {Map<string, { module: string, name: string }>} */
const GLOBALS = new Map([
	["Buffer", { module: "buffer", name: "Buffer" }],
	["TextDecoder", { module: "util", name: "TextDecoder" }],
	["TextEncoder", { module: "util", name: "TextEncoder" }],
	["URL", { module: "url", name: "URL" }],
	["URLSearchParams", { module: "url", name: "URLSearchParams" }],
	["atob", { module: "buffer", name: "atob" }],
	["btoa", { module: "buffer", name: "btoa" }],
	["console", { module: "console", name: "" }],
	["crypto", { module: "crypto", name: "webcrypto" }],
	["performance", { module: "perf_hooks", name: "performance" }],
	["process", { module: "process", name: "" }]
]);

/**
 * @param {string} code a file's source
 * @returns {string} the mode it opens with, `@ironclad dynamic` or `@ironclad strict`, `""` for none
 */
const modeOf = (code) => {
	const found = PRAGMA.exec(code);
	return found === null ? "" : found[1];
};

/**
 * @param {string} name a global of Node.js
 * @returns {string} the source of what makes it, as Node.js does, once it is read
 */
const globalSource = (name) => {
	const { module, name: member } =
		/** @type {{ module: string, name: string }} */ (GLOBALS.get(name));
	const value = `require("${module}")${member === "" ? "" : `.${member}`}`;
	return `const define = (value) =>
	Object.defineProperty(globalThis, "${name}", {
		value, configurable: true, enumerable: false, writable: true
	});
Object.defineProperty(globalThis, "${name}", {
	get() {
		const value = ${value};
		define(value);
		return value;
	},
	set: define,
	configurable: true,
	enumerable: false
});`;
};

/**
 * @param {string} target what the bridge requires
 * @param {Iterable<string>} names what that exports
 * @returns {string} the bridge's source
 */
const bridgeSource = (target, names) => {
	const parts = [
		`const value = require(${JSON.stringify(target)});`,
		'const known = value === null || (typeof value !== "object" && typeof value !== "function") ? {} : value;',
		"export { value as default };"
	];
	let count = 0;
	for (const name of names) {
		if (name === "default") continue;
		const text = JSON.stringify(name);
		parts.push(
			`const item${count} = known[${text}]; export { item${count++} as ${text} };`
		);
	}
	return parts.join("\n");
};

/**
 * Packages load more of Node.js than they use: what is not here throws once it
 * is called, unless it was required in a `try`, where that itself throws.
 * @param {string} name a module of Node.js the library has not
 * @returns {string} the source of a module whose functions throw
 */
const missingSource = (name) => {
	const known = require(name);

	const parts = [
		`const refuse = (name) => function () {
	throw new Error(\`\${name}: the dynamic mode does not have the module ${name} of Node.js\`);
};`,
		`module.exports = ${typeof known === "function" ? `refuse(${JSON.stringify(name)})` : "{}"};`
	];
	for (const key of Object.keys(known)) {
		if (typeof known[key] !== "function") continue;
		parts.push(
			`module.exports[${JSON.stringify(key)}] = refuse(${JSON.stringify(`${name}.${key}`)});`
		);
	}
	return parts.join("\n");
};

/** @type {Promise<Map<string, GraphFile>> | undefined} */
let nodeLibrary;

/**
 * @returns {Promise<Map<string, GraphFile>>} the modules of Node.js the library has, by name
 */
const loadNodeLibrary = () => {
	if (nodeLibrary === undefined) {
		const names = fs.readdirSync(NODE_LIBRARY);
		nodeLibrary = graphOf(
			names.map((name) => path.join(NODE_LIBRARY, name))
		).then(
			(files) =>
				new Map(
					files.map((file, i) => [
						names[i].slice(0, -3).replace(/-/g, "/"),
						file
					])
				)
		);
	}
	return nodeLibrary;
};

/**
 * @param {GraphFile} entry a program's first file
 * @returns {boolean} whether any of its files asks for a module or a global of Node.js
 */
const needsNode = (entry) => {
	const files = new Set([entry]);
	// The files grow as they are read.
	for (const { globals, requests } of files) {
		if (globals.size > 0) return true;
		for (const { target } of requests) {
			if (typeof target === "string") return true;
			files.add(target);
		}
	}
	return false;
};

/**
 * What a file is compiled as: itself, what a module imports instead of one that
 * is no module, or what makes a global.
 * @typedef {object} Part
 * @property {"file" | "bridge" | "json" | "missing" | "global"} kind which
 * @property {GraphFile | undefined} file the file
 * @property {string} name the module of Node.js there is none of here, or the global
 */

/**
 * The files of one program, as they are found.
 */
class ProgramUnits {
	/**
	 * @param {Map<string, GraphFile>} library the modules of Node.js the library has
	 * @param {boolean} isDynamic whether a file that asks for no mode is dynamic
	 */
	constructor(library, isDynamic) {
		/** @type {Map<string, GraphFile>} */
		this.library = library;
		/** @type {Map<GraphFile, string>} */
		this.libraryNames = new Map();
		for (const [name, file] of library) this.libraryNames.set(file, name);
		/** @type {boolean} */
		this.isDynamic = isDynamic;
		// The place of each part, by its kind and then what it is of.
		/** @type {Map<string, Map<GraphFile | string, number>>} */
		this.places = new Map();
		/** @type {Part[]} */
		this.parts = [];
	}

	/**
	 * @param {Part["kind"]} kind what the part is
	 * @param {GraphFile | string} of the file it is of, or the name
	 * @returns {number} its place
	 */
	placeOf(kind, of) {
		let known = this.places.get(kind);
		if (known === undefined) {
			known = new Map();
			this.places.set(kind, known);
		}
		let place = known.get(of);
		if (place === undefined) {
			place = this.parts.length;
			known.set(of, place);
			this.parts.push(
				typeof of === "string"
					? { kind, file: undefined, name: of }
					: { kind, file: of, name: "" }
			);
		}
		return place;
	}

	/**
	 * @param {GraphFile | string} target what an import leads to
	 * @returns {number} the place of the module for it
	 */
	importPlace(target) {
		const file =
			typeof target === "string" ? this.library.get(target) || target : target;
		if (typeof file === "string") return this.placeOf("bridge", file);
		return this.placeOf(
			file.kind === "json"
				? "json"
				: file.kind === "module"
					? "file"
					: "bridge",
			file
		);
	}

	/**
	 * @param {GraphFile | string} of a file, or the name of a module of Node.js
	 * @param {Set<GraphFile>} seen the files that lead here
	 * @returns {Set<string>} what it seems to export
	 */
	exportsOf(of, seen = new Set()) {
		if (typeof of === "string") return new Set(Object.keys(require(of)));
		if (seen.has(of)) return new Set();
		seen.add(of);
		if (of.kind === "json") {
			return new Set(Object.keys(new Object(JSON.parse(of.code))));
		}
		const { names, requests } = of.exports;
		const all = new Set(names);
		for (const { request, target, isImport } of of.requests) {
			if (isImport || !requests.has(request)) continue;
			for (const name of this.exportsOf(target, seen)) all.add(name);
		}
		return all;
	}

	/**
	 * @param {Part} part a part
	 * @returns {Unit} what is compiled for it
	 */
	unitOf({ kind, file, name }) {
		if (kind === "global") return this.globalUnit(name);
		if (kind === "missing") {
			return { code: missingSource(name), file: name, goal: "commonjs" };
		}
		if (kind === "bridge") {
			const known = file === undefined ? name : this.libraryNames.get(file);
			const target = file === undefined ? name : file.file;
			return {
				code: bridgeSource(
					target,
					known === undefined
						? this.exportsOf(/** @type {GraphFile} */ (file))
						: this.exportsOf(known)
				),
				file: target,
				goal: "module",
				isImported: true,
				isBridge: true,
				requires: new Map([
					[
						target,
						file === undefined
							? this.placeOf("missing", name)
							: this.placeOf("file", file)
					]
				])
			};
		}
		const { code, file: at, kind: is } = /** @type {GraphFile} */ (file);
		if (kind === "json") {
			return {
				code: moduleOfText(code, "json"),
				file: at,
				goal: "module",
				isImported: true
			};
		}
		return is === "json"
			? { code: `module.exports = ${code};`, file: at, goal: "commonjs" }
			: this.fileUnit(/** @type {GraphFile} */ (file));
	}

	/**
	 * @param {string} name a global of Node.js
	 * @returns {Unit} what makes it
	 */
	globalUnit(name) {
		const { module } = /** @type {{ module: string }} */ (GLOBALS.get(name));
		return {
			code: globalSource(name),
			file: name,
			goal: "commonjs",
			isLibrary: true,
			isEager: true,
			requires: new Map([
				[
					module,
					this.placeOf(
						"file",
						/** @type {GraphFile} */ (this.library.get(module))
					)
				]
			])
		};
	}

	/**
	 * @param {GraphFile} file a file of code
	 * @returns {Unit} it
	 */
	fileUnit(file) {
		const { code } = file;
		const libraryName = this.libraryNames.get(file);
		const isLibrary = libraryName !== undefined;
		const mode = modeOf(code);
		const isStrict =
			!isLibrary && (this.isDynamic ? mode === "strict" : mode !== "dynamic");
		const goal =
			isLibrary || isStrict || file.kind !== "module" ? "commonjs" : "module";
		if (!isLibrary && !isStrict) {
			for (const name of file.globals) this.placeOf("global", name);
		}
		/** @type {Map<string, number>} */
		const requires = new Map();
		/** @type {Map<string, number>} */
		const imports = new Map();
		for (const item of file.requests) {
			const { request, target } = item;
			if (item.isImport) {
				imports.set(importKey(request, item.type), this.importPlace(target));
				continue;
			}
			// A strict file links those of its own program only.
			if (goal === "module" || (isStrict && !request.startsWith("."))) continue;
			const found =
				typeof target === "string"
					? this.library.get(target) || target
					: target;
			if (typeof found !== "string") {
				requires.set(request, this.placeOf("file", found));
			} else if (!item.isOptional) {
				requires.set(request, this.placeOf("missing", found));
			}
		}
		return {
			code,
			file: isLibrary ? `node:${libraryName.replace(/\//g, "-")}` : file.file,
			goal,
			requires,
			imports,
			isLibrary,
			isStrict,
			isAutomatic: !isLibrary && mode === "" && this.isDynamic,
			...(goal === "module" && {
				meta: path.isAbsolute(file.file)
					? {
							dirname: path.dirname(file.file),
							filename: file.file,
							url: pathToFileURL(file.file).href
						}
					: { url: file.file }
			}),
			isImported: this.placeOf("file", file) !== 0
		};
	}
}

/**
 * @param {string} file a program's absolute path
 * @param {boolean=} isDynamic whether a file that asks for no mode is dynamic; true by default
 * @param {Configuration=} config a webpack configuration to find and load its files with
 * @returns {Promise<Unit[]>} its files, itself first; what cannot be found throws when it is required
 */
const programUnits = async (file, isDynamic = true, config = {}) => {
	const [entry] = await graphOf([file], {
		config,
		globals: new Set(GLOBALS.keys())
	});
	const units = new ProgramUnits(
		needsNode(entry) ? await loadNodeLibrary() : new Map(),
		isDynamic
	);
	units.placeOf("file", entry);
	// The parts grow as their units are made, and are made in that order.
	return Array.from(units.parts, (part) => units.unitOf(part));
};

module.exports = { programUnits };
