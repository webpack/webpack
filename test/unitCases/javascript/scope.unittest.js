"use strict";

const { fixture } = require("../../helpers/fixture");

/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

// cspell:ignore Yusuke
// cspell:ignore esrecurse
// cspell:ignore insided

/*
 * The cases in this file are ported from the test suite of eslint-scope, the
 * scope analyser this package used before lib/javascript/ScopeAnalyzer.js:
 * https://github.com/eslint/js/tree/main/packages/eslint-scope/tests
 *
 * Copyright JS Foundation and other contributors, https://js.foundation
 * Copyright (C) 2012-2013 Yusuke Suzuki (twitter: @Constellation) and other
 * contributors.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 *   * Redistributions of source code must retain the above copyright
 *     notice, this list of conditions and the following disclaimer.
 *   * Redistributions in binary form must reproduce the above copyright
 *     notice, this list of conditions and the following disclaimer in the
 *     documentation and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL <COPYRIGHT HOLDER> BE LIABLE FOR ANY
 * DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
 * (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
 * LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
 * ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF
 * THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */

/*
 * Four things changed in the port:
 *
 * 1. Parsing goes through webpack's own parser rather than espree. The options
 * eslint-scope's cases passed for which the analyser has no equivalent —
 * `ecmaVersion`, `fallback`, `childVisitorKeys`, `nodejsScope`, `optimistic` —
 * are simply not passed; the analyser always accepts the whole language and
 * always walks unknown node types.
 * 2. The analyser always analyses as a module, since generated module sources
 * are modules. eslint-scope's cases mostly analysed as a script, so every scope
 * tree here carries one extra scope — `module`, directly below `global` — and
 * the bindings those cases expected in the global scope are in the module
 * scope instead. The global scope is always empty.
 * 3. Assertions on things the analyser deliberately does not record are
 * dropped: definition objects (`variable.defs`), read/write flags
 * (`reference.isWrite()`, `writeExpr`, `init`, `partial`), strictness
 * (`scope.isStrict`), taint (`isArgumentsMaterialized`), implicit globals, and
 * the per-scope `through` lists — of which only the module's survives, as the
 * flat `unresolvedReferences`, which is the only one webpack ever read.
 * 4. An unresolved reference has `resolved === undefined` rather than `null`.
 *
 * Cases resting entirely on a dropped feature are not ported: add-globals,
 * child-visitor-keys, get-declared-variables, nodejs-scope, implied-strict,
 * use-strict and optimistic (all option- or feature-driven), jsx and typescript
 * (syntax webpack's parser does not accept), and object-expression (it builds
 * an AST by hand with no `type` on a property, which esrecurse defaulted to
 * `Property`; the analyser requires the `type` acorn always sets).
 */

("use strict");

const syntax = require("../../../lib/javascript/syntax");

const { analyzeScope: analyzeTree, ScopeLog } = syntax.scopes;
const {
	fromEstreeObject,
	parseProgram: parseTree,
	toEstreeObject
} = syntax.parser;

/**
 * @import {
 * 	ArrayPattern,
 * 	AssignmentExpression,
 * 	AssignmentPattern,
 * 	ClassDeclaration,
 * 	Expression,
 * 	ExpressionStatement,
 * 	FunctionDeclaration,
 * 	Pattern,
 * 	Program,
 * 	ReturnStatement,
 * 	VariableDeclaration
 * } from "estree"
 */

/** @typedef {InstanceType<typeof syntax.scopes.Scope>} Scope */
/** @typedef {InstanceType<typeof syntax.scopes.Reference>} Reference */
/** @typedef {NonNullable<Reference["resolved"]>} Variable */
/** @typedef {{ start: number, end: number }} Located the offsets each node of the tree's ESTree objects carries */
/** @typedef {{ options: { properties: { value: { properties: { value: { type: string } }[] } }[] } }} ImportOptions an `import()` whose options nest one object in another */

/**
 * The source each program the suite parsed was read from, which the tree the
 * analyser reads is written from.
 * @type {WeakMap<Program, string>}
 */
const sources = new WeakMap();

/**
 * Analyses an ESTree program the suite parsed, written into a tree.
 * @param {Program} ast the program
 * @param {boolean=} recordEveryReference whether every binding collects its references
 * @returns {ReturnType<typeof analyzeTree>} the analysis
 */
const analyzeScope = (ast, recordEveryReference) =>
	analyzeTree(
		fromEstreeObject(ast, /** @type {string} */ (sources.get(ast))),
		recordEveryReference
	);

/**
 * @typedef {object} Analysis
 * @property {Program} ast the parsed program
 * @property {Scope} globalScope the outermost scope
 * @property {Scope} moduleScope the module body scope
 * @property {Scope[]} scopes every scope, in creation order
 * @property {Reference[]} unresolvedReferences the module's free references
 * @property {Set<number>} shorthandIdentifierStarts where each shorthand property's identifier starts
 */

/**
 * eslint-scope exposed the references made in a scope as `scope.references`.
 * The analyser keeps no such list — a resolved reference hangs off its binding
 * and a free one lands in `unresolvedReferences` — so the harness rebuilds the
 * view by grouping on `reference.from`.
 *
 * The rebuilt list is in source order. eslint-scope's was in walk order, which
 * differs wherever the walker reaches a pattern's defaults before its writes,
 * as in the head of `for (var [a, b, c = d] in array)`.
 * @type {WeakMap<Scope, Reference[]>}
 */
const scopeReferences = new WeakMap();

/**
 * @param {{ type: string } | { start: number }} node any node, or an occurrence the analyser recorded
 * @returns {number} its start offset
 */
const startOf = (node) => /** @type {{ start: number }} */ (node).start;

/**
 * @param {string} code source code
 * @param {"module" | "script"} sourceType source type
 * @returns {Program} the parsed program
 */
const parse = (code, sourceType = "module") => {
	// the tree's own ESTree objects: what a custom parser or a plugin would hand
	// `fromEstreeObject`
	const ast = /** @type {Program} */ (
		toEstreeObject(/** @type {number} */ (parseTree(code, 0, { sourceType })))
	);
	sources.set(ast, code);
	return ast;
};

/**
 * @param {Program} ast a program to analyse
 * @returns {Analysis} the analysis, plus the harness views over it
 */
const analyzeAst = (ast) => withViews(ast, analyzeScope(ast, true));

/**
 * @param {Program} ast the program analysed
 * @param {ReturnType<typeof analyzeTree>} analysis its analysis, with references at every depth
 * @returns {Analysis} the analysis, plus the harness views over it
 */
const withViews = (ast, analysis) => {
	/** @type {Scope[]} */
	const scopes = [];
	/**
	 * @param {Scope} scope scope to collect
	 * @returns {void}
	 */
	const collect = (scope) => {
		scopes.push(scope);
		for (const child of scope.childScopes) collect(child);
	};
	collect(analysis.globalScope);

	/** @type {Map<Scope, Reference[]>} */
	const byScope = new Map();
	for (const scope of scopes) byScope.set(scope, []);
	/**
	 * @param {Reference} reference reference to file under its scope
	 * @returns {void}
	 */
	const record = (reference) => {
		const list = byScope.get(reference.from);
		if (list !== undefined) list.push(reference);
	};
	for (const scope of scopes) {
		for (const variable of scope.variables) {
			for (const reference of variable.references) record(reference);
		}
	}
	for (const reference of analysis.unresolvedReferences) record(reference);
	for (const [scope, list] of byScope) {
		list.sort((a, b) => startOf(a.identifier) - startOf(b.identifier));
		scopeReferences.set(scope, list);
	}

	return { ast, ...analysis, scopes };
};

/**
 * @param {string} code source code
 * @param {"module" | "script"} sourceType source type
 * @returns {Analysis} the analysis
 */
const analyze = (code, sourceType = "module") => {
	const program = /** @type {number} */ (
		parseTree(code, 0, { sourceType, scopes: scopeLog })
	);
	// the cases assert on references at every depth, which the analyser only
	// collects on request — webpack itself reads back the module scope alone
	const analysis = analyzeTree(program, true);
	return withViews(/** @type {Program} */ (toEstreeObject(program)), analysis);
};

/**
 * One log every case's parse refills, as webpack's concatenation reuses one.
 * @type {InstanceType<typeof ScopeLog>}
 */
const scopeLog = new ScopeLog();

/**
 * @param {Scope} scope a scope
 * @returns {Reference[]} the references made in it, in source order
 */
const refs = (scope) => scopeReferences.get(scope) || [];

/**
 * @param {Scope} scope a scope
 * @returns {string[]} the names referenced in it, in source order
 */
const refNames = (scope) => refs(scope).map((r) => r.identifier.name);

/**
 * @param {Scope} scope a scope
 * @returns {string[]} the names it declares
 */
const varNames = (scope) => scope.variables.map((v) => v.name);

/**
 * @param {Scope[]} scopes the scope tree, flattened
 * @returns {string[]} their kinds
 */
const scopeTypes = (scopes) => scopes.map((s) => s.type);

/**
 * @param {Analysis} analysis an analysis
 * @returns {string[]} the module's free names
 */
const freeNames = (analysis) =>
	analysis.unresolvedReferences.map((r) => r.identifier.name);

