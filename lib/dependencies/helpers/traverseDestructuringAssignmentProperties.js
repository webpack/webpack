/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/**
 * @import {
 * 	DestructuringAssignmentProperties,
 * 	DestructuringAssignmentProperty
 * } from "../../javascript/JavascriptParser.js"
 */

/**
 * Deep first traverse the properties of a destructuring assignment.
 * @param {DestructuringAssignmentProperties} properties destructuring assignment properties
 * @param {((stack: DestructuringAssignmentProperty[]) => void) | undefined=} onLeftNode on left node callback
 * @param {((stack: DestructuringAssignmentProperty[]) => void) | undefined=} enterNode enter node callback
 * @param {((stack: DestructuringAssignmentProperty[]) => void) | undefined=} exitNode exit node callback
 * @param {DestructuringAssignmentProperty[] | undefined=} stack stack of the walking nodes
 */
function traverseDestructuringAssignmentProperties(
	properties,
	onLeftNode,
	enterNode,
	exitNode,
	stack = []
) {
	for (const property of properties) {
		stack.push(property);
		if (enterNode) enterNode(stack);
		if (property.pattern && property.pattern.size > 0) {
			traverseDestructuringAssignmentProperties(
				property.pattern,
				onLeftNode,
				enterNode,
				exitNode,
				stack
			);
		} else if (onLeftNode) {
			onLeftNode(stack);
		}
		if (exitNode) exitNode(stack);
		stack.pop();
	}
}

module.exports = traverseDestructuringAssignmentProperties;
