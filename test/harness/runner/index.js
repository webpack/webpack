"use strict";

/** @import { Configuration, EntryObject, LibraryOptions } from "../../../" */
/** @import { ImportAttributes } from "module" */
/** @import { TargetProperties } from "../../../lib/config/target.js" */

const fs = require("fs");
const { Module } = require("module");
const path = require("path");
const { fileURLToPath, pathToFileURL } = require("url");
const vm = require("vm");
const {
	getTargetProperties,
	getTargetsProperties
} = require("../../../lib/config/target");

const {
	ESModuleStatus,
	getNodeVersion,
	getSubPath,
	isRelativePath,
	toServedPath,
	urlToPath,
	urlToRelativePath
} = require("./RunnerHelpers");
const rewriteImportMeta = require("./rewriteImportMeta");

const [major] = getNodeVersion();

/**
 * `setTimeout` for a page, whose timers never keep the process alive.
 * @template {unknown[]} TArgs
 * @param {(...args: TArgs) => void} fn callback
 * @param {number=} ms delay
 * @param {TArgs} args callback arguments
 * @returns {ReturnType<typeof setTimeout>} the timer
 */
const unrefTimeout = (fn, ms, ...args) => {
	const timer = setTimeout(fn, ms, ...args);
	// Deno's setTimeout returns a number
	if (typeof timer.unref === "function") timer.unref();
	return timer;
};

/**
 * Mirrors the library types `lib/config/defaults.js` turns `output.module` on for.
 * @param {string | undefined} type library type
 * @returns {boolean} true, when the type is only emitted as an ECMAScript module
 */
const isModuleLibraryType = (type) =>
	type === "module" || type === "modern-module";

/**
 * Every library type a config states, wherever it was declared — the runner reads
 * the config as written, so it has to look everywhere the defaults look.
 * @param {Configuration} webpackOptions webpack options
 * @returns {string[]} the declared library types
 */
const declaredLibraryTypes = (webpackOptions) => {
	const output = webpackOptions.output || {};
	const library = /** @type {LibraryOptions | undefined} */ (output.library);
	/** @type {string[]} */
	const types = [];
	if (output.libraryTarget) types.push(output.libraryTarget);
	if (library && library.type) types.push(library.type);
	// `"..."` is the extend placeholder the defaults resolve, never a type of its own.
	if (output.enabledLibraryTypes) {
		for (const type of output.enabledLibraryTypes) {
			if (type !== "...") types.push(type);
		}
	}
	const { entry } = webpackOptions;
	if (entry && typeof entry === "object" && !Array.isArray(entry)) {
		for (const name of Object.keys(entry)) {
			const description =
				/** @type {Exclude<EntryObject[string], string | string[]>} */ (
					entry[name]
				);
			if (description && description.library && description.library.type) {
				types.push(description.library.type);
			}
		}
	}
	return types;
};

/**
 * Resolves the target properties of a config as written, so the runner can read
 * the same answer `lib/config/defaults.js` reads when a default consults them.
 * @param {Configuration} webpackOptions webpack options
 * @returns {TargetProperties | false} target properties, or false without a target
 */
const resolveTargetProperties = (webpackOptions) => {
	const { context, target } = webpackOptions;
	if (target === false || target === undefined) return false;
	return typeof target === "string"
		? getTargetProperties(target, /** @type {string} */ (context))
		: getTargetsProperties(
				/** @type {string[]} */ (target),
				/** @type {string} */ (context)
			);
};

/** @typedef {NonNullable<Configuration["target"]>} Target */

/**
 * The exports of a module the runner loads, typed as Node.js types `module.exports`.
 * @typedef {NodeJS.Module["exports"]} ModuleExports
 */

/**
 * The globals a bundle runs with, by name: a `vm` context.
 * @typedef {import("vm").Context} ModuleScope
 */

/**
 * @typedef {object} TestMeta
 * @property {string} category
 * @property {string} name
 * @property {number=} round
 */