describe("ScopeAnalyzer", () => {
	it("reads the initializer of a sloppy var for-in head", () => {
		// eslint-scope also counts the initializer's write to `a`, which the
		// analyser folds into the loop's write at the same position
		const analysis = analyze(
			fixture(
				"javascript",
				"scope-analyzer-reads-the-initializer-of-a-sloppy-var-for-in-head"
			),
			"script"
		);
		expect(freeNames(analysis).sort()).toEqual(["b", "c"]);
	});

	describe("the scope tree the analyser always builds", () => {
		it("is a module scope under an empty global scope", () => {
			const { globalScope, moduleScope, scopes, ast } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-the-scope-tree-the-analyser-always-builds-is-a-module-scope-under"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module"]);
			expect(globalScope.variables).toHaveLength(0);
			expect(refs(globalScope)).toHaveLength(0);
			expect(globalScope.upper).toBeNull();
			expect(globalScope.childScopes).toEqual([moduleScope]);
			expect(moduleScope.upper).toBe(globalScope);
			expect(globalScope.blockType).toBe("Program");
			expect(globalScope.blockStart).toBe(startOf(ast));
			expect(moduleScope.blockType).toBe("Program");
			expect(moduleScope.blockStart).toBe(startOf(ast));
			expect(varNames(moduleScope)).toEqual(["a"]);
		});
	});

	// ported from tests/arguments.test.js
	describe("arguments", () => {
		it("arguments are correctly materialized", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-arguments-arguments-are-correctly-materialized"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments"]);
			expect(refNames(scope)).toEqual(["arguments"]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[0]);
		});
	});

	// ported from tests/catch-scope.test.js
	describe("catch", () => {
		it("creates scope", () => {
			const { scopes } = analyze(
				fixture("javascript", "scope-analyzer-catch-creates-scope")
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"catch"
			]);

			const functionScope = scopes[2];

			expect(varNames(functionScope)).toEqual(["arguments"]);
			expect(refs(functionScope)).toHaveLength(0);

			const catchScope = scopes[3];

			expect(catchScope.blockType).toBe("CatchClause");
			expect(varNames(catchScope)).toEqual(["e"]);
			expect(catchScope.variables[0].identifiers).toHaveLength(1);
			expect(catchScope.variables[0].identifiers[0].name).toBe("e");
			const { start, end, range } = catchScope.variables[0].identifiers[0];
			expect(range).toEqual([start, end]);
			expect(refs(catchScope)).toHaveLength(0);
		});

		it("param can be a pattern", () => {
			const { scopes } = analyze(
				fixture("javascript", "scope-analyzer-catch-param-can-be-a-pattern")
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"catch"
			]);

			const functionScope = scopes[2];

			expect(varNames(functionScope)).toEqual(["arguments", "default_id"]);
			expect(refNames(functionScope)).toEqual(["default_id"]);
			expect(refs(functionScope)[0].from).toBe(functionScope);
			expect(refs(functionScope)[0].resolved).toBe(functionScope.variables[1]);

			const catchScope = scopes[3];

			expect(varNames(catchScope)).toEqual(["message", "id", "arg1", "arg2"]);
			expect(refNames(catchScope)).toEqual(["id", "default_id"]);
			expect(refs(catchScope)[0].resolved).toBe(catchScope.variables[1]);
			expect(refs(catchScope)[1].resolved).toBe(functionScope.variables[1]);
		});
	});

	// ported from tests/es6-arrow-function-expression.test.js
	describe("ES6 arrow function expression", () => {
		it("materialize scope for arrow function expression", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-arrow-function-expression-materialize-scope-for-arrow"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(varNames(scopes[1])).toEqual(["arrow"]);

			const scope = scopes[2];

			expect(scope.blockType).toBe("ArrowFunctionExpression");

			// there is no "arguments"
			expect(varNames(scope)).toEqual(["i", "j"]);
		});

		it("generate bindings for parameters", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-arrow-function-expression-generate-bindings-for-parameters"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

			const scope = scopes[2];

			expect(scope.blockType).toBe("ArrowFunctionExpression");
			expect(varNames(scope)).toEqual(["a", "b", "c", "d"]);
		});

		it("works with no body", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-arrow-function-expression-works-with-no-body"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["a"]);
			expect(refNames(scope)).toEqual(["a"]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[0]);
		});
	});

	// ported from tests/es6-block-scope.test.js
	describe("ES6 block scope", () => {
		it("let is materialized in ES6 block scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-block-scope-let-is-materialized-in-es6-block-scope"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "block"]);
			expect(scopes[1].variables).toHaveLength(0);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["i"]);
			expect(refNames(scope)).toEqual(["i", "i"]);
		});

		it("function declaration is materialized in ES6 block scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-block-scope-function-declaration-is-materialized-in-es6-block"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"block",
				"function"
			]);
			expect(scopes[1].variables).toHaveLength(0);
			expect(varNames(scopes[2])).toEqual(["test"]);
			expect(refNames(scopes[2])).toEqual(["test"]);
			expect(varNames(scopes[3])).toEqual(["arguments"]);
			expect(refs(scopes[3])).toHaveLength(0);
		});

		it("let is not hoistable#1", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-block-scope-let-is-not-hoistable-1"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "block"]);

			const moduleScope = scopes[1];

			expect(varNames(moduleScope)).toEqual(["i"]);
			expect(refs(moduleScope)).toHaveLength(1);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["i"]);
			expect(refs(scope)).toHaveLength(3);
			for (const reference of refs(scope)) {
				expect(reference.resolved).toBe(scope.variables[0]);
			}
		});

		it("let is not hoistable#2", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-block-scope-let-is-not-hoistable-2"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"block",
				"block"
			]);

			const functionScope = scopes[2];

			expect(varNames(functionScope)).toEqual(["arguments", "i"]);
			expect(refs(functionScope)).toHaveLength(3);
			for (const reference of refs(functionScope)) {
				expect(reference.resolved).toBe(functionScope.variables[1]);
			}

			const outerBlock = scopes[3];

			expect(varNames(outerBlock)).toEqual(["i"]);
			expect(refs(outerBlock)).toHaveLength(3);
			for (const reference of refs(outerBlock)) {
				expect(reference.resolved).toBe(outerBlock.variables[0]);
			}

			const innerBlock = scopes[4];

			expect(varNames(innerBlock)).toEqual(["i"]);
			expect(refs(innerBlock)).toHaveLength(3);
			for (const reference of refs(innerBlock)) {
				expect(reference.resolved).toBe(innerBlock.variables[0]);
			}
		});
	});

	// ported from tests/es6-catch.test.js
	describe("ES6 catch", () => {
		it("takes binding pattern", () => {
			const { scopes } = analyze(
				fixture("javascript", "scope-analyzer-es6-catch-takes-binding-pattern")
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"catch",
				"block"
			]);

			const catchScope = scopes[2];

			expect(catchScope.blockType).toBe("CatchClause");
			expect(varNames(catchScope)).toEqual(["a", "b", "c", "d"]);
			expect(refs(catchScope)).toHaveLength(0);

			const catchBlockScope = scopes[3];

			expect(varNames(catchBlockScope)).toEqual(["e"]);
			expect(refNames(catchBlockScope)).toEqual(["e", "a", "b", "c", "d"]);
		});
	});

	// ported from tests/es6-class.test.js
	describe("ES6 class", () => {
		it("declaration name creates class scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-declaration-name-creates-class-scope"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function"
			]);

			const moduleScope = scopes[1];

			expect(varNames(moduleScope)).toEqual(["Derived"]);
			expect(refNames(moduleScope)).toEqual(["Derived"]);

			const classScope = scopes[2];

			expect(classScope.blockType).toBe("ClassDeclaration");
			expect(varNames(classScope)).toEqual(["Derived"]);
			expect(refNames(classScope)).toEqual(["Base"]);

			const functionScope = scopes[3];

			expect(functionScope.blockType).toBe("FunctionExpression");
			expect(varNames(functionScope)).toEqual(["arguments"]);
			expect(refs(functionScope)).toHaveLength(0);
		});

		it("expression name creates class scope#1", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-expression-name-creates-class-scope-1"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function"
			]);
			expect(scopes[1].variables).toHaveLength(0);
			expect(refs(scopes[1])).toHaveLength(0);

			const classScope = scopes[2];

			expect(classScope.blockType).toBe("ClassExpression");
			expect(varNames(classScope)).toEqual(["Derived"]);
			expect(refNames(classScope)).toEqual(["Base"]);
		});

		it("expression name creates class scope#2", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-expression-name-creates-class-scope-2"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function"
			]);

			const classScope = scopes[2];

			expect(classScope.blockType).toBe("ClassExpression");
			expect(classScope.variables).toHaveLength(0);
			expect(refNames(classScope)).toEqual(["Base"]);
		});

		// cspell:ignore yuyushiki
		it("computed property key may refer variables", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-computed-property-key-may-refer-variables"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"class",
				"function",
				"function"
			]);

			const functionScope = scopes[2];

			expect(varNames(functionScope)).toEqual(["arguments", "yuyushiki"]);
			expect(refNames(functionScope)).toEqual(["yuyushiki"]);

			const classScope = scopes[3];

			expect(classScope.blockType).toBe("ClassExpression");
			expect(classScope.variables).toHaveLength(0);
			expect(refNames(classScope)).toEqual(["yuyushiki", "yuyushiki"]);
			for (const reference of refs(classScope)) {
				expect(reference.resolved).toBe(functionScope.variables[1]);
			}
		});

		// https://github.com/eslint/eslint-scope/issues/59
		it("class heritage may refer class name in class expressions #1", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-class-heritage-may-refer-class-name-in-class"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "class"]);

			const moduleScope = scopes[1];

			// variable `A` defined by `const A`
			expect(varNames(moduleScope)).toEqual(["A"]);

			// init reference `A` in `const A`
			expect(moduleScope.variables[0].references).toHaveLength(1);
			expect(refs(moduleScope)).toHaveLength(1);
			expect(refs(moduleScope)[0]).toBe(moduleScope.variables[0].references[0]);

			const classScope = scopes[2];

			// variable `A` defined by `class A`
			expect(varNames(classScope)).toEqual(["A"]);

			// reference `A` in `extends A`
			expect(classScope.variables[0].references).toHaveLength(1);
			expect(refs(classScope)).toHaveLength(1);
			expect(refs(classScope)[0].resolved).toBe(classScope.variables[0]);
			expect(refs(classScope)[0]).toBe(classScope.variables[0].references[0]);
		});

		it("class heritage may refer class name in class expressions #2", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-class-heritage-may-refer-class-name-in-class-2"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"class"
			]);

			const moduleScope = scopes[1];

			expect(varNames(moduleScope)).toEqual(["foo"]);
			expect(refs(moduleScope)).toHaveLength(0);

			const classScope = scopes[2];

			expect(varNames(classScope)).toEqual(["C"]);
			expect(classScope.variables[0].references).toHaveLength(1);
			expect(refNames(classScope)).toEqual(["foo", "C"]);

			// `C` in `foo = C` is a reference to variable `C` defined by `class C`
			expect(refs(classScope)[1].resolved).toBe(classScope.variables[0]);
			expect(refs(classScope)[1]).toBe(classScope.variables[0].references[0]);

			const innerClassScope = scopes[3];

			expect(innerClassScope.variables).toHaveLength(0);
			expect(refs(innerClassScope)).toHaveLength(0);
		});

		it("class heritage may refer class name in class declarations", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-class-heritage-may-refer-class-name-in-class-3"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"class"
			]);

			const moduleScope = scopes[1];

			expect(varNames(moduleScope)).toEqual(["foo", "C"]);
			expect(moduleScope.variables[0].references).toHaveLength(1);
			expect(moduleScope.variables[1].references).toHaveLength(1);

			// `C` in `new C()`
			expect(refNames(moduleScope)).toEqual(["C"]);
			expect(refs(moduleScope)[0].resolved).toBe(moduleScope.variables[1]);

			const classScope = scopes[2];

			expect(classScope.blockType).toBe("ClassDeclaration");
			expect(varNames(classScope)).toEqual(["C"]);
			expect(refNames(classScope)).toEqual(["foo", "C"]);

			/* `class C` creates two `C` variables, one in the declaring scope and one
			 * in the class scope. References inside the class are to the class one.
			 */
			expect(refs(classScope)[1].resolved).toBe(classScope.variables[0]);
			expect(refs(classScope)[1]).toBe(classScope.variables[0].references[0]);
		});

		it("inner scopes in the class heritage of a class expression are nested in the class scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-inner-scopes-in-the-class-heritage-of-a-class"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function"
			]);
			expect(scopes[3].upper).toBe(scopes[2]);
			expect(scopes[2].childScopes).toEqual([scopes[3]]);
		});

		it("inner scopes in the class heritage of a class declaration are nested in the class scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-class-inner-scopes-in-the-class-heritage-of-a-class-2"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function"
			]);
			expect(scopes[3].upper).toBe(scopes[2]);
			expect(scopes[2].childScopes).toEqual([scopes[3]]);
		});

		it("regression #49", () => {
			const { scopes } = analyze(
				fixture("javascript", "scope-analyzer-es6-class-regression-49")
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function"
			]);

			const moduleScope = scopes[1];

			expect(varNames(moduleScope)).toEqual(["Shoe", "shoe"]);
			expect(refNames(moduleScope)).toEqual(["shoe", "Shoe"]);
		});
	});

	// ported from tests/es6-default-parameters.test.js
	describe("ES6 default parameters", () => {
		/**
		 * @param {Record<string, string>} patterns code per function form
		 * @param {(analysis: Analysis, arity: number) => void} check assertions, given the extra `arguments` binding a non-arrow gets
		 * @returns {void}
		 */
		const forEachFunctionForm = (patterns, check) => {
			for (const [name, code] of Object.entries(patterns)) {
				it(name, () => {
					check(analyze(code), name === "ArrowExpression" ? 0 : 1);
				});
			}
		};

		describe("a default parameter creates a reference for its initialization", () => {
			forEachFunctionForm(
				{
					FunctionDeclaration: "function foo(a, b = 0) {}",
					FunctionExpression: "let foo = function(a, b = 0) {};",
					ArrowExpression: "let foo = (a, b = 0) => {};"
				},
				({ scopes }, extra) => {
					expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

					const scope = scopes[2];

					// [arguments?, a, b]
					expect(scope.variables).toHaveLength(2 + extra);
					expect(refs(scope)).toHaveLength(1);

					const reference = refs(scope)[0];

					expect(reference.from).toBe(scope);
					expect(reference.identifier.name).toBe("b");
					expect(reference.resolved).toBe(
						scope.variables[scope.variables.length - 1]
					);
				}
			);
		});

		describe("a default parameter creates a reference for references in right", () => {
			forEachFunctionForm(
				{
					FunctionDeclaration: `
						let a;
						function foo(b = a) {}
					`,
					FunctionExpression: `
						let a;
						let foo = function(b = a) {}
					`,
					ArrowExpression: `
						let a;
						let foo = (b = a) => {};
					`
				},
				({ scopes }, extra) => {
					expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

					const scope = scopes[2];

					// [arguments?, b]
					expect(scope.variables).toHaveLength(1 + extra);
					expect(refNames(scope)).toEqual(["b", "a"]);

					const reference = refs(scope)[1];

					expect(reference.from).toBe(scope);
					expect(reference.resolved).toBe(scopes[1].variables[0]);
				}
			);
		});

		describe("a default parameter creates a reference for references in right (for const)", () => {
			forEachFunctionForm(
				{
					FunctionDeclaration: `
						const a = 0;
						function foo(b = a) {}
					`,
					FunctionExpression: `
						const a = 0;
						let foo = function(b = a) {}
					`,
					ArrowExpression: `
						const a = 0;
						let foo = (b = a) => {};
					`
				},
				({ scopes }, extra) => {
					const scope = scopes[2];

					expect(scope.variables).toHaveLength(1 + extra);
					expect(refNames(scope)).toEqual(["b", "a"]);
					expect(refs(scope)[1].resolved).toBe(scopes[1].variables[0]);
				}
			);
		});

		describe("a default parameter creates a reference for references in right (partial)", () => {
			forEachFunctionForm(
				{
					FunctionDeclaration: `
						let a;
						function foo(b = a.c) {}
					`,
					FunctionExpression: `
						let a;
						let foo = function(b = a.c) {}
					`,
					ArrowExpression: `
						let a;
						let foo = (b = a.c) => {};
					`
				},
				({ scopes }, extra) => {
					const scope = scopes[2];

					expect(scope.variables).toHaveLength(1 + extra);
					expect(refNames(scope)).toEqual(["b", "a"]);
					expect(refs(scope)[1].resolved).toBe(scopes[1].variables[0]);
				}
			);
		});

		describe("a default parameter creates a reference for references in right's nested scope", () => {
			forEachFunctionForm(
				{
					FunctionDeclaration: `
						let a;
						function foo(b = function() { return a; }) {}
					`,
					FunctionExpression: `
						let a;
						let foo = function(b = function() { return a; }) {}
					`,
					ArrowExpression: `
						let a;
						let foo = (b = function() { return a; }) => {};
					`
				},
				({ scopes }) => {
					expect(scopeTypes(scopes)).toEqual([
						"global",
						"module",
						"function",
						"function"
					]);

					const scope = scopes[3];

					expect(varNames(scope)).toEqual(["arguments"]);
					expect(refNames(scope)).toEqual(["a"]);

					const reference = refs(scope)[0];

					expect(reference.from).toBe(scope);
					expect(reference.resolved).toBe(scopes[1].variables[0]);
				}
			);
		});

		describe("a reference in a default parameter resolves to the outer scope even when the function body declares the same name", () => {
			forEachFunctionForm(
				{
					FunctionDeclaration: `
						let a;
						function foo(b = a) { let a; }
					`,
					FunctionExpression: `
						let a;
						let foo = function(b = a) { let a; }
					`,
					ArrowExpression: `
						let a;
						let foo = (b = a) => { let a; };
					`
				},
				({ scopes }, extra) => {
					expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

					const scope = scopes[2];

					// [arguments?, b, a]
					expect(scope.variables).toHaveLength(2 + extra);
					expect(refNames(scope)).toEqual(["b", "a"]);
					expect(refs(scope)[1].resolved).toBe(scopes[1].variables[0]);
				}
			);
		});

		describe("a reference in a default parameter resolves to a later parameter", () => {
			forEachFunctionForm(
				{
					FunctionDeclaration: `
						let a;
						function foo(b = a, a) { }
					`,
					FunctionExpression: `
						let a;
						let foo = function(b = a, a) { }
					`,
					ArrowExpression: `
						let a;
						let foo = (b = a, a) => { };
					`
				},
				({ scopes }, extra) => {
					const scope = scopes[2];

					// [arguments?, b, a]
					expect(scope.variables).toHaveLength(2 + extra);
					expect(refNames(scope)).toEqual(["b", "a"]);
					expect(refs(scope)[1].resolved).toBe(
						scope.variables[scope.variables.length - 1]
					);
				}
			);
		});

		describe("a reference in a default parameter's nested scope resolves to the outer scope even when the function body declares the same name", () => {
			forEachFunctionForm(
				{
					FunctionDeclaration: `
						let a;
						function foo(b = function(){ a }) { let a; }
					`,
					FunctionExpression: `
						let a;
						let foo = function(b = function(){ a }) { let a; }
					`,
					ArrowExpression: `
						let a;
						let foo = (b = function(){ a }) => { let a; };
					`
				},
				({ scopes }) => {
					expect(scopeTypes(scopes)).toEqual([
						"global",
						"module",
						"function",
						"function"
					]);

					const scope = scopes[3];

					expect(refNames(scope)).toEqual(["a"]);
					expect(refs(scope)[0].from).toBe(scope);
					expect(refs(scope)[0].resolved).toBe(scopes[1].variables[0]);
				}
			);
		});
	});

	// ported from tests/es6-destructuring-assignments.test.js
	describe("ES6 destructuring assignments", () => {
		it("pattern in var in ForInStatement", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-pattern-in-var-in-for-in-statement"
				)
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(freeNames(analysis)).toEqual(["array"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "a", "b", "c"]);
			expect(refNames(scope)).toEqual(["a", "b", "c", "array"]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[1]);
			expect(refs(scope)[1].resolved).toBe(scope.variables[2]);
			expect(refs(scope)[2].resolved).toBe(scope.variables[3]);
			expect(refs(scope)[3].resolved).toBeUndefined();
		});

		it("pattern in let in ForInStatement", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-pattern-in-let-in-for-in-statement"
				)
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"for"
			]);
			expect(freeNames(analysis)).toEqual(["array"]);

			const scope = scopes[3];

			expect(varNames(scope)).toEqual(["a", "b", "c"]);
			expect(refNames(scope)).toEqual(["a", "b", "c", "array"]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[0]);
			expect(refs(scope)[1].resolved).toBe(scope.variables[1]);
			expect(refs(scope)[2].resolved).toBe(scope.variables[2]);
			expect(refs(scope)[3].resolved).toBeUndefined();
		});

		it("pattern with default values in var in ForInStatement", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-pattern-with-default-values-in-var"
				)
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(freeNames(analysis)).toEqual(["d", "array"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "a", "b", "c"]);
			expect(refNames(scope)).toEqual(["a", "b", "c", "c", "d", "array"]);
			expect(refs(scope)[2].resolved).toBe(scope.variables[3]);
			expect(refs(scope)[3].resolved).toBe(scope.variables[3]);
			expect(refs(scope)[4].resolved).toBeUndefined();
		});

		it("pattern with default values in let in ForInStatement", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-pattern-with-default-values-in-let"
				)
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"for"
			]);
			expect(freeNames(analysis)).toEqual(["d", "array"]);
			for (const reference of analysis.unresolvedReferences) {
				expect(reference.from.type).toBe("for");
			}

			const scope = scopes[3];

			expect(varNames(scope)).toEqual(["a", "b", "c"]);
			expect(refNames(scope)).toEqual(["a", "b", "c", "c", "d", "array"]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[0]);
			expect(refs(scope)[1].resolved).toBe(scope.variables[1]);
			expect(refs(scope)[2].resolved).toBe(scope.variables[2]);
			expect(refs(scope)[3].resolved).toBe(scope.variables[2]);
		});

		it("pattern with nested default values in var in ForInStatement", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-pattern-with-nested-default-values"
				)
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(freeNames(analysis)).toEqual(["d", "e", "array"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "a", "b", "c"]);
			expect(refNames(scope)).toEqual([
				"a",
				"b",
				"b",
				"c",
				"c",
				"c",
				"d",
				"e",
				"array"
			]);
		});

		it("pattern with nested default values in let in ForInStatement", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-pattern-with-nested-default-values-2"
				)
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"for"
			]);
			expect(freeNames(analysis)).toEqual(["d", "e", "array"]);

			const scope = scopes[3];

			expect(varNames(scope)).toEqual(["a", "b", "c"]);
			expect(refNames(scope)).toEqual([
				"a",
				"b",
				"b",
				"c",
				"c",
				"c",
				"d",
				"e",
				"array"
			]);
		});

		it("pattern with default values in var in ForInStatement (separate declarations)", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-pattern-with-default-values-in-var-2"
				)
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(freeNames(analysis)).toEqual(["d", "array"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "a", "b", "c"]);
			expect(refNames(scope)).toEqual(["a", "b", "c", "c", "d", "array"]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[1]);
			expect(refs(scope)[1].resolved).toBe(scope.variables[2]);
			expect(refs(scope)[2].resolved).toBe(scope.variables[3]);
			expect(refs(scope)[3].resolved).toBe(scope.variables[3]);
		});

		it("pattern with default values in var in ForInStatement (separate declarations and with MemberExpression)", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-pattern-with-default-values-in-var-3"
				)
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(freeNames(analysis)).toEqual(["d", "array"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "obj"]);
			expect(refNames(scope)).toEqual(["obj", "obj", "obj", "d", "array"]);
			for (let i = 0; i < 3; i++) {
				expect(refs(scope)[i].resolved).toBe(scope.variables[1]);
			}
		});

		it("an ArrayPattern in var", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-an-array-pattern-in-var"
				)
			);
			const { scopes } = analysis;

			expect(freeNames(analysis)).toEqual(["array"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "a", "b", "c"]);
			expect(refNames(scope)).toEqual(["a", "b", "c", "array"]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[1]);
			expect(refs(scope)[1].resolved).toBe(scope.variables[2]);
			expect(refs(scope)[2].resolved).toBe(scope.variables[3]);
		});

		it("a SpreadElement in var", () => {
			let analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-a-spread-element-in-var"
				)
			);

			expect(freeNames(analysis)).toEqual(["array"]);
			expect(varNames(analysis.scopes[2])).toEqual([
				"arguments",
				"a",
				"b",
				"rest"
			]);
			expect(refNames(analysis.scopes[2])).toEqual(["a", "b", "rest", "array"]);

			analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-a-spread-element-in-var-2"
				)
			);

			expect(freeNames(analysis)).toEqual(["array"]);
			expect(varNames(analysis.scopes[2])).toEqual([
				"arguments",
				"a",
				"b",
				"c",
				"d",
				"rest"
			]);
			expect(refNames(analysis.scopes[2])).toEqual([
				"a",
				"b",
				"c",
				"d",
				"rest",
				"array"
			]);
		});

		it("an ObjectPattern in var", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-an-object-pattern-in-var"
				)
			);
			const scope = analysis.scopes[2];

			expect(freeNames(analysis)).toEqual(["object"]);
			expect(varNames(scope)).toEqual([
				"arguments",
				"shorthand",
				"value",
				"world"
			]);
			expect(refNames(scope)).toEqual([
				"shorthand",
				"value",
				"world",
				"object"
			]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[1]);
			expect(refs(scope)[1].resolved).toBe(scope.variables[2]);
			expect(refs(scope)[2].resolved).toBe(scope.variables[3]);
		});

		it("complex pattern in var", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-complex-pattern-in-var"
				)
			);
			const scope = analysis.scopes[2];

			expect(freeNames(analysis)).toEqual(["object"]);
			expect(varNames(scope)).toEqual([
				"arguments",
				"shorthand",
				"a",
				"b",
				"c",
				"d",
				"e",
				"world"
			]);
			expect(refNames(scope)).toEqual([
				"shorthand",
				"a",
				"b",
				"c",
				"d",
				"e",
				"world",
				"object"
			]);
		});

		it("an ArrayPattern in AssignmentExpression", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-an-array-pattern-in-assignment"
				)
			);
			const scope = analysis.scopes[2];

			expect(freeNames(analysis)).toEqual(["a", "b", "c", "array"]);
			expect(varNames(scope)).toEqual(["arguments"]);
			expect(refNames(scope)).toEqual(["a", "b", "c", "array"]);
			for (const reference of refs(scope)) {
				expect(reference.resolved).toBeUndefined();
			}
		});

		it("an ArrayPattern with MemberExpression in AssignmentExpression", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-an-array-pattern-with-member"
				)
			);
			const scope = analysis.scopes[2];

			expect(freeNames(analysis)).toEqual(["array"]);
			expect(varNames(scope)).toEqual(["arguments", "obj"]);
			expect(refNames(scope)).toEqual(["obj", "obj", "obj", "array"]);
			for (let i = 0; i < 3; i++) {
				expect(refs(scope)[i].resolved).toBe(scope.variables[1]);
			}
		});

		it("a SpreadElement in AssignmentExpression", () => {
			let analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-a-spread-element-in-assignment"
				)
			);

			expect(freeNames(analysis)).toEqual(["a", "b", "rest", "array"]);
			expect(varNames(analysis.scopes[2])).toEqual(["arguments"]);
			expect(refNames(analysis.scopes[2])).toEqual(["a", "b", "rest", "array"]);

			analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-a-spread-element-in-assignment-2"
				)
			);

			expect(freeNames(analysis)).toEqual([
				"a",
				"b",
				"c",
				"d",
				"rest",
				"array"
			]);
			expect(varNames(analysis.scopes[2])).toEqual(["arguments"]);
			expect(refNames(analysis.scopes[2])).toEqual([
				"a",
				"b",
				"c",
				"d",
				"rest",
				"array"
			]);
		});

		it("a SpreadElement with MemberExpression in AssignmentExpression", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-a-spread-element-with-member"
				)
			);

			expect(freeNames(analysis)).toEqual(["a", "b", "obj", "array"]);
			expect(refNames(analysis.scopes[2])).toEqual(["a", "b", "obj", "array"]);
		});

		it("an ObjectPattern in AssignmentExpression", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-an-object-pattern-in-assignment"
				)
			);

			expect(freeNames(analysis)).toEqual([
				"shorthand",
				"value",
				"world",
				"object"
			]);
			expect(varNames(analysis.scopes[2])).toEqual(["arguments"]);
			expect(refNames(analysis.scopes[2])).toEqual([
				"shorthand",
				"value",
				"world",
				"object"
			]);
		});

		it("complex pattern in AssignmentExpression", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-complex-pattern-in-assignment"
				)
			);

			expect(freeNames(analysis)).toEqual([
				"shorthand",
				"a",
				"b",
				"c",
				"d",
				"e",
				"world",
				"object"
			]);
			expect(varNames(analysis.scopes[2])).toEqual(["arguments"]);
			expect(refNames(analysis.scopes[2])).toEqual([
				"shorthand",
				"a",
				"b",
				"c",
				"d",
				"e",
				"world",
				"object"
			]);
		});

		it("an ArrayPattern in parameters", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-an-array-pattern-in-parameters"
				)
			);

			expect(freeNames(analysis)).toEqual(["array"]);
			expect(refNames(analysis.moduleScope)).toEqual(["array"]);
			expect(varNames(analysis.scopes[2])).toEqual([
				"arguments",
				"a",
				"b",
				"c"
			]);
			expect(refs(analysis.scopes[2])).toHaveLength(0);
		});

		it("a SpreadElement in parameters", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-a-spread-element-in-parameters"
				)
			);

			expect(freeNames(analysis)).toEqual(["array"]);
			expect(refNames(analysis.moduleScope)).toEqual(["array"]);
			expect(varNames(analysis.scopes[2])).toEqual([
				"arguments",
				"a",
				"b",
				"rest",
				"rest2"
			]);
			expect(refs(analysis.scopes[2])).toHaveLength(0);
		});

		it("an ObjectPattern in parameters", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-an-object-pattern-in-parameters"
				)
			);

			expect(freeNames(analysis)).toEqual(["object"]);
			expect(refNames(analysis.moduleScope)).toEqual(["object"]);
			expect(varNames(analysis.scopes[2])).toEqual([
				"arguments",
				"shorthand",
				"value",
				"world"
			]);
			expect(refs(analysis.scopes[2])).toHaveLength(0);
		});

		it("complex pattern in parameters", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-complex-pattern-in-parameters"
				)
			);

			expect(freeNames(analysis)).toEqual(["object"]);
			expect(varNames(analysis.scopes[2])).toEqual([
				"arguments",
				"shorthand",
				"a",
				"b",
				"c",
				"d",
				"e",
				"world"
			]);
			expect(refs(analysis.scopes[2])).toHaveLength(0);
		});

		it("default values and patterns in var", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-default-values-and-patterns-in-var"
				)
			);
			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "a", "b", "c", "d"]);
			expect(refNames(scope)).toEqual([
				"a",
				"b",
				"c",
				"d", // assign 20
				"d", // assign array
				"array"
			]);
		});

		it("default values containing references and patterns in var", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-default-values-containing"
				)
			);
			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "a", "b", "c", "d"]);
			expect(refNames(scope)).toEqual([
				"a", // assign array
				"b", // assign array
				"c", // assign array
				"d", // assign e
				"d", // assign array
				"e",
				"array"
			]);
		});

		it("nested default values containing references and patterns in var", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-destructuring-assignments-nested-default-values-containing"
				)
			);
			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "a", "b", "c", "d"]);
			expect(refNames(scope)).toEqual([
				"a", // assign array
				"b", // assign array
				"c", // assign f
				"c", // assign array
				"d", // assign f
				"d", // assign e
				"d", // assign array
				"e",
				"f",
				"array"
			]);
		});
	});

	// ported from tests/es6-export.test.js
	describe("export declaration", () => {
		it("should create variable bindings", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-create-variable-bindings"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module"]);
			expect(varNames(moduleScope)).toEqual(["v"]);
			expect(refs(moduleScope)).toHaveLength(0);
		});

		it("should create function declaration bindings", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-create-function-declaration-bindings"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(varNames(moduleScope)).toEqual(["f"]);
			expect(refs(moduleScope)).toHaveLength(0);
			expect(varNames(scopes[2])).toEqual(["arguments"]);
		});

		it("should export function expression", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-export-function-expression"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(moduleScope.variables).toHaveLength(0);
			expect(refs(moduleScope)).toHaveLength(0);
			expect(varNames(scopes[2])).toEqual(["arguments"]);
		});

		it("should export an anonymous class", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-export-an-anonymous-class"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "class"]);
			expect(moduleScope.variables).toHaveLength(0);
			expect(scopes[2].variables).toHaveLength(0);
			expect(refNames(scopes[2])).toEqual(["Base"]);
		});

		it("should export literal", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-export-literal"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module"]);
			expect(moduleScope.variables).toHaveLength(0);
			expect(refs(moduleScope)).toHaveLength(0);
		});

		it("should refer exported references#1", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-refer-exported-references-1"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module"]);
			expect(varNames(moduleScope)).toEqual(["x"]);
			expect(refNames(moduleScope)).toEqual(["x", "x"]);
			for (const reference of refs(moduleScope)) {
				expect(reference.resolved).toBe(moduleScope.variables[0]);
			}
		});

		it("should refer exported references#2", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-refer-exported-references-2"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module"]);
			expect(varNames(moduleScope)).toEqual(["v"]);
			expect(refNames(moduleScope)).toEqual(["v", "v"]);
		});

		it("should not refer exported references from other source#1", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-not-refer-exported-references-from"
				)
			);

			expect(scopeTypes(analysis.scopes)).toEqual(["global", "module"]);
			expect(analysis.moduleScope.variables).toHaveLength(0);
			expect(refs(analysis.moduleScope)).toHaveLength(0);
			expect(freeNames(analysis)).toEqual([]);
		});

		it("should not refer exported references from other source#2", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-not-refer-exported-references-from-2"
				)
			);

			expect(analysis.moduleScope.variables).toHaveLength(0);
			expect(refs(analysis.moduleScope)).toHaveLength(0);
			expect(freeNames(analysis)).toEqual([]);
		});

		it("should not refer exported references from other source#3", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-declaration-should-not-refer-exported-references-from-3"
				)
			);

			expect(analysis.moduleScope.variables).toHaveLength(0);
			expect(refs(analysis.moduleScope)).toHaveLength(0);
			expect(freeNames(analysis)).toEqual([]);
		});
	});

	// ported from tests/export-star-as-ns-from-source.test.js
	describe("export * as ns from 'source'", () => {
		it("should not have any variables or references", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-export-as-ns-from-source-should-not-have-any-variables-or"
				)
			);

			expect(scopeTypes(analysis.scopes)).toEqual(["global", "module"]);
			for (const scope of analysis.scopes) {
				expect(scope.variables).toHaveLength(0);
				expect(refs(scope)).toHaveLength(0);
			}
			expect(freeNames(analysis)).toEqual([]);
		});
	});

	// ported from tests/es6-import.test.js
	describe("import declaration", () => {
		it("should import names from source", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-import-declaration-should-import-names-from-source"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module"]);
			expect(varNames(moduleScope)).toEqual(["v"]);
			expect(refs(moduleScope)).toHaveLength(0);
		});

		it("should import namespaces", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-import-declaration-should-import-namespaces"
				)
			);

			expect(varNames(moduleScope)).toEqual(["ns"]);
			expect(refs(moduleScope)).toHaveLength(0);
		});

		it("should import insided names#1", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-import-declaration-should-import-insided-names-1"
				)
			);

			expect(varNames(moduleScope)).toEqual(["x"]);
			expect(refs(moduleScope)).toHaveLength(0);
		});

		it("should import insided names#2", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-import-declaration-should-import-insided-names-2"
				)
			);

			expect(varNames(moduleScope)).toEqual(["v"]);
			expect(refs(moduleScope)).toHaveLength(0);
		});
	});

	// ported from tests/es6-iteration-scope.test.js
	describe("ES6 iteration scope", () => {
		it("let materialize iteration scope for ForInStatement#1", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-iteration-scope-let-materialize-iteration-scope-for-for-in"
				)
			);

			// the loop body declares nothing, so it gets no scope of its own
			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"for"
			]);

			const functionScope = scopes[2];

			expect(varNames(functionScope)).toEqual(["arguments", "i"]);
			expect(refNames(functionScope)).toEqual(["i"]);
			expect(refs(functionScope)[0].resolved).toBe(functionScope.variables[1]);

			const iterScope = scopes[3];

			expect(varNames(iterScope)).toEqual(["i"]);
			expect(refNames(iterScope)).toEqual(["i", "i", "console", "i"]);
			expect(refs(iterScope)[0].resolved).toBe(iterScope.variables[0]);
			expect(refs(iterScope)[1].resolved).toBe(iterScope.variables[0]);
			expect(refs(iterScope)[2].resolved).toBeUndefined();
			expect(refs(iterScope)[3].resolved).toBe(iterScope.variables[0]);
		});

		it("let materialize iteration scope for ForInStatement#2", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-iteration-scope-let-materialize-iteration-scope-for-for-in-2"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"for"
			]);

			const functionScope = scopes[2];

			expect(varNames(functionScope)).toEqual(["arguments", "i"]);
			expect(refNames(functionScope)).toEqual(["i"]);

			const iterScope = scopes[3];

			expect(varNames(iterScope)).toEqual(["i", "j", "k"]);
			expect(refNames(iterScope)).toEqual(["i", "j", "k", "i", "console", "i"]);
			expect(refs(iterScope)[0].resolved).toBe(iterScope.variables[0]);
			expect(refs(iterScope)[1].resolved).toBe(iterScope.variables[1]);
			expect(refs(iterScope)[2].resolved).toBe(iterScope.variables[2]);
			expect(refs(iterScope)[3].resolved).toBe(iterScope.variables[0]);
			expect(refs(iterScope)[4].resolved).toBeUndefined();
			expect(refs(iterScope)[5].resolved).toBe(iterScope.variables[0]);
		});

		// cspell:ignore okok
		it("let materialize iteration scope for ForStatement#2", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-iteration-scope-let-materialize-iteration-scope-for-for"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"for"
			]);

			const functionScope = scopes[2];

			expect(varNames(functionScope)).toEqual(["arguments", "i", "obj"]);
			expect(refNames(functionScope)).toEqual(["i", "obj"]);

			const iterScope = scopes[3];

			expect(varNames(iterScope)).toEqual(["i", "j", "k"]);
			expect(refNames(iterScope)).toEqual([
				"i",
				"j",
				"k",
				"obj",
				"i",
				"okok",
				"i",
				"console",
				"i",
				"j",
				"k"
			]);
			expect(refs(iterScope)[3].resolved).toBe(functionScope.variables[2]);
			expect(refs(iterScope)[4].resolved).toBe(iterScope.variables[0]);
			expect(refs(iterScope)[5].resolved).toBeUndefined();
			expect(refs(iterScope)[6].resolved).toBe(iterScope.variables[0]);
			expect(refs(iterScope)[7].resolved).toBeUndefined();
			expect(refs(iterScope)[8].resolved).toBe(iterScope.variables[0]);
			expect(refs(iterScope)[9].resolved).toBe(iterScope.variables[1]);
			expect(refs(iterScope)[10].resolved).toBe(iterScope.variables[2]);
		});
	});

	// ported from tests/es6-new-target.test.js
	describe("ES6 new.target", () => {
		it("should not make references of new.target", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-new-target-should-not-make-references-of-new-target"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function"
			]);

			const scope = scopes[3];

			expect(scope.blockType).toBe("FunctionExpression");
			expect(varNames(scope)).toEqual(["arguments"]);
			expect(refs(scope)).toHaveLength(0);
		});
	});

	// ported from tests/es6-object.test.js
	describe("ES6 object", () => {
		it("method definition", () => {
			const { scopes } = analyze(
				fixture("javascript", "scope-analyzer-es6-object-method-definition")
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

			const scope = scopes[2];

			expect(scope.blockType).toBe("FunctionExpression");
			expect(varNames(scope)).toEqual(["arguments"]);
			expect(refs(scope)).toHaveLength(0);
		});

		it("computed property key may refer variables", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-object-computed-property-key-may-refer-variables"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"function",
				"function"
			]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "yuyushiki"]);
			expect(refNames(scope)).toEqual(["yuyushiki", "yuyushiki", "yuyushiki"]);
			for (const reference of refs(scope)) {
				expect(reference.resolved).toBe(scope.variables[1]);
			}
		});
	});

	// ported from tests/es6-rest-args.test.js
	describe("ES6 rest arguments", () => {
		it("materialize rest argument in scope", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-rest-arguments-materialize-rest-argument-in-scope"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(varNames(moduleScope)).toEqual(["foo"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "bar"]);
			expect(scope.variables[1].identifiers[0].name).toBe("bar");
			expect(refNames(scope)).toEqual(["bar"]);
			expect(refs(scope)[0].resolved).toBe(scope.variables[1]);
		});
	});

	// ported from tests/es6-super.test.js
	describe("ES6 super", () => {
		it("is not handled as reference", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-super-is-not-handled-as-reference"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function",
				"function"
			]);
			expect(varNames(moduleScope)).toEqual(["Foo"]);
			expect(refs(moduleScope)).toHaveLength(0);

			const classScope = scopes[2];

			expect(varNames(classScope)).toEqual(["Foo"]);
			expect(refNames(classScope)).toEqual(["Bar"]);

			// super is specially handled like `this`
			for (const scope of [scopes[3], scopes[4]]) {
				expect(varNames(scope)).toEqual(["arguments"]);
				expect(refs(scope)).toHaveLength(0);
			}
		});
	});

	// ported from tests/es6-switch.test.js
	describe("ES6 switch", () => {
		it("materialize scope", () => {
			const { scopes, moduleScope } = analyze(
				fixture("javascript", "scope-analyzer-es6-switch-materialize-scope")
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "switch"]);
			expect(moduleScope.variables).toHaveLength(0);
			expect(refNames(moduleScope)).toEqual(["ok"]);

			const scope = scopes[2];

			expect(scope.blockType).toBe("SwitchStatement");
			expect(varNames(scope)).toEqual(["i", "test"]);
			expect(refNames(scope)).toEqual(["hello", "i", "i", "test", "test"]);
		});
	});

	// ported from tests/es6-template-literal.test.js
	describe("ES6 template literal", () => {
		it("refer variables", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-es6-template-literal-refer-variables"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"function"
			]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual([
				"arguments",
				"i",
				"j",
				"k",
				"testing",
				"template"
			]);
			expect(refNames(scope)).toEqual([
				"template",
				"testing",
				"i",
				"j",
				"template"
			]);
		});
	});

	// ported from tests/function-expression-name.test.js
	describe("function name", () => {
		it("should create its special scope", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-function-name-should-create-its-special-scope"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function-expression-name",
				"function"
			]);

			const nameScope = scopes[2];

			expect(varNames(nameScope)).toEqual(["name"]);
			expect(refs(nameScope)).toHaveLength(0);
			expect(nameScope.upper).toBe(moduleScope);

			const functionScope = scopes[3];

			expect(varNames(functionScope)).toEqual(["arguments"]);
			expect(refs(functionScope)).toHaveLength(0);
			expect(functionScope.upper).toBe(nameScope);
		});
	});

	// ported from tests/global-increment.test.js
	describe("global increment", () => {
		it("makes one reference", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-global-increment-makes-one-reference"
				)
			);

			expect(scopeTypes(analysis.scopes)).toEqual(["global", "module"]);
			expect(analysis.moduleScope.variables).toHaveLength(0);
			expect(refNames(analysis.moduleScope)).toEqual(["b"]);
			expect(freeNames(analysis)).toEqual(["b"]);
		});
	});

	// ported from tests/label.test.js
	describe("label", () => {
		it("should not create variables", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-label-should-not-create-variables"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(varNames(moduleScope)).toEqual(["bar"]);
			expect(refs(moduleScope)).toHaveLength(0);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments"]);
			expect(refs(scope)).toHaveLength(0);
		});

		it("should count child node references", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-label-should-count-child-node-references"
				)
			);
			const { moduleScope } = analysis;

			expect(varNames(moduleScope)).toEqual(["foo"]);
			expect(moduleScope.variables[0].references).toHaveLength(2);
			expect(freeNames(analysis)).toEqual(["console"]);
		});
	});

	// ported from tests/with-scope.test.js
	describe("with", () => {
		it("creates scope", () => {
			const analysis = analyze(
				fixture("javascript", "scope-analyzer-with-creates-scope"),
				"script"
			);
			const { scopes } = analysis;

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"with"
			]);

			const functionScope = scopes[2];

			expect(varNames(functionScope)).toEqual(["arguments"]);
			expect(refNames(functionScope)).toEqual(["obj"]);
			expect(refs(functionScope)[0].resolved).toBeUndefined();

			const withScope = scopes[3];

			expect(withScope.blockType).toBe("WithStatement");
			expect(withScope.variables).toHaveLength(0);
			expect(refNames(withScope)).toEqual(["testing"]);
			expect(refs(withScope)[0].resolved).toBeUndefined();
			expect(freeNames(analysis)).toEqual(["obj", "testing"]);
		});
	});

	// ported from tests/class-fields.test.js
	describe("class fields", () => {
		it("class C { f = g }", () => {
			const { moduleScope } = analyze(
				fixture("javascript", "scope-analyzer-class-fields-class-c-f-g")
			);
			const classScope = moduleScope.childScopes[0];

			expect(moduleScope.childScopes).toHaveLength(1);
			expect(classScope.type).toBe("class");
			expect(refs(classScope)).toHaveLength(0);

			// the field name `f` is not a binding
			expect(varNames(classScope)).toEqual(["C"]);

			expect(classScope.childScopes).toHaveLength(1);

			const initializerScope = classScope.childScopes[0];

			expect(initializerScope.type).toBe("class-field-initializer");

			// the scope's block is the node of the field initializer
			expect(initializerScope.blockType).toBe("Identifier");
			expect(initializerScope.blockStart).toBe("class C { f = ".length);

			expect(initializerScope.variableScope).toBe(initializerScope);
			expect(refNames(initializerScope)).toEqual(["g"]);
			expect(initializerScope.variables).toHaveLength(0);
		});

		it("class C { f }", () => {
			const { moduleScope } = analyze(
				fixture("javascript", "scope-analyzer-class-fields-class-c-f")
			);
			const classScope = moduleScope.childScopes[0];

			expect(classScope.type).toBe("class");
			expect(refs(classScope)).toHaveLength(0);

			// a field without an initializer creates no scope
			expect(classScope.childScopes).toHaveLength(0);
			expect(varNames(classScope)).toEqual(["C"]);
		});

		it("class C { #f = g }", () => {
			const { moduleScope } = analyze(
				fixture("javascript", "scope-analyzer-class-fields-class-c-f-g-2")
			);
			const classScope = moduleScope.childScopes[0];

			expect(classScope.type).toBe("class");
			expect(refs(classScope)).toHaveLength(0);
			expect(varNames(classScope)).toEqual(["C"]);
			expect(classScope.childScopes).toHaveLength(1);

			const initializerScope = classScope.childScopes[0];

			expect(initializerScope.type).toBe("class-field-initializer");
			expect(refNames(initializerScope)).toEqual(["g"]);
			expect(initializerScope.variables).toHaveLength(0);
		});

		it("class C { [fname] }", () => {
			const { moduleScope } = analyze(
				fixture("javascript", "scope-analyzer-class-fields-class-c-fname")
			);
			const classScope = moduleScope.childScopes[0];

			expect(classScope.type).toBe("class");
			expect(refNames(classScope)).toEqual(["fname"]);
			expect(classScope.childScopes).toHaveLength(0);
		});

		it("class C { [fname] = value }", () => {
			const { moduleScope } = analyze(
				fixture("javascript", "scope-analyzer-class-fields-class-c-fname-value")
			);
			const classScope = moduleScope.childScopes[0];

			expect(classScope.type).toBe("class");

			// `value` belongs to the initializer scope, not the class scope
			expect(refNames(classScope)).toEqual(["fname"]);

			expect(classScope.childScopes).toHaveLength(1);

			const initializerScope = classScope.childScopes[0];

			expect(initializerScope.type).toBe("class-field-initializer");
			expect(refNames(initializerScope)).toEqual(["value"]);
			expect(initializerScope.variables).toHaveLength(0);
		});

		it("class C { #f = g; e = this.#f }", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-fields-class-c-f-g-e-this-f"
				)
			);
			const classScope = moduleScope.childScopes[0];

			expect(classScope.type).toBe("class");
			expect(refs(classScope)).toHaveLength(0);
			expect(varNames(classScope)).toEqual(["C"]);
			expect(classScope.childScopes).toHaveLength(2);
			expect(scopeTypes(classScope.childScopes)).toEqual([
				"class-field-initializer",
				"class-field-initializer"
			]);
			expect(refNames(classScope.childScopes[0])).toEqual(["g"]);
			expect(classScope.childScopes[0].variables).toHaveLength(0);
			expect(refs(classScope.childScopes[1])).toHaveLength(0);
			expect(classScope.childScopes[1].variables).toHaveLength(0);
		});
	});

	// ported from tests/class-static-blocks.test.js
	describe("class static blocks", () => {
		it("class C { static { var a; let b; const c = 1; function d(){} class e {} } }", () => {
			const { ast, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-class-c-static-var-a-let-b-const-c-1-function"
				)
			);

			expect(varNames(moduleScope)).toEqual(["C"]);
			expect(moduleScope.childScopes).toHaveLength(1);

			const classScope = moduleScope.childScopes[0];

			expect(classScope.type).toBe("class");
			expect(varNames(classScope)).toEqual(["C"]);
			expect(classScope.childScopes).toHaveLength(1);

			const staticBlockScope = classScope.childScopes[0];

			expect(staticBlockScope.type).toBe("class-static-block");
			expect(scopeTypes(staticBlockScope.childScopes)).toEqual([
				"function",
				"class"
			]);
			for (const child of staticBlockScope.childScopes) {
				expect(child.upper).toBe(staticBlockScope);
			}
			expect(staticBlockScope.upper).toBe(classScope);
			expect(staticBlockScope.variableScope).toBe(staticBlockScope);

			const staticBlockNode = /** @type {ClassDeclaration} */ (ast.body[0]).body
				.body[0];

			expect(staticBlockNode.type).toBe("StaticBlock");
			expect(staticBlockScope.blockType).toBe("StaticBlock");
			expect(staticBlockScope.blockStart).toBe(startOf(staticBlockNode));

			const expectedVariableNames = ["a", "b", "c", "d", "e"];

			expect(varNames(staticBlockScope)).toEqual(expectedVariableNames);
			for (const name of expectedVariableNames) {
				expect(staticBlockScope.getBinding(name)).toBe(
					staticBlockScope.variables[expectedVariableNames.indexOf(name)]
				);
			}
			for (const variable of staticBlockScope.variables) {
				expect(variable.scope).toBe(staticBlockScope);
			}
		});

		it("class C { static { function f(){} f(); } }", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-class-c-static-function-f-f"
				)
			);
			const { moduleScope } = analysis;

			expect(refs(moduleScope)).toHaveLength(0);
			expect(freeNames(analysis)).toEqual([]);

			const classScope = moduleScope.childScopes[0];

			expect(refs(classScope)).toHaveLength(0);
			expect(classScope.childScopes).toHaveLength(1);

			const staticBlockScope = classScope.childScopes[0];

			expect(staticBlockScope.type).toBe("class-static-block");
			expect(varNames(staticBlockScope)).toEqual(["f"]);
			expect(refNames(staticBlockScope)).toEqual(["f"]);
			expect(refs(staticBlockScope)[0].resolved).toBe(
				staticBlockScope.variables[0]
			);
			expect(staticBlockScope.variables[0].references).toHaveLength(1);
			expect(staticBlockScope.variables[0].references[0].from).toBe(
				staticBlockScope
			);
		});

		it("class C { static { a = 1; if (this.x) { var a; } } }", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-class-c-static-a-1-if-this-x-var-a"
				)
			);
			const { moduleScope } = analysis;

			expect(refs(moduleScope)).toHaveLength(0);
			expect(freeNames(analysis)).toEqual([]);

			const staticBlockScope = moduleScope.childScopes[0].childScopes[0];

			expect(staticBlockScope.type).toBe("class-static-block");

			// `var` hoists to the static block, which is a variable scope
			expect(varNames(staticBlockScope)).toEqual(["a"]);

			expect(refNames(staticBlockScope)).toEqual(["a"]);
			expect(refs(staticBlockScope)[0].resolved).toBe(
				staticBlockScope.variables[0]
			);
			expect(staticBlockScope.variables[0].references[0].from).toBe(
				staticBlockScope
			);

			// the inner block declares nothing — `var` hoisted out of it
			expect(staticBlockScope.childScopes).toHaveLength(0);
		});

		it("class C { static { if (this.x) { var a; a = 1; } } }", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-class-c-static-if-this-x-var-a-a-1"
				)
			);
			const { moduleScope } = analysis;

			expect(freeNames(analysis)).toEqual([]);

			const staticBlockScope = moduleScope.childScopes[0].childScopes[0];

			expect(varNames(staticBlockScope)).toEqual(["a"]);
			expect(staticBlockScope.childScopes).toHaveLength(0);
			expect(refNames(staticBlockScope)).toEqual(["a"]);
			expect(refs(staticBlockScope)[0].resolved).toBe(
				staticBlockScope.variables[0]
			);
			expect(staticBlockScope.variables[0].references).toHaveLength(1);
			expect(staticBlockScope.variables[0].references[0].from).toBe(
				staticBlockScope
			);
		});

		it("class C { static { const { a } = this.foo; if (this.bar) { const b = a + 1; this.baz(b); } } }", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-class-c-static-const-a-this-foo-if-this-bar"
				)
			);
			const { moduleScope } = analysis;

			expect(freeNames(analysis)).toEqual([]);

			const staticBlockScope = moduleScope.childScopes[0].childScopes[0];

			expect(staticBlockScope.childScopes).toHaveLength(1);

			const blockScope = staticBlockScope.childScopes[0];

			expect(blockScope.type).toBe("block");
			expect(varNames(staticBlockScope)).toEqual(["a"]);

			const a = staticBlockScope.variables[0];

			expect(a.references).toHaveLength(2);
			expect(a.references[0].from).toBe(staticBlockScope);
			expect(a.references[1].from).toBe(blockScope);

			expect(varNames(blockScope)).toEqual(["b"]);

			const b = blockScope.variables[0];

			expect(b.references).toHaveLength(2);
			expect(b.references[0].from).toBe(blockScope);
			expect(b.references[1].from).toBe(blockScope);

			expect(refNames(blockScope)).toEqual(["b", "a", "b"]);
			expect(refs(blockScope)[1].resolved).toBe(a);
		});

		it("class C { static { C.x; } }", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-class-c-static-c-x"
				)
			);
			const { moduleScope } = analysis;

			expect(refs(moduleScope)).toHaveLength(0);
			expect(freeNames(analysis)).toEqual([]);
			expect(varNames(moduleScope)).toEqual(["C"]);
			expect(moduleScope.variables[0].references).toHaveLength(0);

			const classScope = moduleScope.childScopes[0];

			expect(refs(classScope)).toHaveLength(0);
			expect(classScope.childScopes).toHaveLength(1);
			expect(varNames(classScope)).toEqual(["C"]);

			const staticBlockScope = classScope.childScopes[0];

			expect(staticBlockScope.type).toBe("class-static-block");
			expect(classScope.variables[0].references).toHaveLength(1);
			expect(classScope.variables[0].references[0].from).toBe(staticBlockScope);
			expect(refNames(staticBlockScope)).toEqual(["C"]);
			expect(refs(staticBlockScope)[0].resolved).toBe(classScope.variables[0]);
			expect(staticBlockScope.variables).toHaveLength(0);
		});

		it("let a; class C { static { lbl: { this.b = a } } }", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-let-a-class-c-static-lbl-this-b-a"
				)
			);
			const { moduleScope } = analysis;

			expect(refs(moduleScope)).toHaveLength(0);
			expect(freeNames(analysis)).toEqual([]);
			expect(moduleScope.getBinding("a")).toBe(moduleScope.variables[0]);

			const classScope = moduleScope.childScopes[0];

			expect(refs(classScope)).toHaveLength(0);

			const staticBlockScope = classScope.childScopes[0];

			expect(staticBlockScope.type).toBe("class-static-block");
			// neither the label nor the block it holds declares anything
			expect(staticBlockScope.childScopes).toHaveLength(0);
			expect(refNames(staticBlockScope)).toEqual(["a"]);
			expect(refs(staticBlockScope)[0].resolved).toBe(
				moduleScope.getBinding("a")
			);
		});

		it("class C { static { a; } }", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-class-c-static-a"
				)
			);
			const { moduleScope } = analysis;
			const staticBlockScope = moduleScope.childScopes[0].childScopes[0];

			expect(staticBlockScope.type).toBe("class-static-block");
			expect(refNames(staticBlockScope)).toEqual(["a"]);
			expect(refs(staticBlockScope)[0].resolved).toBeUndefined();
			expect(freeNames(analysis)).toEqual(["a"]);
			expect(analysis.unresolvedReferences[0].from).toBe(staticBlockScope);
		});

		it("let a; class C { static { let a; a; } static { a; let a; } }", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-let-a-class-c-static-let-a-a-static-a-let-a"
				)
			);

			expect(moduleScope.getBinding("a")).toBe(moduleScope.variables[0]);
			expect(
				/** @type {import("../../../lib/javascript/ScopeAnalyzer").Variable} */ (
					moduleScope.getBinding("a")
				).references
			).toHaveLength(0);

			const classScope = moduleScope.childScopes[0];

			expect(classScope.type).toBe("class");
			expect(refs(classScope)).toHaveLength(0);
			expect(scopeTypes(classScope.childScopes)).toEqual([
				"class-static-block",
				"class-static-block"
			]);
			expect(classScope.childScopes[0]).not.toBe(classScope.childScopes[1]);
			expect(classScope.childScopes[0].blockStart).not.toBe(
				classScope.childScopes[1].blockStart
			);
			expect(classScope.childScopes[0].upper).toBe(
				classScope.childScopes[1].upper
			);

			for (const staticBlockScope of classScope.childScopes) {
				expect(staticBlockScope.variables).toHaveLength(1);

				const variable = staticBlockScope.variables[0];

				expect(variable.scope).toBe(staticBlockScope);
				expect(variable.name).toBe("a");
				expect(variable.references).toHaveLength(1);

				const reference = variable.references[0];

				expect(reference.from).toBe(staticBlockScope);

				// the reference is inside this static block, not the other one
				expect(startOf(reference.identifier)).toBeGreaterThanOrEqual(
					staticBlockScope.blockStart
				);
				expect(startOf(reference.identifier)).toBeLessThan(
					staticBlockScope.blockStart + "static { let a; a; }".length
				);
			}
		});

		it("let a; class C { [a]; static { let a; } [a]; static { function a(){} } [a]; static { var a; } [a]; }", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-class-static-blocks-let-a-class-c-a-static-let-a-a-static"
				)
			);

			expect(moduleScope.getBinding("a")).toBe(moduleScope.variables[0]);

			const classScope = moduleScope.childScopes[0];

			expect(classScope.type).toBe("class");

			const a =
				/** @type {import("../../../lib/javascript/ScopeAnalyzer").Variable} */ (
					moduleScope.getBinding("a")
				);

			expect(a.references).toHaveLength(4);
			for (const reference of a.references) {
				expect(reference.from).toBe(classScope);
			}

			expect(scopeTypes(classScope.childScopes)).toEqual([
				"class-static-block",
				"class-static-block",
				"class-static-block"
			]);
			for (const staticBlockScope of classScope.childScopes) {
				expect(varNames(staticBlockScope)).toEqual(["a"]);
				expect(staticBlockScope.variables[0].references).toHaveLength(0);
			}
		});
	});

	// ported from tests/import-attributes.test.js
	describe("import attributes", () => {
		it('const type = "json"; import pkg from "./package.json" with { type: "json" };', () => {
			const { ast, globalScope, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-import-attributes-const-type-json-import-pkg-from-package-json"
				)
			);

			expect(globalScope.variables).toHaveLength(0);
			expect(globalScope.childScopes).toEqual([moduleScope]);
			expect(moduleScope.childScopes).toHaveLength(0);
			expect(varNames(moduleScope)).toEqual(["type", "pkg"]);

			const typeVariable = moduleScope.variables[0];

			expect(typeVariable.references).toHaveLength(1);
			expect(typeVariable.references[0].identifier.start).toBe(
				startOf(
					/** @type {VariableDeclaration} */ (ast.body[0]).declarations[0].id
				)
			);
		});

		it('const type = "json"; export * from "./package.json" with { type: "json" };', () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-import-attributes-const-type-json-export-from-package-json-with"
				)
			);

			expect(moduleScope.childScopes).toHaveLength(0);
			expect(varNames(moduleScope)).toEqual(["type"]);
			expect(moduleScope.variables[0].references).toHaveLength(1);
		});

		it('const type = "json"; export { default } from "./package.json" with { type: "json" };', () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-import-attributes-const-type-json-export-default-from-package"
				)
			);

			expect(moduleScope.childScopes).toHaveLength(0);
			expect(varNames(moduleScope)).toEqual(["type"]);
			expect(moduleScope.variables[0].references).toHaveLength(1);
		});

		it('const type = "json"; import("./package.json", { with: { type } });', () => {
			const { ast, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-import-attributes-const-type-json-import-package-json-with-type"
				)
			);

			expect(moduleScope.childScopes).toHaveLength(0);
			expect(varNames(moduleScope)).toEqual(["type"]);

			const typeVariable = moduleScope.variables[0];

			expect(typeVariable.references).toHaveLength(2);
			expect(typeVariable.references[0].identifier.start).toBe(
				startOf(
					/** @type {VariableDeclaration} */ (ast.body[0]).declarations[0].id
				)
			);
			expect(typeVariable.references[1].identifier.start).toBe(
				startOf(
					/** @type {ImportOptions} */ (
						/** @type {ExpressionStatement} */ (ast.body[1]).expression
					).options.properties[0].value.properties[0].value
				)
			);
		});
	});

	// ported from tests/using-scope.test.js
	describe("`using` and `await using` block scope", () => {
		it("`using` in block scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-using-and-await-using-block-scope-using-in-block-scope"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "block"]);
			expect(scopes[1].variables).toHaveLength(0);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["i"]);
			expect(refNames(scope)).toEqual(["i", "i"]);
			for (const reference of refs(scope)) {
				expect(reference.resolved).toBe(scope.variables[0]);
			}
		});

		it("`await using` in block scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-using-and-await-using-block-scope-await-using-in-block-scope"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"block"
			]);
			expect(varNames(scopes[1])).toEqual(["fn"]);
			expect(varNames(scopes[2])).toEqual(["arguments"]);

			const scope = scopes[3];

			expect(varNames(scope)).toEqual(["i"]);
			expect(refNames(scope)).toEqual(["i", "i"]);
		});
	});

	// ported from tests/references.test.js
	describe("references", () => {
		/** @type {[string, string][]} */
		const declarations = [
			[
				"let",
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-let-declaration-in-the-module-scope"
				)
			],
			[
				"const",
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-const-declaration-in-the-module"
				)
			],
			[
				"var",
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-var-declaration-in-the-module-scope"
				)
			]
		];

		for (const [kind, code] of declarations) {
			it(`the reference to a \`${kind}\` declaration in the module scope resolves`, () => {
				const { scopes, moduleScope } = analyze(code);

				expect(scopeTypes(scopes)).toEqual(["global", "module"]);
				expect(varNames(moduleScope)).toEqual(["a"]);
				expect(refs(moduleScope)).toHaveLength(1);

				const reference = refs(moduleScope)[0];

				expect(reference.from).toBe(moduleScope);
				expect(reference.identifier.name).toBe("a");
				expect(reference.resolved).toBe(moduleScope.variables[0]);
			});
		}

		/** @type {[string, string][]} */
		const inFunctions = [
			[
				"let",
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-let-declaration-inside-a-function"
				)
			],
			[
				"const",
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-const-declaration-inside-a-function"
				)
			],
			[
				"var",
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-var-declaration-inside-a-function"
				)
			]
		];

		for (const [kind, code] of inFunctions) {
			it(`the reference to a \`${kind}\` declaration inside a function resolves`, () => {
				const { scopes, moduleScope } = analyze(code);

				expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

				const scope = scopes[2];

				expect(varNames(scope)).toEqual(["arguments", "b"]);
				expect(refNames(scope)).toEqual(["b", "a"]);

				const reference = refs(scope)[1];

				expect(reference.from).toBe(scope);
				expect(reference.resolved).toBe(moduleScope.variables[0]);
			});
		}

		it("the reference in a default parameter resolves", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-in-a-default-parameter-resolves"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);

			const scope = scopes[2];

			expect(varNames(scope)).toEqual(["arguments", "b"]);
			expect(refNames(scope)).toEqual(["b", "a"]);
			expect(refs(scope)[1].resolved).toBe(moduleScope.variables[0]);
		});

		it("the reference to a `function` declaration resolves", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-function-declaration-resolves"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "function"]);
			expect(varNames(moduleScope)).toEqual(["a"]);
			expect(refNames(moduleScope)).toEqual(["a"]);
			expect(refs(moduleScope)[0].resolved).toBe(moduleScope.variables[0]);
		});

		it("the reference to a `function` declaration inside a function resolves", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-function-declaration-inside-a"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"function",
				"function"
			]);

			const scope = scopes[3];

			expect(varNames(scope)).toEqual(["arguments", "b"]);
			expect(refNames(scope)).toEqual(["b", "a"]);
			expect(refs(scope)[1].resolved).toBe(moduleScope.variables[0]);
		});

		it("the reference to a `class` declaration resolves", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-class-declaration-resolves"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "class"]);
			expect(varNames(moduleScope)).toEqual(["A", "b"]);
			expect(refNames(moduleScope)).toEqual(["b", "A"]);
			expect(refs(moduleScope)[1].resolved).toBe(moduleScope.variables[0]);
		});

		it("the reference to a `class` declaration inside a function resolves", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-class-declaration-inside-a-function"
				)
			);

			expect(scopeTypes(scopes)).toEqual([
				"global",
				"module",
				"class",
				"function"
			]);

			const scope = scopes[3];

			expect(varNames(scope)).toEqual(["arguments", "b"]);
			expect(refNames(scope)).toEqual(["b", "A"]);
			expect(refs(scope)[1].resolved).toBe(moduleScope.variables[0]);
		});

		/** @type {[string, string][]} */
		const inNestedFunctions = [
			[
				"let",
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-let-declaration-in-a-nested"
				)
			],
			[
				"var",
				fixture(
					"javascript",
					"scope-analyzer-references-the-reference-to-a-var-declaration-in-a-nested"
				)
			]
		];

		for (const [kind, code] of inNestedFunctions) {
			it(`the reference to a \`${kind}\` declaration in a nested function resolves`, () => {
				const { scopes } = analyze(code);

				expect(scopeTypes(scopes)).toEqual([
					"global",
					"module",
					"function",
					"function"
				]);

				const scope = scopes[3];

				expect(varNames(scope)).toEqual(["arguments", "b"]);
				expect(refNames(scope)).toEqual(["b", "a"]);
				expect(refs(scope)[1].resolved).toBe(scopes[2].variables[1]);
			});
		}

		for (const code of [
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-1-the-reference-should-be-resolved"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-a-1-the-reference-should-be-resolved"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-a-a-a-1-the-reference-should-be-resolved"
			)
		]) {
			it(`"${code}", the reference should be resolved.`, () => {
				const { scopes, moduleScope } = analyze(code);

				expect(scopeTypes(scopes)).toEqual(["global", "module"]);
				expect(varNames(moduleScope)).toEqual(["a"]);
				expect(refs(moduleScope)).toHaveLength(1);

				const reference = refs(moduleScope)[0];

				expect(reference.from).toBe(moduleScope);
				expect(reference.identifier.name).toBe("a");
				expect(reference.resolved).toBe(moduleScope.variables[0]);
			});
		}

		// every binding form that writes to `a`; all of them resolve
		for (const code of [
			fixture(
				"javascript",
				"scope-analyzer-references-the-reference-to-a-var-declaration-in-the-module-scope"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-the-reference-to-a-let-declaration-in-the-module-scope"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-the-reference-to-a-const-declaration-in-the-module"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-var-a-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-const-a-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-var-a-1-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-1-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-const-a-1-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-var-a-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-const-a-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-var-b-a-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-b-a-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-const-b-a-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-var-b-a-0-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-b-a-0-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-const-b-a-0-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-var-a-in-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-let-a-in-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-var-a-in-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-let-a-in-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-var-a-0-in-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-let-a-0-in-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-var-a-in-every-reference-resolves-to-a-3"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-let-a-in-every-reference-resolves-to-a-3"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-var-a-0-in-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-for-let-a-0-in-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-new-function-a-0-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-new-function-a-0-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-new-function-b-a-0-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-a-0-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-a-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-a-1-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-a-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-b-a-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-b-a-0-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-a-in-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-a-in-every-reference-resolves-to-a-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-a-0-in-every-reference-resolves-to-a"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-a-in-every-reference-resolves-to-a-3"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-a-0-in-every-reference-resolves-to-a-2"
			)
		]) {
			it(`"${code}", every reference resolves to \`a\``, () => {
				const { scopes } = analyze(code);
				const scope = scopes[scopes.length - 1];

				expect(varNames(scope)).toContain("a");
				expect(refs(scope).length).toBeGreaterThanOrEqual(1);
				for (const reference of refs(scope)) {
					expect(reference.identifier.name).toBe("a");
					expect(reference.resolved).toBeDefined();
					expect(/** @type {Variable} */ (reference.resolved).name).toBe("a");
				}
			});
		}

		// reads of `a`, wherever they sit, resolve back to the one binding
		for (const code of [
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-let-b-a-the-references-to-a-resolve-to-its"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-let-b-a-the-references-to-a-resolve-to-its-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-let-b-a-the-references-to-a-resolve-to-its-3"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-var-b-in-a-the-references-to-a-resolve-to"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-var-b-a-in-the-references-to-a-resolve-to"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-let-b-in-a-the-references-to-a-resolve-to"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-for-let-b-a-in-the-references-to-a-resolve-to"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-b-b-a-the-references-to-a-resolve-to-its-binding"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-b-b-a-the-references-to-a-resolve-to-its-binding-2"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-b-b-a-the-references-to-a-resolve-to-its-binding-3"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-b-for-b-in-a-the-references-to-a-resolve-to-its"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-b-for-b-a-in-the-references-to-a-resolve-to-its"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-a-foo-0-the-references-to-a-resolve-to-its"
			),
			fixture(
				"javascript",
				"scope-analyzer-references-let-a-b-b-a-foo-the-references-to-a-resolve-to-its"
			)
		]) {
			it(`"${code}", the references to \`a\` resolve to its binding`, () => {
				const { moduleScope } = analyze(code);
				const a = moduleScope.variables[0];

				expect(a.name).toBe("a");
				expect(a.references.length).toBeGreaterThanOrEqual(1);
				for (const reference of a.references) {
					expect(reference.identifier.name).toBe("a");
					expect(reference.resolved).toBe(a);
				}
			});
		}
	});

	// ported from tests/implicit-global-reference.test.js, whose assertions on
	// `scope.implicit` and per-scope `through` become assertions on the one
	// list of free references the analyser keeps
	describe("free references", () => {
		it("assignments in the module scope", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-free-references-assignments-in-the-module-scope"
				)
			);

			expect(varNames(analysis.moduleScope)).toEqual(["x"]);
			expect(analysis.moduleScope.variables[0].references).toHaveLength(2);
			expect(freeNames(analysis)).toEqual([]);
		});

		it("assignments in the module scope without definition", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-free-references-assignments-in-the-module-scope-without"
				)
			);

			expect(analysis.moduleScope.variables).toHaveLength(0);
			expect(freeNames(analysis)).toEqual(["x", "x"]);
		});

		it("assignment leaks", () => {
			const analysis = analyze(
				fixture("javascript", "scope-analyzer-free-references-assignment-leaks")
			);

			expect(analysis.scopes.map(varNames)).toEqual([
				[],
				["outer"],
				["arguments"]
			]);
			expect(freeNames(analysis)).toEqual(["x"]);
		});

		it("assignment doesn't leak", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-free-references-assignment-does-not-leak"
				)
			);

			expect(analysis.scopes.map(varNames)).toEqual([
				[],
				["outer"],
				["arguments", "inner", "x"],
				["arguments"]
			]);
			expect(freeNames(analysis)).toEqual([]);
		});

		it("for-in-statement leaks", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-free-references-for-in-statement-leaks"
				)
			);

			expect(analysis.scopes.map(varNames)).toEqual([
				[],
				["outer"],
				["arguments"]
			]);
			expect(freeNames(analysis)).toEqual(["x", "y"]);
		});

		it("for-in-statement doesn't leak", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-free-references-for-in-statement-does-not-leak"
				)
			);

			expect(analysis.scopes.map(varNames)).toEqual([
				[],
				["outer"],
				["arguments", "inner", "x"],
				["arguments"]
			]);
			expect(freeNames(analysis)).toEqual(["y"]);
		});
	});

	/**
	 * Wraps a node in parentheses, as a parser keeping them reports it: the one
	 * node type the walker has no case or key table entry for.
	 * @template {Located} N
	 * @param {N} node the node
	 * @returns {{ type: "ParenthesizedExpression", start: number, end: number, expression: N }} the parenthesized node
	 */
	const parenthesize = (node) => ({
		type: "ParenthesizedExpression",
		start: node.start,
		end: node.end,
		expression: node
	});

	/**
	 * @param {Program} ast a program whose first statement is an assignment
	 * @returns {AssignmentExpression} that assignment
	 */
	const assignmentOf = (ast) =>
		/** @type {AssignmentExpression} */ (
			/** @type {ExpressionStatement} */ (ast.body[0]).expression
		);

	// ported from tests/fallback.test.js, whose `fallback: "iteration"` option
	// is the analyser's only behaviour for a node type it does not know
	describe("unknown node types", () => {
		it("keeps walking a node type it does not know", () => {
			const ast = parse(
				fixture(
					"javascript",
					"scope-analyzer-unknown-node-types-keeps-walking-a-node-type-it-does-not-know"
				)
			);
			const declarator = /** @type {VariableDeclaration} */ (ast.body[0])
				.declarations[0];

			// @ts-expect-error a node type on purpose that the walker does not know
			declarator.init = parenthesize(
				/** @type {Expression & Located} */ (declarator.init)
			);

			const analysis = analyzeAst(ast);

			expect(varNames(analysis.moduleScope)).toEqual(["foo"]);
			expect(refNames(analysis.moduleScope)).toEqual(["foo", "bar", "baz"]);
			expect(freeNames(analysis)).toEqual(["bar", "baz"]);
		});

		it("resolves references found under an unknown node type", () => {
			const ast = parse(
				fixture(
					"javascript",
					"scope-analyzer-unknown-node-types-resolves-references-found-under-an-unknown"
				)
			);
			const statement = /** @type {ReturnStatement} */ (
				/** @type {FunctionDeclaration} */ (ast.body[1]).body.body[0]
			);

			// @ts-expect-error a node type on purpose that the walker does not know
			statement.argument = parenthesize(
				/** @type {Expression & Located} */ (statement.argument)
			);

			const analysis = analyzeAst(ast);
			const functionScope = analysis.scopes[2];

			expect(refNames(functionScope)).toEqual(["bar", "a"]);
			expect(refs(functionScope)[1].resolved).toBe(
				analysis.moduleScope.variables[0]
			);
			expect(freeNames(analysis)).toEqual(["bar"]);
		});
	});

	describe("what a binding collects by default", () => {
		/**
		 * @param {import("../../../lib/javascript/ScopeAnalyzer").Scope} scope a scope
		 * @returns {Record<string, number>} how many references each binding kept
		 */
		const collected = (scope) => {
			/** @type {Record<string, number>} */
			const result = {};
			for (const variable of scope.variables) {
				result[variable.name] = variable.references.length;
			}
			return result;
		};

		it("collects the references of a module-scope binding", () => {
			const { moduleScope } = analyzeScope(
				parse(
					fixture(
						"javascript",
						"scope-analyzer-what-a-binding-collects-by-default-collects-the-references-of-a"
					)
				)
			);

			expect(collected(moduleScope)).toEqual({ a: 3, f: 0 });
		});

		it("collects the references of a direct child of the module scope", () => {
			// the class name is bound twice, and `getAllReferences` reads the
			// inner binding through `moduleScope.childScopes`
			const { moduleScope } = analyzeScope(
				parse(
					fixture(
						"javascript",
						"scope-analyzer-what-a-binding-collects-by-default-collects-the-references-of-a-2"
					)
				)
			);
			const classScope = moduleScope.childScopes[0];

			expect(collected(moduleScope)).toEqual({ C: 1 });
			expect(collected(classScope)).toEqual({ C: 1 });
		});

		const nested = fixture(
			"javascript",
			"scope-analyzer-what-a-binding-collects-by-default-resolves-a-deeper-reference"
		);

		it("resolves a deeper reference without collecting it", () => {
			const analysis = analyzeScope(parse(nested));
			const inner = analysis.moduleScope.childScopes[0].childScopes[0];

			expect(collected(inner)).toEqual({ arguments: 0, b: 0 });
			expect(analysis.unresolvedReferences).toHaveLength(0);
		});

		it("collects every reference when asked to", () => {
			const analysis = analyzeScope(parse(nested), true);
			const inner = analysis.moduleScope.childScopes[0].childScopes[0];

			expect(collected(inner)).toEqual({ arguments: 0, b: 3 });
		});
	});

	describe("scopes a block only when it declares something", () => {
		it("gives a block with a lexical declaration a scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-scopes-a-block-only-when-it-declares-something-gives-a-block-with"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "block"]);
			expect(varNames(scopes[2])).toEqual(["a"]);
		});

		it("gives a block holding only `var` no scope of its own", () => {
			const { scopes, moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-scopes-a-block-only-when-it-declares-something-gives-a-block"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module"]);
			expect(varNames(moduleScope)).toEqual(["a"]);
			expect(refNames(moduleScope)).toEqual(["a"]);
		});

		it("gives a switch with a lexical declaration a scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-scopes-a-block-only-when-it-declares-something-gives-a-switch"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module", "switch"]);
			expect(varNames(scopes[2])).toEqual(["a"]);
		});

		it("gives a switch that declares nothing no scope", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-scopes-a-block-only-when-it-declares-something-gives-a-switch-2"
				)
			);

			expect(scopeTypes(scopes)).toEqual(["global", "module"]);
		});

		it("scopes a block whose statement type it does not list", () => {
			const { scopes } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-scopes-a-block-only-when-it-declares-something-scopes-a-block-2"
				)
			);

			// a statement it does not list as declaring nothing might declare, so
			// the block keeps a scope
			expect(scopeTypes(scopes)).toEqual(["global", "module", "block"]);
		});
	});

	describe("indexing a scope that outgrows a scan", () => {
		// the threshold is 8, so ten names cross it and an eleventh lands in
		// the index the tenth built
		const names = Array.from({ length: 11 }, (_, i) => `n${i}`);

		it("finds every binding once the scope has an index", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-indexing-a-scope-that-outgrows-a-scan-finds-every-binding"
				)
			);

			expect(varNames(moduleScope)).toEqual(names);
			for (const [i, name] of names.entries()) {
				expect(moduleScope.getBinding(name)).toBe(moduleScope.variables[i]);
			}
			expect(moduleScope.getBinding("missing")).toBeUndefined();
			expect(
				freeNames(
					analyze(
						fixture(
							"javascript",
							"scope-analyzer-indexing-a-scope-that-outgrows-a-scan-finds-every-free-name"
						)
					)
				)
			).toEqual(names);
		});

		it("resolves a reference through the index", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-indexing-a-scope-that-outgrows-a-scan-resolves-a-reference-through-the-index"
				)
			);
			const last =
				/** @type {import("../../../lib/javascript/ScopeAnalyzer").Variable} */ (
					moduleScope.getBinding("n10")
				);

			expect(last.references).toHaveLength(1);
			expect(last.references[0].identifier.name).toBe("n10");
		});
	});

	describe("a binding declared more than once", () => {
		it("keeps every declaring identifier", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-a-binding-declared-more-than-once-keeps-every-declaring"
				)
			);
			const a = moduleScope.variables[0];

			expect(varNames(moduleScope)).toEqual(["a"]);
			expect(a.identifiers).toHaveLength(2);
			expect(startOf(a.identifiers[0])).not.toBe(startOf(a.identifiers[1]));
			expect(a.references).toHaveLength(1);
		});

		it("keeps a parameter and the `var` of the same name together", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-a-binding-declared-more-than-once-keeps-a-parameter-and-the-var"
				)
			);
			const functionScope = moduleScope.childScopes[0];
			const a =
				/** @type {import("../../../lib/javascript/ScopeAnalyzer").Variable} */ (
					functionScope.getBinding("a")
				);

			expect(varNames(functionScope)).toEqual(["arguments", "a"]);
			expect(a.identifiers).toHaveLength(2);
		});
	});

	describe("branches of a conditional", () => {
		it("visits the alternate of an if statement", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-branches-of-a-conditional-visits-the-alternate-of-an-if-statement"
				)
			);

			expect(freeNames(analysis)).toEqual(["a", "b", "c"]);
		});

		it("visits every arm of a ternary", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"webpack-parser-owned-operator-scanner-should-scan-conditional-and-before-a-digit-3"
				)
			);

			expect(freeNames(analysis)).toEqual(["a", "b", "c"]);
		});

		it("handles an if statement with no alternate", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-branches-of-a-conditional-handles-an-if-statement-with-no"
				)
			);

			expect(freeNames(analysis)).toEqual(["a", "b"]);
		});
	});

	describe("assignment targets a parser may report as expressions", () => {
		// acorn emits a pattern for every destructuring target, so these arms
		// need the tree a parser reporting expressions would hand over
		it("binds through an array reported as an expression", () => {
			const ast = parse(
				fixture(
					"javascript",
					"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-binds"
				)
			);
			const outer = /** @type {ArrayPattern} */ (assignmentOf(ast).left);

			// @ts-expect-error an expression on purpose, as a parser may report the pattern
			outer.elements[0].type = "ArrayExpression";

			const analysis = analyzeAst(ast);

			expect(freeNames(analysis)).toEqual(["a", "b"]);
		});

		it("binds through an object reported as an expression", () => {
			const ast = parse(
				fixture(
					"javascript",
					"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-binds-2"
				)
			);
			const outer = /** @type {ArrayPattern} */ (assignmentOf(ast).left);

			// @ts-expect-error an expression on purpose, as a parser may report the pattern
			outer.elements[0].type = "ObjectExpression";

			const analysis = analyzeAst(ast);

			expect(freeNames(analysis)).toEqual(["a", "b"]);
		});

		it("binds through a default reported as an assignment", () => {
			const ast = parse(
				fixture(
					"javascript",
					"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-binds-3"
				)
			);
			const outer = /** @type {ArrayPattern} */ (assignmentOf(ast).left);
			const element = /** @type {AssignmentPattern} */ (outer.elements[0]);

			// @ts-expect-error an expression on purpose, as a parser may report the pattern
			element.type = "AssignmentExpression";
			// @ts-expect-error an expression's field on purpose, as a parser may report the pattern
			element.operator = "=";

			const analysis = analyzeAst(ast);

			// this arm counts the default and the write, so `a` is read twice
			expect(freeNames(analysis)).toEqual(["a", "a", "b"]);
		});

		it("visits a pattern element whose type it does not know", () => {
			const ast = parse(
				fixture(
					"javascript",
					"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-visits-a"
				)
			);
			const outer = /** @type {ArrayPattern} */ (assignmentOf(ast).left);

			// @ts-expect-error a node type on purpose that the walker does not know
			outer.elements[0] = parenthesize(
				/** @type {Pattern & Located} */ (outer.elements[0])
			);

			const analysis = analyzeAst(ast);

			// the unknown element is handed back as a right-hand node and walked
			expect(freeNames(analysis)).toEqual(["a", "b"]);
		});
	});

	describe("reading and writing the same binding", () => {
		it("records one reference for a compound assignment", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-reading-and-writing-the-same-binding-records-one-reference-for-a"
				)
			);
			const x = moduleScope.variables[0];

			expect(x.references).toHaveLength(2);
			expect(refNames(moduleScope)).toEqual(["x", "x"]);
		});

		it("records one reference for an update expression", () => {
			const { moduleScope } = analyze(
				fixture(
					"javascript",
					"scope-analyzer-reading-and-writing-the-same-binding-records-one-reference-for-an"
				)
			);
			const x = moduleScope.variables[0];

			expect(x.references).toHaveLength(2);
		});

		it("walks a compound assignment to a member expression", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-reading-and-writing-the-same-binding-walks-a-compound-assignment"
				)
			);

			expect(freeNames(analysis)).toEqual(["a", "c"]);
		});

		it("walks an update expression on a member expression", () => {
			const analysis = analyze(
				fixture(
					"javascript",
					"scope-analyzer-reading-and-writing-the-same-binding-walks-an-update-expression"
				)
			);

			expect(freeNames(analysis)).toEqual(["a"]);
		});

		it("walks a compound assignment reported against a pattern", () => {
			const ast = parse(
				fixture(
					"javascript",
					"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-visits-a"
				)
			);
			const assignment = assignmentOf(ast);

			// no parser emits this, but the walker must not drop the target
			assignment.operator = "+=";

			const analysis = analyzeAst(ast);

			expect(freeNames(analysis)).toEqual(["a", "b"]);
		});
	});

	describe("shorthand properties", () => {
		/**
		 * @param {string} code source code
		 * @returns {string[]} the identifier each recorded offset starts
		 */
		const shorthandNames = (code) =>
			[...analyze(code).shorthandIdentifierStarts]
				.sort((a, b) => a - b)
				.map(
					(start) =>
						/** @type {RegExpExecArray} */ (/\w+/.exec(code.slice(start)))[0]
				);

		it("records the identifier of a shorthand in an object expression", () => {
			expect(
				shorthandNames(
					fixture(
						"javascript",
						"scope-analyzer-shorthand-properties-records-the-identifier-of-a-shorthand-in-an"
					)
				)
			).toEqual(["a"]);
		});

		it("records the identifier of a shorthand in a pattern", () => {
			expect(
				shorthandNames(
					fixture(
						"javascript",
						"scope-analyzer-shorthand-properties-records-the-identifier-of-a-shorthand-in-a"
					)
				)
			).toEqual(["a"]);
		});

		it("records the bound identifier of a shorthand with a default", () => {
			expect(
				shorthandNames(
					fixture(
						"javascript",
						"scope-analyzer-shorthand-properties-records-the-bound-identifier-of-a-shorthand"
					)
				)
			).toEqual(["a"]);
		});

		it("records nothing for a method or a getter", () => {
			expect(
				shorthandNames(
					fixture(
						"javascript",
						"scope-analyzer-shorthand-properties-records-nothing-for-a-method-or-a-getter"
					)
				)
			).toEqual([]);
		});
	});
});

