"use strict";

// cspell:ignore Yusuke

/*
 * These cases and the `scope-analyzer-*` fixtures, whose scopes their snapshots
 * and eslint-scope's own analysis hold, are ported from the test suite of
 * eslint-scope, the scope analyser this package used before
 * lib/javascript/ScopeAnalyzer.js:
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

const fs = require("fs");
const path = require("path");
const syntax = require("../../../lib/javascript/syntax");
const { fixture } = require("../../helpers/fixture");
const { scopeFindings } = require("../../helpers/scopeAgreement");

const { toEstreeObject } = syntax;
const { fromEstreeObject, parseProgram } = syntax.parser;

/**
 * @import {
 * 	ArrayPattern,
 * 	AssignmentExpression,
 * 	AssignmentPattern,
 * 	Expression,
 * 	ExpressionStatement,
 * 	FunctionDeclaration,
 * 	Pattern,
 * 	Program,
 * 	ReturnStatement,
 * 	VariableDeclaration
 * } from "estree"
 */

/** @typedef {{ start: number, end: number }} Located the offsets each node of the tree's ESTree objects carries */
/** @typedef {ReturnType<typeof syntax.scopes.analyzeScope>} Analysis */

/**
 * Analyses a module as a custom parser or a plugin hands it over: as ESTree
 * objects, which `edit` changes first.
 * @param {string} name a JavaScript fixture's name
 * @param {boolean=} recordEveryReference whether every binding collects its references
 * @param {((program: Program) => void)=} edit changes the objects
 * @returns {Analysis} the analysis
 */
const analyze = (name, recordEveryReference, edit) => {
	const code = fixture("javascript", name);
	const program = /** @type {Program} */ (
		toEstreeObject(
			/** @type {number} */ (parseProgram(code, 0, { sourceType: "module" }))
		)
	);
	if (edit !== undefined) edit(program);
	return syntax.scopes.analyzeScope(
		fromEstreeObject(program, code),
		recordEveryReference
	);
};

/**
 * @param {Analysis} analysis an analysis
 * @returns {string[]} the module's free names
 */
const freeNames = (analysis) =>
	analysis.unresolvedReferences.map((one) => one.identifier.name);

/**
 * @param {Analysis["moduleScope"]} scope a scope
 * @returns {Record<string, number>} how many references each binding kept
 */
const collected = (scope) => {
	/** @type {Record<string, number>} */
	const result = {};
	for (const { name, references } of scope.variables) {
		result[name] = references.length;
	}
	return result;
};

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
 * @param {Program} program a program whose first statement is an assignment to an array pattern
 * @returns {AssignmentExpression & { left: ArrayPattern }} that assignment
 */
const assignmentOf = (program) =>
	/** @type {AssignmentExpression & { left: ArrayPattern }} */ (
		/** @type {ExpressionStatement} */ (program.body[0]).expression
	);

