/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { nodeTypeName } = require("./SourceProcessor");

/** @import { NodePathReads, NodeTypes } from "./SourceProcessor.js" */

/** @type {WeakSet<Error>} errors that name their node, which an outer walk leaves as they are */
const located = new WeakSet();

/**
 * Adds the node a visitor threw at to its error's message and stack. What is no
 * error, or has no message of its own to write, stays as it is.
 * @param {ThrownValue} error what the visitor threw
 * @param {Pick<NodePathReads<number, never>, "type" | "loc">} path the path, at the node
 * @param {NodeTypes} nodeTypes the language's `NodeType`
 * @returns {ThrownValue} the same value, to throw again
 */
const locateVisitorError = (error, path, nodeTypes) => {
	if (!(error instanceof Error) || located.has(error)) return error;
	const own = Object.getOwnPropertyDescriptor(error, "message");
	if (own === undefined || !own.writable) return error;
	located.add(error);
	const { message, stack } = error;
	const [line, column] = path.loc();
	const at = ` (in the visitor of ${nodeTypeName(
		nodeTypes,
		path.type()
	)} at ${line}:${column})`;
	error.message = `${message}${at}`;
	// The stack holds the message as it was when the error was made. A read-only
	// one stays so, where assigning would throw in place of the visitor's error.
	if (typeof stack === "string" && stack.includes(message)) {
		Reflect.set(
			error,
			"stack",
			stack.replace(message, () => error.message)
		);
	}
	return error;
};

module.exports = locateVisitorError;