/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

("use strict");

// Holds lib/javascript/ScopeAnalyzer.js to eslint-scope, the analyser it
// replaced, over one shared AST. Skips where the reference cannot run.

const fs = require("fs");
const path = require("path");
const supportsEslintScope = require("../../helpers/supportsEslintScope");

/** @import { AnalyzeOptions, GlobalScope } from "eslint-scope" */

/**
 * Only ever read for its offset, and narrow because eslint-scope types an
 * identifier as `Identifier | JSXIdentifier`, which is no estree `Node`, and
 * webpack's analyser records an occurrence rather than a node.
 * @typedef {{ type: string } | { start: number }} AnyNode
 */

/**
 * The surface shared by the classes each analyser builds.
 * @typedef {object} AnyScope
 * @property {string} type what opened the scope
 * @property {{ type: string }=} block the node that opened it, as eslint-scope names it
 * @property {string=} blockType its type, as webpack's analyser names it
 * @property {number=} blockStart where it starts, as webpack's analyser names it
 * @property {AnyScope[]} childScopes the scopes nested in it
 * @property {AnyVariable[]} variables the bindings it declares
 */

/**
 * @typedef {object} AnyVariable
 * @property {string} name the declared name
 * @property {AnyNode[]} identifiers declaring occurrences
 * @property {AnyReference[]} references occurrences that resolved here
 * @property {AnyScope} scope the declaring scope
 */

