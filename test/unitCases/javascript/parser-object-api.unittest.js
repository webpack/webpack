"use strict";

const JavascriptParser = require("../../../lib/javascript/JavascriptParser");
const { fixture } = require("../../helpers/fixture");

/** @import { AssignmentExpression, BinaryExpression, CallExpression, CatchClause, ChainExpression, ClassExpression, Declaration, Expression, ExpressionStatement, FunctionDeclaration, IfStatement, ImportDeclaration, ImportExpression, LabeledStatement, Literal, MemberExpression, Node, ObjectExpression, Program, Property, SimpleLiteral, Statement, SwitchStatement, TryStatement, VariableDeclaration } from "estree" */
/** @import { ImportAttributes, JavascriptNodeReader, StatementPathItem } from "../../../lib/javascript/JavascriptParser.js" */
/** @import { ParserState, PreparsedAst } from "../../../lib/module/Parser.js" */

/**
 * @param {JavascriptParser} parser the parser
 * @param {string | PreparsedAst} source a source, or the AST a loader made of one
 * @returns {void}
 */
const run = (parser, source) => {
	parser.parse(source, /** @type {ParserState} */ ({ source }));
};

/**
 * Parses a fixture, handing its statements to a tap of `program`.
 * @param {JavascriptParser} parser the parser
 * @param {string} name the fixture's name
 * @param {(body: Program["body"]) => void} callback called with the program's statements
 * @returns {void}
 */
const withProgram = (parser, name, callback) => {
	parser.hooks.program.tap("test", (ast) => {
		callback(/** @type {Program} */ (ast).body);
	});
	run(parser, fixture("javascript", name));
};

/**
 * @param {Program["body"][number]} node a statement
 * @returns {Node} the expression it holds
 */
const expressionOf = (node) =>
	/** @type {ExpressionStatement} */ (node).expression;

