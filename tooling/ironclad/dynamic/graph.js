/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Finds a program's files with webpack: a build up to the finished module
 * graph, which emits nothing, set to resolve and parse as Node.js does.
 */

const { isBuiltin } = require("module");
const path = require("path");
const webpack = require("../../../");

const { Field, NodeType, Part } =
	require("../../../lib/javascript/syntax").parser;
const { addExports } = require("./commonjs-exports");

/** @import { Hook, HookInterceptor, HookMap } from "tapable" */
/** @import { AsyncDependenciesBlock, Compiler, Compilation, Configuration, Dependency, ExternalModule, Module, NormalModule, javascript } from "../../../" */
/** @import { CommonJsExports } from "./commonjs-exports.js" */
/** @import { JavascriptNodeReader } from "../../../lib/javascript/JavascriptParser.js" */

/**
 * A request of one file for another.
 * @typedef {object} GraphRequest
 * @property {string} request what the file writes
 * @property {string} type the `type` attribute of an import, `""` for none
 * @property {boolean} isImport whether it is an import, `import()` too, and no `require`
 * @property {boolean} isOptional whether a `try` is around it
 * @property {GraphFile | string} target the file it leads to, or the module of Node.js, without `node:`
 */

/**
 * A file, as webpack's loaders leave it.
 * @typedef {object} GraphFile
 * @property {string} file its absolute path
 * @property {string} code its source
 * @property {"commonjs" | "module" | "json"} kind what it is
 * @property {GraphRequest[]} requests what it asks for; what is not found is left out
 * @property {Map<string, string>} resolves the path of each request of a `require.resolve`
 * @property {Set<string>} globals which of the wanted globals it names
 * @property {CommonJsExports} exports what it seems to export, when it is a CommonJS file
 */

/**
 * @typedef {object} GraphOptions
 * @property {Configuration=} config a webpack configuration to find and load the files with
 * @property {ReadonlySet<string>=} globals the globals to look for
 * @property {((file: string) => boolean)=} isWanted whether a file is part of the program; one that is not is never read as code
 */

const PLUGIN_NAME = "ProgramGraphPlugin";
const TYPESCRIPT_LOADER = path.join(__dirname, "../typescript/loader.js");
// Says that the graph is finished: whatever comes after it is not wanted.
const FINISHED = new Error("the module graph is finished");

/**
 * What webpack's parser saw of a file.
 * @typedef {object} SeenNames
 * @property {{ name: string, start: number }[]} globals where it names the wanted globals
 * @property {CommonJsExports} exports what it seems to export as a CommonJS file
 */

/**
 * What a definition puts in the place of some code.
 * @typedef {{ start: number, end: number, code: string }} Replacement
 */

/**
 * @param {JavascriptNodeReader} site the tree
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
 * @param {JavascriptNodeReader} site the tree
 * @param {number} node a call
 * @returns {number} the `console` of a `console.log` of texts, for which the library's own will do; `0` for any other
 */
const plainConsole = (site, node) => {
	const callee = site.field(0, Field.callee, node);
	if (site.type(callee) !== NodeType.MemberExpression) return 0;
	const object = site.field(0, Field.object, callee);
	const property = site.field(0, Field.property, callee);
	if (
		site.type(object) !== NodeType.Identifier ||
		site.name(object) !== "console" ||
		site.type(property) !== NodeType.Identifier ||
		site.name(property) !== "log"
	) {
		return 0;
	}
	const count = site.fieldCount(Field.arguments, node);
	const first = site.field(0, Field.arguments, node);
	// Before others, a `%` may ask for one of them.
	if (
		count > 1 &&
		(site.type(first) !== NodeType.Literal ||
			String(site.value(first)).includes("%"))
	) {
		return 0;
	}
	for (let i = 0; i < count; i++) {
		if (!isPlainText(site, site.field(i, Field.arguments, node))) return 0;
	}
	return object;
};

/**
 * @param {JavascriptNodeReader} site the tree
 * @param {number} program its root
 * @param {ReadonlySet<string>} globals the globals to look for
 * @returns {SeenNames} where it names them, as a property too: `globalThis.process` is as good as `process`
 */
const namesOf = (site, program, globals) => {
	/** @type {SeenNames} */
	const seen = {
		globals: [],
		exports: { names: new Set(), requests: new Set() }
	};
	/** @type {Set<number>} */
	const plain = new Set();
	const nodes = [program];
	for (let node = nodes.pop(); node !== undefined; node = nodes.pop()) {
		const type = site.type(node);
		if (type === NodeType.Identifier) {
			const name = site.name(node);
			if (globals.has(name) && !plain.has(node)) {
				seen.globals.push({ name, start: site.start(node) });
			}
			continue;
		}
		if (type === NodeType.CallExpression) plain.add(plainConsole(site, node));
		addExports(site, node, seen.exports);
		site.pushChildren(node, nodes);
	}
	return seen;
};

