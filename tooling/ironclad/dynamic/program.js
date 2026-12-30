/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Finds the files of a program: what it requires and imports by name, and what
 * those do, each found as Node.js finds it.
 */

const fs = require("fs");
const { createRequire, isBuiltin } = require("module");
const path = require("path");
const { fileURLToPath, pathToFileURL } = require("url");
const syntax = require("../../../lib/javascript/syntax");
const { importKey, moduleOfText } = require("./modules");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxPath, SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { Unit } from "./lower.js" */

// A file that asks for a mode itself, before its first statement.
const PRAGMA =
	/^(?:#!.*\n)?(?:\s|\/\/.*\n|\/\*(?:[^*]|\*(?!\/))*\*\/)*?\/\*\*\s*@ironclad\s+(dynamic|strict)\b/;

// `require` and what a package calls it to hide it from bundlers: of a module
// of Node.js, the value of `require` finds that at run time.
const REQUIRES = /^_*(?:node_*)?require_*$/i;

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
 * What a file names that may need another file.
 * @typedef {object} FileNames
 * @property {Set<string>} requests what it requires by a literal
 * @property {Map<string, { specifier: string, type: string }>} imports what it imports, by `importKey`
 * @property {Set<string>} needed what it requires outside of any `try`
 * @property {Set<string>} globals which of `GLOBALS` it names
 * @property {Set<string>} exports what a CommonJS file seems to export
 * @property {Set<string>} reexports what it requires to export all of
 */

/**
 * @param {SyntaxPath} site the tree
 * @param {number} node an expression
 * @returns {string} the names it reads one off another with dots between, `""` for any other
 */
const dottedName = (site, node) => {
	if (site.type(node) === NodeType.Identifier) return site.name(node);
	if (site.type(node) !== NodeType.MemberExpression) return "";
	const object = dottedName(site, site.field(0, Field.object, node));
	const property = site.field(0, Field.property, node);
	const name = !site.flag(Flag.computed, node)
		? site.name(property)
		: site.type(property) === NodeType.Literal
			? String(site.value(property))
			: "";
	return object === "" || name === "" ? "" : `${object}.${name}`;
};

/**
 * @param {SyntaxPath} site the tree
 * @param {number} node an expression
 * @returns {string} what it requires, `""` when it is no such call
 */
const requestOf = (site, node) => {
	if (
		node === 0 ||
		site.type(node) !== NodeType.CallExpression ||
		site.fieldCount(Field.arguments, node) !== 1
	) {
		return "";
	}
	const callee = site.field(0, Field.callee, node);
	const request = site.field(0, Field.arguments, node);
	return site.type(callee) === NodeType.Identifier &&
		REQUIRES.test(site.name(callee)) &&
		site.type(request) === NodeType.Literal &&
		typeof site.value(request) === "string"
		? String(site.value(request))
		: "";
};

/**
 * @param {SyntaxPath} site the tree
 * @param {number} node an expression
 * @returns {boolean} whether it is surely a text
 */
const isPlainText = (site, node) => {
	const type = site.type(node);
	if (type === NodeType.TemplateLiteral) return true;
	if (type === NodeType.BinaryExpression) {
		return (
			site.textOf(Part.operator, node) === "+" &&
			(isPlainText(site, site.field(0, Field.left, node)) ||
				isPlainText(site, site.field(0, Field.right, node)))
		);
	}
	return type === NodeType.Literal && typeof site.value(node) === "string";
};

/**
 * @param {SyntaxPath} site the tree
 * @param {number} node a call
 * @returns {boolean} whether it is `console.log` of texts, for which the library's own will do
 */
const isPlainLog = (site, node) => {
	const callee = site.field(0, Field.callee, node);
	if (dottedName(site, callee) !== "console.log") return false;
	const count = site.fieldCount(Field.arguments, node);
	const first = site.field(0, Field.arguments, node);
	// Before others, a `%` may ask for one of them.
	if (
		count > 1 &&
		(site.type(first) !== NodeType.Literal ||
			String(site.value(first)).includes("%"))
	) {
		return false;
	}
	for (let i = 0; i < count; i++) {
		if (!isPlainText(site, site.field(i, Field.arguments, node))) return false;
	}
	return true;
};

/**
 * @param {string} code a file's source
 * @param {"commonjs" | "module"} goal what it is
 * @returns {FileNames} what it requires and imports, and the globals of Node.js it names
 */
const namesOfFile = (code, goal) => {
	/** @type {FileNames} */
	const names = {
		requests: new Set(),
		needed: new Set(),
		imports: new Map(),
		globals: new Set(),
		exports: new Set(),
		reexports: new Set()
	};
	/**
	 * @param {SyntaxPath} site the tree
	 * @param {number} node an import, or an export that may be one
	 * @returns {void}
	 */
	const addImport = (site, node) => {
		const source = site.field(0, Field.source, node);
		if (source === 0 || site.type(source) !== NodeType.Literal) return;
		const specifier = String(site.value(source));
		let type = "";
		const count =
			site.type(node) === NodeType.ImportExpression
				? 0
				: site.fieldCount(Field.attributes, node);
		for (let i = 0; i < count; i++) {
			const item = site.field(i, Field.attributes, node);
			type = String(site.value(site.field(0, Field.value, item)));
		}
		names.imports.set(importKey(specifier, type), { specifier, type });
	};
	/** @type {(site: SyntaxPath) => void} */
	const visitImport = (site) => {
		addImport(site, site.node);
	};
	const addExport = (/** @type {string} */ target) => {
		const found = /^(?:module\.)?exports\.([^.]+)$/.exec(target);
		if (found !== null) names.exports.add(found[1]);
	};
	/** @type {{ request: string, start: number }[]} */
	const calls = [];
	/** @type {{ start: number, end: number }[]} */
	const attempts = [];
	// How often the file names `console`, but for a plain `console.log`.
	let consoles = 0;
	new syntax.SourceProcessor()
		.use({
			[NodeType.TryStatement]: (site) => {
				const block = site.field(0, Field.block, site.node);
				attempts.push({ start: site.start(block), end: site.end(block) });
			},
			[NodeType.CallExpression]: (site) => {
				if (isPlainLog(site, site.node)) consoles--;
				const request = requestOf(site, site.node);
				if (request !== "") {
					names.requests.add(request);
					calls.push({ request, start: site.start(site.node) });
				}
				const callee = dottedName(site, site.field(0, Field.callee, site.node));
				const first = site.field(0, Field.arguments, site.node);
				if (first === 0) return;
				if (callee === "Object.defineProperty") {
					const name = site.field(1, Field.arguments, site.node);
					if (name !== 0 && site.type(name) === NodeType.Literal) {
						addExport(`${dottedName(site, first)}.${String(site.value(name))}`);
					}
				} else if (/(?:^|\.)__export(?:Star)?$/.test(callee)) {
					const all = requestOf(site, first);
					if (all !== "") names.reexports.add(all);
				}
			},
			[NodeType.AssignmentExpression]: (site) => {
				const target = dottedName(site, site.field(0, Field.left, site.node));
				addExport(target);
				if (target !== "module.exports") return;
				const value = site.field(0, Field.right, site.node);
				const all = requestOf(site, value);
				if (all !== "") names.reexports.add(all);
				if (site.type(value) !== NodeType.ObjectExpression) return;
				const count = site.fieldCount(Field.properties, value);
				for (let i = 0; i < count; i++) {
					const item = site.field(i, Field.properties, value);
					if (site.type(item) !== NodeType.Property) {
						const spread = requestOf(site, site.field(0, Field.argument, item));
						if (spread !== "") names.reexports.add(spread);
						continue;
					}
					const key = site.field(0, Field.key, item);
					if (site.flag(Flag.computed, item)) continue;
					names.exports.add(
						site.type(key) === NodeType.Literal
							? String(site.value(key))
							: site.name(key)
					);
				}
			},
			[NodeType.ImportDeclaration]: visitImport,
			[NodeType.ExportAllDeclaration]: visitImport,
			[NodeType.ExportNamedDeclaration]: visitImport,
			[NodeType.ImportExpression]: visitImport,
			// A property too: `globalThis.process` is as good as `process`.
			[NodeType.Identifier]: (site) => {
				const name = site.name(site.node);
				if (name === "console") consoles++;
				else if (GLOBALS.has(name)) names.globals.add(name);
			}
		})
		.process(code, { sourceType: goal });
	if (consoles > 0) names.globals.add("console");
	for (const { request, start } of calls) {
		if (attempts.every((item) => !(item.start < start && start < item.end))) {
			names.needed.add(request);
		}
	}
	return names;
};

/**
 * @param {string} code a CommonJS file's source
 * @returns {Set<string>} what it requires by a literal
 */
const requestsOf = (code) => namesOfFile(code, "commonjs").requests;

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
 * @param {string} request what a file requires
 * @returns {string | null} the file of `library/node/` that is that module of Node.js, `null` for none
 */
const nodeFile = (request) => {
	if (!isBuiltin(request)) return null;
	const name = request.replace(/^node:/, "").replace(/\//g, "-");
	const file = path.join(NODE_LIBRARY, `${name}.js`);
	return fs.existsSync(file) ? file : null;
};

/**
 * @param {string} file a file's absolute path
 * @param {string} code its source
 * @returns {"commonjs" | "module"} what Node.js takes it for
 */
const goalOf = (file, code) => {
	if (file.endsWith(".mjs")) return "module";
	if (file.endsWith(".cjs")) return "commonjs";
	for (let from = path.dirname(file); ; from = path.dirname(from)) {
		const description = path.join(from, "package.json");
		if (fs.existsSync(description)) {
			const { type } = JSON.parse(fs.readFileSync(description, "utf8"));
			if (type === "module" || type === "commonjs") return type;
			break;
		}
		if (from === path.dirname(from)) break;
	}
	// Without a word on it, a file that only parses as a module is one.
	return /^\s*(?:import|export)\b/m.test(code) && !isScript(code)
		? "module"
		: "commonjs";
};

/**
 * @param {string} code a file's source
 * @returns {boolean} whether it parses as CommonJS
 */
const isScript = (code) => {
	try {
		syntax.parser.parseProgram(code, 0, { sourceType: "commonjs" });
		/** @type {SyntaxTree} */ (syntax.parser.takeParsedTree()).release();
		return true;
	} catch (_err) {
		return false;
	}
};

/** @type {((directory: string, request: string) => string | false) | undefined} */
let resolveModule;

/**
 * @param {string} from a module's absolute path
 * @param {string} specifier what it imports
 * @returns {string | null} the file, `null` for none
 */
const resolveImport = (from, specifier) => {
	const known = nodeFile(specifier);
	if (known !== null) return known;
	if (specifier.startsWith("file:")) return fileURLToPath(specifier);
	if (resolveModule === undefined) {
		resolveModule = require("enhanced-resolve").create.sync({
			conditionNames: ["node", "import", "module-sync"],
			extensions: [".js", ".json", ".node"],
			fullySpecified: true
		});
	}
	try {
		return (
			/** @type {(directory: string, request: string) => string | false} */ (
				resolveModule
			)(path.dirname(from), specifier) || null
		);
	} catch (_err) {
		return null;
	}
};

// What a module imports instead of a CommonJS file or JSON: a module that has
// what the file exports.
const BRIDGE = "bridge\n";
const JSON_MODULE = "json\n";
// What a file gets instead of a module of Node.js there is none of here.
const MISSING = "missing\n";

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

/**
 * The files of one program, as they are found.
 */
class ProgramFiles {
	/**
	 * @param {boolean} isDynamic whether a file that asks for no mode is dynamic
	 */
	constructor(isDynamic) {
		/** @type {boolean} */
		this.isDynamic = isDynamic;
		// What each file is called here, by its place.
		/** @type {Map<string, number>} */
		this.places = new Map();
		/** @type {Map<string, FileNames>} */
		this.names = new Map();
	}

	/**
	 * @param {string} key what a file is called here
	 * @returns {number} its place
	 */
	placeOf(key) {
		let place = this.places.get(key);
		if (place === undefined) {
			place = this.places.size;
			this.places.set(key, place);
		}
		return place;
	}

	/**
	 * @param {string} file a file's absolute path
	 * @param {string} code its source
	 * @param {"commonjs" | "module"} goal what it is
	 * @returns {FileNames} what it names
	 */
	namesOf(file, code, goal) {
		let names = this.names.get(file);
		if (names === undefined) {
			names = namesOfFile(code, goal);
			this.names.set(file, names);
		}
		return names;
	}

	/**
	 * @param {string} file a CommonJS file's absolute path
	 * @param {Set<string>} seen the files that lead here
	 * @returns {Set<string>} what it seems to export
	 */
	exportsOf(file, seen = new Set()) {
		if (seen.has(file) || file.endsWith(".node")) return new Set();
		if (file.startsWith(MISSING)) {
			return new Set(Object.keys(require(file.slice(MISSING.length))));
		}
		seen.add(file);
		const code = fs.readFileSync(file, "utf8");
		if (file.endsWith(".json")) {
			const value = JSON.parse(code);
			return new Set(
				typeof value === "object" && value !== null ? Object.keys(value) : []
			);
		}
		if (path.dirname(file) === NODE_LIBRARY) {
			const name = path.basename(file, ".js").replace(/-/g, "/");
			return new Set(Object.keys(require(name)));
		}
		const { exports, reexports } = this.namesOf(file, code, "commonjs");
		const all = new Set(exports);
		for (const request of reexports) {
			const found = resolveRequire(file, request);
			if (found !== null) {
				for (const name of this.exportsOf(found, seen)) all.add(name);
			}
		}
		return all;
	}

	/**
	 * @param {string} from a module's absolute path
	 * @param {{ specifier: string, type: string }} wanted what it imports
	 * @returns {number} the place of that module, `-1` for none
	 */
	importPlace(from, { specifier, type }) {
		const file = resolveImport(from, specifier);
		if (file === null || !fs.existsSync(file)) {
			return isBuiltin(specifier)
				? this.placeOf(`${BRIDGE}${MISSING}${specifier.replace(/^node:/, "")}`)
				: -1;
		}
		if (type === "json" || file.endsWith(".json")) {
			return this.placeOf(`${JSON_MODULE}${file}`);
		}
		const isModule =
			path.dirname(file) !== NODE_LIBRARY &&
			goalOf(file, fs.readFileSync(file, "utf8")) === "module";
		return this.placeOf(isModule ? file : `${BRIDGE}${file}`);
	}

	/**
	 * @param {string} key what a file is called here
	 * @returns {Unit} it
	 */
	unitOf(key) {
		const known = GLOBALS.get(key);
		if (known !== undefined) {
			const { module } = known;
			const file = /** @type {string} */ (nodeFile(module));
			return {
				code: globalSource(key),
				file: key,
				goal: "commonjs",
				isLibrary: true,
				isEager: true,
				requires: new Map([[module, this.placeOf(file)]])
			};
		}
		if (key.startsWith(BRIDGE)) {
			const file = key.slice(BRIDGE.length);
			return {
				code: bridgeSource(file, this.exportsOf(file)),
				file,
				goal: "module",
				isImported: true,
				isBridge: true,
				requires: new Map([[file, this.placeOf(file)]])
			};
		}
		if (key.startsWith(MISSING)) {
			const name = key.slice(MISSING.length);
			return {
				code: missingSource(name),
				file: name,
				goal: "commonjs"
			};
		}
		if (key.startsWith(JSON_MODULE)) {
			const file = key.slice(JSON_MODULE.length);
			return {
				code: moduleOfText(fs.readFileSync(file, "utf8"), "json"),
				file,
				goal: "module",
				isImported: true
			};
		}
		const code = fs.readFileSync(key, "utf8");
		if (key.endsWith(".json")) {
			return {
				code: `module.exports = ${code};`,
				file: key,
				goal: "commonjs"
			};
		}
		const isLibrary = path.dirname(key) === NODE_LIBRARY;
		const mode = modeOf(code);
		const isStrict =
			!isLibrary && (this.isDynamic ? mode === "strict" : mode !== "dynamic");
		const goal = isLibrary || isStrict ? "commonjs" : goalOf(key, code);
		const names = this.namesOf(key, code, goal);
		if (!isLibrary && !isStrict) {
			for (const name of names.globals) this.placeOf(name);
		}
		/** @type {Map<string, number>} */
		const requires = new Map();
		for (const request of goal === "module" ? [] : names.requests) {
			// A strict file links those of its own program only.
			if (isStrict && !request.startsWith(".")) continue;
			const found = resolveRequire(key, request);
			if (found !== null) {
				requires.set(request, this.placeOf(found));
			} else if (isBuiltin(request) && names.needed.has(request)) {
				const name = request.replace(/^node:/, "");
				requires.set(request, this.placeOf(`${MISSING}${name}`));
			}
		}
		/** @type {Map<string, number>} */
		const imports = new Map();
		for (const [name, wanted] of names.imports) {
			const place = this.importPlace(key, wanted);
			if (place !== -1) imports.set(name, place);
		}
		return {
			code,
			file: isLibrary ? `node:${path.basename(key, ".js")}` : key,
			goal,
			requires,
			imports,
			isLibrary,
			isStrict,
			...(goal === "module" && {
				meta: {
					dirname: path.dirname(key),
					filename: key,
					url: pathToFileURL(key).href
				}
			}),
			isImported: this.placeOf(key) !== 0
		};
	}
}

/**
 * @param {string} from a file's absolute path
 * @param {string} request what it requires
 * @returns {string | null} the file, `null` for none to compile
 */
const resolveRequire = (from, request) => {
	const known = nodeFile(request);
	if (known !== null) return known;
	try {
		const found = createRequire(from).resolve(request);
		// A module of Node.js the library has not has no file.
		return fs.existsSync(found) ? found : null;
	} catch (_err) {
		return null;
	}
};

/**
 * @param {string} file a program's absolute path
 * @param {boolean=} isDynamic whether a file that asks for no mode is dynamic; true by default
 * @returns {Unit[]} its files, itself first; what cannot be found throws when it is required
 */
const programUnits = (file, isDynamic = true) => {
	const files = new ProgramFiles(isDynamic);
	files.placeOf(file);
	// The map grows as its files are read, and is read in that order.
	return Array.from(files.places.keys(), (key) => files.unitOf(key));
};

module.exports = { programUnits, requestsOf };