/**
 * @typedef {object} AnyReference
 * @property {AnyNode} identifier the identifier node
 * @property {AnyVariable | null | undefined} resolved the binding it resolved to, absent when free
 */

/**
 * What webpack passed eslint-scope before the replacement: under eslint's own
 * defaults a `with` body (`optimistic`) and a direct `eval` (`ignoreEval`)
 * resolve nothing. `fallback` covers syntax the visitor keys have not reached.
 * @type {AnalyzeOptions}
 */
const REFERENCE_OPTIONS = {
	ecmaVersion: 6,
	sourceType: "module",
	optimistic: true,
	ignoreEval: true,
	impliedStrict: true,
	fallback: "iteration"
};

/**
 * Names the node that opened a scope. eslint-scope keeps it, webpack's analyser
 * keeps only its type and offset so the ast it came from can be released.
 * @param {AnyScope} scope a scope
 * @returns {string} a key equal for the same scope in both analyses
 */
const blockOf = (scope) =>
	scope.block === undefined
		? `${scope.blockType}@${scope.blockStart}`
		: `${scope.block.type}@${startOf(scope.block)}`;

/**
 * Identifies a binding by where it was declared — one shared AST, so an offset
 * names the same node on either side.
 * @param {AnyVariable} variable a binding
 * @returns {string} a key equal for the same binding in both analyses
 */
