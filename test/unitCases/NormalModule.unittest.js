"use strict";

const SourceMapSource = require("webpack-sources").SourceMapSource;
const OriginalSource = require("webpack-sources").OriginalSource;
const RawSource = require("webpack-sources").RawSource;
const webpack = require("webpack");
const NormalModule = require("../../lib/module/NormalModule");
const ESMImportSideEffectDependency = require("../../lib/dependencies/esm/ESMImportSideEffectDependency");
const { ImportPhase } = require("../../lib/dependencies/core/ImportPhase");
const Generator = require("../../lib/module/Generator");
const Parser = require("../../lib/module/Parser");

/** @import { LoaderItem } from "../../lib/module/NormalModule" */
/** @import ModuleGraph from "../../lib/graph/ModuleGraph" */
/** @import { BuildMeta, ExportsType } from "../../lib/module/Module" */
/** @import { NormalModuleCreateData } from "../../lib/module/NormalModule" */
/** @import NormalModuleFactory from "../../lib/module/NormalModuleFactory" */
/** @import RequestShortener from "../../lib/util/RequestShortener" */
/** @import Dependency from "../../lib/graph/Dependency" */
/** @import Module from "../../lib/module/Module" */
/** @import { OptimizationBailouts } from "../../lib/graph/ModuleGraph" */

/**
 * The fields the tests set: no context or source map setting, and a generator that may be `null`.
 * @typedef {Omit<NormalModuleCreateData, "context" | "extractSourceMap" | "generator"> & Partial<Pick<NormalModuleCreateData, "context" | "extractSourceMap">> & { generator?: NormalModuleCreateData["generator"] | null }} TestCreateData
 */

/**
 * The module graph methods the side effects walk calls.
 * @typedef {object} FakeModuleGraph
 * @property {(dep: Dependency) => Module | null | undefined} getModule the module of a dependency
 * @property {(module: Module) => OptimizationBailouts} getOptimizationBailout the bailouts of a module
 */

/**
 * @param {TestCreateData} data create data
 * @returns {NormalModule} the module
 */
const createModule = (data) =>
	new NormalModule(/** @type {NormalModuleCreateData} */ (data));

