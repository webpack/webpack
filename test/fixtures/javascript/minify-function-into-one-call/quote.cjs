"use strict";
// Fixed exercised quote probe only. This reports provenance; it never rewrites stdout.
const fs = require("fs");
const crypto = require("crypto");
const acorn = require("acorn");
/** @typedef {import("acorn").AnyNode} Node */
/** @typedef {{kind: "sum", left: Sum, right: Sum} | {kind: "localLength"} | {kind: "parameter", index: number}} Sum */
/** @typedef {{parameters: number, originalFixedFixture?: boolean, local?: string, value?: {value: string, representation: string}, canonicalRemainder?: Sum}} Callback */
/** @typedef {{hash: string, actualNullHandler: boolean, callback: Callback | null, noCallbackExecution: boolean, caughtWrites: string[]}} Flow */
/** @typedef {{lines: string[], threw: {name: string, message: string} | null, goal: "script" | "module", namespace: string[] | null, probe: {strict: boolean, arguments: boolean}}} Receipt */
const original = fs.readFileSync(__dirname + "/late-quoted.mjs", "utf8");
/** @param {string} value the program */
const sha = (value) => crypto.createHash("sha256").update(value).digest("hex");
/** @param {Node | null | undefined} node a child
 * @param {string} object its exact object name
 * @param {string} property its property
 * @returns {boolean} whether it is the fixed member
 */
function member(node, object, property) {
	return (
		node?.type === "MemberExpression" &&
		!node.computed &&
		!node.optional &&
		node.object.type === "Identifier" &&
		node.object.name === object &&
		node.property.type === "Identifier" &&
		node.property.name === property
	);
}
/** @param {Node | null | undefined} handler the caught native error
 * @returns {boolean} whether only its name and message are logged
 */
function catchProof(handler) {
	if (
		handler?.type !== "CatchClause" ||
		handler.param?.type !== "Identifier" ||
		handler.body.body.length !== 1
	)
		return false;
	const statement = handler.body.body[0];
	const call =
		statement.type === "ExpressionStatement" ? statement.expression : null;
	return (
		call?.type === "CallExpression" &&
		!call.optional &&
		member(call.callee, "console", "log") &&
		call.arguments.length === 3 &&
		call.arguments[0].type === "Literal" &&
		call.arguments[0].value === "caught" &&
		member(call.arguments[1], handler.param.name, "name") &&
		member(call.arguments[2], handler.param.name, "message")
	);
}
/** @param {Node} node the one push argument
 * @returns {{value: string, representation: string} | null} its exact scalar proof
 */
function callbackValue(node) {
	if (node.type === "Literal" && node.value === "1000")
		return { value: "1000", representation: "literal" };
	if (
		node.type !== "CallExpression" ||
		node.optional ||
		node.arguments.length !== 1 ||
		node.arguments[0].type !== "Literal" ||
		node.arguments[0].value !== 1
	)
		return null;
	const fn = node.callee;
	if (
		fn.type !== "FunctionExpression" ||
		fn.id ||
		fn.async ||
		fn.generator ||
		fn.params.length !== 1 ||
		fn.params[0].type !== "Identifier" ||
		fn.body.body.length !== 1 ||
		fn.body.body[0].type !== "ReturnStatement"
	)
		return null;
	const value = fn.body.body[0].argument;
	return value?.type === "BinaryExpression" &&
		value.operator === "+" &&
		value.left.type === "Identifier" &&
		value.left.name === fn.params[0].name &&
		value.right.type === "Literal" &&
		value.right.value === "000"
		? { value: "1000", representation: "literal-actual operator return" }
		: null;
}
/** @param {Node} fn the never-executed callback
 * @returns {Callback | null} its fixed body and binding relation
 */
function callbackProof(fn) {
	if (
		fn?.type !== "FunctionExpression" ||
		fn.id ||
		fn.async ||
		fn.generator ||
		fn.params.length !== 8 ||
		fn.params.some((param) => param.type !== "Identifier") ||
		fn.body.body.length !== 2
	)
		return null;
	const head = fn.body.body[0];
	const tail = fn.body.body[1];
	if (
		head.type !== "VariableDeclaration" ||
		head.kind !== "var" ||
		head.declarations.length !== 1 ||
		head.declarations[0].id.type !== "Identifier" ||
		head.declarations[0].init?.type !== "ArrayExpression" ||
		head.declarations[0].init.elements.length !== 0 ||
		tail.type !== "ReturnStatement" ||
		tail.argument?.type !== "SequenceExpression" ||
		tail.argument.expressions.length !== 2
	)
		return null;
	const local = head.declarations[0].id.name;
	const params = fn.params;
	const call = tail.argument.expressions[0];
	if (
		call.type !== "CallExpression" ||
		call.optional ||
		!member(call.callee, local, "push") ||
		call.arguments.length !== 1
	)
		return null;
	const value = callbackValue(call.arguments[0]);
	if (value === null) return null;
	/** @param {Node} node the fixed returned addition
	 * @returns {Sum | null} its binding-only canonical form
	 */
	function sum(node) {
		if (node.type === "BinaryExpression" && node.operator === "+") {
			const left = sum(node.left);
			const right = sum(node.right);
			return left === null || right === null
				? null
				: { kind: "sum", left, right };
		}
		if (member(node, local, "length")) return { kind: "localLength" };
		if (node.type !== "Identifier") return null;
		const index = params.findIndex(
			(param) => param.type === "Identifier" && param.name === node.name
		);
		return index === -1 ? null : { kind: "parameter", index };
	}
	const remaining = sum(tail.argument.expressions[1]);
	return remaining === null
		? null
		: {
				parameters: 8,
				local: "fresh empty Array",
				value,
				canonicalRemainder: remaining
			};
}
/** @param {string} source the fixture or one phase
 * @param {"script" | "module"} sourceType its goal
 * @param {boolean} isOriginal whether it is the exact fixture
 * @returns {Flow | null} the complete call/catch flow
 */