const bindingKey = (variable) =>
	`${variable.scope.type}@${blockOf(variable.scope)}:${variable.name}`;

/**
 * Such a scope changes no resolution, and the built-in analyser skips opening
 * one where eslint-scope always does — so both trees are pruned of them.
 * @param {AnyScope} scope a scope
 * @returns {boolean} true when it can be dropped without changing resolution
 */
const bindsNothing = (scope) =>
	(scope.type === "block" || scope.type === "switch") &&
	scope.variables.length === 0;

/**
 * @typedef {object} NormalizedScope
 * @property {string} type what opened the scope
 * @property {string} block the node that opened it, as `blockOf` names it
 * @property {{ name: string, identifiers: number[], references: number[] }[]} variables its bindings, each with where it is declared and read
 * @property {NormalizedScope[]} children the scopes nested in it, those binding nothing pruned
 */

/**
 * @typedef {object} NormalizedAnalysis
 * @property {NormalizedScope} tree the scope tree
 * @property {Record<number, string[]>} resolutions what each identifier read resolved to
 */

/**
 * @param {AnyScope} scope scope to normalize
 * @returns {NormalizedScope} a plain, comparable view of it
 */
const normalizeScope = (scope) => {
	/** @type {NormalizedScope[]} */
	const children = [];
	for (const child of scope.childScopes) {
		const normalized = normalizeScope(child);
		if (bindsNothing(child)) children.push(...normalized.children);
		else children.push(normalized);
	}
	return {
		type: scope.type,
		block: blockOf(scope),
		variables: scope.variables.map((variable) => ({
			name: variable.name,
			// `arguments` is implicit, so it declares no identifier
			identifiers: variable.identifiers.map(startOf).sort((a, b) => a - b),
			// the two walk a pattern in a different order, so compare as a set
			references: variable.references
				.map((reference) => startOf(reference.identifier))
				.sort((a, b) => a - b)
		})),
		children
	};
};

