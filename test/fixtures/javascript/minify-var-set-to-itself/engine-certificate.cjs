"use strict";
const assert = require("assert");
const acorn = require("acorn");
/** @typedef {import("estree").Node} Node */
/** @typedef {{absent?: boolean, value?: number, pure?: boolean, source?: string}} Argument */
/** @typedef {{prefix: string, kind: string, message: string, finalizer: null, otherEffects: unknown[]}} Catch */
/** @param {Node | null | undefined} node the exact identifier edge @param {string=} name its required binding @returns {string} the name */
function identifier(node, name) {
	assert(node && node.type === "Identifier");
	if (name !== undefined) assert.equal(node.name, name);
	return node.name;
}
/** @param {Node | null | undefined} node a scalar edge @param {string | number | null} value its required value @returns {void} */
function literal(node, value) {
	assert(node && node.type === "Literal");
	assert.equal(node.value, value);
	assert.equal(/** @type {{regex?: unknown}} */ (node).regex, undefined);
	assert.equal(/** @type {{bigint?: unknown}} */ (node).bigint, undefined);
}
/** @param {Node} node the function @param {"FunctionDeclaration" | "FunctionExpression"} type its required form @param {number} count its arity @returns {import("estree").FunctionDeclaration | import("estree").FunctionExpression} the ordinary function */
function ordinary(node, type, count) {
	assert(
		node.type === "FunctionDeclaration" || node.type === "FunctionExpression"
	);
	assert.equal(node.type, type);
	assert.equal(node.async, false);
	assert.equal(node.generator, false);
	assert.equal(node.params.length, count);
	assert.equal(node.body.type, "BlockStatement");
	return node;
}
/** @param {Node} statement the one expression statement @returns {import("estree").Expression} its expression */
function expression(statement) {
	assert.equal(statement.type, "ExpressionStatement");
	const held =
		/** @type {import("estree").ExpressionStatement & {directive?: string}} */ (
			statement
		);
	assert(!held.directive);
	return held.expression;
}
/** @param {Node} node the call @param {number} count its arity @returns {import("estree").CallExpression} the plain call */
function plainCall(node, count) {
	assert.equal(node.type, "CallExpression");
	const call =
		/** @type {import("estree").CallExpression & {optional: boolean}} */ (node);
	assert.equal(call.optional, false);
	assert.equal(call.arguments.length, count);
	return call;
}
/** @param {Node} statement the return @param {string} name the returned local @returns {void} */
function returned(statement, name) {
	assert.equal(statement.type, "ReturnStatement");
	identifier(
		/** @type {import("estree").ReturnStatement} */ (statement).argument,
		name
	);
}
/** @param {Node | null | undefined} node the store @param {string} name its local @returns {void} */
function assignedTwo(node, name) {
	assert(node && node.type === "AssignmentExpression");
	assert.equal(node.operator, "=");
	identifier(node.left, name);
	literal(node.right, 2);
}
/** A fixed structural witness, not a general function evaluator.
 * @param {Node} node the callee @param {"FunctionDeclaration" | "FunctionExpression"} form its form @returns {Argument} the pure Number2 witness */
