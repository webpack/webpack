"use strict";

const acorn = require("acorn");
const BasicEvaluatedExpression = require("../../lib/javascript/BasicEvaluatedExpression");
const JavascriptParser = require("../../lib/javascript/JavascriptParser");
const {
	Field,
	lazyObjectOfSource,
	parseProgram,
	takeParsedTree
} = require("../../lib/javascript/syntax-parser");
const { fixture } = require("../helpers/fixture");

/** @import { SyntaxTree } from "../../lib/javascript/syntax-parser.js" */
/** @import { ParserState } from "../../lib/module/Parser.js" */
/** @import { ParseOptions, ParseResult } from "../../lib/javascript/JavascriptParser.js" */

describe("BasicEvaluatedExpression", () => {
	it("should start unknown with side effects and no facts", () => {
		const e = new BasicEvaluatedExpression();
		expect(e.isUnknown()).toBe(true);
		expect(e.couldHaveSideEffects()).toBe(true);
		expect(e.isTruthy()).toBe(false);
		expect(e.isFalsy()).toBe(false);
		expect(e.isNullish()).toBeUndefined();
		expect(e.isPrimitiveType()).toBeUndefined();
		expect(e.isCompileTimeValue()).toBe(false);
		expect(e.asBool()).toBeUndefined();
		expect(e.asString()).toBeUndefined();
		expect(e.asNullish()).toBeUndefined();
	});

	it("should hold scalar values and reset them on type changes", () => {
		const e = new BasicEvaluatedExpression().setString("hi");
		expect(e.isString()).toBe(true);
		expect(e.string).toBe("hi");
		expect(e.number).toBeUndefined();
		expect(e.asString()).toBe("hi");
		expect(e.asBool()).toBe(true);
		expect(e.asCompileTimeValue()).toBe("hi");

		e.setNumber(0);
		expect(e.isNumber()).toBe(true);
		expect(e.isCompileTimeValue()).toBe(true);
		expect(e.number).toBe(0);
		expect(e.string).toBeUndefined();
		expect(e.asBool()).toBe(false);
		expect(e.asString()).toBe("0");
		expect(e.asCompileTimeValue()).toBe(0);

		e.setNumber(Number.NaN);
		expect(e.isNumber()).toBe(true);
		expect(e.number).toBeNaN();
		// NaN is falsy in JavaScript, so it must not count as a truthy number
		expect(e.asBool()).toBe(false);
		expect(e.asCompileTimeValue()).toBeNaN();

		e.setNumber(-0);
		expect(e.asBool()).toBe(false);

		e.setNumber(1);
		expect(e.asBool()).toBe(true);

		e.setBigInt(BigInt(0));
		expect(e.isBigInt()).toBe(true);
		expect(e.bigint).toBe(BigInt(0));
		expect(e.asBool()).toBe(false);
		expect(e.asString()).toBe("0");
		expect(e.asCompileTimeValue()).toBe(BigInt(0));

		e.setBoolean(true);
		expect(e.isBoolean()).toBe(true);
		expect(e.bool).toBe(true);
		expect(e.asBool()).toBe(true);
		expect(e.asString()).toBe("true");
		expect(e.asNullish()).toBe(false);
		expect(e.asCompileTimeValue()).toBe(true);

		const regExp = /x/g;
		e.setRegExp(regExp);
		expect(e.isRegExp()).toBe(true);
		expect(e.regExp).toBe(regExp);
		expect(e.asBool()).toBe(true);
		expect(e.asString()).toBe("/x/g");
		expect(e.isPrimitiveType()).toBe(false);
		expect(e.asCompileTimeValue()).toBe(regExp);
	});

	it("should represent null and undefined", () => {
		const e = new BasicEvaluatedExpression().setNull();
		expect(e.isNull()).toBe(true);
		expect(e.asBool()).toBe(false);
		expect(e.asString()).toBe("null");
		expect(e.asNullish()).toBe(true);
		expect(e.asCompileTimeValue()).toBeNull();

		e.setUndefined();
		expect(e.isUndefined()).toBe(true);
		expect(e.asBool()).toBe(false);
		expect(e.asString()).toBe("undefined");
		expect(e.asNullish()).toBe(true);
		expect(e.asCompileTimeValue()).toBeUndefined();
	});

	it("should hold identifiers with member getters", () => {
		const getMembers = () => ["a", "b"];
		const getMembersOptionals = () => [false, true];
		const getMemberRanges = () => [];
		const e = new BasicEvaluatedExpression().setIdentifier(
			"foo",
			"root",
			getMembers,
			getMembersOptionals,
			getMemberRanges
		);
		expect(e.isIdentifier()).toBe(true);
		expect(e.identifier).toBe("foo");
		expect(e.rootInfo).toBe("root");
		expect(e.getMembers).toBe(getMembers);
		expect(e.getMembersOptionals).toBe(getMembersOptionals);
		expect(e.getMemberRanges).toBe(getMemberRanges);
		expect(e.couldHaveSideEffects()).toBe(true);
		expect(e.string).toBeUndefined();
		expect(() => e.asCompileTimeValue()).toThrow(
			/must only be called for compile-time values/
		);
	});

	it("should hold conditional options and add more", () => {
		const a = new BasicEvaluatedExpression().setString("a");
		const b = new BasicEvaluatedExpression().setString("b");
		const e = new BasicEvaluatedExpression().setOptions([a]);
		expect(e.isConditional()).toBe(true);
		expect(e.options).toEqual([a]);
		e.addOptions([b]);
		expect(e.options).toEqual([a, b]);

		const fresh = new BasicEvaluatedExpression();
		fresh.addOptions([a]);
		expect(fresh.isConditional()).toBe(true);
		expect(fresh.options).toEqual([a]);
	});

	it("should hold array items and const arrays", () => {
		const item = new BasicEvaluatedExpression().setNumber(1);
		const e = new BasicEvaluatedExpression().setItems([item]);
		expect(e.isArray()).toBe(true);
		expect(e.items).toEqual([item]);
		expect(e.couldHaveSideEffects()).toBe(false);
		expect(e.asBool()).toBe(true);
		expect(e.asString()).toBe("1");

		e.setArray(["x", "y"]);
		expect(e.isConstArray()).toBe(true);
		expect(e.array).toEqual(["x", "y"]);
		// expression-valued fields are plain data properties and persist
		expect(e.items).toEqual([item]);
		expect(e.asBool()).toBe(true);
		expect(e.asString()).toBe("x,y");
		expect(e.asCompileTimeValue()).toEqual(["x", "y"]);
	});

	it("should hold template strings with kind", () => {
		const q1 = new BasicEvaluatedExpression().setString("a");
		const q2 = new BasicEvaluatedExpression().setString("b");
		const e = new BasicEvaluatedExpression().setTemplateString(
			[q1, q2],
			[q1, q2],
			"cooked"
		);
		expect(e.isTemplateString()).toBe(true);
		expect(e.quasis).toEqual([q1, q2]);
		expect(e.parts).toEqual([q1, q2]);
		expect(e.templateStringKind).toBe("cooked");
		expect(e.asString()).toBe("ab");
		expect(e.asBool()).toBe(true);
		expect(e.isPrimitiveType()).toBe(true);
		expect(e.couldHaveSideEffects()).toBe(false);
	});

	it("should hold wrapped expressions", () => {
		const prefix = new BasicEvaluatedExpression().setString("pre");
		const postfix = new BasicEvaluatedExpression().setString("post");
		const inner = [new BasicEvaluatedExpression()];
		const e = new BasicEvaluatedExpression().setWrapped(prefix, postfix, inner);
		expect(e.isWrapped()).toBe(true);
		expect(e.prefix).toBe(prefix);
		expect(e.postfix).toBe(postfix);
		expect(e.wrappedInnerExpressions).toBe(inner);
		expect(e.asBool()).toBe(true);
		expect(e.isPrimitiveType()).toBe(true);

		const unknownWrap = new BasicEvaluatedExpression().setWrapped(
			null,
			null,
			undefined
		);
		expect(unknownWrap.prefix).toBeNull();
		expect(unknownWrap.postfix).toBeNull();
		expect(unknownWrap.asBool()).toBeUndefined();
	});

	it("should track truthy/falsy/nullish facts", () => {
		const e = new BasicEvaluatedExpression();
		e.setTruthy();
		expect(e.isTruthy()).toBe(true);
		expect(e.isFalsy()).toBe(false);
		expect(e.isNullish()).toBe(false);
		expect(e.asBool()).toBe(true);
		expect(e.asNullish()).toBe(false);

		e.setFalsy();
		expect(e.isTruthy()).toBe(false);
		expect(e.isFalsy()).toBe(true);
		expect(e.asBool()).toBe(false);

		e.setNullish(true);
		expect(e.isNullish()).toBe(true);
		expect(e.isFalsy()).toBe(true);
		expect(e.asNullish()).toBe(true);

		e.nullish = undefined;
		expect(e.isNullish()).toBeUndefined();
		e.setNullish(false);
		expect(e.isNullish()).toBe(false);
	});

	it("should keep range, expression and explicit side effects", () => {
		const e = new BasicEvaluatedExpression();
		e.setRange([1, 2]);
		expect(e.range).toEqual([1, 2]);
		const node = /** @type {import("estree").Node} */ ({
			type: "Identifier",
			name: "x"
		});
		e.setExpression(node);
		expect(e.expression).toBe(node);
		e.setSideEffects(false);
		expect(e.couldHaveSideEffects()).toBe(false);
		e.setSideEffects();
		expect(e.couldHaveSideEffects()).toBe(true);
	});

	it("should accept direct field assignments through the accessors", () => {
		const e = new BasicEvaluatedExpression();
		e.type = 3; // TypeString
		e.string = "direct";
		expect(e.isString()).toBe(true);
		expect(e.string).toBe("direct");
		e.truthy = true;
		expect(e.truthy).toBe(true);
		e.truthy = false;
		e.falsy = true;
		expect(e.falsy).toBe(true);
		e.falsy = false;
		e.sideEffects = false;
		expect(e.sideEffects).toBe(false);
	});

	it("should serve range lazily from the attached expression", () => {
		const e = new BasicEvaluatedExpression();
		expect(e.range).toBeUndefined();
		e.setExpression(
			// a partial identifier, only its range is read
			/** @type {import("estree").Node & { range: [number, number] }} */ ({
				type: "Identifier",
				range: [3, 7]
			})
		);
		expect(e.range).toEqual([3, 7]);
		// an explicit range always wins over the expression's
		e.setRange([1, 2]);
		expect(e.range).toEqual([1, 2]);
		e.range = [4, 5];
		expect(e.range).toEqual([4, 5]);
	});

	it("should validate regexp flags statically", () => {
		// cspell:ignore gimy gimys dgimsuy gimsvy
		const isValid = BasicEvaluatedExpression.isValidRegExpFlags;
		expect(isValid("")).toBe(true);
		expect(isValid("g")).toBe(true);
		expect(isValid("gimy")).toBe(true);
		// modern flags d, s, u, v are valid too
		expect(isValid("s")).toBe(true);
		expect(isValid("u")).toBe(true);
		expect(isValid("d")).toBe(true);
		expect(isValid("v")).toBe(true);
		expect(isValid("gimys")).toBe(true);
		expect(isValid("dgimsuy")).toBe(true);
		expect(isValid("gimsvy")).toBe(true);
		expect(isValid("gg")).toBe(false);
		expect(isValid("q")).toBe(false);
		// u and v are mutually exclusive
		expect(isValid("uv")).toBe(false);
	});
});