describe("JavascriptParser object API", () => {
	it("should map the nodes a plugin hands it to the tree", () => {
		/** @type {string[]} */
		const declared = [];
		const parser = new JavascriptParser("auto");
		withProgram(parser, "parser-object-api-source", (body) => {
			parser.detectMode(body);
			expect(parser.scope.isAsmJs).toBe(true);
			const labeled = /** @type {LabeledStatement} */ (body[1]);
			parser.walkLabeledStatement(labeled);
			parser.walkIfStatement(/** @type {IfStatement} */ (labeled.body));
			const { cases } = /** @type {SwitchStatement} */ (body[2]);
			parser.preWalkSwitchCases(cases);
			parser.walkSwitchCases(cases);
			parser.preWalkCatchClause(
				/** @type {CatchClause} */ (
					/** @type {TryStatement} */ (body[3]).handler
				)
			);
			parser.blockPreWalkStatement(/** @type {Statement} */ (body[5]));
			const declaration = /** @type {VariableDeclaration} */ (body[4]);
			parser.preWalkVariableDeclarator(declaration.declarations[0]);
			parser.enterDeclaration(declaration, (name, identifier) => {
				expect(identifier.type).toBe("Identifier");
				declared.push(name);
			});
			const [assignment, binary, classNode, chain, importNode, member, called] =
				body.slice(6, 13).map(expressionOf);
			parser.preWalkAssignmentExpression(
				/** @type {AssignmentExpression} */ (assignment)
			);
			parser.walkLeftRightExpression(/** @type {BinaryExpression} */ (binary));
			parser.walkClassExpression(/** @type {ClassExpression} */ (classNode));
			parser.walkChainExpression(/** @type {ChainExpression} */ (chain));
			parser.walkImportExpression(/** @type {ImportExpression} */ (importNode));
			parser.walkMemberExpression(/** @type {MemberExpression} */ (member));
			parser.walkCallExpression(
				/** @type {CallExpression} */ (
					/** @type {MemberExpression} */ (member).object
				)
			);
			expect(
				parser.getMemberExpressionInfo(
					/** @type {MemberExpression} */ (called),
					JavascriptParser.ALLOWED_MEMBER_TYPES_ALL
				)
			).toMatchObject({ type: "call", call: { type: "CallExpression" } });
			parser.enterDeclaration(/** @type {Declaration} */ (body[13]), (name) =>
				declared.push(name)
			);
			// an outside caller hands the parser's own `ids` tap an object
			const literal = /** @type {Literal & { range: [number, number] }} */ (
				cases[0].test
			);
			const evaluated = parser.hooks.evaluate.for("Literal").call(literal);
			expect(evaluated && evaluated.asCompileTimeValue()).toBe(1);
			// an assignment to a target no parser writes still walks its sides
			parser.walkExpression(
				// @ts-expect-error a Literal target on purpose, which no parser writes
				/** @type {AssignmentExpression} */ ({
					type: "AssignmentExpression",
					operator: "=",
					left: literal,
					right: literal,
					range: literal.range,
					start: literal.range[0],
					end: literal.range[1]
				})
			);
		});
		expect(declared).toEqual(["x", "fd"]);
	});

	it("should walk and read the statement and pattern objects a plugin hands it", () => {
		const parser = new JavascriptParser("script");
		parser.hooks.terminate.tap("test", () => true);
		/** @type {string[]} */
		const unused = [];
		parser.hooks.unusedStatement.tap("test", (statement) => {
			unused.push(statement.type);
			return true;
		});
		/** @type {boolean[][]} */
		const statementLevel = [];
		parser.hooks.statement.tap("test", (statement) => {
			if (statement.type !== "ExpressionStatement") return;
			statementLevel.push([
				parser.isStatementLevelExpression(statement.expression),
				parser.isStatementLevelExpression({ type: "Identifier", name: "plain" })
			]);
		});
		withProgram(
			parser,
			"javascript-parser-object-api-should-walk-and-read-the-statement-and-pattern",
			(body) => {
				const [directive, fn, , , , declaration] = body;
				const [call, member, computed] = /** @type {MemberExpression[]} */ (
					body.slice(2, 5).map(expressionOf)
				);
				parser.preWalkStatements(body);
				parser.blockPreWalkStatements(body);
				parser.scope.isStrict = false;
				parser.detectMode(body);
				expect(parser.scope.isStrict).toBe(true);
				expect(parser.getDirective(directive)).toBe("use strict");
				expect(parser.getDirective(fn)).toBeUndefined();
				// a return ends a function's scope, past which only declarations count
				const { topLevelScope } = parser.scope;
				parser.scope.topLevelScope = false;
				parser.walkStatements(
					/** @type {FunctionDeclaration} */ (fn).body.body
				);
				parser.scope.topLevelScope = topLevelScope;
				parser.scope.terminated = undefined;
				expect(unused).toEqual(["ExpressionStatement"]);
				parser.walkExpressions([call, null]);
				expect(parser.getMemberExpressionRoot(member)).toMatchObject({
					name: "o"
				});
				expect(parser.getMemberExpressionRoot(computed).type).toBe(
					"MemberExpression"
				);
				const info =
					/** @type {{ getCalleeMembers: () => string[], call: CallExpression }} */ (
						parser.getMemberExpressionInfo(call, 3)
					);
				expect(info).toMatchObject({
					type: "call",
					call: { type: "CallExpression" }
				});
				expect(info.getCalleeMembers()).toEqual([]);
				/** @type {string[]} */
				const names = [];
				/**
				 * @param {string} name a name the pattern binds
				 */
				const record = (name) => {
					names.push(name);
				};
				const { declarations } = /** @type {VariableDeclaration} */ (
					declaration
				);
				parser.enterPatterns(["n", "", declarations[0].id], record);
				// @ts-expect-error `null` on purpose, which names nothing
				parser.enterPattern(null, record);
				expect(names).toEqual(["n", "p", "q"]);
			}
		);
		// each expression statement, the directive included
		expect(statementLevel).toEqual(
			Array.from({ length: 4 }, () => [true, false])
		);
	});

	it("should run the object taps and helpers a plugin outside webpack calls", () => {
		const parser = new JavascriptParser("script");
		/** @type {string[]} */
		const elements = [];
		parser.hooks.classBodyElement.tap("test", (element) => {
			elements.push(element.type);
			return true;
		});
		withProgram(
			parser,
			"javascript-parser-object-api-should-run-the-object-taps-and-helpers-a-plugin",
			(body) => {
				const [, member, regExp, optional] =
					/** @type {[Expression, MemberExpression, Expression, Expression]} */ (
						body.map(expressionOf)
					);
				const { expression } = parser.hooks;
				/** @type {jest.Mock<boolean, [], void>} */
				const fallback = jest.fn(() => true);
				expect(
					parser.callHooksForExpressionWithFallback(
						expression,
						member,
						fallback,
						undefined,
						member
					)
				).toBe(true);
				expect(fallback.mock.calls).toEqual([
					["o.a", expect.anything(), expect.anything()]
				]);
				expect(
					parser.callHooksForName(expression, "untapped", member)
				).toBeUndefined();
				parser.tagVariable("tagged", Symbol("tag"), {});
				expect(parser.getNameInfoFromVariable("tagged")).toMatchObject({
					name: "tagged"
				});
				expect(parser.evaluateExpression(regExp).isRegExp()).toBe(true);
				expect(parser.evaluateExpression(optional).asNullish()).toBe(true);
			}
		);
		expect(elements).toEqual(["MethodDefinition"]);
	});

	it("should refuse what it can't read", () => {
		const parser = new JavascriptParser("module");
		expect(() => parser.parseString({ type: "Identifier", name: "x" })).toThrow(
			"Identifier is not supported as parameter for require"
		);
		// @ts-expect-error `null` on purpose, which the parse refuses
		expect(() => run(parser, null)).toThrow("source must not be null");
		expect(() => parser.evaluate("1); (2")).toThrow(
			"evaluate: Source is not a expression"
		);
		expect(() =>
			// @ts-expect-error a node type on purpose that no parser knows
			parser.evaluateExpression({ type: "Bogus", start: 0, end: 1 })
		).toThrow("Unknown node type Bogus");
	});

	it("should skip a node type the tree has no layout for", () => {
		const parser = new JavascriptParser("module");
		/** @type {StatementPathItem[]} */
		const statements = [];
		parser.hooks.statement.tap("test", (statement) => {
			statements.push(statement);
		});
		const range = { start: 0, end: 2 };
		run(
			parser,
			/** @type {PreparsedAst} */ ({
				type: "Program",
				sourceType: "module",
				...range,
				body: [
					{
						type: "ExpressionStatement",
						...range,
						expression: { type: "JSXElement", ...range }
					}
				],
				comments: []
			})
		);
		expect(statements).toHaveLength(1);
	});

	it("should give an object tap the statements it is in as objects", () => {
		const parser = new JavascriptParser("auto");
		/** @type {string[][]} */
		const paths = [];
		parser.hooks.statement.tap("test", () => {
			paths.push((parser.statementPath || []).map((item) => item.type));
		});
		run(
			parser,
			fixture(
				"javascript",
				"javascript-parser-object-forms-statement-path-should-give-an-object-tap-the"
			)
		);
		expect(paths).toEqual([
			["IfStatement"],
			["IfStatement", "BlockStatement"],
			["IfStatement", "BlockStatement", "ExpressionStatement"]
		]);
	});

	it("should give a path tap ids from a node object, outside a parse and through an interceptor", () => {
		const parser = new JavascriptParser("module");
		const { statement } = parser.hooks;
		/** @type {string[]} */
		const seen = [];
		statement.tap(
			{ name: "path", path: true },
			(
				/** @type {JavascriptNodeReader} */ reader,
				/** @type {number} */ id
			) => {
				seen.push(`path ${reader.range(id)}`);
			}
		);
		statement.tap("object", (node) => {
			seen.push(`object ${node.type}`);
		});
		const name =
			"a-hook-with-path-taps-gives-a-path-tap-ids-from-a-node-object-outside-a-parse";
		const once = ["path 0,2", "object ExpressionStatement"];
		run(parser, fixture("javascript", name));
		expect(seen.splice(0)).toEqual([
			...once,
			"path 3,5",
			"object ExpressionStatement"
		]);
		statement.call(
			/** @type {ExpressionStatement} */ ({
				type: "ExpressionStatement",
				expression: { type: "Identifier", name: "c", range: [0, 1] },
				range: [0, 2]
			})
		);
		expect(seen.splice(0)).toEqual(once);
		const call = jest.fn();
		statement.intercept({ call });
		run(parser, fixture("javascript", `${name}-2`));
		expect(call).toHaveBeenCalledTimes(1);
		expect(seen).toEqual(once);
	});
});