describe("ScopeAnalyzer", () => {
	it("answers a reference's offsets as its deprecated `range`", () => {
		const { unresolvedReferences } = analyze(
			"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-visits-a",
			true
		);
		const { identifier } = unresolvedReferences[0];
		expect(identifier.range).toEqual([identifier.start, identifier.end]);
	});

	describe("unknown node types", () => {
		it("keeps walking a node type it does not know", () => {
			const analysis = analyze(
				"scope-analyzer-unknown-node-types-keeps-walking-a-node-type-it-does-not-know",
				true,
				({ body }) => {
					const [declarator] = /** @type {VariableDeclaration} */ (body[0])
						.declarations;
					// @ts-expect-error a node type on purpose that the walker does not know
					declarator.init = parenthesize(
						/** @type {Expression & Located} */ (declarator.init)
					);
				}
			);

			expect(collected(analysis.moduleScope)).toEqual({ foo: 1 });
			expect(freeNames(analysis)).toEqual(["bar", "baz"]);
		});

		it("resolves references found under an unknown node type", () => {
			const analysis = analyze(
				"scope-analyzer-unknown-node-types-resolves-references-found-under-an-unknown",
				true,
				({ body }) => {
					const statement = /** @type {ReturnStatement} */ (
						/** @type {FunctionDeclaration} */ (body[1]).body.body[0]
					);
					// @ts-expect-error a node type on purpose that the walker does not know
					statement.argument = parenthesize(
						/** @type {Expression & Located} */ (statement.argument)
					);
				}
			);
			const [a] = analysis.moduleScope.variables;

			expect(a.references.some(({ from }) => from.type === "function")).toBe(
				true
			);
			expect(freeNames(analysis)).toEqual(["bar"]);
		});
	});

	describe("what a binding collects by default", () => {
		it("collects the references of a module-scope binding", () => {
			const { globalScope, moduleScope } = analyze(
				"scope-analyzer-what-a-binding-collects-by-default-collects-the-references-of-a"
			);

			expect(collected(moduleScope)).toEqual({ a: 3, f: 0 });
			expect(globalScope.upper).toBeNull();
			expect(moduleScope.upper).toBe(globalScope);
		});

		it("collects the references of a direct child of the module scope", () => {
			// the class name is bound twice, and `getAllReferences` reads the
			// inner binding through `moduleScope.childScopes`
			const { moduleScope } = analyze(
				"scope-analyzer-what-a-binding-collects-by-default-collects-the-references-of-a-2"
			);

			expect(collected(moduleScope)).toEqual({ C: 1 });
			expect(collected(moduleScope.childScopes[0])).toEqual({ C: 1 });
		});

		it.each([
			[false, 0],
			[true, 3]
		])(
			"collects a deeper binding's references only when asked to: %s",
			(asked, count) => {
				const analysis = analyze(
					"scope-analyzer-what-a-binding-collects-by-default-resolves-a-deeper-reference",
					asked
				);

				expect(
					collected(analysis.moduleScope.childScopes[0].childScopes[0])
				).toEqual({ arguments: 0, b: count });
				expect(analysis.unresolvedReferences).toHaveLength(0);
			}
		);
	});

	it("finds every binding of a scope that outgrows a scan", () => {
		// the threshold is 8, so ten names cross it and an eleventh lands in
		// the index the tenth built
		const { moduleScope } = analyze(
			"scope-analyzer-indexing-a-scope-that-outgrows-a-scan-finds-every-binding"
		);

		expect(moduleScope.variables).toHaveLength(11);
		for (const variable of moduleScope.variables) {
			expect(moduleScope.getBinding(variable.name)).toBe(variable);
		}
		expect(moduleScope.getBinding("missing")).toBeUndefined();
	});

	// The parser reads a pattern for every destructuring target, so these need the
	// tree a parser reporting expressions would hand over.
	describe("assignment targets a parser may report as expressions", () => {
		/** @type {[string, string, (assignment: AssignmentExpression & { left: ArrayPattern }) => void, string[]][]} */
		const cases = [
			[
				"an array reported as an expression",
				"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-binds",
				({ left: { elements } }) => {
					// @ts-expect-error an expression on purpose, as a parser may report the pattern
					elements[0].type = "ArrayExpression";
				},
				["a", "b"]
			],
			[
				"an object reported as an expression",
				"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-binds-2",
				({ left: { elements } }) => {
					// @ts-expect-error an expression on purpose, as a parser may report the pattern
					elements[0].type = "ObjectExpression";
				},
				["a", "b"]
			],
			[
				"a default reported as an assignment, read and written",
				"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-binds-3",
				({ left: { elements } }) => {
					const element = /** @type {AssignmentPattern} */ (elements[0]);
					// @ts-expect-error an expression on purpose, as a parser may report the pattern
					element.type = "AssignmentExpression";
					// @ts-expect-error an expression's field on purpose, as a parser may report the pattern
					element.operator = "=";
				},
				["a", "a", "b"]
			],
			[
				"an element whose type it does not know",
				"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-visits-a",
				({ left: { elements } }) => {
					// @ts-expect-error a node type on purpose that the walker does not know
					elements[0] = parenthesize(
						/** @type {Pattern & Located} */ (elements[0])
					);
				},
				["a", "b"]
			],
			[
				"a pattern reported under a compound assignment",
				"scope-analyzer-assignment-targets-a-parser-may-report-as-expressions-visits-a",
				(assignment) => {
					assignment.operator = "+=";
				},
				["a", "b"]
			]
		];

		it.each(cases)("reads %s", (_title, name, edit, names) => {
			expect(
				freeNames(
					analyze(name, true, (program) => {
						edit(assignmentOf(program));
					})
				)
			).toEqual(names);
		});
	});

	describe("over webpack's own sources", () => {
		/**
		 * @param {string} dir directory to walk
		 * @returns {string[]} the scripts in it, at any depth
		 */
		const collect = (dir) => {
			/** @type {string[]} */
			const files = [];
			for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
				const full = path.join(dir, entry.name);
				if (entry.isDirectory()) files.push(...collect(full));
				else if (entry.name.endsWith(".js")) files.push(full);
			}
			return files;
		};

		// one case per directory; the failing path is in the diff either way
		it.each(["lib", "hot", "tooling"])(
			"scopes %s/ as eslint-scope does",
			(dir) => {
				const files = collect(path.resolve(__dirname, "../../..", dir));

				expect(files.length).toBeGreaterThan(0);
				for (const file of files) {
					const findings = scopeFindings(
						fs.readFileSync(file, "utf8"),
						"module"
					);
					expect({ file, findings }).toEqual({ file, findings: [] });
				}
			}
		);
	});
});