function pureTwo(node, form) {
	const fn = ordinary(node, form, 0);
	if (form === "FunctionExpression") assert.equal(fn.id, null);
	const body = fn.body.body;
	if (body.length === 1) {
		assert.equal(body[0].type, "ReturnStatement");
		literal(
			/** @type {import("estree").ReturnStatement} */ (body[0]).argument,
			2
		);
		return { value: 2, pure: true, source: "literal-return" };
	}
	if (body.length === 3) {
		assert.equal(body[1].type, "VariableDeclaration");
		const declaration = /** @type {import("estree").VariableDeclaration} */ (
			body[1]
		);
		assert.equal(declaration.kind, "var");
		assert.equal(declaration.declarations.length, 1);
		const local = identifier(declaration.declarations[0].id);
		identifier(declaration.declarations[0].init, local);
		assignedTwo(expression(body[0]), local);
		returned(body[2], local);
		return {
			value: 2,
			pure: true,
			source: "hoisted-local assignment2; var-local self-read; return-local"
		};
	}
	assert.equal(body.length, 2);
	assert.equal(body[0].type, "VariableDeclaration");
	const declaration = /** @type {import("estree").VariableDeclaration} */ (
		body[0]
	);
	assert.equal(declaration.kind, "var");
	assert.equal(declaration.declarations.length, 1);
	const local = identifier(declaration.declarations[0].id);
	assignedTwo(declaration.declarations[0].init, local);
	returned(body[1], local);
	return { value: 2, pure: true, source: "var-local=(local=2); return-local" };
}
/** @param {Node} node the exact catch carrier @returns {Catch} its fixed native-error observation */
function catchPacket(node) {
	assert.equal(node.type, "TryStatement");
	const statement = /** @type {import("estree").TryStatement} */ (node);
	assert.equal(statement.finalizer, null);
	assert.equal(statement.block.body.length, 1);
	const handler = statement.handler;
	assert(handler && handler.type === "CatchClause");
	const name = identifier(handler.param);
	assert.equal(handler.body.body.length, 1);
	const log = plainCall(expression(handler.body.body[0]), 3);
	assert.equal(log.callee.type, "MemberExpression");
	const callee = /** @type {import("estree").MemberExpression} */ (log.callee);
	assert.equal(callee.computed, false);
	assert.equal(callee.optional, false);
	identifier(callee.object, "console");
	identifier(callee.property, "log");
	literal(log.arguments[0], "caught");
	for (let i = 1; i <= 2; i++) {
		assert.equal(log.arguments[i].type, "MemberExpression");
		const member = /** @type {import("estree").MemberExpression} */ (
			log.arguments[i]
		);
		assert.equal(member.computed, false);
		assert.equal(member.optional, false);
		identifier(member.object, name);
		identifier(member.property, i === 1 ? "name" : "message");
	}
	return {
		prefix: "caught",
		kind: "caught native error.name",
		message: "same caught native error.message",
		finalizer: null,
		otherEffects: []
	};
}
/**
 * Certifies the whole written null-call counter, including its unoverridden
 * native error and every other observable edge. Engine wording is retained raw.
 * @param {string} code the Source or phase code
 * @param {"script" | "module"} goal its actual grammar
 * @returns {{goal: string, structure: string, callability: string, argument: Argument, catch: Catch}} the exact witness
 */
function inspect(code, goal) {
	const program = /** @type {import("estree").Program} */ (
		/** @type {unknown} */ (
			acorn.parse(code, { ecmaVersion: "latest", sourceType: goal })
		)
	);
	if (program.body.length === 1) {
		const node = program.body[0];
		const packet = catchPacket(node);
		const statement = /** @type {import("estree").TryStatement} */ (node);
		const rawCall = expression(statement.block.body[0]);
		assert.equal(rawCall.type, "CallExpression");
		const call = /** @type {import("estree").CallExpression} */ (rawCall);
		plainCall(call, call.arguments.length);
		literal(call.callee, null);
		assert(call.arguments.length <= 1);
		/** @type {Argument} */
		let argument;
		if (call.arguments.length === 0) argument = { absent: true };
		else if (call.arguments[0].type === "Literal") {
			literal(call.arguments[0], 2);
			argument = { value: 2, pure: true, source: "literal-argument" };
		} else {
			const inner = plainCall(call.arguments[0], 0);
			argument = pureTwo(inner.callee, "FunctionExpression");
		}
		return {
			goal,
			structure: "one Try; exact null callee; unchanged native-error catch",
			callability: "Literal(null), always noncallable",
			argument,
			catch: packet
		};
	}
	assert.equal(program.body.length, 3);
	const [sampleNode, probeNode, invocation] = program.body;
	const sample = ordinary(sampleNode, "FunctionDeclaration", 0);
	identifier(sample.id, "sample");
	const value = pureTwo(sample, "FunctionDeclaration");
	const probe = ordinary(probeNode, "FunctionDeclaration", 1);
	identifier(probe.id, "probe");
	const param = identifier(probe.params[0]);
	assert.equal(probe.body.body.length, 1);
	const node = probe.body.body[0];
	const packet = catchPacket(node);
	const statement = /** @type {import("estree").TryStatement} */ (node);
	const call = plainCall(expression(statement.block.body[0]), 1);
	identifier(call.callee, param);
	const inner = plainCall(call.arguments[0], 0);
	identifier(inner.callee, "sample");
	const outer = plainCall(expression(invocation), 1);
	identifier(outer.callee, "probe");
	literal(outer.arguments[0], null);
	return {
		goal,
		structure: "private sample/probe; probe(null)",
		callability: "parameter assigned original Literal(null)",
		argument: value,
		catch: packet
	};
}
module.exports = inspect;