/**
 * @typedef {object} TestConfig
 * @property {((module: string | string[], round: number, options: Configuration) => string | string[])=} resolveModule
 * @property {((scope: ModuleScope, options: Configuration, target: Target) => void)=} moduleScope
 * @property {((document: import("../../helpers/FakeDocument"), context: { options: Configuration, index: number, target: Target }) => void)=} setupDocument prepare the page once per run, before any bundle executes (e.g. server-rendered `<link>` tags)
 * @property {((module: { exports: ModuleExports }) => ModuleScope)=} nonEsmThis
 * @property {Record<string, ModuleExports>=} modules modules the bundle requires by name, in place of loading them
 * @property {boolean=} evaluateScriptOnAttached
 * @property {"jsdom"=} env
 * @property {string=} currentScriptNonce nonce reflected on the fake `document.currentScript` (for CSP prefetch/preload tests)
 * @property {boolean=} restrictEnvironment run the bundle in a realm that really lacks what `output.environment` says the target lacks
 */

/**
 * @typedef {object} TestRunnerOptions
 * @property {Target} target
 * @property {string} outputDirectory
 * @property {TestMeta} testMeta
 * @property {TestConfig} testConfig
 * @property {Configuration} webpackOptions
 */

/**
 * @typedef {object} ModuleInfo
 * @property {string | string[]} origin
 * @property {string} subPath
 * @property {string} modulePath
 * @property {string} content
 */

/**
 * @typedef {object} RequireContext
 * @property {typeof ESModuleStatus.Unlinked | typeof ESModuleStatus.Evaluated} esmReturnStatus
 */

/**
 * @typedef {object} ModuleRunner
 * @property {(moduleInfo: ModuleInfo, context: RequireContext) => ModuleExports} cjs
 * @property {(moduleInfo: ModuleInfo, context: RequireContext) => Promise<ModuleExports>} esm
 * @property {(moduleInfo: ModuleInfo, context: RequireContext) => ModuleExports} json
 * @property {(moduleInfo: ModuleInfo, context: RequireContext) => string} raw
 * @property {(moduleInfo: ModuleInfo, context: RequireContext) => Uint8Array} bytes
 * @property {(moduleInfo: ModuleInfo, context: RequireContext) => string} css
 */

class TestRunner {
	/**
	 * @param {TestRunnerOptions} options test runner options
	 */
	constructor({
		target,
		outputDirectory,
		testMeta,
		testConfig,
		webpackOptions
	}) {
		/** @type {Target} */
		this.target = target;
		/** @type {string} */
		this.outputDirectory = outputDirectory;
		/** @type {TestConfig} */
		this.testConfig = testConfig || {};
		/** @type {TestMeta} */
		this.testMeta = testMeta || {};
		/** @type {Configuration} */
		this.webpackOptions = webpackOptions || {};
		/** @type {TargetProperties | false} */
		this._targetProperties = this._resolveTargetProperties();
		/** @type {boolean} */
		this._runInNewContext = this.hasWebTarget();
		/** @type {ModuleScope} */
		this._globalContext = this.createBaseGlobalContext();
		/** @type {ModuleScope} */
		this._esmContext = this.createBaseEsmContext();
		/** @type {ModuleScope} */
		this._moduleScope = this.createBaseModuleScope();
		/** @type {string} */
		this._environmentRemovals = "";
		/** @type {boolean} */
		this._environmentRestricted = false;
		/** @type {ModuleRunner} */
		this._moduleRunners = this.createModuleRunners();
	}

	/**
	 * Whether the bundle is an ECMAScript module. The runner reads the config as
	 * written, so it has to read the library types `output.module` defaults from.
	 * @param {Configuration} webpackOptions webpack options
	 * @returns {boolean} whether the output is an ECMAScript module
	 */
	static isModuleOutput(webpackOptions) {
		const output = webpackOptions.output || {};
		if (output.module) return true;
		const libraryTypes = declaredLibraryTypes(webpackOptions);
		if (libraryTypes.some(isModuleLibraryType)) return true;
		// `futureDefaults` emits ESM wherever the target reads one, unless a library
		// type says the output is read out of a script
		const { experiments } = webpackOptions;
		if (
			experiments &&
			experiments.futureDefaults &&
			!libraryTypes.some((type) => !isModuleLibraryType(type))
		) {
			const targetProperties = resolveTargetProperties(webpackOptions);
			if (targetProperties && targetProperties.module !== false) return true;
		}
		return false;
	}