/**
 * Notes what webpack's parser sees of each file, and ends the build once the
 * graph is finished.
 */
class ProgramGraphPlugin {
	/**
	 * @param {ReadonlySet<string>} globals the globals to look for
	 */
	constructor(globals) {
		/** @type {ReadonlySet<string>} */
		this.globals = globals;
		/** @type {WeakMap<Module, SeenNames>} */
		this.seen = new WeakMap();
		/** @type {WeakMap<Module, Replacement[]>} */
		this.replacements = new WeakMap();
		// The modules a definition had a part in.
		/** @type {WeakSet<Module>} */
		this.defined = new WeakSet();
		/** @type {Compilation | undefined} */
		this.compilation = undefined;
	}

	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory, contextModuleFactory }) => {
				this.compilation = compilation;
				// A request only running tells is none of the graph's.
				contextModuleFactory.hooks.beforeResolve.tap(PLUGIN_NAME, () => false);
				for (const type of ["auto", "dynamic", "esm"]) {
					normalModuleFactory.hooks.parser
						.for(`javascript/${type}`)
						.tap(PLUGIN_NAME, (parser) => {
							this.watch(/** @type {javascript.JavascriptParser} */ (parser));
						});
				}
				compilation.hooks.finishModules.tapAsync(
					{ name: PLUGIN_NAME, stage: Infinity },
					(_modules, callback) => {
						callback(FINISHED);
					}
				);
			}
		);
	}

	/**
	 * @param {javascript.JavascriptParser} parser a parser of webpack's
	 * @returns {void}
	 */
	watch(parser) {
		parser.hooks.program.tap(
			{ name: PLUGIN_NAME, path: true },
			(site, program) => {
				this.seen.set(
					parser.state.module,
					namesOf(site, program, this.globals)
				);
			}
		);
		// WHY: a definition changes the code only as webpack writes a chunk, by a
		// dependency like that of many other plugins, or by a branch ConstPlugin
		// takes. What is added while the functions of those two run is theirs.
		/** @type {HookInterceptor<EXPECTED_ANY, EXPECTED_ANY>} */
		const interceptor = {
			register: (tap) =>
				tap.name === "DefinePlugin" || tap.name === "ConstPlugin"
					? {
							...tap,
							fn: this.withReplacements(
								parser,
								/** @type {(...args: EXPECTED_ANY[]) => unknown} */ (tap.fn),
								tap.name === "DefinePlugin"
							)
						}
					: tap
		};
		for (const hook of Object.values(parser.hooks)) {
			if ("for" in hook) {
				/** @type {HookMap<Hook<EXPECTED_ANY, EXPECTED_ANY>>} */
				(/** @type {unknown} */ (hook)).intercept({
					factory: (_key, made) => {
						made.intercept(interceptor);
						return made;
					}
				});
			} else {
				/** @type {Hook<EXPECTED_ANY, EXPECTED_ANY>} */
				(/** @type {unknown} */ (hook)).intercept(interceptor);
			}
		}
	}

	/**
	 * @param {javascript.JavascriptParser} parser a parser of webpack's
	 * @param {(...args: EXPECTED_ANY[]) => unknown} fn what a plugin does at some code
	 * @param {boolean} defines whether that puts a definition in, without which nothing is replaced
	 * @returns {(...args: EXPECTED_ANY[]) => unknown} the same, noting what it replaces that with
	 */
	withReplacements(parser, fn, defines) {
		return (...args) => {
			const { module } = parser.state;
			const all = module.presentationalDependencies;
			const before = all === undefined ? 0 : all.length;
			const result = fn(...args);
			if (defines && result !== undefined) this.defined.add(module);
			for (const dependency of (module.presentationalDependencies || []).slice(
				before
			)) {
				const { expression, range } =
					/** @type {{ expression: string, range: [number, number] | number }} */
					(/** @type {EXPECTED_ANY} */ (dependency));
				let replacements = this.replacements.get(module);
				if (replacements === undefined) {
					replacements = [];
					this.replacements.set(module, replacements);
				}
				replacements.push(
					typeof range === "number"
						? { start: range, end: range, code: expression }
						: { start: range[0], end: range[1], code: expression }
				);
			}
			return result;
		};
	}
}

/**
 * @param {string[]} entries the absolute paths of the program's first files
 * @param {Configuration} config the user's configuration
 * @param {((file: string) => boolean) | undefined} isWanted whether a file is part of the program
 * @returns {Configuration} it, finding files as Node.js does unless it says otherwise
 */
