"use strict";

const { SyntaxTree } = require("../../../../lib/javascript/syntax-parser");

/** @import Compiler from "../../../../lib/Compiler.js" */
/** @import { Configuration } from "../../../../" */
/** @import JavascriptParser from "../../../../lib/javascript/JavascriptParser.js" */
/** @import { Expression } from "estree" */

const PLUGIN_NAME = "node-id-api";

/**
 * Taps `ID_PROBE(...)` with a path tap calling the parser's node id forms, and
 * replaces the call with what they returned, counting the ESTree objects made.
 * @param {JavascriptParser} parser the parser
 * @param {Compiler["webpack"]} webpack the webpack the compiler runs
 * @returns {void}
 */
const tapParser = (parser, webpack) => {
	const { Field, NodeType } = webpack.javascript.syntax.parser;
	/** @type {Record<number, string>} */
	const typeNames = {};
	for (const [name, type] of Object.entries(NodeType)) typeNames[type] = name;
	const tap = { name: PLUGIN_NAME, path: /** @type {const} */ (true) };
	let program = 0;
	parser.hooks.program.tap(tap, (path, node) => {
		program = node;
	});
	/** @type {string[]} */
	const walkedMembers = [];
	parser.hooks.expression.for("chain.a.b").tap(tap, () => {
		walkedMembers.push("chain.a.b");
	});
	parser.hooks.expression.for("chain.a").tap(tap, () => {
		walkedMembers.push("chain.a");
	});
	parser.hooks.expression.for("swapped").tap(tap, () => {
		walkedMembers.push("swapped");
	});
	parser.hooks.collectDestructuringAssignmentProperties.tap(
		tap,
		(path, node) =>
			path.type(node) === NodeType.MemberExpression ? true : undefined
	);
	parser.hooks.call.for("ID_PROBE").tap(tap, (path, node) => {
		/** @type {number[]} */
		const strings = [];
		const count = path.fieldCount(Field.arguments, node);
		for (let i = 3; i < count; i++) {
			strings.push(path.field(i, Field.arguments, node));
		}
		// the deprecated object forms, read before the count starts
		const fromObjects = JSON.stringify(
			strings.map((id) =>
				parser.parseCalculatedString(
					/** @type {Expression} */ (path.object(id))
				)
			)
		);
		const { estree: original } = SyntaxTree.prototype;
		let estreeObjects = 0;
		SyntaxTree.prototype.estree = function estree(/** @type {number} */ id) {
			estreeObjects++;
			return original.call(this, id);
		};
		try {
			const member = path.field(0, Field.arguments, node);
			const call = path.field(1, Field.arguments, node);
			const assignment = path.field(2, Field.arguments, node);
			const root = parser.getMemberExpressionRoot(member);
			const chain = parser.extractMemberExpressionChain(member);
			const info = parser.getMemberExpressionInfo(
				call,
				webpack.javascript.JavascriptParser.ALLOWED_MEMBER_TYPES_ALL
			);
			/** @type {string[]} */
			const declared = [];
			const declaration = path.field(2, Field.body, program);
			parser.enterDeclaration(declaration, (name, ident) => {
				declared.push(`${name}:${typeof ident === "number"}`);
			});
			const destructuring = parser.enterDestructuringAssignment(
				path.field(0, Field.left, assignment),
				path.field(0, Field.right, assignment)
			);
			parser.walkMemberExpressionWithExpressionName(
				member,
				"chain.a.b.c",
				"chain",
				["a", "b", "c"],
				() => true
			);
			const calculated = strings.map((id) => parser.parseCalculatedString(id));
			const result = {
				string: parser.parseString(strings[0]),
				notString: (() => {
					try {
						return parser.parseString(member);
					} catch (err) {
						return /** @type {Error} */ (err).message;
					}
				})(),
				sameAsObjects: JSON.stringify(calculated) === fromObjects,
				calculated: calculated.map(
					({ value, code, conditional }) =>
						`${value}:${code}:${conditional && conditional.map((item) => item.value).join("|")}`
				),
				statementPath: (parser.statementPathNodes || []).map(
					(id) => typeNames[path.type(id)]
				),
				prevStatement:
					typeNames[
						path.type(/** @type {number} */ (parser.prevStatementNode))
					],
				directive: parser.getDirective(path.field(0, Field.body, program)),
				notDirective: parser.getDirective(declaration) || "none",
				root: `${typeNames[path.type(root)]}:${path.name(root)}`,
				chain: {
					members: chain.members,
					object: typeNames[path.type(chain.object)],
					ranges: chain.memberRanges.length
				},
				callNode:
					info && info.type === "call"
						? typeNames[path.type(info.callNode)]
						: undefined,
				declared,
				destructuring: typeof destructuring,
				walkedMembers,
				estreeObjects
			};
			// the deprecated getter hands the live walk stack, as before ids
			const legacyPath = parser.statementPath;
			const statementPathLive =
				legacyPath !== undefined &&
				legacyPath === parser.statementPath &&
				typeof legacyPath[0] === "object" &&
				parser.statementPathNodes !== undefined &&
				typeNames[path.type(parser.statementPathNodes[0])] ===
					legacyPath[0].type;
			// an edit to the previous statement's object reaches the ASI check:
			// cutting `let d;` back to `let ` puts an ASI position at the next start
			const legacyPrevious =
				/** @type {import("estree").Statement} */
				(parser.prevStatement);
			const statementStart = path.range(
				/** @type {number[]} */ (parser.statementPathNodes)[0]
			)[0];
			const originalRange = /** @type {[number, number]} */ (
				legacyPrevious.range
			);
			const asiBefore = parser.isAsiPosition(statementStart);
			legacyPrevious.range = [originalRange[0], originalRange[1] - 2];
			const asiAfter = parser.isAsiPosition(statementStart);
			legacyPrevious.range = originalRange;
			const prevStatementKept = !asiBefore && asiAfter;
			// after the legacy read made the entry an object, ids still compare
			const statementLevelAfterLegacy = parser.isStatementLevelExpression(
				parser.statementPathNodes[0]
			);
			// a child the plugin swapped into that object is the one compared
			const legacyStatement =
				/** @type {import("estree").ExpressionStatement} */
				(/** @type {import("estree").Statement[]} */ (legacyPath)[0]);
			const originalExpression = legacyStatement.expression;
			legacyStatement.expression = /** @type {import("estree").Identifier} */ (
				/** @type {import("estree").VariableDeclaration} */ (legacyPrevious)
					.declarations[0].id
			);
			const swappedChildCompared =
				parser.isStatementLevelExpression(
					path.field(
						0,
						Field.id,
						path.field(0, Field.declarations, parser.prevStatementNode)
					)
				) &&
				!parser.isStatementLevelExpression(
					path.field(0, Field.expression, parser.statementPathNodes[0])
				);
			legacyStatement.expression = originalExpression;
			// the deprecated object form walks what `onUnhandled` put in the object
			/** @type {import("estree").MemberExpression} */
			const edited = {
				type: "MemberExpression",
				object: { type: "Identifier", name: "original", range: [0, 0] },
				property: { type: "Identifier", name: "x", range: [0, 0] },
				computed: false,
				optional: false,
				range: [0, 0]
			};
			parser.walkMemberExpressionWithExpressionName(
				edited,
				"original.x",
				"original",
				["x"],
				() => {
					edited.object = {
						type: "Identifier",
						name: "swapped",
						range: [0, 0]
					};
					return false;
				}
			);
			// ids exist only during a walk: none before or after one
			const fresh = new webpack.javascript.JavascriptParser();
			fresh.statementPath = [legacyPrevious];
			const idsOutsideWalk = [
				fresh.statementPathNodes,
				fresh.prevStatementNode
			];
			// with no tree, objects are still compared as objects
			const statementObject =
				/** @type {import("estree").ExpressionStatement} */ ({
					type: "ExpressionStatement",
					expression: { type: "Identifier", name: "e" }
				});
			fresh.statementPath = [statementObject];
			const statementLevelWithoutTree = fresh.isStatementLevelExpression(
				statementObject.expression
			);
			const dep = new webpack.dependencies.ConstDependency(
				JSON.stringify({
					...result,
					statementPathLive,
					prevStatementKept,
					statementLevelAfterLegacy,
					swappedChildCompared,
					statementLevelWithoutTree,
					walkedMembers,
					idsOutsideWalk
				}),
				path.range(node)
			);
			dep.loc = parser.getLocation(node);
			parser.state.module.addPresentationalDependency(dep);
			return true;
		} finally {
			SyntaxTree.prototype.estree = original;
		}
	});
};

/**
 * Taps every JavaScript parser the compilation makes.
 * @param {Compiler} compiler the compiler
 * @returns {void}
 */
const plugin = (compiler) => {
	compiler.hooks.compilation.tap(
		PLUGIN_NAME,
		(compilation, { normalModuleFactory }) => {
			normalModuleFactory.hooks.parser
				.for("javascript/auto")
				.tap(PLUGIN_NAME, (parser) =>
					tapParser(/** @type {JavascriptParser} */ (parser), compiler.webpack)
				);
		}
	);
};

/** @type {Configuration} */
module.exports = {
	plugins: [plugin]
};
