/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What a module may import of a CommonJS file by name. Node.js tells that from
 * the file's text before it runs it; webpack only when it runs.
 */

const { Field, Flag, NodeType } =
	require("../../../lib/javascript/syntax").parser;

/** @import { JavascriptNodeReader } from "../../../lib/javascript/JavascriptParser.js" */

/**
 * What a CommonJS file seems to export.
 * @typedef {object} CommonJsExports
 * @property {Set<string>} names the names it does
 * @property {Set<string>} requests what it requires to export all of
 */

/**
 * @param {JavascriptNodeReader} site the tree
 * @param {number} node an expression
 * @returns {string} the names it reads one off another with dots between, `""` for any other
 */
const dottedName = (site, node) => {
	if (site.type(node) === NodeType.Identifier) return site.name(node);
	if (site.type(node) !== NodeType.MemberExpression) return "";
	const object = dottedName(site, site.field(0, Field.object, node));
	const property = site.field(0, Field.property, node);
	const name = !site.flag(Flag.computed, node)
		? site.name(property)
		: site.type(property) === NodeType.Literal
			? String(site.value(property))
			: "";
	return object === "" || name === "" ? "" : `${object}.${name}`;
};

/**
 * @param {JavascriptNodeReader} site the tree
 * @param {number} node an expression
 * @param {CommonJsExports} found where what it requires goes, when it is such a call
 * @returns {void}
 */
const addRequired = (site, node, found) => {
	if (site.type(node) !== NodeType.CallExpression) return;
	const request = site.field(0, Field.arguments, node);
	if (
		dottedName(site, site.field(0, Field.callee, node)) === "require" &&
		request !== 0 &&
		site.type(request) === NodeType.Literal
	) {
		found.requests.add(String(site.value(request)));
	}
};

/**
 * @param {string} target what is written to
 * @param {CommonJsExports} found where its name goes, when it is an export
 * @returns {void}
 */
const addName = (target, found) => {
	const name = /^(?:module\.)?exports\.([^.]+)$/.exec(target);
	if (name !== null) found.names.add(name[1]);
};

/**
 * @param {JavascriptNodeReader} site the tree
 * @param {number} value the object literal a file exports
 * @param {CommonJsExports} found where its names go
 * @returns {void}
 */
const addLiteral = (site, value, found) => {
	const count = site.fieldCount(Field.properties, value);
	for (let i = 0; i < count; i++) {
		const item = site.field(i, Field.properties, value);
		if (site.type(item) !== NodeType.Property) {
			addRequired(site, site.field(0, Field.argument, item), found);
			continue;
		}
		if (site.flag(Flag.computed, item)) continue;
		const key = site.field(0, Field.key, item);
		found.names.add(
			site.type(key) === NodeType.Literal
				? String(site.value(key))
				: site.name(key)
		);
	}
};

/**
 * @param {JavascriptNodeReader} site the tree
 * @param {number} node a node of a file
 * @param {CommonJsExports} found where what it exports goes
 * @returns {void}
 */
const addExports = (site, node, found) => {
	const type = site.type(node);
	if (type === NodeType.AssignmentExpression) {
		const target = dottedName(site, site.field(0, Field.left, node));
		addName(target, found);
		if (target !== "module.exports") return;
		const value = site.field(0, Field.right, node);
		addRequired(site, value, found);
		if (site.type(value) === NodeType.ObjectExpression) {
			addLiteral(site, value, found);
		}
		return;
	}
	if (type !== NodeType.CallExpression) return;
	const first = site.field(0, Field.arguments, node);
	if (first === 0) return;
	const callee = dottedName(site, site.field(0, Field.callee, node));
	if (callee === "Object.defineProperty") {
		const name = site.field(1, Field.arguments, node);
		if (name !== 0 && site.type(name) === NodeType.Literal) {
			addName(`${dottedName(site, first)}.${String(site.value(name))}`, found);
		}
	} else if (/(?:^|\.)__export(?:Star)?$/.test(callee)) {
		addRequired(site, first, found);
	}
};

module.exports = { addExports };