const configOf = (entries, config, isWanted) => {
	const { resolve = {}, module: { rules = [], parser = {}, ...rest } = {} } =
		config;
	return {
		target: "node",
		mode: "none",
		...config,
		entry: entries,
		amd: false,
		node: false,
		cache: false,
		watch: false,
		devtool: false,
		externalsPresets: { node: false },
		externals: [
			({ request }, callback) => {
				if (request !== undefined && isBuiltin(request)) {
					callback(null, `node-commonjs ${request.replace(/^node:/, "")}`);
				} else {
					callback();
				}
			},
			...(config.externals === undefined
				? []
				: Array.isArray(config.externals)
					? config.externals
					: [config.externals])
		],
		experiments: {
			typescript: true,
			...config.experiments,
			deferImport: true,
			sourceImport: true
		},
		optimization: {
			...config.optimization,
			nodeEnv:
				(config.optimization && config.optimization.nodeEnv) ||
				(config.mode === undefined ? false : undefined),
			// Node.js runs what is imported for nothing too.
			sideEffects: false
		},
		resolve: {
			// What Node.js runs comes first, but where TypeScript asks.
			extensions: [".js", ".json", ".node", ".ts", ".mts", ".cts"],
			mainFields: ["main"],
			aliasFields: [],
			roots: [],
			...resolve,
			byDependency: {
				commonjs: { conditionNames: ["node", "require", "module-sync"] },
				esm: {
					conditionNames: ["node", "import", "module-sync"],
					fullySpecified: true
				},
				...resolve.byDependency
			}
		},
		module: {
			...rest,
			rules: [
				...rules,
				{
					test: /\.[cm]?ts$/,
					use: TYPESCRIPT_LOADER,
					resolve: {
						extensions: [".ts", ".mts", ".cts", ".js", ".json", ".node"],
						extensionAlias: {
							".js": [".ts", ".js"],
							".cjs": [".cts", ".cjs"],
							".mjs": [".mts", ".mjs"]
						},
						byDependency: { esm: { fullySpecified: false } }
					}
				},
				// What is no code, or none of the program's, is only passed by.
				{ test: /\.node$/, type: "asset/resource" },
				...(isWanted === undefined
					? []
					: [
							{
								test: (/** @type {string} */ file) => !isWanted(file),
								type: "asset/resource"
							}
						])
			],
			parser: {
				...parser,
				javascript: {
					browserify: false,
					createRequire: false,
					exportsPresence: false,
					importMeta: false,
					requireContext: false,
					requireEnsure: false,
					requireInclude: false,
					requireJs: false,
					system: false,
					url: false,
					worker: false,
					...parser.javascript
				}
			}
		},
		plugins: config.plugins
	};
};

/**
 * @param {string} code a file's source
 * @param {Replacement[]} replacements what to put in it
 * @returns {string} the source with that
 */
const replaced = (code, replacements) => {
	const parts = [];
	let at = 0;
	for (const { start, end, code: text } of replacements.sort(
		(a, b) => a.start - b.start || b.end - a.end
	)) {
		if (start < at) continue;
		parts.push(code.slice(at, start), text);
		at = end;
	}
	return `${parts.join("")}${code.slice(at)}`;
};

/**
 * @param {NormalModule} module a module
 * @returns {GraphFile["kind"] | null} what it is, `null` for what is no code of a program
 */
const kindOf = (module) => {
	if (module.type === "json") return "json";
	if (!module.type.startsWith("javascript/")) return null;
	const { buildMeta } = module;
	return buildMeta !== undefined && buildMeta.exportsType === "namespace"
		? "module"
		: "commonjs";
};

/**
 * @param {string} file a file's absolute path
 * @param {(Error & { error?: Error }) | null} error what webpack says is wrong with it
 * @returns {Error} the error to throw: one of a TypeScript file has its places already
 */
const failureOf = (file, error) => {
	if (error === null) return new Error(`${file}: no source`);
	const { error: thrown } = error;
	return thrown !== undefined && thrown.name === "TypeScriptError"
		? thrown
		: new Error(`${file}: ${error.message}`);
};

/**
 * The connections of webpack's graph stand in the order their modules were
 * found in, another at each build.
 * @param {Module | AsyncDependenciesBlock} block a module, or a block of one
 * @returns {Dependency[]} what it asks for, in the order of its source, then what its blocks do
 */
const dependenciesOf = ({ dependencies, blocks }) => [
	...dependencies,
	...blocks.flatMap(dependenciesOf)
];

/**
 * Turns webpack's graph into the files of a program.
 */