	/**
	 * Whether the target is universal, i.e. its merged platform is neither
	 * node- nor web-specific (the `"universal"` preset, or arrays like
	 * `["web", "node"]`, `["web", "electron-main"]`, `["web", "node", "webworker"]`),
	 * so the same bundle runs once per env.
	 * @param {Configuration} webpackOptions webpack options
	 * @returns {boolean} whether target is universal
	 */
	static isUniversalTarget(webpackOptions) {
		const props =
			/** @type {TargetProperties} */
			(resolveTargetProperties(webpackOptions));
		return Boolean(
			TestRunner.isModuleOutput(webpackOptions) &&
			props &&
			props.node === null &&
			props.web === null
		);
	}

	/**
	 * @param {object} options run options
	 * @param {Configuration[]} options.optionsArr webpack options array
	 * @param {string} options.outputDirectory output directory
	 * @param {TestConfig} options.testConfig test config
	 * @param {{ name: string }} options.category test category
	 * @param {string} options.testName test name
	 * @param {(options: { runner: TestRunner, index: number, target: Target }) => void} options.setupRunner configure runner
	 * @param {(i: number, options: Configuration, runner: TestRunner) => string | string[] | null | undefined} options.getBundlePaths resolve bundle paths
	 * @returns {{ filesCount: number, results: ModuleExports[] }} files count and results
	 */
	static runBundles({
		optionsArr,
		outputDirectory,
		testConfig,
		category,
		testName,
		setupRunner,
		getBundlePaths
	}) {
		let filesCount = 0;
		/** @type {ModuleExports[]} */
		const results = [];
		for (let i = 0; i < optionsArr.length; i++) {
			const options = optionsArr[i];
			let found = false;
			// universal targets run the same bundle once per concrete environment;
			// the `"universal"` preset expands to web + node.
			/** @type {Target[]} */
			let targets = [/** @type {Target} */ (options.target)];
			if (TestRunner.isUniversalTarget(options)) {
				targets = Array.isArray(options.target)
					? options.target
					: ["web", "node"];
			}

			for (const target of targets) {
				const runner = new TestRunner({
					target,
					outputDirectory,
					testMeta: {
						category: category.name,
						// Distinct realms need distinct module identifiers so V8 does not
						// reuse another target's dynamic import callback.
						name: targets.length > 1 ? `${testName}-${target}` : testName,
						round: i
					},
					testConfig,
					webpackOptions: options
				});
				setupRunner({
					runner,
					index: i,
					target
				});
				if (testConfig.setupDocument && runner._moduleScope.document) {
					testConfig.setupDocument(runner._moduleScope.document, {
						options,
						index: i,
						target
					});
				}
				if (testConfig.restrictEnvironment) runner.restrictEnvironment();
				const bundlePaths = getBundlePaths(i, options, runner);
				if (bundlePaths) {
					const paths = Array.isArray(bundlePaths)
						? bundlePaths
						: [bundlePaths];
					for (const p of paths) {
						const normalized = path.isAbsolute(p)
							? p
							: p.startsWith("./")
								? p
								: `./${p}`;
						results.push(runner.require(outputDirectory, normalized));
					}

					if (!found) {
						found = true;
						filesCount++;
					}
				}
			}
		}
		return { filesCount, results };
	}

	/**
	 * Removes from the bundle's realm the bindings `output.environment` says the
	 * target lacks, so webpack's guard around one is taken, not stepped over.
	 */
	restrictEnvironment() {
		const output = this.webpackOptions.output || {};
		const environment = {
			...(this._targetProperties || undefined),
			...output.environment
		};
		const removed =
			/** @type {[keyof typeof environment, string, string][]} */ ([
				["globalThis", "delete this.globalThis;", "typeof globalThis"],
				["symbol", "delete this.Symbol;", "typeof Symbol"],
				["bigIntLiteral", "delete this.BigInt;", "typeof BigInt"],
				["hasOwn", "delete Object.hasOwn;", "typeof Object.hasOwn"]
			]).filter(([flag]) => environment[flag] === false);
		this._environmentRemovals = removed
			.map(([, statement]) => statement)
			.join("");
		// A node target shares this process's realm; an ESM context is built per
		// module and restricted there.
		if (this._runInNewContext && this._environmentRemovals) {
			vm.runInNewContext(this._environmentRemovals, this._globalContext);
			// Bun's `vm` gives the sandbox no realm of its own, so the removals do
			// not take there — say so rather than asserting what never happened.
			this._environmentRestricted = vm.runInNewContext(
				removed.map(([, , probe]) => `${probe} === "undefined"`).join(" && "),
				this._globalContext
			);
		}
		this.mergeModuleScope({
			__ENVIRONMENT_RESTRICTED__: this._environmentRestricted
		});
	}