/**
 * What webpack acts on, and insensitive to tree shape and walk order.
 * @param {AnyScope} root the outermost scope
 * @param {AnyReference[]} free the references that resolved to no binding
 * @returns {Record<number, string[]>} offset of each identifier read, to what it resolved to
 */
const resolutions = (root, free) => {
	/** @type {Map<number, string[]>} */
	const map = new Map();
	/**
	 * @param {AnyReference} reference reference to record
	 * @returns {void}
	 */
	const add = (reference) => {
		const offset = startOf(reference.identifier);
		// a name in a nested default is read once per enclosing default, so the
		// same identifier can be recorded more than once
		const value = reference.resolved ? bindingKey(reference.resolved) : "free";
		const seen = map.get(offset);
		if (seen === undefined) map.set(offset, [value]);
		else seen.push(value);
	};
	/**
	 * @param {AnyScope} scope scope to walk
	 * @returns {void}
	 */
	const walk = (scope) => {
		for (const variable of scope.variables) {
			for (const reference of variable.references) add(reference);
		}
		for (const child of scope.childScopes) walk(child);
	};
	walk(root);
	for (const reference of free) add(reference);

	/** @type {Record<number, string[]>} */
	const out = {};
	for (const [offset, values] of [...map].sort((a, b) => a[0] - b[0])) {
		out[offset] = values.sort();
	}
	return out;
};