describe("JavascriptParser objects outside a parse", () => {
	/** @type {Literal} */
	const ONE = { type: "Literal", value: 1, raw: "1", range: [0, 1] };

	it("should evaluate one in a tree of its own", () => {
		const result = new JavascriptParser("module").evaluateExpression(ONE);
		expect([result.isNumber(), result.number]).toEqual([true, 1]);
	});

	it("should hand an isPure tap the object it was asked about", () => {
		const parser = new JavascriptParser("module");
		/** @type {CallExpression} */
		const call = {
			type: "CallExpression",
			callee: { type: "Identifier", name: "f", range: [0, 1] },
			arguments: [],
			optional: false,
			range: [0, 3]
		};
		for (const [node, pure] of /** @type {[Expression, boolean][]} */ ([
			[ONE, false],
			[call, true]
		])) {
			/** @type {jest.Mock<boolean, [], void>} */
			const tap = jest.fn(() => pure);
			parser.hooks.isPure.for(node.type).tap("object", tap);
			expect(parser.isPure(node, 0)).toBe(pure);
			expect(tap.mock.calls).toEqual([[node, 0]]);
		}
	});

	it("should read a directive and a member root", () => {
		const parser = new JavascriptParser("script");
		const literal = /** @type {SimpleLiteral} */ ({
			type: "Literal",
			value: "use strict",
			range: [1, 13]
		});
		const quoted = { ...literal, raw: "'use strict'" };
		// a parenthesized string starts after the statement does
		for (const [
			expression,
			range,
			directive
		] of /** @type {[Expression, [number, number], string | undefined][]} */ ([
			[quoted, [1, 14], "use strict"],
			[quoted, [0, 15], undefined],
			[literal, [1, 14], "use strict"],
			[{ type: "Identifier", name: "x" }, [1, 14], undefined]
		])) {
			expect(
				parser.getDirective({ type: "ExpressionStatement", range, expression })
			).toBe(directive);
		}
		const member = /** @type {MemberExpression} */ ({
			type: "MemberExpression",
			computed: false,
			optional: false,
			object: { type: "ThisExpression" },
			property: { type: "PrivateIdentifier", name: "x" }
		});
		expect(parser.getMemberExpressionRoot(member)).toBe(member);
	});

	it("should read a member chain", () => {
		const base = { type: "Identifier", name: "a", range: [0, 1] };
		const dotted = {
			type: "MemberExpression",
			computed: false,
			optional: false,
			object: base,
			property: { type: "Identifier", name: "b" },
			range: [0, 3]
		};
		const computed = /** @type {MemberExpression} */ ({
			type: "MemberExpression",
			computed: true,
			optional: true,
			object: dotted,
			property: { type: "Literal", value: "c" },
			range: [0, 9]
		});
		const result = new JavascriptParser("auto").extractMemberExpressionChain(
			computed
		);
		expect(result).toMatchObject({
			members: ["c", "b"],
			membersOptionals: [true, false],
			memberRanges: [
				[0, 3],
				[0, 1]
			]
		});
		expect(result.object).toBe(base);
	});

	describe("getImportAttributes", () => {
		const { getImportAttributes } = JavascriptParser;

		/**
		 * @param {string} name a key
		 * @param {string | ObjectExpression} value its value
		 * @param {{ quoted?: boolean, computed?: boolean }=} how whether the key is a string literal, and whether it is computed
		 * @returns {Property} the property
		 */
		const property = (name, value, { quoted, computed = false } = {}) => ({
			type: "Property",
			computed,
			kind: "init",
			method: false,
			shorthand: false,
			key: quoted
				? { type: "Literal", value: name }
				: { type: "Identifier", name },
			value: typeof value === "string" ? { type: "Literal", value } : value
		});

		/**
		 * @param {...Property} properties the properties
		 * @returns {ObjectExpression} the object
		 */
		const objectOf = (...properties) => ({
			type: "ObjectExpression",
			properties
		});

		/**
		 * @param {...Property} properties the options' properties
		 * @returns {ImportAttributes | undefined} the attributes of an `import()` with those options, or with none
		 */
		const attributesOf = (...properties) =>
			getImportAttributes(
				/** @type {ImportExpression} */ ({
					type: "ImportExpression",
					source: { type: "Literal", value: "./a" },
					options: properties.length === 0 ? undefined : objectOf(...properties)
				})
			);

		it("should read `with` and legacy `assert` attributes of an import() object", () => {
			expect(
				attributesOf(property("with", objectOf(property("type", "json"))))
			).toEqual({ type: "json" });
			const quoted = { quoted: true };
			const legacy = /** @type {ImportAttributes} */ (
				attributesOf(
					property("assert", objectOf(property("type", "css", quoted)), quoted)
				)
			);
			expect([legacy.type, legacy._isLegacyAssert]).toEqual(["css", true]);
		});

		it("should skip an import() without attributes", () => {
			expect(attributesOf()).toBeUndefined();
			expect(
				attributesOf(
					property("with", "", { computed: true }),
					property("other", "x")
				)
			).toBeUndefined();
			expect(attributesOf(property("with", objectOf()))).toBeUndefined();
		});

		it("should read a declaration's attributes", () => {
			const node = /** @type {ImportDeclaration} */ ({
				type: "ImportDeclaration",
				specifiers: [],
				source: { type: "Literal", value: "./a" },
				attributes: [
					{
						type: "ImportAttribute",
						key: { type: "Identifier", name: "type" },
						value: { type: "Literal", value: "json" }
					}
				]
			});
			expect(getImportAttributes(node)).toEqual({ type: "json" });
			expect(getImportAttributes({ ...node, attributes: [] })).toBeUndefined();
		});
	});
});