	/**
	 * @returns {ModuleRunner} module runners
	 */
	createModuleRunners() {
		return {
			cjs: this.createCjsRunner(),
			esm: this.createEsmRunner(),
			json: this.createJSONRunner(),
			raw: this.createRawRunner(),
			bytes: this.createBytesRunner(),
			css: this.createCssRunner()
		};
	}

	/**
	 * @returns {ModuleScope} globalContext
	 */
	createBaseGlobalContext() {
		/** @type {ModuleScope} */
		const base = {
			console,
			expect,
			setTimeout,
			clearTimeout,
			setInterval,
			clearInterval
		};
		Object.assign(base, this.setupEnv());
		return base;
	}

	/**
	 * @param {ModuleScope} esmContext esm context
	 * @returns {ModuleScope} esm context
	 */
	mergeEsmContext(esmContext) {
		return Object.assign(this._esmContext, esmContext);
	}

	/**
	 * @returns {TargetProperties | false} target properties
	 */
	_resolveTargetProperties() {
		const target = this.target;
		const context = /** @type {string} */ (this.webpackOptions.context);

		if (target === false) return false;

		return typeof target === "string"
			? getTargetProperties(target, context)
			: getTargetsProperties(/** @type {string[]} */ (target), context);
	}

	/**
	 * @returns {boolean} whether target is web
	 */
	hasWebTarget() {
		return (
			this._targetProperties !== false &&
			(this._targetProperties.web === true ||
				this._targetProperties.webworker === true)
		);
	}

	/**
	 * @returns {boolean} whether target is node
	 */
	hasNodeTarget() {
		return (
			this._targetProperties !== false && this._targetProperties.node === true
		);
	}

	/**
	 * @returns {boolean} whether env is jsdom
	 */
	jsDom() {
		return this.testConfig.env === "jsdom" || this.hasWebTarget();
	}

	/**
	 * @returns {ModuleScope} moduleScope
	 */
	createBaseModuleScope() {
		/** @type {ModuleScope} */
		const base = {
			console,
			expect,
			jest,
			nsObj: /** @type {<T extends object>(m: T) => T} */ (
				(m) => {
					Object.defineProperty(m, Symbol.toStringTag, {
						value: "Module"
					});
					return m;
				}
			)
		};
		Object.assign(base, this._globalContext);
		if (this.jsDom()) {
			base.window = this._globalContext;
			base.self = this._globalContext;
		}
		return base;
	}

	/**
	 * @returns {ModuleScope} esm context
	 */
	createBaseEsmContext() {
		/** @type {ModuleScope} */
		const base = {
			global,
			process,
			// spread over the module scope, so a page's timers have to be unref'd here too
			setTimeout: this.jsDom() ? unrefTimeout : setTimeout,
			clearTimeout,
			setImmediate,
			URL,
			Buffer,
			TextEncoder: typeof TextEncoder !== "undefined" ? TextEncoder : undefined,
			TextDecoder: typeof TextDecoder !== "undefined" ? TextDecoder : undefined,
			// expose the Deno/Bun runtime globals to bundles when running under
			// them; `global` (not `globalThis`) keeps this working on Node.js 10
			Deno: /** @type {ModuleScope} */ (global).Deno,
			Bun: /** @type {ModuleScope} */ (global).Bun
		};
		return base;
	}

	/**
	 * @param {ModuleScope} globalContext global context
	 * @returns {ModuleScope} global context
	 */
	mergeGlobalContext(globalContext) {
		return Object.assign(this._globalContext, globalContext);
	}

	/**
	 * @param {ModuleScope} moduleScope module scope
	 * @returns {ModuleScope} module scope
	 */
	mergeModuleScope(moduleScope) {
		return Object.assign(this._moduleScope, moduleScope);
	}

