/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const Template = require("../template/Template");
const HelperRuntimeModule = require("./HelperRuntimeModule");
const RuntimeGlobals = require("./RuntimeGlobals");

/** @import { Attached } from "./RuntimeModule.js" */

class AsyncModuleRuntimeModule extends HelperRuntimeModule {
	/**
	 * @param {boolean=} deferInterop if defer import is used.
	 * @param {boolean=} strictModuleErrorHandling if a recorded evaluation error is kept.
	 */
	constructor(deferInterop = false, strictModuleErrorHandling = false) {
		super("async module");
		/** @type {boolean} */
		this._deferInterop = deferInterop;
		/** @type {boolean} */
		this._strictModuleErrorHandling = strictModuleErrorHandling;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<AsyncModuleRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const fn = RuntimeGlobals.asyncModule;
		const defer = this._deferInterop;
		const exposeExports =
			defer ||
			compilation.chunkGraph
				.getTreeRuntimeRequirements(this.chunk)
				.has(RuntimeGlobals.asyncModuleExportSymbol);
		const strictErrors = this._strictModuleErrorHandling;
		const moduleCache = this.receivesHotUpdates()
			? RuntimeGlobals.moduleCache
			: "__webpack_module_cache__";
		const rejectCall = "reject(promise[webpackError] = err)";
		const rejectExpression = strictErrors
			? `(markCycle(err), ${rejectCall})`
			: rejectCall;
		const cst = runtimeTemplate.renderRuntimeDeclaration();
		const lt = runtimeTemplate.renderRuntimeDeclaration();
		const supportsSymbol = runtimeTemplate.supportsSymbol();
		/** @type {(name: string, fallback: string) => string} */
		const renderSymbol = (name, fallback) =>
			supportsSymbol
				? `Symbol("${name}")`
				: `hasSymbol ? Symbol("${name}") : "${fallback}"`;
		return Template.asString([
			...(supportsSymbol
				? []
				: [`${cst} hasSymbol = typeof Symbol === "function";`]),
			`${cst} webpackQueues = ${renderSymbol("webpack queues", "__webpack_queues__")};`,
			`${cst} webpackExports = ${
				exposeExports ? `${RuntimeGlobals.asyncModuleExportSymbol}= ` : ""
			}${renderSymbol("webpack exports", RuntimeGlobals.exports)};`,
			`${cst} webpackError = ${renderSymbol("webpack error", "__webpack_error__")};`,
			`${cst} webpackCycle = ${renderSymbol("webpack cycle", "__webpack_cycle__")};`,
			// the module an import cycle is evaluated from
			`${cst} cycleRoot = ${runtimeTemplate.basicFunction("c", [
				"while (c.u) c = c.u;",
				"return c;"
			])};`,
			`${lt} cycleCount = 0;`,
			...(strictErrors ? [`${cst} cycleGroups = {};`] : []),
			defer
				? Template.asString([
						`${cst} webpackDone = ${RuntimeGlobals.asyncModuleDoneSymbol} = ${renderSymbol("webpack done", "__webpack_done__")};`,
						`${cst} webpackDefer = ${RuntimeGlobals.deferredModuleAsyncTransitiveDependenciesSymbol} = ${renderSymbol("webpack defer", "__webpack_defer__")};`,
						`${RuntimeGlobals.deferredModuleAsyncTransitiveDependencies} = ${runtimeTemplate.basicFunction(
							"asyncDeps",
							[
								Template.indent([
									`${cst} hasUnresolvedAsyncSubgraph = asyncDeps.some((id) => {`,
									Template.indent([
										`${cst} cache = ${moduleCache}[id];`,
										"if (!cache) return true;",
										// A cached entry no longer means finished, and a rejected
										// one is done but its error must still reach the importer.
										`${cst} deps = cache.exports;`,
										"return deps[webpackDone] !== true || deps[webpackError] !== undefined;"
									]),
									"});",
									"if (hasUnresolvedAsyncSubgraph) {",
									Template.indent([
										"return ({ then(onFulfilled, onRejected) { return Promise.all(asyncDeps.map(__webpack_require__)).then(onFulfilled, onRejected) } })"
									]),
									"}"
								])
							]
						)}`
					])
				: "",
			`${cst} resolveQueue = ${runtimeTemplate.basicFunction("queue", [
				`if(${runtimeTemplate.optionalChaining("queue", "d < 1")}) {`,
				Template.indent([
					"queue.d = 1;",
					`queue.forEach(${runtimeTemplate.expressionFunction(
						"fn.r--",
						"fn"
					)});`,
					`queue.forEach(${runtimeTemplate.expressionFunction(
						"fn.r-- ? fn.r++ : fn()",
						"fn"
					)});`
				]),
				"}"
			])}`,
			`${cst} wrapDeps = ${runtimeTemplate.returningFunction(
				`deps.map(${runtimeTemplate.basicFunction("dep", [
					'if(dep && typeof dep === "object") {',
					Template.indent([
						defer
							? Template.asString([
									"if(!dep[webpackQueues] && dep[webpackDefer]) {",
									Template.indent([
										`${cst} asyncDeps = ${RuntimeGlobals.deferredModuleAsyncTransitiveDependencies}(dep[webpackDefer]);`,
										"if (asyncDeps) {",
										Template.indent([
											`${cst} d = dep;`,
											"dep = {",
											Template.indent([
												"then(onFulfilled, onRejected) {",
												Template.indent([
													`asyncDeps.then(${runtimeTemplate.returningFunction(
														"onFulfilled(d)"
													)}, onRejected);`
												]),
												"}"
											]),
											"};"
										]),
										"} else return dep;"
									]),
									"}"
								])
							: "",
						"if(dep[webpackQueues]) return dep;",
						"if(dep.then) {",
						Template.indent([
							`${cst} queue = [];`,
							"queue.d = 0;",
							`dep.then(${runtimeTemplate.basicFunction("r", [
								"obj[webpackExports] = r;",
								"resolveQueue(queue);"
							])}, ${runtimeTemplate.basicFunction("e", [
								"obj[webpackError] = e;",
								"resolveQueue(queue);"
							])});`,
							`${cst} obj = {};`,
							defer ? "obj[webpackDefer] = false;" : "",
							`obj[webpackQueues] = ${runtimeTemplate.expressionFunction(
								"fn(queue)",
								"fn"
							)};`,
							"return obj;"
						]),
						"}"
					]),
					"}",
					// Computed keys are ES2015, which arrow function support implies.
					...(runtimeTemplate.supportsArrowFunction()
						? [
								`return { [webpackQueues]: ${runtimeTemplate.emptyFunction()}, [webpackExports]: dep };`
							]
						: [
								`${cst} ret = {};`,
								`ret[webpackQueues] = ${runtimeTemplate.emptyFunction()};`,
								"ret[webpackExports] = dep;",
								"return ret;"
							])
				])})`,
				"deps"
			)};`,
			`${fn} = ${runtimeTemplate.basicFunction(
				strictErrors
					? "module, body, hasAwait, cycleGroup"
					: "module, body, hasAwait",
				[
					`${lt} queue;`,
					"hasAwait && ((queue = []).d = -1);",
					`${cst} depQueues = new Set();`,
					`${cst} exports = module.exports;`,
					`${lt} currentDeps;`,
					`${lt} outerResolve;`,
					`${lt} reject;`,
					`${cst} promise = new Promise(${runtimeTemplate.basicFunction(
						"resolve, rej",
						["reject = rej;", "outerResolve = resolve;"]
					)});`,
					"promise[webpackExports] = exports;",
					// i: when it started, e: still running its imports, d: finished,
					// u: the module still running its imports that this one is in a cycle
					// with, q: waits for it to finish
					`${cst} cycle = { i: cycleCount++, e: true };`,
					"promise[webpackCycle] = cycle;",
					`${lt} outer;`,
					`promise[webpackQueues] = ${runtimeTemplate.basicFunction("fn, who", [
						"queue && fn(queue);",
						"depQueues.forEach(fn);",
						// An importer outside the cycle waits for the modules this one is
						// in a cycle with, an importer inside the cycle does not.
						"if (outer) {",
						Template.indent([
							`${cst} peer = who && who[webpackCycle];`,
							`${cst} root = cycleRoot(cycle);`,
							// While the root still runs its imports, whoever is importing right
							// now is running below it and so is part of the cycle.
							"if (!(peer && (root.e || cycleRoot(peer) === root))) fn(outer);"
						]),
						"}",
						`promise["catch"](${runtimeTemplate.emptyFunction()});`
					])};`,
					"module.exports = promise;",
					// `handle` declares its own `promise`
					`${cst} self = promise;`,
					`${cst} handle = ${runtimeTemplate.basicFunction("deps", [
						"currentDeps = wrapDeps(deps);",
						`currentDeps.forEach(${runtimeTemplate.basicFunction("dep", [
							`${cst} c = dep[webpackCycle];`,
							"if (!c) return;",
							`${cst} root = cycleRoot(c);`,
							// Only a module still running its imports puts this one in a cycle,
							// a finished import phase just means this one has to wait.
							"if (root !== cycle && root.e && !root.d && (!cycle.u || root.i < cycle.u.i)) cycle.u = root;"
						])});`,
						"if (cycle.u && !outer) {",
						Template.indent([
							"(outer = []).d = 0;",
							`${cst} release = ${runtimeTemplate.expressionFunction("resolveQueue(outer)", "")};`,
							"release.r = 1;",
							"(cycle.u.q || ((cycle.u.q = []).d = 0, cycle.u.q)).push(release);"
						]),
						"}",
						`${lt} fn;`,
						`${cst} getResult = ${runtimeTemplate.returningFunction(
							`currentDeps.map(${runtimeTemplate.basicFunction("d", [
								defer ? "if(d[webpackDefer]) return d;" : "",
								"if(d[webpackError]) throw d[webpackError];",
								"return d[webpackExports];"
							])})`
						)}`,
						`${cst} promise = new Promise(${runtimeTemplate.basicFunction(
							"resolve",
							[
								// A module without its own queue opens one here, so that an
								// importer arriving before its body resumes waits for it.
								`fn = ${runtimeTemplate.expressionFunction(
									"queue || ((queue = []).d = 0), resolve(getResult)",
									""
								)};`,
								"fn.r = 0;",
								`${cst} fnQueue = ${runtimeTemplate.expressionFunction(
									"q !== queue && !depQueues.has(q) && (depQueues.add(q), q && !q.d && (fn.r++, q.push(fn)))",
									"q"
								)};`,
								`currentDeps.forEach(${runtimeTemplate.expressionFunction(
									`${
										defer ? "dep[webpackDefer]||" : ""
									}dep[webpackQueues](fnQueue, self)`,
									"dep"
								)});`
							]
						)});`,
						"return fn.r ? promise : getResult();"
					])}`,
					// One `[[EvaluationError]]` is recorded for a whole strongly-connected
					// component, so a peer that already fulfilled must report it too.
					...(strictErrors
						? [
								`${cst} group = cycleGroup === undefined ? undefined : (${runtimeTemplate.assignOr("cycleGroups[cycleGroup]", "[]")});`,
								// Ids, not module objects: hot replacement swaps a member for a
								// new object under the same id, and the error belongs to that one.
								"group && group.indexOf(module.id) < 0 && group.push(module.id);",
								`${cst} markCycle = ${runtimeTemplate.expressionFunction(
									`group && group.forEach(${runtimeTemplate.basicFunction(
										"id",
										[
											`${cst} peer = ${moduleCache}[id];`,
											"if (peer && peer.error === undefined) peer.error = err;"
										]
									)})`,
									"err"
								)};`
							]
						: []),
					// A module that is part of a cycle only reports to what is outside the
					// cycle once the modules it is in a cycle with are done as well.
					`${cst} settle = ${runtimeTemplate.basicFunction("fn", [
						"if (outer && outer.d < 1) {",
						Template.indent(["fn.r = 1;", "outer.push(fn);"]),
						"} else fn();"
					])};`,
					`${cst} done = ${runtimeTemplate.expressionFunction(
						`cycle.d = true, (err ? ${rejectExpression} : settle(${runtimeTemplate.returningFunction("outerResolve(exports)")})), resolveQueue(queue), settle(${runtimeTemplate.returningFunction("cycle.q && resolveQueue(cycle.q)")})${
							defer
								? ", promise[webpackDone] = true, module.evaluatingAsync = false"
								: ""
						}`,
						"err"
					)}`,
					// The sync require wrapper clears `module.evaluating` the moment `.a`
					// returns, so a deferred namespace reaching this module through a cycle
					// needs `evaluatingAsync` to keep throwing until evaluation ends.
					defer ? "module.evaluatingAsync = true;" : "",
					"body(handle, done);",
					"cycle.e = false;",
					`${runtimeTemplate.optionalChaining("queue", "d < 0")} && (queue.d = 0);`
				]
			)};`
		]);
	}
}

module.exports = AsyncModuleRuntimeModule;
