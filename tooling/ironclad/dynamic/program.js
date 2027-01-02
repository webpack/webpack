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
const { isBuiltin } = require("module");
const path = require("path");
const { pathToFileURL } = require("url");
const { isTypeScript, readSource } = require("../externals");
const { asStrict } = require("../tags");
const { graphOf } = require("./graph");
const { LENT_REQUEST, OWNED_REQUEST, modesOf } = require("./modes");
const { importKey, moduleOfText } = require("./modules");
const { requestFor } = require("./surface");

/** @import { Configuration } from "../../../" */
/** @import { GraphFile } from "./graph.js" */
/** @import { Unit } from "./lower.js" */
/** @import { FileModes } from "./modes.js" */

const NODE_LIBRARY = path.join(__dirname, "library", "node");

// The globals of Node.js that a program naming them is linked with, by the
// module of `library/node/` that has each.
/** @type {Map<string, { module: string, name: string }>} */
const GLOBALS = new Map([
	["AbortController", { module: "event/target", name: "AbortController" }],
	["AbortSignal", { module: "event/target", name: "AbortSignal" }],
	["Buffer", { module: "buffer", name: "Buffer" }],
	["CustomEvent", { module: "event/target", name: "CustomEvent" }],
	["DOMException", { module: "event/target", name: "DOMException" }],
	["MessageChannel", { module: "worker_threads", name: "MessageChannel" }],
	["MessagePort", { module: "worker_threads", name: "MessagePort" }],
	["Event", { module: "event/target", name: "Event" }],
	["EventTarget", { module: "event/target", name: "EventTarget" }],
	["TextDecoder", { module: "util", name: "TextDecoder" }],
	["TextEncoder", { module: "util", name: "TextEncoder" }],
	["URL", { module: "url", name: "URL" }],
	["URLSearchParams", { module: "url", name: "URLSearchParams" }],
	["atob", { module: "buffer", name: "atob" }],
	["btoa", { module: "buffer", name: "btoa" }],
	["console", { module: "console", name: "" }],
	["crypto", { module: "crypto", name: "webcrypto" }],
	["performance", { module: "perf_hooks", name: "performance" }],
	["process", { module: "process", name: "" }],
	["structuredClone", { module: "structured/clone", name: "structuredClone" }]
]);

// What a file of the library is linked with only for a program that names one of
// these, as it brings much that others do without: it says so where it is asked for.
/** @type {Map<string, string[]>} */
const OPTIONAL_FILES = new Map([
	[
		"./crypto-hashes",
		[
			"Hash",
			"Hmac",
			"createHash",
			"createHmac",
			"getHashes",
			"hash",
			"pbkdf2",
			"pbkdf2Sync"
		]
	],
	[
		"./fs-streams",
		[
			"FileReadStream",
			"FileWriteStream",
			"ReadStream",
			"WriteStream",
			"createReadStream",
			"createWriteStream"
		]
	],
	["./process-stdin", ["stdin"]]
]);

/**
 * What a program's files are compiled as: `automatic` by their types, `dynamic`
 * and `strict` all of them, or as a function says of each path.
 * @typedef {"automatic" | "dynamic" | "strict" | ((file: string) => "dynamic" | "strict")} ProgramMode
 */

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
 * @param {boolean=} isModule whether that was a module, whose `default` is one of them
 * @returns {string} the bridge's source
 */