/**
 * @param {string} code source code
 * @param {"module" | "script"} sourceType how to parse it
 * @returns {{ ours: NormalizedAnalysis, theirs: NormalizedAnalysis }} the two analyses, normalized
 */
const analyzeBoth = (code, sourceType) => {
	// lazy: on a node the suite skips, loading the reference is what throws
	const eslintScope = require("eslint-scope");

	const program = /** @type {number} */ (
		parseTree(code, 0, { sourceType, scopes: true })
	);
	// records references everywhere, as the reference does
	const ours = analyzeTree(program, true);
	// eslint-scope reads `range` to tell a function's parameter list from its
	// body, which the tree's ESTree objects carry
	const ast = /** @type {Program} */ (toEstreeObject(program));
	const theirs = /** @type {GlobalScope} */ (
		eslintScope.analyze(ast, REFERENCE_OPTIONS).globalScope
	);

	return {
		ours: {
			tree: normalizeScope(/** @type {AnyScope} */ (ours.globalScope)),
			resolutions: resolutions(
				/** @type {AnyScope} */ (ours.globalScope),
				ours.unresolvedReferences
			)
		},
		theirs: {
			tree: normalizeScope(/** @type {AnyScope} */ (theirs)),
			resolutions: resolutions(/** @type {AnyScope} */ (theirs), theirs.through)
		}
	};
};

/**
 * @param {string} code source code
 * @param {"module" | "script"=} sourceType how to parse it
 * @returns {void}
 */
const expectAgreement = (code, sourceType = "module") => {
	const { ours, theirs } = analyzeBoth(code, sourceType);

	expect(ours.tree).toEqual(theirs.tree);
	expect(ours.resolutions).toEqual(theirs.resolutions);

	// a tree parsed without `scopes` is logged by a walk, which must agree
	const walked = analyzeTree(
		/** @type {number} */ (parseTree(code, 0, { sourceType })),
		true
	);

	expect(normalizeScope(/** @type {AnyScope} */ (walked.globalScope))).toEqual(
		ours.tree
	);
	expect(
		resolutions(
			/** @type {AnyScope} */ (walked.globalScope),
			walked.unresolvedReferences
		)
	).toEqual(ours.resolutions);
};

/**
 * Source code, or source code plus how to parse it — script-only syntax is
 * still analysed as a module by both sides.
 * @typedef {string | [string, "module" | "script"]} Case
 */