	/**
	 * @param {string} currentDirectory current directory
	 * @param {string | string[]} module module
	 * @returns {ModuleInfo | undefined} module info
	 */
	_resolveModule(currentDirectory, module) {
		if (Array.isArray(module)) {
			return {
				origin: module,
				subPath: "",
				modulePath: path.join(currentDirectory, ".array-require.js"),
				content: `module.exports = (${module
					.map((arg) => `require(${JSON.stringify(`./${arg}`)})`)
					.join(", ")});`
			};
		}
		if (isRelativePath(module)) {
			return {
				origin: module,
				subPath: getSubPath(module),
				modulePath: path.join(currentDirectory, module),
				content: fs.readFileSync(path.join(currentDirectory, module), "utf8")
			};
		}
		if (path.isAbsolute(module)) {
			return {
				origin: module,
				subPath: "",
				modulePath: module,
				content: fs.readFileSync(module, "utf8")
			};
		}
		if (module.startsWith("https://test.")) {
			const realPath = urlToPath(module, currentDirectory);
			return {
				origin: module,
				subPath: "",
				modulePath: realPath,
				content: fs.readFileSync(realPath, "utf8")
			};
		}
	}

	/**
	 * @param {string} currentDirectory current directory
	 * @param {string | string[]} module module
	 * @param {RequireContext=} context context
	 * @param {ImportAttributes=} importAttributes import attributes
	 * @returns {ModuleExports} require result
	 */
	require(
		currentDirectory,
		module,
		context = /** @type {RequireContext} */ ({}),
		importAttributes = {}
	) {
		if (
			this.testConfig.modules &&
			/** @type {string} */ (module) in this.testConfig.modules
		) {
			return this.testConfig.modules[/** @type {string} */ (module)];
		}
		if (this.testConfig.resolveModule) {
			module = this.testConfig.resolveModule(
				module,
				this.testMeta.round || 0,
				this.webpackOptions
			);
		}
		const moduleInfo = this._resolveModule(currentDirectory, module);
		if (!moduleInfo) {
			// node v12.2.0+ has Module.createRequire
			const rawRequire = Module.createRequire
				? Module.createRequire(currentDirectory)
				: require;
			const mod = /** @type {string} */ (module);
			return rawRequire(mod.startsWith("node:") ? mod.slice(5) : mod);
		}
		const { modulePath } = moduleInfo;
		if (importAttributes && importAttributes.type === "bytes") {
			return this._moduleRunners.bytes(moduleInfo, context);
		}
		if (
			modulePath.endsWith(".mjs") &&
			TestRunner.isModuleOutput(this.webpackOptions)
		) {
			return this._moduleRunners.esm(moduleInfo, context);
		}
		if (modulePath.endsWith(".json")) {
			return this._moduleRunners.json(moduleInfo, context);
		}
		if (modulePath.endsWith(".css")) {
			return this._moduleRunners.css(moduleInfo, context);
		}
		return this._moduleRunners.cjs(moduleInfo, context);
	}