const SOURCE = fixture("javascript", "evaluation-after-parse-source");

/**
 * Parses a source, keeping what `evaluateExpression` returns for each argument of `use(…)`.
 * @param {string} source the source
 * @param {JavascriptParser=} parser the parser
 * @returns {{ evaluated: BasicEvaluatedExpression[], nodes: number[] }} the evaluations, and their node ids during the parse
 */
const evaluateArguments = (source, parser = new JavascriptParser("auto")) => {
	/** @type {BasicEvaluatedExpression[]} */
	const evaluated = [];
	/** @type {number[]} */
	const nodes = [];
	parser.hooks.call
		.for("use")
		.tap({ name: "test", path: true }, (path, node) => {
			// by id, so the walk builds no object of the tree
			const count = path.fieldCount(Field.arguments, node);
			for (let i = 0; i < count; i++) {
				const result = parser.evaluateExpression(
					path.field(i, Field.arguments, node)
				);
				evaluated.push(result);
				nodes.push(result.expressionNode);
			}
			return true;
		});
	parser.parse(source, /** @type {ParserState} */ ({}));
	return { evaluated, nodes };
};

describe("BasicEvaluatedExpression after its parse", () => {
	it("should read ranges and expressions after the tree is released and reused", () => {
		const { evaluated, nodes } = evaluateArguments(SOURCE);
		// another parse reuses the released tree's columns
		evaluateArguments(
			fixture(
				"javascript",
				"basic-evaluated-expression-after-its-parse-should-read-ranges-and-expressions"
			)
		);
		const expected = acorn.parseExpressionAt(SOURCE, 0, {
			ecmaVersion: "latest",
			ranges: true
		});
		const args = /** @type {import("estree").CallExpression} */ (expected)
			.arguments;
		expect(nodes.every((node) => node > 0)).toBe(true);
		expect(evaluated.map((result) => result.expressionNode)).toEqual([
			0, 0, 0, 0
		]);
		for (let i = 0; i < args.length; i++) {
			expect(evaluated[i].range).toEqual(args[i].range);
			const object = /** @type {import("estree").Node} */ (
				evaluated[i].expression
			);
			expect(object.type).toBe(args[i].type);
			expect(object.range).toEqual(args[i].range);
			// the same object each time it is read
			expect(evaluated[i].expression).toBe(object);
		}
		const template = /** @type {import("estree").TemplateLiteral} */ (
			evaluated[1].expression
		);
		expect(template.quasis.map((quasi) => quasi.value.cooked)).toEqual([
			"x",
			"y"
		]);
		const call = /** @type {import("estree").CallExpression} */ (
			evaluated[2].expression
		);
		const array = /** @type {import("estree").Node} */ (call.arguments[1]);
		expect({ type: array.type, range: array.range }).toEqual({
			type: "ArrayExpression",
			range: /** @type {import("estree").Node} */ (
				/** @type {import("estree").CallExpression} */ (args[2]).arguments[1]
			).range
		});
		// the template's parts are its quasis' nodes, read the same way
		const quasis = /** @type {BasicEvaluatedExpression[]} */ (
			evaluated[1].quasis
		);
		expect(
			/** @type {import("estree").TemplateElement} */ (quasis[0].expression)
				.value.raw
		).toBe("x");
	});

	it("should read an expression read during the parse after it", () => {
		const parser = new JavascriptParser("auto");
		/** @type {import("estree").Node[]} */
		const read = [];
		parser.hooks.call.for("use").tap("test", (expression) => {
			const result = parser.evaluateExpression(
				/** @type {import("estree").Expression} */ (expression.arguments[0])
			);
			read.push(/** @type {import("estree").Node} */ (result.expression));
			return true;
		});
		parser.parse(
			fixture(
				"javascript",
				"basic-evaluated-expression-after-its-parse-should-read-an-expression-read"
			),
			/** @type {ParserState} */ ({})
		);
		evaluateArguments(
			fixture(
				"javascript",
				"basic-evaluated-expression-after-its-parse-should-read-an-expression-read-2"
			)
		);
		expect(read[0].type).toBe("MemberExpression");
		expect(
			/** @type {import("estree").MemberExpression} */ (read[0]).property
		).toMatchObject({ type: "Identifier", name: "b" });
	});

	it("should copy the columns for a tree its text cannot rebuild", () => {
		/**
		 * Parses with acorn, so the walk reads a preparsed program.
		 * @param {string} code source code
		 * @param {ParseOptions} options parse options
		 * @returns {ParseResult} parse result
		 */
		const parse = (code, options) => ({
			ast: /** @type {ParseResult["ast"]} */ (
				acorn.parse(code, {
					sourceType: options.sourceType,
					ecmaVersion: "latest",
					ranges: true
				})
			),
			comments: []
		});
		const parser = new JavascriptParser("auto", { parse });
		const { evaluated } = evaluateArguments(SOURCE, parser);
		evaluateArguments(
			fixture(
				"javascript",
				"basic-evaluated-expression-after-its-parse-should-copy-the-columns-for-a-tree"
			)
		);
		// the copied columns still hold the node
		expect(evaluated[0].expressionNode).toBeGreaterThan(0);
		expect(evaluated[0].range).toEqual([4, 9]);
		expect(
			/** @type {import("estree").Node} */ (evaluated[0].expression).type
		).toBe("MemberExpression");
	});

	it("should pin a node a tree adds after the parse its rebuild makes", () => {
		/**
		 * Parses `a;` into a new tree.
		 * @returns {{ tree: SyntaxTree, statement: number }} the tree and its statement
		 */
		const parse = () => {
			const program = /** @type {number} */ (
				parseProgram(
					fixture(
						"javascript",
						"basic-evaluated-expression-after-its-parse-should-pin-a-node-a-tree-adds-after"
					),
					0,
					{ sourceType: "module" }
				)
			);
			const tree = /** @type {SyntaxTree} */ (takeParsedTree());
			return { tree, statement: tree.field(0, Field.body, program) };
		};
		let rebuilds = 0;
		/**
		 * @returns {SyntaxTree} the tree the same text parses into
		 */
		const rebuild = () => {
			rebuilds++;
			return parse().tree;
		};
		const appended = parse();
		appended.tree.setRebuild(rebuild);
		const added = appended.tree.addNode0(
			appended.tree.type(appended.statement),
			0,
			2,
			0
		);
		expect(appended.tree.evaluationSource(added).pinned).toBe(true);
		appended.tree.release();

		const { tree, statement } = parse();
		tree.setRebuild(rebuild);
		const source = tree.evaluationSource(statement);
		expect(source.pinned).toBe(false);
		tree.release();
		expect(source.released).toBe(true);
		parse().tree.release();
		const first = /** @type {import("estree").Node} */ (
			lazyObjectOfSource(source, statement)
		);
		// the rebuilt tree serves every later read
		expect(lazyObjectOfSource(source, statement)).toBe(first);
		expect(rebuilds).toBe(1);
		expect(first.type).toBe("ExpressionStatement");
		expect(first.range).toEqual([0, 2]);
	});
});