describe("NormalModule", () => {
	/** @type {InstanceType<typeof NormalModule>} */
	let normalModule;
	/** @type {string} */
	let request;
	/** @type {string} */
	let userRequest;
	/** @type {string} */
	let rawRequest;
	/** @type {LoaderItem[]} */
	let loaders;
	/** @type {string} */
	let resource;
	/** @type {Parser} */
	let parser;

	beforeEach(() => {
		request = "/some/request";
		userRequest = "/some/userRequest";
		rawRequest = "some/rawRequest";
		/** @type {LoaderItem[]} */
		loaders = [];
		resource = "/some/resource";
		parser = new Parser();
		normalModule = createModule({
			type: "javascript/auto",
			request,
			userRequest,
			rawRequest,
			loaders,
			resource,
			parser,
			generator: null,
			resolveOptions: {}
		});
		normalModule.buildInfo = {
			cacheable: true
		};
		normalModule.useSimpleSourceMap = true;
	});

	describe("#identifier", () => {
		it("returns an identifier for this module", () => {
			expect(normalModule.identifier()).toBe(request);
		});

		it("returns an identifier from toString", () => {
			normalModule.debugId = 1000;
			expect(normalModule.toString()).toBe("Module[1000: /some/request]");
		});
	});

	describe("#_cleanupParserForCache and #_restoreParserAndGenerator", () => {
		it("releases the parser and re-acquires parser and generator from the factory", () => {
			const factoryParser = new Parser();
			const factoryGenerator = new Generator();
			/** @type {Pick<NormalModuleFactory, "getParser" | "getGenerator">} */
			const factoryMethods = {
				getParser: () => factoryParser,
				getGenerator: () => factoryGenerator
			};
			const normalModuleFactory = /** @type {NormalModuleFactory} */ (
				factoryMethods
			);

			normalModule._cleanupParserForCache();
			expect(normalModule.parser).toBeUndefined();

			normalModule._restoreParserAndGenerator(normalModuleFactory);
			expect(normalModule.parser).toBe(factoryParser);
			expect(normalModule.generator).toBe(factoryGenerator);
		});
	});

	describe("#readableIdentifier", () => {
		it("calls the given requestShortener with the user request", () => {
			/** @type {jest.Mock<string | undefined | null, [string | undefined | null]>} */
			const spy = jest.fn();
			/** @type {Pick<RequestShortener, "shorten">} */
			const shortener = { shorten: spy };
			normalModule.readableIdentifier(
				/** @type {RequestShortener} */ (shortener)
			);
			expect(spy).toHaveBeenCalledTimes(1);
			expect(spy.mock.calls[0][0]).toBe(userRequest);
		});
	});

	describe("#libIdent", () => {
		it("contextifies the userRequest of the module", () => {
			expect(
				normalModule.libIdent({
					context: "/some/context"
				})
			).toBe("../userRequest");
		});

		it("follows changes of the context, user request and layer", () => {
			const options = { context: "/some/context" };
			expect(normalModule.libIdent(options)).toBe("../userRequest");
			expect(normalModule.libIdent(options)).toBe("../userRequest");
			normalModule.layer = "layer";
			expect(normalModule.libIdent(options)).toBe("(layer)/../userRequest");
			normalModule.userRequest = "/some/other";
			expect(normalModule.libIdent(options)).toBe("(layer)/../other");
			expect(normalModule.libIdent({ context: "/some" })).toBe(
				"(layer)/./other"
			);
			expect(normalModule.libIdent({ context: "/" })).toBe(
				"(layer)/./some/other"
			);
		});

		describe("given a userRequest containing loaders", () => {
			beforeEach(() => {
				userRequest =
					"/some/userRequest!/some/other/userRequest!/some/thing/is/off/here";
				normalModule = createModule({
					type: "javascript/auto",
					request,
					userRequest,
					rawRequest,
					loaders,
					resource,
					parser
				});
			});

			it("contextifies every path in the userRequest", () => {
				expect(
					normalModule.libIdent({
						context: "/some/context"
					})
				).toBe("../userRequest!../other/userRequest!../thing/is/off/here");
			});
		});

		describe("given a userRequest containing query parameters", () => {
			it("ignores paths in query parameters", () => {
				// cspell:word testpath
				userRequest =
					"F:\\some\\context\\loader?query=foo\\bar&otherPath=testpath/other";
				normalModule = createModule({
					type: "javascript/auto",
					request,
					userRequest,
					rawRequest,
					loaders,
					resource,
					parser
				});
				expect(
					normalModule.libIdent({
						context: "F:\\some\\context"
					})
				).toBe("./loader?query=foo\\bar&otherPath=testpath/other");
			});
		});
	});

	describe("#nameForCondition", () => {
		it("return the resource", () => {
			expect(normalModule.nameForCondition()).toBe(resource);
		});

		describe("given a resource containing a ?-sign", () => {
			const baseResource = "some/resource";

			beforeEach(() => {
				resource = `${baseResource}?some=query`;
				normalModule = createModule({
					type: "javascript/auto",
					request,
					userRequest,
					rawRequest,
					loaders,
					resource,
					parser
				});
			});

			it("return only the part before the ?-sign", () => {
				expect(normalModule.nameForCondition()).toBe(baseResource);
			});
		});
	});

	describe("#createSourceForAsset", () => {
		/** @type {string} */
		let name;
		/** @type {string} */
		let content;
		/** @type {string | (() => void)} */
		let sourceMap;

		beforeEach(() => {
			name = "some name";
			content = "some content";
			sourceMap = "some sourcemap";
		});

		describe("given no sourcemap", () => {
			it("returns a RawSource", () => {
				expect(
					normalModule.createSourceForAsset("/", name, content)
				).toBeInstanceOf(RawSource);
			});
		});

		describe("given a string as the sourcemap", () => {
			it("returns a OriginalSource", () => {
				expect(
					normalModule.createSourceForAsset(
						"/",
						name,
						content,
						/** @type {string} */ (sourceMap)
					)
				).toBeInstanceOf(OriginalSource);
			});
		});

		describe("given a some other kind of sourcemap (source maps disabled)", () => {
			beforeEach(() => {
				sourceMap = () => {};
				normalModule.useSimpleSourceMap = false;
			});

			it("returns a SourceMapSource", () => {
				expect(
					normalModule.createSourceForAsset(
						"/",
						name,
						content,
						// @ts-expect-error a function, not a source map, on purpose
						sourceMap
					)
				).toBeInstanceOf(RawSource);
			});
		});

		describe("given a some other kind of sourcemap (simple source maps enabled)", () => {
			beforeEach(() => {
				sourceMap = () => {};
			});

			it("returns a SourceMapSource", () => {
				expect(
					normalModule.createSourceForAsset(
						"/",
						name,
						content,
						// @ts-expect-error a function, not a source map, on purpose
						sourceMap
					)
				).toBeInstanceOf(RawSource);
			});
		});

		describe("given a some other kind of sourcemap (source maps enabled)", () => {
			beforeEach(() => {
				sourceMap = () => {};
				normalModule.useSourceMap = true;
			});

			it("returns a SourceMapSource", () => {
				expect(
					normalModule.createSourceForAsset(
						"/",
						name,
						content,
						// @ts-expect-error a function, not a source map, on purpose
						sourceMap
					)
				).toBeInstanceOf(SourceMapSource);
			});
		});
	});

	describe("#originalSource", () => {
		const expectedSource = "some source";

		beforeEach(() => {
			normalModule["_source"] = new RawSource(expectedSource);
		});

		it("returns an original Source", () => {
			expect(normalModule.originalSource()).toBe(normalModule["_source"]);
		});
	});

	describe("#getExportsType", () => {
		it.each(
			/** @type {[BuildMeta["defaultObject"], ExportsType][]} */ ([
				[false, "default-only"],
				["redirect", "default-with-named"],
				["redirect-warn", "default-with-named"]
			])
		)(
			"classifies an unflagged dynamic module with %s",
			(defaultObject, expected) => {
				const moduleGraph = new webpack.ModuleGraph();
				const module = new webpack.Module("javascript/auto");
				module.buildMeta = { exportsType: "dynamic", defaultObject };
				moduleGraph.getExportInfo(module, "__esModule").provided = false;
				expect(module.getExportsType(moduleGraph, false)).toBe(expected);
			}
		);

		it.each(
			/** @type {[BuildMeta["exportsType"], ExportsType][]} */ ([
				[undefined, "dynamic"],
				["dynamic", "dynamic"],
				["default", "default-only"],
				["namespace", "namespace"],
				["flagged", "namespace"]
			])
		)("follows an ES module flag reexport from %s", (exportsType, expected) => {
			const moduleGraph = new webpack.ModuleGraph();
			const module = new webpack.Module("javascript/auto");
			const target = new webpack.Module("javascript/auto");
			const dependency = new webpack.Dependency();
			if (exportsType !== undefined) target.buildMeta = { exportsType };
			module.buildMeta = { exportsType: "dynamic", defaultObject: false };
			moduleGraph
				.getExportInfo(module, "__esModule")
				.setTarget(
					dependency,
					new webpack.ModuleGraphConnection(module, dependency, target),
					["__esModule"]
				);
			expect(module.getExportsType(moduleGraph, false)).toBe(expected);
		});
	});

	describe("#getSideEffectsConnectionState", () => {
		/**
		 * Builds a synthetic linear chain of `count` side-effect-free modules linked
		 * by `ESMImportSideEffectDependency`. Walking it recursively used two
		 * stack frames per module and overflowed on long chains (#20986).
		 * @param {number} count chain length
		 * @returns {{ modules: InstanceType<typeof NormalModule>[], moduleGraph: ModuleGraph }} chain
		 */
		const buildChain = (count) => {
			/** @type {InstanceType<typeof NormalModule>[]} */
			const modules = [];
			for (let i = 0; i < count; i++) {
				const mod = createModule({
					type: "javascript/auto",
					request: `/m${i}`,
					userRequest: `/m${i}`,
					rawRequest: `m${i}`,
					loaders: [],
					resource: `/m${i}`,
					parser: new Parser(),
					generator: null,
					resolveOptions: {}
				});
				mod.buildMeta = { sideEffectFree: true };
				modules.push(mod);
			}
			/** @type {Map<Dependency, Module>} */
			const depToModule = new Map();
			for (let i = 0; i < count - 1; i++) {
				const dep = new ESMImportSideEffectDependency(
					`m${i + 1}`,
					0,
					ImportPhase.Evaluation
				);
				modules[i].dependencies = [dep];
				depToModule.set(dep, modules[i + 1]);
			}
			modules[count - 1].dependencies = [];
			/** @type {FakeModuleGraph} */
			const fakeModuleGraph = {
				getModule: (dep) => depToModule.get(dep),
				getOptimizationBailout: () => []
			};
			const moduleGraph = /** @type {ModuleGraph} */ (fakeModuleGraph);
			return { modules, moduleGraph };
		};

		it("handles deep linear chains without overflowing the stack", () => {
			const { modules, moduleGraph } = buildChain(20000);
			expect(modules[0].getSideEffectsConnectionState(moduleGraph)).toBe(false);
		});

		it("propagates a deep-chain bailout all the way back to the root", () => {
			// 5000 modules is far beyond what the recursive walker would walk
			// using V8 stack frames; the linear-chain peeling code path must
			// still propagate a bailout deep in the tail back to module 0.
			const { modules, moduleGraph } = buildChain(5000);
			modules[4500].buildMeta = { sideEffectFree: false };
			expect(modules[0].getSideEffectsConnectionState(moduleGraph)).toBe(true);
			expect(modules[0]._isEvaluatingSideEffects).toBe(false);
			expect(modules[4499]._isEvaluatingSideEffects).toBe(false);
		});

		it("detects cycles in the side-effect graph", () => {
			const { modules, moduleGraph } = buildChain(50);
			// close the loop: last module's dep points to modules[0]
			const lastDep = new ESMImportSideEffectDependency(
				"m0",
				0,
				ImportPhase.Evaluation
			);
			modules[49].dependencies = [lastDep];
			const originalGetModule = moduleGraph.getModule;
			moduleGraph.getModule = /** @type {ModuleGraph["getModule"]} */ (
				/**
				 * @param {Dependency} dep dependency
				 * @returns {Module | null} module
				 */
				(dep) => (dep === lastDep ? modules[0] : originalGetModule(dep))
			);
			// Cycles fold to `false` (the accumulator's identity) when all
			// participating modules are side-effect free — same as the original
			// recursive behavior.
			expect(modules[0].getSideEffectsConnectionState(moduleGraph)).toBe(false);
			expect(modules[0]._isEvaluatingSideEffects).toBe(false);
		});

		it("reports the bailout dep when a chain member has side effects", () => {
			const { modules, moduleGraph } = buildChain(10);
			// Make module 5 have side effects.
			modules[5].buildMeta = { sideEffectFree: false };
			/** @type {Map<Module, OptimizationBailouts>} */
			const bailouts = new Map();
			moduleGraph.getOptimizationBailout = (mod) => {
				if (!bailouts.has(mod)) bailouts.set(mod, []);
				return /** @type {OptimizationBailouts} */ (bailouts.get(mod));
			};
			expect(modules[0].getSideEffectsConnectionState(moduleGraph)).toBe(true);
			// Each ancestor in the chain (modules 0..4) records the bailout once
			// for the dep that triggered descent, matching the recursive baseline.
			for (let i = 0; i < 5; i++) {
				const list = /** @type {OptimizationBailouts} */ (
					bailouts.get(modules[i])
				);
				expect(list).toHaveLength(1);
				expect(/** @type {() => string} */ (list[0])()).toMatch(
					/Dependency \(harmony side effect evaluation\)/
				);
			}
		});

		it("aggregates state across branching deps", () => {
			// Diamond: root depends on two side-effect-free leaves.
			/**
			 * @param {string} id module id
			 * @returns {InstanceType<typeof NormalModule>} module
			 */
			const make = (id) => {
				const mod = createModule({
					type: "javascript/auto",
					request: `/${id}`,
					userRequest: `/${id}`,
					rawRequest: id,
					loaders: [],
					resource: `/${id}`,
					parser: new Parser(),
					generator: null,
					resolveOptions: {}
				});
				mod.buildMeta = { sideEffectFree: true };
				mod.dependencies = [];
				return mod;
			};
			const root = make("root");
			const a = make("a");
			const b = make("b");
			const depA = new ESMImportSideEffectDependency(
				"a",
				0,
				ImportPhase.Evaluation
			);
			const depB = new ESMImportSideEffectDependency(
				"b",
				1,
				ImportPhase.Evaluation
			);
			root.dependencies = [depA, depB];
			/** @type {FakeModuleGraph} */
			const fakeModuleGraph = {
				getModule: (dep) => (dep === depA ? a : dep === depB ? b : null),
				getOptimizationBailout: () => []
			};
			const moduleGraph = /** @type {ModuleGraph} */ (fakeModuleGraph);
			expect(root.getSideEffectsConnectionState(moduleGraph)).toBe(false);
			expect(root._isEvaluatingSideEffects).toBe(false);
			expect(a._isEvaluatingSideEffects).toBe(false);
			expect(b._isEvaluatingSideEffects).toBe(false);
		});

		it("handles a deep cyclic chain whose modules have extra non-recursive deps", () => {
			// Mirrors the canonical #20986 reproduction: each module has a
			// ESMImportSideEffectDependency to the next plus several side-effect-free
			// deps, and the last closes the loop back to module 0.
			const ConstDependency = require("../../lib/dependencies/core/ConstDependency");

			const N = 5000;
			/** @type {InstanceType<typeof NormalModule>[]} */
			const modules = [];
			for (let i = 0; i < N; i++) {
				const mod = createModule({
					type: "javascript/auto",
					request: `/m${i}`,
					userRequest: `/m${i}`,
					rawRequest: `m${i}`,
					loaders: [],
					resource: `/m${i}`,
					parser: new Parser(),
					generator: null,
					resolveOptions: {}
				});
				mod.buildMeta = { sideEffectFree: true };
				modules.push(mod);
			}
			/** @type {Map<Dependency, Module>} */
			const depToModule = new Map();
			for (let i = 0; i < N; i++) {
				const sideDep = new ESMImportSideEffectDependency(
					`m${(i + 1) % N}`,
					0,
					ImportPhase.Evaluation
				);
				modules[i].dependencies = [
					sideDep,
					new ConstDependency("", [0, 0]),
					new ConstDependency("", [0, 0])
				];
				depToModule.set(sideDep, modules[(i + 1) % N]);
			}
			/** @type {FakeModuleGraph} */
			const fakeModuleGraph = {
				getModule: (dep) => depToModule.get(dep),
				getOptimizationBailout: () => []
			};
			const moduleGraph = /** @type {ModuleGraph} */ (fakeModuleGraph);
			expect(modules[0].getSideEffectsConnectionState(moduleGraph)).toBe(false);
		});

		it("falls back to iterative walk past the recursion limit on non-linear graphs", () => {
			// Each module has two `ESMImportSideEffectDependency`s, so the linear-chain
			// fast path cannot apply and the walker recurses one frame per module. It must
			// switch to `walkSideEffectsIterative` past `SIDE_EFFECTS_RECURSION_LIMIT` (2000).
			const N = 2500;
			/**
			 * @param {string} id module id
			 * @returns {InstanceType<typeof NormalModule>} module
			 */
			const make = (id) => {
				const mod = createModule({
					type: "javascript/auto",
					request: `/${id}`,
					userRequest: `/${id}`,
					rawRequest: id,
					loaders: [],
					resource: `/${id}`,
					parser: new Parser(),
					generator: null,
					resolveOptions: {}
				});
				mod.buildMeta = { sideEffectFree: true };
				return mod;
			};
			const leaf = make("leaf");
			leaf.dependencies = [];
			/** @type {InstanceType<typeof NormalModule>[]} */
			const modules = [];
			for (let i = 0; i < N; i++) modules.push(make(`m${i}`));
			/** @type {Map<Dependency, Module>} */
			const depToModule = new Map();
			for (let i = 0; i < N - 1; i++) {
				const next = new ESMImportSideEffectDependency(
					`m${i + 1}`,
					0,
					ImportPhase.Evaluation
				);
				const aside = new ESMImportSideEffectDependency(
					"leaf",
					1,
					ImportPhase.Evaluation
				);
				modules[i].dependencies = [next, aside];
				depToModule.set(next, modules[i + 1]);
				depToModule.set(aside, leaf);
			}
			modules[N - 1].dependencies = [];
			/** @type {FakeModuleGraph} */
			const fakeModuleGraph = {
				getModule: (dep) => depToModule.get(dep),
				getOptimizationBailout: () => []
			};
			const moduleGraph = /** @type {ModuleGraph} */ (fakeModuleGraph);
			expect(modules[0].getSideEffectsConnectionState(moduleGraph)).toBe(false);
			for (let i = 0; i < N; i++) {
				expect(modules[i]._isEvaluatingSideEffects).toBe(false);
			}
		});

		describe("import cycles", () => {
			/**
			 * @param {number[][]} imports for each module, the modules it imports
			 * @param {number[]=} impure modules with side effects
			 * @returns {{ modules: InstanceType<typeof NormalModule>[], moduleGraph: ModuleGraph, getReads: () => number }} graph, counting the imports read
			 */
			const buildGraph = (imports, impure = []) => {
				const modules = imports.map((_, i) => {
					const mod = createModule({
						type: "javascript/auto",
						request: `/m${i}`,
						userRequest: `/m${i}`,
						rawRequest: `m${i}`,
						loaders: [],
						resource: `/m${i}`,
						parser: new Parser(),
						generator: null,
						resolveOptions: {}
					});
					mod.buildMeta = { sideEffectFree: !impure.includes(i) };
					return mod;
				});
				/** @type {Map<Dependency, Module>} */
				const depToModule = new Map();
				for (const [i, targets] of imports.entries()) {
					modules[i].dependencies = targets.map((target, order) => {
						const dep = new ESMImportSideEffectDependency(
							`m${target}`,
							order,
							ImportPhase.Evaluation
						);
						depToModule.set(dep, modules[target]);
						return dep;
					});
				}
				let reads = 0;
				/** @type {FakeModuleGraph} */
				const fakeModuleGraph = {
					getModule: (dep) => {
						reads++;
						return depToModule.get(dep);
					},
					getOptimizationBailout: () => []
				};
				return {
					modules,
					moduleGraph: /** @type {ModuleGraph} */ (fakeModuleGraph),
					getReads: () => reads
				};
			};

			it("walks a cycle once, whichever of its modules are asked", () => {
				const N = 200;
				// every module is in one cycle, and has a second import into it
				const { modules, moduleGraph, getReads } = buildGraph(
					Array.from({ length: N }, (_, i) => [(i + 1) % N, (i * 7 + 3) % N])
				);
				for (const mod of modules) {
					expect(mod.getSideEffectsConnectionState(moduleGraph)).toBe(false);
				}
				expect(getReads()).toBe(2 * N);
			});

			it("walks each of several nested and chained cycles once", () => {
				const { modules, moduleGraph, getReads } = buildGraph([
					[1],
					[2, 3],
					[1, 0],
					[4],
					[5],
					[3, 6],
					[]
				]);
				for (const mod of modules) {
					expect(mod.getSideEffectsConnectionState(moduleGraph)).toBe(false);
				}
				expect(getReads()).toBe(9);
			});

			it("keeps side effects reached after a module of the cycle finished", () => {
				// 1 loops back to 0 and finishes before 0 reaches the impure 3
				const { modules, moduleGraph } = buildGraph(
					[[1, 2], [0], [3], []],
					[3]
				);
				for (const mod of modules) {
					expect(mod.getSideEffectsConnectionState(moduleGraph)).toBe(true);
				}
			});

			it("keeps a cycle pure when only its importer has side effects", () => {
				const { modules, moduleGraph } = buildGraph(
					[[1, 3], [2], [1], []],
					[3]
				);
				expect(
					modules.map((mod) => mod.getSideEffectsConnectionState(moduleGraph))
				).toEqual([true, false, false, true]);
			});

			it("does not remember a cycle read through a module that is not a normal one", () => {
				// 0 -> 1 -> 2 -> 1, where 2 also imports a module that asks 0 again
				const { modules, moduleGraph, getReads } = buildGraph([
					[1],
					[2, 2],
					[1, 3],
					[]
				]);
				const Module = require("../../lib/module/Module");

				const outer = new Module("javascript/auto");
				outer.getSideEffectsConnectionState = (graph) =>
					modules[0].getSideEffectsConnectionState(graph);
				const { getModule } = moduleGraph;
				moduleGraph.getModule = (dep) => {
					const mod = getModule(dep);
					return mod === modules[3] ? outer : mod;
				};
				expect(modules[0].getSideEffectsConnectionState(moduleGraph)).toBe(
					false
				);
				const reads = getReads();
				expect(modules[1].getSideEffectsConnectionState(moduleGraph)).toBe(
					false
				);
				expect(getReads()).toBeGreaterThan(reads);
				for (const mod of modules) {
					expect(mod._isEvaluatingSideEffects).toBe(false);
				}
			});
		});
	});
});