	/**
	 * @returns {(moduleInfo: ModuleInfo, context: RequireContext) => ModuleExports} cjs runner
	 */
	createCjsRunner() {
		/** @type {Record<string, { exports: ModuleExports, webpackTestSuiteModule: boolean }>} */
		const requireCache = Object.create(null);
		return (moduleInfo, _context) => {
			const { modulePath, subPath, content } = moduleInfo;
			let _content = content;
			if (modulePath in requireCache) {
				return requireCache[modulePath].exports;
			}
			const mod = {
				exports: {},
				webpackTestSuiteModule: true
			};
			requireCache[modulePath] = mod;
			/** @type {ModuleScope} */
			const moduleScope = {
				...this._moduleScope,
				require: Object.assign(
					this.require.bind(this, path.dirname(modulePath)),
					this.require
				),
				importScripts: (/** @type {string} */ url) => {
					// a relative url resolves against the worker's location, as in a browser
					const { origin, pathname, search, hash } = new URL(
						url,
						"https://test.cases/path/index.js"
					);
					expect(origin).toBe("https://test.cases");
					// a chunk may sit above the output directory (`allowOutside`)
					const file = path.posix.relative("/path", pathname);
					this.require(
						this.outputDirectory,
						urlToRelativePath(`${file}${search}${hash}`)
					);
				},
				module: mod,
				exports: mod.exports,
				__dirname: path.dirname(modulePath),
				__filename: modulePath,
				_globalAssign: { expect, it: this._moduleScope.it }
			};
			// Call again because some tests rely on `scope.module`
			if (this.testConfig.moduleScope) {
				this.testConfig.moduleScope(
					moduleScope,
					this.webpackOptions,
					this.target
				);
			}

			const args = Object.keys(moduleScope);
			/** @type {ModuleScope[string][]} */
			const argValues = args.map((arg) => moduleScope[arg]);

			if (!this._runInNewContext) {
				_content = `Object.assign(global, _globalAssign); ${content}`;
			}
			const code = `(function(${args.join(", ")}) {${_content}\n})`;

			const fn = this._runInNewContext
				? vm.runInNewContext(code, this._globalContext, modulePath)
				: vm.runInThisContext(code, modulePath);
			const call = () => {
				fn.call(
					this.testConfig.nonEsmThis
						? this.testConfig.nonEsmThis(module)
						: mod.exports,
					...argValues
				);
			};

			if (this.hasWebTarget()) {
				this.withDocumentCurrentScript(call, subPath);
			} else {
				call();
			}
			return mod.exports;
		};
	}

	/**
	 * Run the code with document.currentScript
	 * @param {() => void} fn fn
	 * @param {string} current currentScript
	 */
	withDocumentCurrentScript(fn, current) {
		const document = this._moduleScope.document;
		if (document) {
			const CurrentScript = require("../../helpers/CurrentScript");

			const oldCurrentScript = document.currentScript;
			document.currentScript = new CurrentScript(
				current,
				undefined,
				this.testConfig.currentScriptNonce
			);
			try {
				fn();
			} finally {
				document.currentScript = oldCurrentScript;
			}
		} else {
			fn();
		}
	}

