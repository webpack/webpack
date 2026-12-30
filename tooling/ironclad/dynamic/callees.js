/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * How an error names what was called, constructed or taken apart: V8 prints
 * the expression, short of what has no name.
 */

const syntax = require("../../../lib/javascript/syntax");
const { fieldOf, listOf } = require("./scopes");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */

const NAMELESS = "(intermediate value)";
// The program keeps each text, so a larger literal is left nameless.
const LONGEST_LITERAL = 100;

/**
 * Prints expressions of one file.
 */
class CalleePrinter {
	/**
	 * @param {SyntaxTree} site the file's tree
	 * @param {string} source its source
	 * @param {{ has: (node: number) => boolean }} known the calls already made, which leave no name
	 */
	constructor(site, source, known) {
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {string} */
		this.source = source;
		/** @type {{ has: (node: number) => boolean }} */
		this.known = known;
	}

	/**
	 * @param {number} node a unary expression
	 * @returns {string} it, computed when that is of a literal
	 */
	unary(node) {
		const { site } = this;
		const operator = String(site.textOf(Part.operator, node));
		const operand = fieldOf(site, Field.argument, node);
		const text = this.print(operand);
		if (operator === "!" && (text === "true" || text === "false")) {
			return String(text === "false");
		}
		const value = text === "" ? Number.NaN : Number(text);
		if (!Number.isNaN(value)) {
			switch (operator) {
				case "-":
					return String(-value);
				case "+":
					return String(value);
				case "~":
					return String(~value);
				case "!":
					return String(!value);
			}
		}
		return `(${operator}${/^[a-z]/.test(operator) ? " " : ""}${text})`;
	}

	/**
	 * @param {number} node an expression of two operands
	 * @returns {string} it, those of the same operator side by side
	 */
	binary(node) {
		const { site } = this;
		const operator = site.textOf(Part.operator, node);
		let at = node;
		let text = "";
		while (
			site.type(at) === site.type(node) &&
			site.textOf(Part.operator, at) === operator &&
			text.length <= LONGEST_LITERAL
		) {
			text = ` ${operator} ${this.print(fieldOf(site, Field.right, at))}${text}`;
			at = fieldOf(site, Field.left, at);
		}
		return text.length > LONGEST_LITERAL
			? NAMELESS
			: `(${this.print(at)}${text})`;
	}

	/**
	 * @param {number[]} items some expressions, `0` for a hole
	 * @param {string} before what comes first
	 * @param {string} between what comes between two
	 * @param {string} after what comes last
	 * @returns {string} them all
	 */
	list(items, before, between, after) {
		let text = before;
		for (let i = 0; i < items.length; i++) {
			if (i !== 0) text += between;
			text += items[i] === 0 ? NAMELESS : this.print(items[i]);
			if (text.length > LONGEST_LITERAL) return NAMELESS;
		}
		return text + after;
	}

	/**
	 * @param {number} node a member expression
	 * @returns {string} it
	 */
	member(node) {
		const { site } = this;
		const object = this.print(fieldOf(site, Field.object, node));
		const property = fieldOf(site, Field.property, node);
		const mark = site.flag(Flag.optional, node) ? "?." : "";
		if (!site.flag(Flag.computed, node)) {
			return site.type(property) === NodeType.PrivateIdentifier
				? `${object}${mark}[#${site.name(property)}]`
				: `${object}${mark || "."}${site.name(property)}`;
		}
		const key = this.print(property);
		return /^"[^]*"$/.test(key)
			? `${object}${mark || "."}${key.slice(1, -1)}`
			: `${object}${mark}[${key}]`;
	}

	/**
	 * @param {number} node an expression
	 * @returns {string} it as an error names it
	 */
	print(node) {
		const { site } = this;
		if (this.known.has(node)) return NAMELESS;
		switch (site.type(node)) {
			case NodeType.Identifier:
				return site.name(node);
			case NodeType.ThisExpression:
				return "this";
			case NodeType.MetaProperty:
				return site.name(fieldOf(site, Field.meta, node)) === "new"
					? ".new.target"
					: NAMELESS;
			case NodeType.ParenthesizedExpression:
				return this.print(fieldOf(site, Field.expression, node));
			case NodeType.MemberExpression:
				return this.member(node);
			case NodeType.CallExpression: {
				const callee = fieldOf(site, Field.callee, node);
				return `${site.type(callee) === NodeType.Super ? "super" : this.print(callee)}(...)`;
			}
			case NodeType.TaggedTemplateExpression:
				return `${this.print(fieldOf(site, Field.tag, node))}(...)`;
			case NodeType.Literal: {
				const value = site.value(node);
				if (typeof value === "string") {
					return value.length > LONGEST_LITERAL ? NAMELESS : `"${value}"`;
				}
				const text = this.source.slice(site.start(node), site.end(node));
				if (text[0] === "/") return text;
				return typeof value === "bigint" ? NAMELESS : String(value);
			}
			case NodeType.TemplateLiteral: {
				const items = listOf(site, Field.expressions, node);
				if (items.length > 0) return this.list(items, "", "", "");
				const { cooked } = /** @type {{ cooked: string }} */ (
					site.value(listOf(site, Field.quasis, node)[0])
				);
				return cooked.length > LONGEST_LITERAL ? NAMELESS : `"${cooked}"`;
			}
			case NodeType.ArrayExpression:
				return this.list(listOf(site, Field.elements, node), "[", ",", "]");
			case NodeType.SpreadElement:
				return `(...${this.print(fieldOf(site, Field.argument, node))})`;
			case NodeType.ObjectExpression: {
				const { length } = listOf(site, Field.properties, node);
				return length > 3 ? NAMELESS : `{${NAMELESS.repeat(length)}}`;
			}
			case NodeType.UnaryExpression:
				return this.unary(node);
			case NodeType.UpdateExpression: {
				const operator = site.textOf(Part.operator, node);
				const target = this.print(fieldOf(site, Field.argument, node));
				return site.flag(Flag.prefix, node)
					? `(${operator}${target})`
					: `(${target}${operator})`;
			}
			case NodeType.BinaryExpression:
			case NodeType.LogicalExpression:
				return this.binary(node);
			case NodeType.SequenceExpression:
				return this.list(
					listOf(site, Field.expressions, node),
					"(",
					" , ",
					")"
				);
			case NodeType.ConditionalExpression:
				return NAMELESS.repeat(3);
			case NodeType.AssignmentExpression: {
				const target = fieldOf(site, Field.left, node);
				return site.type(target) === NodeType.Identifier ||
					site.type(target) === NodeType.MemberExpression
					? this.print(target)
					: NAMELESS;
			}
		}
		return NAMELESS;
	}
}

module.exports = { CalleePrinter };