/** @type {Record<string, Record<string, Case>>} */
const CASES = {
	"scope kinds": {
		"a module body": fixture("javascript", "scope-scope-kinds-a-module-body"),
		"a block that declares something": fixture(
			"javascript",
			"scope-scope-kinds-a-block-that-declares-something"
		),
		"a block that declares nothing": fixture(
			"javascript",
			"scope-scope-kinds-a-block-that-declares-nothing"
		),
		"nested blocks shadowing one name": fixture(
			"javascript",
			"scope-scope-kinds-nested-blocks-shadowing-one-name"
		),
		"a switch with a lexical declaration in a case": fixture(
			"javascript",
			"scope-scope-kinds-a-switch-with-a-lexical-declaration-in-a-case"
		),
		"a catch clause": fixture("javascript", "scope-scope-kinds-a-catch-clause"),
		"a catch clause without a parameter": fixture(
			"javascript",
			"scope-scope-kinds-a-catch-clause-without-a-parameter"
		),
		"a catch clause taking a pattern": fixture(
			"javascript",
			"scope-scope-kinds-a-catch-clause-taking-a-pattern"
		),
		"a lexical for loop head": fixture(
			"javascript",
			"scope-scope-kinds-a-lexical-for-loop-head"
		),
		"a var for loop head": fixture(
			"javascript",
			"scope-scope-kinds-a-var-for-loop-head"
		),
		"a while and a do-while body": fixture(
			"javascript",
			"scope-scope-kinds-a-while-and-a-do-while-body"
		),
		"a with body": [
			fixture(
				"javascript",
				"scope-analyzer-matches-eslint-scope-scope-kinds-a-with-body"
			),
			"script"
		],
		"a named function expression": fixture(
			"javascript",
			"scope-scope-kinds-a-named-function-expression"
		),
		"a named function expression shadowing its own name": fixture(
			"javascript",
			"scope-scope-kinds-a-named-function-expression-shadowing-its-own-name"
		),
		"a class field initializer": fixture(
			"javascript",
			"scope-scope-kinds-a-class-field-initializer"
		),
		"a class field without an initializer": fixture(
			"javascript",
			"scope-scope-kinds-a-class-field-without-an-initializer"
		),
		"a class static block": fixture(
			"javascript",
			"scope-scope-kinds-a-class-static-block"
		),
		"a class static block reading a private method": fixture(
			"javascript",
			"scope-scope-kinds-a-class-static-block-reading-a-private-method"
		),
		"an arrow function body": fixture(
			"javascript",
			"scope-scope-kinds-an-arrow-function-body"
		),
		"a labeled block": fixture(
			"javascript",
			"scope-scope-kinds-a-labeled-block"
		)
	},

	"bindings and hoisting": {
		"a var hoists out of a block that binds something": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-var-hoists-out-of-a-block-that-binds-something"
		),
		"a var hoists out of an if branch": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-var-hoists-out-of-an-if-branch"
		),
		"a var hoists out of a switch case": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-var-hoists-out-of-a-switch-case"
		),
		"a var hoists out of try and catch": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-var-hoists-out-of-try-and-catch"
		),
		"a var hoists out of a for-of body": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-var-hoists-out-of-a-for-of-body"
		),
		"a var hoists out of both branches of an if": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-var-hoists-out-of-both-branches-of-an-if"
		),
		"a class declaration in a block": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-class-declaration-in-a-block"
		),
		"a function declaration is block scoped": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-function-declaration-is-block-scoped"
		),
		"a function declaration in a sloppy-mode if": [
			fixture(
				"javascript",
				"parser-parses-like-acorn-for-every-program-as-script-latest-57"
			),
			"script"
		],
		"a var redeclared in a nested block": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-var-redeclared-in-a-nested-block"
		),
		"a var and a function declaration under one name": [
			fixture(
				"javascript",
				"scope-analyzer-matches-eslint-scope-bindings-and-hoisting-a-var-and-a-function"
			),
			"script"
		],
		"a function declaration hoisted over a var in its body": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-function-declaration-hoisted-over-a-var-in-its"
		),
		"a let read before its declaration": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-let-read-before-its-declaration"
		),
		"a let initialized from its own name": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-let-initialized-from-its-own-name"
		),
		"an implicit arguments binding": fixture(
			"javascript",
			"scope-bindings-and-hoisting-an-implicit-arguments-binding"
		),
		"an arguments binding read from a nested arrow": fixture(
			"javascript",
			"scope-bindings-and-hoisting-an-arguments-binding-read-from-a-nested-arrow"
		),
		"a nested var and let of the same name": fixture(
			"javascript",
			"scope-bindings-and-hoisting-a-nested-var-and-let-of-the-same-name"
		)
	},

	"parameters and defaults": {
		"a default reading an outer binding": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-reading-an-outer-binding"
		),
		"a default reading a later parameter": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-reading-a-later-parameter"
		),
		"a default that the body shadows": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-that-the-body-shadows"
		),
		"a default whose nested function the body shadows": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-whose-nested-function-the-body-shadows"
		),
		"a parameter the body redeclares with var": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-parameter-the-body-redeclares-with-var"
		),
		"a default reading a parameter declared after it": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-reading-a-parameter-declared-after-it"
		),
		"a default reading a function the body declares": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-reading-a-function-the-body-declares"
		),
		"a default in an arrow that the body shadows": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-in-an-arrow-that-the-body-shadows"
		),
		"a default closing over an earlier parameter": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-closing-over-an-earlier-parameter"
		),
		"a default in a method that the body shadows": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-in-a-method-that-the-body-shadows"
		),
		"a default in a nested function reading the outer body": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-default-in-a-nested-function-reading-the-outer"
		),
		"a destructured parameter with defaults and a rest element": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-destructured-parameter-with-defaults-and-a-rest"
		),
		"a destructured parameter defaulting to an object": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-destructured-parameter-defaulting-to-an-object"
		),
		"a deeply nested destructured parameter": fixture(
			"javascript",
			"scope-parameters-and-defaults-a-deeply-nested-destructured-parameter"
		),
		"an arrow with several parameters": fixture(
			"javascript",
			"scope-parameters-and-defaults-an-arrow-with-several-parameters"
		)
	},

	"destructuring patterns": {
		"an array pattern in var": fixture(
			"javascript",
			"scope-destructuring-patterns-an-array-pattern-in-var"
		),
		"a rest element in var": fixture(
			"javascript",
			"scope-destructuring-patterns-a-rest-element-in-var"
		),
		"a nested rest element in var": fixture(
			"javascript",
			"scope-destructuring-patterns-a-nested-rest-element-in-var"
		),
		"an object pattern in var": fixture(
			"javascript",
			"scope-destructuring-patterns-an-object-pattern-in-var"
		),
		"a complex pattern in var": fixture(
			"javascript",
			"scope-destructuring-patterns-a-complex-pattern-in-var"
		),
		"a default in an array pattern in var": fixture(
			"javascript",
			"scope-destructuring-patterns-a-default-in-an-array-pattern-in-var"
		),
		"a default reading a free name in var": fixture(
			"javascript",
			"scope-destructuring-patterns-a-default-reading-a-free-name-in-var"
		),
		"nested defaults in var": fixture(
			"javascript",
			"scope-destructuring-patterns-nested-defaults-in-var"
		),
		"a nested object pattern with defaults": fixture(
			"javascript",
			"scope-destructuring-patterns-a-nested-object-pattern-with-defaults"
		),
		"a computed key in an object pattern": fixture(
			"javascript",
			"scope-destructuring-patterns-a-computed-key-in-an-object-pattern"
		),
		"an array pattern in an assignment": fixture(
			"javascript",
			"scope-destructuring-patterns-an-array-pattern-in-an-assignment"
		),
		"a member expression in a destructuring assignment": fixture(
			"javascript",
			"scope-destructuring-patterns-a-member-expression-in-a-destructuring-assignment"
		),
		"an object pattern in an assignment": fixture(
			"javascript",
			"scope-destructuring-patterns-an-object-pattern-in-an-assignment"
		),
		"a rest element in an assignment": fixture(
			"javascript",
			"scope-destructuring-patterns-a-rest-element-in-an-assignment"
		),
		"a rest element onto a member expression": fixture(
			"javascript",
			"scope-destructuring-patterns-a-rest-element-onto-a-member-expression"
		),
		"a hole and a rest element in an assignment": fixture(
			"javascript",
			"scope-destructuring-patterns-a-hole-and-a-rest-element-in-an-assignment"
		),
		"a rest property in an assignment": fixture(
			"javascript",
			"scope-destructuring-patterns-a-rest-property-in-an-assignment"
		),
		"a shorthand default in an assignment": fixture(
			"javascript",
			"scope-destructuring-patterns-a-shorthand-default-in-an-assignment"
		),
		"a literal computed key in an assignment": fixture(
			"javascript",
			"scope-destructuring-patterns-a-literal-computed-key-in-an-assignment"
		),
		"a pattern in a var for-in head": fixture(
			"javascript",
			"scope-destructuring-patterns-a-pattern-in-a-var-for-in-head"
		),
		"a pattern in a let for-of head": fixture(
			"javascript",
			"scope-destructuring-patterns-a-pattern-in-a-let-for-of-head"
		),
		"a pattern with defaults in a var for-in head": fixture(
			"javascript",
			"scope-destructuring-patterns-a-pattern-with-defaults-in-a-var-for-in-head"
		),
		"a pattern with nested defaults in a let for-in head": fixture(
			"javascript",
			"scope-destructuring-patterns-a-pattern-with-nested-defaults-in-a-let-for-in-head"
		),
		"a pattern declared apart from the for-in head": fixture(
			"javascript",
			"scope-destructuring-patterns-a-pattern-declared-apart-from-the-for-in-head"
		),
		"a member expression in a for-of head": fixture(
			"javascript",
			"scope-destructuring-patterns-a-member-expression-in-a-for-of-head"
		),
		"a bare identifier in a for-of head": fixture(
			"javascript",
			"scope-destructuring-patterns-a-bare-identifier-in-a-for-of-head"
		),
		"a rest property and a rest element in declarations": fixture(
			"javascript",
			"scope-destructuring-patterns-a-rest-property-and-a-rest-element-in-declarations"
		)
	},

	classes: {
		"a class declaration and its heritage": fixture(
			"javascript",
			"scope-classes-a-class-declaration-and-its-heritage"
		),
		"a named class expression": fixture(
			"javascript",
			"scope-classes-a-named-class-expression"
		),
		"an anonymous class expression": fixture(
			"javascript",
			"scope-classes-an-anonymous-class-expression"
		),
		"a computed method key reading an outer binding": fixture(
			"javascript",
			"scope-classes-a-computed-method-key-reading-an-outer-binding"
		),
		"a class expression whose heritage names itself": fixture(
			"javascript",
			"scope-classes-a-class-expression-whose-heritage-names-itself"
		),
		"a class expression assigning its own name in its heritage": fixture(
			"javascript",
			"scope-classes-a-class-expression-assigning-its-own-name-in-its-heritage"
		),
		"a class declaration assigning its own name in its heritage": fixture(
			"javascript",
			"scope-classes-a-class-declaration-assigning-its-own-name-in-its-heritage"
		),
		"a function expression in a class heritage": fixture(
			"javascript",
			"scope-classes-a-function-expression-in-a-class-heritage"
		),
		"a class in a class heritage": fixture(
			"javascript",
			"scope-classes-a-class-in-a-class-heritage"
		),
		"a computed field and a computed static method": fixture(
			"javascript",
			"scope-classes-a-computed-field-and-a-computed-static-method"
		),
		"a private field read from a method": fixture(
			"javascript",
			"scope-classes-a-private-field-read-from-a-method"
		),
		"an accessor pair with computed keys": fixture(
			"javascript",
			"scope-classes-an-accessor-pair-with-computed-keys"
		)
	},

	"imports and exports": {
		"every import form": fixture(
			"javascript",
			"scope-imports-and-exports-every-import-form"
		),
		"an import with attributes": fixture(
			"javascript",
			"scope-imports-and-exports-an-import-with-attributes"
		),
		"a dynamic import with attributes": fixture(
			"javascript",
			"scope-imports-and-exports-a-dynamic-import-with-attributes"
		),
		"a dynamic import in an expression": fixture(
			"javascript",
			"scope-imports-and-exports-a-dynamic-import-in-an-expression"
		),
		"an exported var declaration": fixture(
			"javascript",
			"scope-imports-and-exports-an-exported-var-declaration"
		),
		"a default exported function declaration": fixture(
			"javascript",
			"scope-imports-and-exports-a-default-exported-function-declaration"
		),
		"a default exported anonymous function": fixture(
			"javascript",
			"scope-imports-and-exports-a-default-exported-anonymous-function"
		),
		"a default exported anonymous class": fixture(
			"javascript",
			"scope-imports-and-exports-a-default-exported-anonymous-class"
		),
		"a default exported expression": fixture(
			"javascript",
			"scope-imports-and-exports-a-default-exported-expression"
		),
		"an export specifier list": fixture(
			"javascript",
			"scope-imports-and-exports-an-export-specifier-list"
		),
		"a renaming export specifier": fixture(
			"javascript",
			"scope-imports-and-exports-a-renaming-export-specifier"
		),
		"a string export name": fixture(
			"javascript",
			"scope-imports-and-exports-a-string-export-name"
		),
		"a re-export from another source": fixture(
			"javascript",
			"scope-imports-and-exports-a-re-export-from-another-source"
		),
		"a star re-export": fixture(
			"javascript",
			"scope-imports-and-exports-a-star-re-export"
		),
		"a namespace re-export": fixture(
			"javascript",
			"scope-imports-and-exports-a-namespace-re-export"
		),
		"every exported declaration form": fixture(
			"javascript",
			"scope-imports-and-exports-every-exported-declaration-form"
		)
	},

	"references and expressions": {
		"a compound assignment and an update expression": fixture(
			"javascript",
			"scope-references-and-expressions-a-compound-assignment-and-an-update-expression"
		),
		"a compound assignment onto a member expression": fixture(
			"javascript",
			"scope-references-and-expressions-a-compound-assignment-onto-a-member-expression"
		),
		"a logical assignment": fixture(
			"javascript",
			"scope-references-and-expressions-a-logical-assignment"
		),
		"a computed and a non-computed member read": fixture(
			"javascript",
			"scope-references-and-expressions-a-computed-and-a-non-computed-member-read"
		),
		"an optional chain": fixture(
			"javascript",
			"scope-references-and-expressions-an-optional-chain"
		),
		"a unary and a sequence expression": fixture(
			"javascript",
			"scope-references-and-expressions-a-unary-and-a-sequence-expression"
		),
		"an object literal with every property form": fixture(
			"javascript",
			"scope-references-and-expressions-an-object-literal-with-every-property-form"
		),
		"an array literal with a hole and a spread": fixture(
			"javascript",
			"scope-references-and-expressions-an-array-literal-with-a-hole-and-a-spread"
		),
		// eslint-disable-next-line no-template-curly-in-string -- the fixture is a template
		"a template literal and a tagged template": fixture(
			"javascript",
			"scope-references-and-expressions-a-template-literal-and-a-tagged-template"
		),
		"a label on a loop and its break": fixture(
			"javascript",
			"scope-references-and-expressions-a-label-on-a-loop-and-its-break"
		),
		"nested labels": fixture(
			"javascript",
			"scope-references-and-expressions-nested-labels"
		),
		"a labeled statement whose body reads a binding": fixture(
			"javascript",
			"scope-references-and-expressions-a-labeled-statement-whose-body-reads-a-binding"
		),
		"a direct eval call": fixture(
			"javascript",
			"scope-references-and-expressions-a-direct-eval-call"
		),
		"new.target and import.meta": fixture(
			"javascript",
			"scope-references-and-expressions-new-target-and-import-meta"
		),
		"a generator and a delegating yield": fixture(
			"javascript",
			"scope-references-and-expressions-a-generator-and-a-delegating-yield"
		),
		"a for-await loop": fixture(
			"javascript",
			"scope-references-and-expressions-a-for-await-loop"
		),
		"an async generator method": fixture(
			"javascript",
			"scope-references-and-expressions-an-async-generator-method"
		),
		"nested arrows capturing this": fixture(
			"javascript",
			"scope-references-and-expressions-nested-arrows-capturing-this"
		),
		"a using declaration": fixture(
			"javascript",
			"scope-references-and-expressions-a-using-declaration"
		),
		"an await using declaration": fixture(
			"javascript",
			"scope-references-and-expressions-an-await-using-declaration"
		),
		"literals that bind nothing": fixture(
			"javascript",
			"scope-references-and-expressions-literals-that-bind-nothing"
		),
		"a throw statement": fixture(
			"javascript",
			"scope-references-and-expressions-a-throw-statement"
		),
		"every function form in one declaration": fixture(
			"javascript",
			"scope-references-and-expressions-every-function-form-in-one-declaration"
		)
	}
};

const describeIfSupported = supportsEslintScope() ? describe : describe.skip;

describeIfSupported("ScopeAnalyzer matches eslint-scope", () => {
	for (const [group, cases] of Object.entries(CASES)) {
		describe(group, () => {
			for (const [name, entry] of Object.entries(cases)) {
				it(name, () => {
					const [code, sourceType] = Array.isArray(entry) ? entry : [entry];
					expectAgreement(code, sourceType);
				});
			}
		});
	}

	describe("over webpack's own sources", () => {
		/**
		 * @param {string} dir directory to walk
		 * @param {string[]} into collected file paths
		 * @returns {string[]} the collected file paths
		 */
		const collect = (dir, into) => {
			for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
				const full = path.join(dir, entry.name);
				if (entry.isDirectory()) collect(full, into);
				else if (entry.name.endsWith(".js")) into.push(full);
			}
			return into;
		};

		const root = path.resolve(__dirname, "../../..");

		for (const dir of ["lib", "hot", "tooling"]) {
			// one case per directory; the failing path is in the diff either way
			it(`${dir}/`, () => {
				const files = collect(path.join(root, dir), []);

				expect(files.length).toBeGreaterThan(0);

				for (const file of files) {
					const code = fs.readFileSync(file, "utf8");
					const { ours, theirs } = analyzeBoth(code, "module");
					const label = path.relative(root, file);

					expect({ file: label, ...ours }).toEqual({ file: label, ...theirs });
				}
			});
		}
	});

	describe("the scope log a parse records", () => {
		/** @typedef {InstanceType<typeof ScopeLog>} Log */
		const fs = require("fs");
		const path = require("path");

		/**
		 * @param {ReturnType<typeof analyzeTree>} analysis an analysis
		 * @returns {NormalizedAnalysis & { shorthands: number[] }} its scope tree and resolutions, normalized
		 */
		const view = (analysis) => ({
			tree: normalizeScope(/** @type {AnyScope} */ (analysis.globalScope)),
			resolutions: resolutions(
				/** @type {AnyScope} */ (analysis.globalScope),
				analysis.unresolvedReferences
			),
			shorthands: [...analysis.shorthandIdentifierStarts].sort((a, b) => a - b)
		});

		/**
		 * @param {string} code source code
		 * @param {boolean | InstanceType<typeof ScopeLog>} scopes what the parse records into, `false` for nothing
		 * @param {"module" | "script"=} sourceType what to read it as
		 * @returns {NormalizedAnalysis & { shorthands: number[] }} the analysis of its parse, normalized
		 */
		const analyzeParse = (code, scopes, sourceType = "module") =>
			view(
				analyzeTree(
					/** @type {number} */ (parseTree(code, 0, { sourceType, scopes })),
					true
				)
			);

		/**
		 * @param {InstanceType<typeof ScopeLog>} log a log a parse filled
		 * @returns {{ events: [Log["infos"][number], Log["starts"][number], Log["ends"][number], Log["names"][number]][], scopes: [Log["scopeTypes"][number], Log["blockTypes"][number], Log["blockStarts"][number], Log["scopeStarts"][number], Log["scopeEnds"][number], Log["scopeFlags"][number], Log["paramBoundaries"][number]][], shorthands: Log["shorthands"] }} its events, scopes and shorthands as plain arrays
		 */
		const logged = (log) => ({
			events: log.infos
				.slice(0, log.count)
				.map((info, i) => [info, log.starts[i], log.ends[i], log.names[i]]),
			scopes: log.scopeTypes
				.slice(0, log.scopeCount)
				.map((type, i) => [
					type,
					log.blockTypes[i],
					log.blockStarts[i],
					log.scopeStarts[i],
					log.scopeEnds[i],
					log.scopeFlags[i],
					log.paramBoundaries[i]
				]),
			shorthands: log.shorthands.slice(0, log.shorthandCount)
		});

		it("matches the tree walk on syntax webpack's own sources lack", () => {
			for (const [
				code,
				sourceType
			] of /** @type {[string, "module" | "script"][]} */ ([
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-syntax-webpack-s-own"
					),
					"module"
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-syntax-webpack-s-own-2"
					),
					"module"
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-syntax-webpack-s-own-3"
					),
					"script"
				]
			])) {
				const walked = analyzeParse(code, false, sourceType);

				expect(Object.keys(walked.resolutions).length).toBeGreaterThan(0);
				expect(analyzeParse(code, true, sourceType)).toEqual(walked);
			}
		});

		it("matches the tree walk, from a fresh log and from one reused", () => {
			const dir = path.resolve(__dirname, "../../../lib/javascript");
			// largest first, so the reused log is refilled with fewer entries
			// than a parse before left in it
			const files = fs
				.readdirSync(dir)
				.filter((name) => name.endsWith(".js"))
				.map((name) => fs.readFileSync(path.join(dir, name), "utf8"))
				.sort((a, b) => b.length - a.length);
			const log = new ScopeLog();

			expect(files.length).toBeGreaterThan(1);

			for (const code of files) {
				const walked = analyzeParse(code, false);

				expect(analyzeParse(code, true)).toEqual(walked);
				expect(analyzeParse(code, log)).toEqual(walked);
			}
		});

		it("matches the tree walk on what webpack's own sources never write", () => {
			/** @type {[string, ("module" | "script")?][]} */
			const cases = [
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-2"
					),
					"script"
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-3"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-4"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-5"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-6"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-7"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-8"
					),
					"script"
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-9"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-10"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-11"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-12"
					)
				],
				[
					fixture(
						"javascript",
						"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-13"
					)
				]
			];
			for (const [code, sourceType] of cases) {
				const walked = analyzeParse(code, false, sourceType);

				expect(analyzeParse(code, true, sourceType)).toEqual(walked);
			}
			// A program's objects come from the tree a parse with scopes wrote.
			const program = /** @type {Program} */ (
				toEstreeObject(
					/** @type {number} */ (
						parseTree(
							fixture(
								"javascript",
								"the-scope-log-a-parse-records-matches-the-tree-walk-on-what-webpack-s-own-14"
							),
							0,
							{
								sourceType: "script",
								scopes: true
							}
						)
					)
				)
			);

			expect(
				program.body.map(
					(/** @type {{ type: string }} */ statement) => statement.type
				)
			).toEqual([
				"BlockStatement",
				"LabeledStatement",
				"ExpressionStatement",
				"ExpressionStatement",
				"ExpressionStatement",
				"ExpressionStatement"
			]);
		});
	});
});