class ProgramGraph {
	/**
	 * @param {Compilation} compilation the finished build
	 * @param {ProgramGraphPlugin} plugin what noted what its parser saw
	 */
	constructor(compilation, plugin) {
		/** @type {Compilation} */
		this.compilation = compilation;
		/** @type {ProgramGraphPlugin} */
		this.plugin = plugin;
		/** @type {Map<Module, GraphFile | string | null>} */
		this.files = new Map();
	}

	/**
	 * @param {Module} module a module
	 * @returns {GraphFile | string | null} its file, the name of a module of Node.js, `null` for what is no code
	 */
	fileOf(module) {
		const known = this.files.get(module);
		if (known !== undefined) return known;
		if (module.is("external")) {
			const request = String(/** @type {ExternalModule} */ (module).request);
			const name = isBuiltin(request) ? request : null;
			this.files.set(module, name);
			return name;
		}
		const kind = module.is("normal")
			? kindOf(/** @type {NormalModule} */ (module))
			: null;
		if (kind === null) {
			this.files.set(module, null);
			return null;
		}
		const normal = /** @type {NormalModule} */ (module);
		// webpack marks a `#` of a path with a zero before it.
		const file = String(normal.nameForCondition()).replace(/\0/g, "");
		const source = normal.originalSource();
		if (source === null) {
			throw failureOf(file, normal.error);
		}
		const code = source.source().toString();
		const replacements = this.plugin.defined.has(module)
			? this.plugin.replacements.get(module) || []
			: [];
		const seen = this.plugin.seen.get(module);
		/** @type {GraphFile} */
		const made = {
			file,
			code: replacements.length === 0 ? code : replaced(code, replacements),
			kind,
			requests: [],
			resolves: new Map(),
			globals: new Set(
				(seen === undefined ? [] : seen.globals)
					.filter(({ start }) =>
						replacements.every(
							(item) => start < item.start || start >= item.end
						)
					)
					.map(({ name }) => name)
			),
			exports:
				seen === undefined
					? { names: new Set(), requests: new Set() }
					: seen.exports
		};
		// Before what it asks for, which may ask for it.
		this.files.set(module, made);
		this.addRequests(module, made);
		return made;
	}

	/**
	 * @param {Module} module a module
	 * @param {GraphFile} made its file
	 * @returns {void}
	 */
	addRequests(module, made) {
		for (const dependency of dependenciesOf(module)) {
			const asked = this.compilation.moduleGraph.getModule(dependency);
			if (asked === null || !("request" in dependency)) continue;
			if (dependency.type === "require.resolve") {
				const { request } = /** @type {{ request: string }} */ (dependency);
				const file = asked.nameForCondition();
				made.resolves.set(request, file ? file.replace(/\0/g, "") : request);
				continue;
			}
			const isImport = dependency.category === "esm";
			if (
				!isImport &&
				!dependency.is("commonjs-require") &&
				!dependency.is("commonjs-export-require")
			) {
				continue;
			}
			const target = this.fileOf(asked);
			if (target === null) continue;
			const { request, optional, attributes } =
				/** @type {{ request: string, optional?: boolean, attributes?: Record<string, string> }} */
				(/** @type {EXPECTED_ANY} */ (dependency));
			made.requests.push({
				request,
				type: (attributes && attributes.type) || "",
				isImport,
				isOptional: optional === true,
				target
			});
		}
	}
}

/**
 * @param {string[]} entries absolute paths of files
 * @param {GraphOptions=} options how to find what they ask for
 * @returns {Promise<GraphFile[]>} each entry's file, which leads to those it asks for
 */
const graphOf = async (
	entries,
	{ config = {}, globals = new Set(), isWanted } = {}
) => {
	const plugin = new ProgramGraphPlugin(globals);
	const options = configOf(entries, config, isWanted);
	// First, for the functions DefinePlugin has yet to add.
	options.plugins = [plugin, ...(options.plugins || [])];
	const compiler = webpack(options);
	await new Promise((resolve, reject) => {
		compiler.run((err) => {
			if (err === FINISHED) resolve(undefined);
			else reject(err || new Error("the build went on without its graph"));
		});
	});
	const compilation = /** @type {Compilation} */ (plugin.compilation);
	const graph = new ProgramGraph(compilation, plugin);
	const files = [...compilation.entries.values()].flatMap(({ dependencies }) =>
		dependencies.map((dependency, i) => {
			const module = compilation.moduleGraph.getModule(dependency);
			const file = module === null ? null : graph.fileOf(module);
			if (file === null || typeof file === "string") {
				const [error] = compilation.errors;
				throw failureOf(entries[i], error || new Error("not a program"));
			}
			return file;
		})
	);
	await new Promise((resolve) => {
		compiler.close(resolve);
	});
	return files;
};

module.exports = { graphOf };
