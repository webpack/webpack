"use strict";

/** @import { JavascriptPath as NodePath, TreeValue } from "../../../../lib/javascript/syntax-parser.js" */
/** @import { JsonValue } from "../../../../lib/fs/fs.js" */

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the JavaScript parser's enums
 * @returns {Record<number, (at: NodePath) => void>} visitors logging what a path answers of its node and of others
 */
const readings = (log, enums) => {
	const { Field, Flag, NodeType, Part } = enums;
	const names = new Map(Object.keys(NodeType).map((name) => [NodeType[name], name]));
	/**
	 * @param {string} what what is read
	 * @param {...(TreeValue | JsonValue | undefined)} values what the path answers
	 * @returns {void}
	 */
	const say = (what, ...values) => {
		log.push(`${what}: ${JSON.stringify(values)}`);
	};
	/**
	 * @param {NodePath} at the path
	 * @param {number} node a node
	 * @returns {string | undefined} its type's name
	 */
	const typeOf = (at, node) => names.get(at.type(node));
	return {
		[NodeType.Program]: (at) => {
			say("program", at.parent, at.childCount(), typeOf(at, at.child(1)), at.child(9), at.textOf(Part.sourceType));
			say("children", ...at.children().map((child) => typeOf(at, child)));
		},
		[NodeType.ImportDeclaration]: (at) => {
			say("import", at.value(at.field(0, Field.source)), at.fieldCount(Field.specifiers));
			say("without the part", at.rangeOf(Part.raw), at.startOf(Part.raw), at.endOf(Part.raw));
		},
		[NodeType.MemberExpression]: (at) => {
			say("member", at.flag(Flag.computed), at.flag(Flag.optional), typeOf(at, at.parent));
			say("within a loop, a function", at.within(NodeType.ForOfStatement), at.within(NodeType.FunctionDeclaration));
		},
		[NodeType.FunctionDeclaration]: (at) => {
			say("function", at.range(), at.start(), at.end(), at.loc(), at.name(at.field(0, Field.id)));
			say("without a name or value", at.name(), at.value());
			say("params z, w", typeOf(at, at.fieldNamed(Field.params, "z")), at.fieldNamed(Field.params, "w"));
			say("source between", at.source(at.start(), at.start() + 8));
		},
		[NodeType.Identifier]: (at) => {
			if (at.name() === "z") say("state", at.state);
		}
	};
};

module.exports = { readings };