function flow(source, sourceType, isOriginal) {
	const ast = acorn.parse(source, { ecmaVersion: "latest", sourceType });
	/** @type {Node | undefined} */
	let statement;
	/** @type {string | undefined} */
	let callee;
	if (isOriginal) {
		if (source !== original || ast.body.length !== 2) return null;
		const fn = ast.body[0];
		const invocation = ast.body[1];
		if (
			fn.type !== "FunctionDeclaration" ||
			fn.id === null ||
			fn.id === undefined ||
			fn.params.length !== 1 ||
			fn.params[0].type !== "Identifier" ||
			fn.body.body.length !== 1 ||
			invocation.type !== "ExpressionStatement" ||
			invocation.expression.type !== "CallExpression" ||
			invocation.expression.callee.type !== "Identifier" ||
			invocation.expression.callee.name !== fn.id.name ||
			invocation.expression.arguments.length !== 1 ||
			invocation.expression.arguments[0].type !== "Literal" ||
			invocation.expression.arguments[0].value !== null
		)
			return null;
		statement = fn.body.body[0];
		callee = fn.params[0].name;
	} else {
		if (ast.body.length !== 1) return null;
		statement = ast.body[0];
	}
	if (
		statement?.type !== "TryStatement" ||
		statement.finalizer ||
		statement.block.body.length !== 1 ||
		!catchProof(statement.handler)
	)
		return null;
	const expression = statement.block.body[0];
	if (
		expression.type !== "ExpressionStatement" ||
		expression.expression.type !== "CallExpression" ||
		expression.expression.optional
	)
		return null;
	const call = expression.expression;
	if (
		isOriginal
			? call.callee.type !== "Identifier" || call.callee.name !== callee
			: call.callee.type !== "Literal" || call.callee.value !== null
	)
		return null;
	if (call.arguments.length === 0 && !isOriginal)
		return {
			hash: sha(source),
			actualNullHandler: true,
			callback: null,
			noCallbackExecution: true,
			caughtWrites: ["caught", "nativeError.name", "nativeError.message"]
		};
	if (
		call.arguments.length !== 1 ||
		call.arguments[0].type !== "FunctionExpression" ||
		call.arguments[0].params.length !== 8
	)
		return null;
	const callback = isOriginal
		? { parameters: 8, originalFixedFixture: true }
		: callbackProof(call.arguments[0]);
	return callback === null
		? null
		: {
				hash: sha(source),
				actualNullHandler: true,
				callback,
				noCallbackExecution: true,
				caughtWrites: ["caught", "nativeError.name", "nativeError.message"]
			};
}
/** @param {string} source the exact fixture
 * @param {string} control a frozen phase
 * @param {string} candidate the candidate phase
 * @param {"script" | "module"} goal the actual goal
 * @param {Receipt} sourceReceipt its raw native output
 * @param {Receipt} controlReceipt the frozen phase output
 * @param {Receipt} candidateReceipt the candidate output
 * @returns {{valid: boolean, reason?: string, proofs: {source: Flow | null, control: Flow | null, candidate: Flow | null}, rawDifference?: boolean, engineKind?: string, callbackExecution?: boolean, customPrefix?: string, customErrorOrMessageOverride?: boolean, canonicalBindingChangeCredit?: number, stdoutNormalization?: boolean}} whether this exact native quote is certified
 */
function pair(
	source,
	control,
	candidate,
	goal,
	sourceReceipt,
	controlReceipt,
	candidateReceipt
) {
	const proofs = {
		source: flow(source, goal, true),
		control: flow(control, goal, false),
		candidate: flow(candidate, goal, false)
	};
	if (!proofs.source || !proofs.control || !proofs.candidate)
		return { valid: false, reason: "fixed quote AST certificate", proofs };
	const a = proofs.control.callback;
	const b = proofs.candidate.callback;
	if (
		(a === null) !== (b === null) ||
		(a !== null &&
			b !== null &&
			(a.value === undefined ||
				b.value === undefined ||
				JSON.stringify([
					a.parameters,
					a.local,
					a.value.value,
					a.canonicalRemainder
				]) !==
					JSON.stringify([
						b.parameters,
						b.local,
						b.value.value,
						b.canonicalRemainder
					])))
	)
		return {
			valid: false,
			reason: "change outside exact primitive carrier",
			proofs
		};
	for (const receipt of [sourceReceipt, controlReceipt, candidateReceipt]) {
		if (
			receipt.threw !== null ||
			receipt.lines.length !== 1 ||
			!receipt.lines[0].startsWith("caught TypeError ") ||
			!receipt.lines[0].includes("is not a function")
		)
			return { valid: false, reason: "native TypeError not observed", proofs };
		if (
			receipt.goal !== goal ||
			JSON.stringify(receipt.probe) !== JSON.stringify(sourceReceipt.probe) ||
			JSON.stringify(receipt.namespace) !==
				JSON.stringify(sourceReceipt.namespace)
		)
			return { valid: false, reason: "other native fields changed", proofs };
	}
	return {
		valid: true,
		proofs,
		rawDifference:
			JSON.stringify(controlReceipt) !== JSON.stringify(candidateReceipt),
		engineKind: "TypeError",
		callbackExecution: false,
		customPrefix: "caught",
		customErrorOrMessageOverride: false,
		canonicalBindingChangeCredit: 0,
		stdoutNormalization: false
	};
}
module.exports = { pair };
