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
/** @param {Node | null | undefined} node a scalar edge @param {string | number | boolean | null} value its required value @returns {void} */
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
/** @param {Node} node a Console call @param {number} count its arity @returns {import("estree").CallExpression} the unshadowed fixed log shape */
function log(node, count) {
	const call = plainCall(node, count);
	assert(call.callee.type === "MemberExpression");
	assert(!call.callee.computed && !call.callee.optional);
	identifier(call.callee.object, "console");
	identifier(call.callee.property, "log");
	return call;
}
/** @param {Node} node the exact write @param {string} name the binding @param {"=" | "+="} operator its operator @param {number} value its numeric RHS @returns {void} */
function write(node, name, operator, value) {
	assert(node.type === "AssignmentExpression" && node.operator === operator);
	identifier(node.left, name);
	literal(node.right, value);
}
/** @param {Node} node the exact Boolean coercion @param {"+" | "~"} operator its numeric operator @returns {void} */
function coercion(node, operator) {
	assert(node.type === "UnaryExpression" && node.operator === operator);
	if (node.argument.type === "Literal") literal(node.argument, true);
	else {
		assert(
			node.argument.type === "UnaryExpression" && node.argument.operator === "!"
		);
		literal(node.argument.argument, 0);
	}
}
/** @param {Node[]} body the complete numeric prefix @returns {void} */
function numericPrefix(body) {
	if (body.length === 1) {
		literal(log(expression(body[0]), 1).arguments[0], 5);
		return;
	}
	const declaration = body[0];
	assert(
		declaration.type === "VariableDeclaration" && declaration.kind === "var"
	);
	assert.equal(declaration.declarations.length, 1);
	const item = declaration.declarations[0],
		name = identifier(item.id);
	assert(name !== "console");
	literal(item.init, 1);
	if (body.length === 4) {
		for (const [index, operator, assignment, value] of /** @type {const} */ ([
			[1, "+", "=", 2],
			[2, "~", "+=", 3]
		])) {
			const outer = expression(body[index]);
			assert(outer.type === "UnaryExpression" && outer.operator === operator);
			const sequence = outer.argument;
			assert(
				sequence.type === "SequenceExpression" &&
					sequence.expressions.length === 2
			);
			literal(sequence.expressions[0], 0);
			const deletion = sequence.expressions[1];
			assert(
				deletion.type === "UnaryExpression" && deletion.operator === "delete"
			);
			write(deletion.argument, name, assignment, value);
		}
		identifier(log(expression(body[3]), 1).arguments[0], name);
	} else {
		assert.equal(body.length, 2);
		const sequence = expression(body[1]);
		assert(
			sequence.type === "SequenceExpression" &&
				sequence.expressions.length === 5
		);
		write(sequence.expressions[0], name, "=", 2);
		coercion(sequence.expressions[1], "+");
		write(sequence.expressions[2], name, "+=", 3);
		coercion(sequence.expressions[3], "~");
		identifier(log(sequence.expressions[4], 1).arguments[0], name);
	}
}
/** @param {Node} node the fresh unexecuted argument @param {"function" | "class"} kind its fixed kind @param {string | null} config the outer numeric binding @returns {void} */
function inertArgument(node, kind, config) {
	/** @type {import("estree").FunctionExpression} */ let fn;
	if (kind === "function") {
		fn = /** @type {import("estree").FunctionExpression} */ (
			ordinary(node, "FunctionExpression", 8)
		);
		assert.equal(fn.id, null);
	} else {
		assert(node.type === "ClassExpression");
		assert.equal(node.id, null);
		assert.equal(node.superClass, null);
		assert.equal(node.body.body.length, 1);
		const method = node.body.body[0];
		assert(method.type === "MethodDefinition" && method.kind === "method");
		assert(!method.computed && !method.static);
		identifier(method.key, "method");
		fn = /** @type {import("estree").FunctionExpression} */ (
			ordinary(method.value, "FunctionExpression", 8)
		);
	}
	const names = fn.params.map((param) => identifier(param));
	assert.equal(new Set(names).size, 8);
	assert(!names.includes("console"));
	assert.equal(fn.body.body.length, 1);
	const args = log(expression(fn.body.body[0]), 9).arguments;
	if (args[0].type === "Literal") literal(args[0], 3);
	else {
		assert(config !== null && !names.includes(config));
		identifier(args[0], config);
	}
	assert.deepEqual(
		args.slice(1).map((arg) => names.indexOf(identifier(arg))),
		[0, 1, 2, 3, 4, 5, 6, 7]
	);
}
/**
 * Certifies the complete written native diagnostic carrier, never arbitrary stdout.
 * Calling Number0 cannot execute the fresh Function/Class or its method body.
 * @param {string} code the written Source or one actual printed phase
 * @param {"script" | "module"} goal its actual grammar
 * @param {"function" | "class"} kind the written inert argument kind
 * @returns {{kind: "TypeError", prefix: string, value: 5, messageArgument: 2, effects: string[]}} the fixed native-error witness
 */
function inspect(code, goal, kind) {
	const program = /** @type {import("estree").Program} */ (
		/** @type {unknown} */ (
			acorn.parse(code, { ecmaVersion: "latest", sourceType: goal })
		)
	);
	const body = program.body.slice();
	const node = body.pop();
	assert(node && node.type === "TryStatement");
	assert.equal(node.finalizer, null);
	/** @type {string | null} */ let config = null;
	if (body.length && body[body.length - 1].type === "VariableDeclaration") {
		const declaration = /** @type {import("estree").VariableDeclaration} */ (
			body.pop()
		);
		assert.equal(declaration.declarations.length, 1);
		const item = declaration.declarations[0];
		config = identifier(item.id);
		assert(config !== "console");
		literal(item.init, 3);
	}
	numericPrefix(body);
	const statements = node.block.body;
	/** @type {import("estree").Expression} */ let invoked;
	if (statements.length === 2) {
		const declaration = statements[0];
		assert(declaration.type === "VariableDeclaration");
		assert.equal(declaration.declarations.length, 1);
		const item = declaration.declarations[0],
			name = identifier(item.id);
		assert(name !== "console" && name !== config);
		literal(item.init, 0);
		invoked = expression(statements[1]);
		assert(invoked.type === "CallExpression");
		identifier(invoked.callee, name);
	} else {
		assert.equal(statements.length, 1);
		invoked = expression(statements[0]);
		assert(invoked.type === "CallExpression");
		literal(invoked.callee, 0);
	}
	const call = plainCall(invoked, invoked.arguments.length);
	assert(call.arguments.length <= 1);
	if (call.arguments.length) inertArgument(call.arguments[0], kind, config);
	const caught = node.handler;
	assert(caught);
	const name = identifier(caught.param);
	assert(name !== "console");
	assert.equal(caught.body.body.length, 1);
	const args = log(expression(caught.body.body[0]), 3).arguments;
	const prefix = kind === "function" ? "quoted" : "class";
	literal(args[0], prefix);
	for (const [i, key] of /** @type {const} */ ([
		[1, "name"],
		[2, "message"]
	])) {
		const member = args[i];
		assert(member.type === "MemberExpression");
		assert(!member.computed && !member.optional);
		identifier(member.object, name);
		identifier(member.property, key);
	}
	return {
		kind: "TypeError",
		prefix,
		value: 5,
		messageArgument: 2,
		effects: ["console.log(5)", "caught native TypeError"]
	};
}
module.exports = inspect;
