/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Computes the members of a TypeScript enum, as TypeScript does.
 */

const syntax = require("../../../lib/javascript/syntax");

const { Field, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */

/** @typedef {string | number} EnumValue */

/**
 * @typedef {object} EnumMember
 * @property {number} node the member
 * @property {string} name its name
 * @property {EnumValue | null} value what it is, `null` when only running tells
 */

/** @typedef {Map<string, Map<string, EnumValue | null>>} KnownEnums the members of each enum met so far, by its name */

/**
 * @param {string} operator an operator
 * @param {number} left a number
 * @param {number} right another
 * @returns {number | null} what it gives, `null` for one no enum folds
 */
const compute = (operator, left, right) => {
	switch (operator) {
		case "+":
			return left + right;
		case "-":
			return left - right;
		case "*":
			return left * right;
		case "/":
			return left / right;
		case "%":
			return left % right;
		case "**":
			return left ** right;
		case "|":
			return left | right;
		case "&":
			return left & right;
		case "^":
			return left ^ right;
		case "<<":
			return left << right;
		case ">>":
			return left >> right;
		case ">>>":
			return left >>> right;
		default:
			return null;
	}
};

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node what a member is given
 * @param {Map<string, EnumValue | null>} own the members before it
 * @param {KnownEnums} known the enums met so far
 * @returns {EnumValue | null} its value, `null` when only running tells
 */
const evaluate = (site, node, own, known) => {
	const type = site.type(node);
	if (type === NodeType.Literal) {
		const value = site.value(node);
		return typeof value === "string" || typeof value === "number"
			? value
			: null;
	}
	if (type === NodeType.TemplateLiteral) {
		return site.fieldCount(Field.expressions, node) === 0
			? /** @type {{ cooked: string }} */ (
					site.value(site.field(0, Field.quasis, node))
				).cooked
			: null;
	}
	if (type === NodeType.Identifier) {
		const value = own.get(site.name(node));
		return value === undefined ? null : value;
	}
	if (type === NodeType.MemberExpression) {
		const object = site.field(0, Field.object, node);
		const property = site.field(0, Field.property, node);
		const members =
			site.type(object) === NodeType.Identifier
				? known.get(site.name(object))
				: undefined;
		const key =
			site.type(property) === NodeType.Literal
				? String(site.value(property))
				: site.name(property);
		const value = members === undefined ? undefined : members.get(key);
		return value === undefined ? null : value;
	}
	if (type === NodeType.UnaryExpression) {
		const value = evaluate(
			site,
			site.field(0, Field.argument, node),
			own,
			known
		);
		if (typeof value !== "number") return null;
		const operator = site.textOf(Part.operator, node);
		return operator === "-"
			? -value
			: operator === "~"
				? ~value
				: operator === "+"
					? value
					: null;
	}
	if (type !== NodeType.BinaryExpression) return null;
	const left = evaluate(site, site.field(0, Field.left, node), own, known);
	const right = evaluate(site, site.field(0, Field.right, node), own, known);
	const operator = String(site.textOf(Part.operator, node));
	if (left === null || right === null) return null;
	if (typeof left === "number" && typeof right === "number") {
		return compute(operator, left, right);
	}
	return operator === "+" ? `${left}${right}` : null;
};

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node an enum
 * @param {KnownEnums} known the enums met so far, to which it is added
 * @returns {EnumMember[]} its members
 */
const membersOf = (site, node, known) => {
	const name = site.name(site.field(0, Field.id, node));
	const body = site.field(0, Field.body, node);
	/** @type {Map<string, EnumValue | null>} */
	const own = new Map(known.get(name));
	known.set(name, own);
	/** @type {EnumMember[]} */
	const members = [];
	/** @type {EnumValue | null} */
	let last = -1;
	for (let i = 0; i < site.fieldCount(Field.members, body); i++) {
		const member = site.field(i, Field.members, body);
		const id = site.field(0, Field.id, member);
		const key =
			site.type(id) === NodeType.Identifier
				? site.name(id)
				: String(site.value(id));
		const initializer = site.field(0, Field.initializer, member);
		last =
			initializer !== 0
				? evaluate(site, initializer, own, known)
				: typeof last === "number"
					? last + 1
					: null;
		own.set(key, last);
		members.push({ node: member, name: key, value: last });
	}
	return members;
};

/**
 * @param {EnumValue | null | undefined} value a member's value
 * @returns {boolean} whether an `i32` holds it
 */
const isInteger = (value) =>
	typeof value === "number" && (value | 0) === value && !Object.is(value, -0);

/**
 * @param {EnumMember[]} members an enum's members
 * @param {boolean} isStrict whether the strict mode reads the type
 * @returns {string | null} the type of its values, `null` where the strict mode has none for them
 */
const typeOfMembers = (members, isStrict) => {
	const values = members.map(({ value }) => value);
	if (values.every((value) => typeof value === "string")) return "string";
	if (isStrict && values.every(isInteger)) return "i32";
	if (values.every((value) => typeof value !== "string")) return "number";
	return isStrict ? null : "number | string";
};

/**
 * @param {EnumValue} value a value
 * @returns {string} a literal of it
 */
const literalOf = (value) =>
	typeof value === "string"
		? JSON.stringify(value)
		: Object.is(value, -0)
			? "-0"
			: String(value);

module.exports = { literalOf, membersOf, typeOfMembers };