	/**
	 * @returns {(moduleInfo: ModuleInfo, context: RequireContext) => Promise<ModuleExports>} esm runner
	 */
	createEsmRunner() {
		const asModule = require("./asModule");

		const createEsmContext = () => {
			const context = vm.createContext(
				{ ...this._moduleScope, ...this._esmContext },
				{
					name: "context for esm"
				}
			);
			// Each ESM context is its own realm, so what `restrictEnvironment` took
			// out of the script one has to come out of this one too.
			if (this._environmentRemovals) {
				vm.runInContext(this._environmentRemovals, context);
			}
			return context;
		};

		/** @type {vm.Context | null} */
		let esmContext = null;

		/** @type {Map<string, vm.SourceTextModule>} */
		const esmCache = new Map();
		const { category, name, round } = this.testMeta;

		const testMetaStr = `${category}-${name}-${round || 0}`;
		const appendTestMeta = (/** @type {string} */ identifier) =>
			`${identifier}?${testMetaStr}`;

		/**
		 * @param {string} identifier identifier
		 * @param {string} content content
		 * @returns {vm.SourceTextModule} SourceTextModule
		 */
		const getModuleInstance = (identifier, content) => {
			let instance = esmCache.get(identifier);
			if (!instance) {
				let moduleSource = content;
				// Deno 2.8.3 hard-panics the moment `import.meta` is accessed inside a vm
				// SourceTextModule. Rewrite the meta-property to a prepended object so the module
				// evaluates, parsing so only real syntax is touched, never string or comment text.
				if (process.versions.deno && /\bimport\.meta\b/.test(content)) {
					moduleSource = rewriteImportMeta(content, () => {
						/** @type {Record<string, string>} */
						const meta = { url: pathToFileURL(identifier).href };
						if (this.hasNodeTarget()) {
							meta.filename = identifier;
							meta.dirname = path.dirname(identifier);
						}
						return meta;
					});
				}
				/** @type {vm.SourceTextModuleOptions & { url: string }} */
				const options = {
					identifier: appendTestMeta(identifier),
					// what Node.js 10 names the module by
					url: appendTestMeta(pathToFileURL(identifier).href),
					context: /** @type {vm.Context} */ (esmContext),
					initializeImportMeta: (meta, _module) => {
						meta.url = pathToFileURL(identifier).href;

						if (this.hasNodeTarget()) {
							meta.filename = identifier;
							meta.dirname = path.dirname(identifier);
						}
					},
					importModuleDynamically: async (
						specifier,
						module,
						importAttributes
					) => {
						// `require` maps a test URL to its file itself; decoding it here too
						// would read `%2541` as `A`
						const normalizedSpecifier = specifier.startsWith("file:")
							? `./${path.relative(
									path.dirname(identifier),
									fileURLToPath(specifier)
								)}`
							: specifier.startsWith("https://test.")
								? specifier
								: toServedPath(
										specifier.replace(
											/https:\/\/example.com\/public\/path\//,
											"./"
										)
									);

						const res = await this.require(
							path.dirname(identifier),
							normalizedSpecifier,
							{ esmReturnStatus: ESModuleStatus.Evaluated },
							importAttributes
						);

						return await asModule(
							res,
							module.context,
							undefined,
							importAttributes
						);
					}
				};
				instance = new vm.SourceTextModule(moduleSource, options);
				esmCache.set(identifier, instance);
			}

			return instance;
		};

		return (moduleInfo, context) => {
			if (!vm.SourceTextModule) {
				throw new Error(
					"Running this test requires '--experimental-vm-modules'.\nRun with 'node --experimental-vm-modules node_modules/jest-cli/bin/jest'."
				);
			}

			// lazy bind esm context
			if (!esmContext) {
				esmContext = createEsmContext();
			}
			const { modulePath, content } = moduleInfo;
			const { esmReturnStatus } = context;

			const esm = getModuleInstance(modulePath, content);

			if (esmReturnStatus === ESModuleStatus.Unlinked)
				return Promise.resolve(esm);

			const link = async () => {
				await esm.link(
					async (specifier, referencingModule) =>
						// `linker` should return `vm.SourceTextModule`
						await asModule(
							await this.require(
								path.dirname(
									referencingModule.identifier ||
										fileURLToPath(
											/** @type {string} */ (
												/** @type {vm.Module & { url?: string }} */ (
													referencingModule
												).url
											)
										)
								),
								// a static import names a URL, so its escapes are decoded
								isRelativePath(specifier) ? toServedPath(specifier) : specifier,
								{ esmReturnStatus: ESModuleStatus.Unlinked }
							),
							referencingModule.context,
							{
								esmReturnStatus: ESModuleStatus.Unlinked
							}
						)
				);
			};

			const run = async () => {
				// Link module dependencies
				if (major === 10) {
					// Node.js 10 reports the link state as `linkingStatus`
					const legacyEsm =
						/** @type {vm.SourceTextModule & { linkingStatus?: string }} */ (
							esm
						);
					if (legacyEsm.linkingStatus === ESModuleStatus.Unlinked) {
						await link();
					}
					if (legacyEsm.linkingStatus === ESModuleStatus.Linked) {
						legacyEsm.instantiate();
					}
				} else if (esm.status === ESModuleStatus.Unlinked) {
					await link();
				}

				// `document.currentScript` is `null` inside an ES module, so the
				// nonce-from-script-tag path for `output.module: true` is tested by registering a
				// fake `<script>` whose `src` matches `import.meta.url`.
				if (this.testConfig.currentScriptNonce && this._moduleScope.document) {
					const document = this._moduleScope.document;
					const script = document.createElement("script");
					// Match `import.meta.url` (which doesn't carry the
					// harness-injected `?testMeta` suffix).
					script.src = pathToFileURL(modulePath).href;
					script.nonce = this.testConfig.currentScriptNonce;
					document.head.appendChild(script);
				}

				// Evaluate the module
				await esm.evaluate();
				if (esmReturnStatus === ESModuleStatus.Evaluated) return esm;

				const ns = /** @type {Record<string, ModuleExports>} */ (esm.namespace);
				return ns.default && ns.default instanceof Promise ? ns.default : ns;
			};

			return run();
		};
	}

	/**
	 * @returns {(moduleInfo: ModuleInfo, context: RequireContext) => ModuleExports} json runner
	 */
	createJSONRunner() {
		return (moduleInfo) => JSON.parse(moduleInfo.content);
	}