const bridgeSource = (target, names, isModule = false) => {
	const parts = [
		`const value = require(${JSON.stringify(target)});`,
		'const known = value === null || (typeof value !== "object" && typeof value !== "function") ? {} : value;',
		isModule
			? "const { default: whole } = known; export { whole as default };"
			: "export { value as default };"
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
 * @param {string} name a module of Node.js
 * @param {string} code the source of the one the library has, `""` for none
 * @returns {string[]} the functions it has and that never names
 */
const missingFunctions = (name, code) => {
	const known = require(name);

	return Object.keys(known).filter((key) => {
		// Not read: one that is deprecated may warn of that.
		const property = Object.getOwnPropertyDescriptor(known, key);
		return (
			property !== undefined &&
			typeof property.value === "function" &&
			!new RegExp(`\\b${key.replace(/\$/g, "\\$&")}\\b`).test(code)
		);
	});
};

/**
 * Packages load more of Node.js than they use: what is not here throws once it
 * is called, unless a whole module was required in a `try`, where that itself throws.
 * @param {string} name a module of Node.js
 * @param {string} code the source of the one the library has, `""` for none
 * @returns {string} the source that adds the functions it has not, each of which throws
 */
const refusingSource = (name, code) => {
	const names = missingFunctions(name, code);
	if (names.length === 0) return "";
	return `for (const name of ${JSON.stringify(names.join(" "))}.split(" ")) {
	if (name in module.exports) continue;
	module.exports[name] = function () {
		throw new Error(\`${name}.\${name}: the dynamic mode does not have ${
			code === "" ? `the module ${name}` : "this part"
		} of Node.js\`);
	};
}
`;
};

/**
 * @param {string} name a module of Node.js the library has not
 * @returns {string} the source of a module whose functions throw
 */
const missingSource = (name) =>
	`module.exports = ${
		typeof require(name) === "function"
			? `function () {
	throw new Error("${name}: the dynamic mode does not have the module ${name} of Node.js");
}`
			: "{}"
	};
${refusingSource(name, "")}`;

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
 * What a program uses of Node.js.
 * @typedef {object} NodeUses
 * @property {boolean} isAny whether any of its files asks for a module or a global of it
 * @property {Set<string>} names what they name of it, the names of `OPTIONAL_FILES` too
 */

/**
 * @param {GraphFile} entry a program's first file
 * @returns {Set<GraphFile>} its own files
 */
const filesOf = (entry) => {
	const files = new Set([entry]);
	// Grows as it is read.
	for (const { requests } of files) {
		for (const { target } of requests) {
			if (typeof target !== "string") files.add(target);
		}
	}
	return files;
};

/**
 * @param {GraphFile} entry a program's first file
 * @returns {NodeUses} what its files use
 */
const nodeUses = (entry) => {
	/** @type {NodeUses} */
	const uses = { isAny: false, names: new Set() };
	for (const { globals, requests } of filesOf(entry)) {
		for (const name of globals) {
			uses.names.add(name);
			if (GLOBALS.has(name)) uses.isAny = true;
		}
		for (const { target } of requests) {
			if (typeof target === "string") uses.isAny = true;
		}
	}
	return uses;
};

/**
 * What a file is compiled as: itself, what a module imports instead of one that
 * is no module, or what makes a global.
 * @typedef {object} Part
 * @property {"file" | "owned" | "lent" | "bridge" | "json" | "missing" | "global"} kind which, `owned` for the strict part of a file that has both, `lent` for the functions of it that one calls
 * @property {GraphFile | undefined} file the file
 * @property {string} name the module of Node.js there is none of here, or the global
 */

/**
 * @param {string} code a part of a file
 * @param {{ request: string, isImport: boolean }} item what the file asks for
 * @returns {boolean} whether the part still does, a comment that names it left out
 */
const isRequested = (code, { request, isImport }) =>
	isImport
		? code.includes(request)
		: ['"', "'", "`"].some((quote) =>
				new RegExp(
					`\\brequire\\s*\\(\\s*${quote}${request.replace(/[$()*+.?[\\\]^{|}]/g, "\\$&")}${quote}`
				).test(code)
			);

/**
 * The files of one program, as they are found.
 */
class ProgramUnits {
	/**
	 * @param {Map<string, GraphFile>} library the modules of Node.js the library has
	 * @param {(file: GraphFile) => FileModes | "dynamic" | "strict"} modeOf what a file is compiled as
	 * @param {Set<string>} names what the program names of Node.js
	 */
	constructor(library, modeOf, names) {
		/** @type {Map<string, GraphFile>} */
		this.library = library;
		/** @type {Map<GraphFile, string>} */
		this.libraryNames = new Map();
		for (const [name, file] of library) this.libraryNames.set(file, name);
		/** @type {(file: GraphFile) => FileModes | "dynamic" | "strict"} */
		this.modeOf = modeOf;
		/** @type {Set<string>} */
		this.names = names;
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
	 * @param {GraphFile} file a file of code
	 * @returns {FileModes | null} its parts, `null` for one that is dynamic as it is written
	 */
	modesOf(file) {
		if (this.libraryNames.has(file)) return null;
		const mode = this.modeOf(file);
		if (mode === "dynamic") return null;
		if (mode !== "strict") return mode;
		return {
			mode,
			owned: isTypeScript(file.file)
				? readSource(file.file)
				: asStrict(file.code, file.file),
			dynamic: ""
		};
	}

	/**
	 * @param {GraphFile} file a file
	 * @returns {boolean} whether what the program has of it for dynamic code is an ES module
	 */
	isModule(file) {
		if (file.kind !== "module") return false;
		const modes = this.modesOf(file);
		return modes === null || modes.isModule === true;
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
			file.kind === "json" ? "json" : this.isModule(file) ? "file" : "bridge",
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
		if (of.kind === "module") {
			return require("../typescript").exportedNames(of.file);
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
	 * @param {string} name a module of Node.js
	 * @returns {string[]} what a module may import of it by name
	 */
	namesOf(name) {
		const file = this.library.get(name);
		if (file === undefined) return [...this.exportsOf(name)];
		// What it is not linked with throws as it is read.
		const left = new Set(
			file.requests.flatMap(({ request }) =>
				this.isLinked(request)
					? []
					: /** @type {string[]} */ (OPTIONAL_FILES.get(request))
			)
		);
		return [...this.exportsOf(name)].filter((item) => !left.has(item));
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
						: this.namesOf(known),
					file !== undefined && file.kind === "module"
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
		if (kind === "owned") {
			return this.ownedUnit(/** @type {GraphFile} */ (file));
		}
		if (kind === "lent") {
			return { code: "module.exports = {};", file: at, goal: "commonjs" };
		}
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
	 * @param {string} request what a file of the library asks for
	 * @returns {boolean} whether this program has it
	 */
	isLinked(request) {
		const names = OPTIONAL_FILES.get(request);
		return names === undefined || names.some((name) => this.names.has(name));
	}

	/**
	 * @param {GraphFile} file a file of code
	 * @returns {Unit} it
	 */
	fileUnit(file) {
		const libraryName = this.libraryNames.get(file);
		const isLibrary = libraryName !== undefined;
		const modes = this.modesOf(file);
		const isStrict = modes !== null && modes.mode === "strict";
		const isModule = !isLibrary && this.isModule(file);
		// Each mode has its own JavaScript for one, a strict one's without modules.
		const isConverted = modes !== null && !isModule && file.kind === "module";
		const code =
			modes === null ? file.code : isStrict ? modes.owned : modes.dynamic;
		const goal = isModule ? "module" : "commonjs";
		if (!isLibrary && !isStrict) {
			for (const name of file.globals) {
				if (GLOBALS.has(name)) this.placeOf("global", name);
			}
		}
		/** @type {Map<string, number>} */
		const requires = new Map();
		/** @type {Map<string, number>} */
		const imports = new Map();
		for (const item of file.requests) {
			const { request, target } = item;
			if (isLibrary && !this.isLinked(request)) continue;
			// What the program never runs is left out of each part.
			if (modes !== null && !isRequested(code, item)) continue;
			if (item.isImport && !isConverted) {
				imports.set(importKey(request, item.type), this.importPlace(target));
				continue;
			}
			// A strict file links those of its own program only.
			if (
				(goal === "module" && modes === null) ||
				(isStrict && !request.startsWith("."))
			) {
				continue;
			}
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
		if (modes !== null && modes.mode === "mixed") {
			requires.set(OWNED_REQUEST, this.placeOf("owned", file));
			requires.set(LENT_REQUEST, this.placeOf("lent", file));
		}
		return {
			code:
				isLibrary && isBuiltin(libraryName)
					? `${code}\n${refusingSource(libraryName, code)}`
					: code,
			file: isLibrary ? `node:${libraryName.replace(/\//g, "-")}` : file.file,
			goal,
			requires,
			resolves: file.resolves,
			imports,
			isLibrary,
			...(isModule && modes !== null && { keepsRequire: true }),
			...(isTypeScript(file.file) &&
				modes === null && {
					origin: require("../typescript").originOf(file.file)
				}),
			isStrict,
			...(isStrict && { isRewritten: modes.isRewritten === true }),
			isAutomatic: !isLibrary && !isStrict,
			...(modes !== null &&
				modes.mode === "mixed" && { owned: this.placeOf("owned", file) }),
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

	/**
	 * @param {GraphFile} file a file with both parts
	 * @returns {Unit} the strict one
	 */
	ownedUnit(file) {
		const { owned } = /** @type {FileModes} */ (this.modesOf(file));
		/** @type {Map<string, number>} */
		const requires = new Map();
		for (const item of file.requests) {
			const { request, target } = item;
			if (!request.startsWith(".") || typeof target === "string") continue;
			if (!isRequested(owned, item)) continue;
			requires.set(request, this.placeOf("file", target));
		}
		// What it takes of its own file is what the dynamic part lends it.
		requires.set(requestFor(file.file, file.file), this.placeOf("lent", file));
		return {
			code: owned,
			file: file.file,
			goal: "commonjs",
			requires,
			isStrict: true,
			isRewritten: true
		};
	}
}

/**
 * @param {string} file a program's absolute path
 * @param {ProgramMode=} mode what its files are compiled as, `dynamic` by default
 * @param {Configuration=} config a webpack configuration to find and load its files with
 * @param {string[]=} stubs the functions, `name` or `Class.method`, that `CompileOptions.stubs` lets stay out of its strict part
 * @returns {Promise<Unit[]>} its files, itself first; what cannot be found throws when it is required
 */
const programUnits = async (
	file,
	mode = "dynamic",
	config = {},
	stubs = []
) => {
	const [entry] = await graphOf([file], {
		config,
		globals: new Set([
			...GLOBALS.keys(),
			...[...OPTIONAL_FILES.values()].flat()
		])
	});
	const { isAny, names } = nodeUses(entry);
	/** @type {Map<GraphFile, FileModes>} */
	const modes =
		mode === "automatic" ? await modesOf(filesOf(entry), stubs) : new Map();
	const units = new ProgramUnits(
		isAny ? await loadNodeLibrary() : new Map(),
		(item) =>
			typeof mode === "function"
				? mode(item.file)
				: mode === "automatic"
					? modes.get(item) || "dynamic"
					: mode,
		names
	);
	units.placeOf("file", entry);
	// The parts grow as their units are made, and are made in that order.
	return Array.from(units.parts, (part) => units.unitOf(part));
};

module.exports = { programUnits };