	/**
	 * @returns {(moduleInfo: ModuleInfo, context: RequireContext) => string} raw runner
	 */
	createRawRunner() {
		return (moduleInfo) => moduleInfo.content;
	}

	/**
	 * @returns {(moduleInfo: ModuleInfo, context: RequireContext) => Uint8Array} bytes runner
	 */
	createBytesRunner() {
		return (moduleInfo) => new Uint8Array(Buffer.from(moduleInfo.content));
	}

	/**
	 * @returns {(moduleInfo: ModuleInfo, context: RequireContext) => string} css runner
	 */
	createCssRunner() {
		return (moduleInfo) => {
			if (this.hasWebTarget()) {
				const link = this._moduleScope.document.createElement("link");
				link.href = moduleInfo.origin;
				this._moduleScope.document.head.appendChild(link);
			}

			return moduleInfo.content;
		};
	}

	/**
	 * @returns {ModuleScope} env
	 */
	setupEnv() {
		if (this.jsDom()) {
			const outputDirectory = this.outputDirectory;

			const FakeDocument = require("../../helpers/FakeDocument");
			const createFakeWorker = require("../../helpers/createFakeWorker");
			const EventSource = require("../../helpers/EventSourceForNode");

			const document = new FakeDocument(outputDirectory);
			if (this.testConfig.evaluateScriptOnAttached) {
				document.onScript = (/** @type {string | undefined} */ src) => {
					this.require(
						outputDirectory,
						urlToRelativePath(/** @type {string} */ (src))
					);
				};
			}
			const fetch = async (/** @type {string | URL} */ url) => {
				try {
					// universal targets pass a `URL` (often `file:`) to fetch
					const filePath =
						url instanceof URL || String(url).startsWith("file:")
							? fileURLToPath(url)
							: urlToPath(String(url), this.outputDirectory);
					const buffer = await /** @type {Promise<Buffer<ArrayBuffer>>} */ (
						new Promise((resolve, reject) => {
							fs.readFile(filePath, (err, b) =>
								err ? reject(err) : resolve(b)
							);
						})
					);
					// `instantiateStreaming` needs a real Response with a wasm mime type
					if (typeof Response !== "undefined") {
						const contentType = filePath.endsWith(".wasm")
							? "application/wasm"
							: filePath.endsWith(".json")
								? "application/json"
								: "text/plain";
						return new Response(buffer, {
							status: 200,
							headers: { "Content-Type": contentType }
						});
					}
					return {
						status: 200,
						ok: true,
						headers: { get: () => "application/wasm" },
						arrayBuffer: async () => buffer,
						text: async () => buffer.toString("utf8"),
						json: async () => JSON.parse(buffer.toString("utf8"))
					};
				} catch (err) {
					if (/** @type {NodeJS.ErrnoException} */ (err).code === "ENOENT") {
						return typeof Response !== "undefined"
							? new Response(null, { status: 404 })
							: {
									status: 404,
									ok: false
								};
					}
					throw err;
				}
			};
			/** @type {ModuleScope} */
			const env = {
				// the runtime's chunk-load timeout waits 120s on a script never loaded
				setTimeout: unrefTimeout,
				document,
				CSSStyleSheet: FakeDocument.CSSStyleSheet,
				location: {
					href: "https://test.cases/path/index.html",
					origin: "https://test.cases",
					toString() {
						return "https://test.cases/path/index.html";
					}
				},
				getComputedStyle: document.getComputedStyle.bind(document),
				Worker: createFakeWorker({
					outputDirectory
				}),
				URL,
				TextEncoder:
					typeof TextEncoder !== "undefined"
						? TextEncoder
						: // eslint-disable-next-line n/prefer-global/text-encoder
							require("util").TextEncoder,
				TextDecoder:
					typeof TextDecoder !== "undefined"
						? TextDecoder
						: // eslint-disable-next-line n/prefer-global/text-decoder
							require("util").TextDecoder,
				EventSource,
				clearTimeout,
				fetch
			};
			if (typeof Blob !== "undefined") {
				// node.js >= 18
				env.Blob = Blob;
			}
			return env;
		}
		return {};
	}
}

module.exports.TestRunner = TestRunner;
