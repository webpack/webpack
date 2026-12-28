"use strict";

const { parse } = require("acorn");

/**
 * Certifies this one diagnostic fixture, including all its Program edges.
 * @param {string} code its source or one printed phase
 * @returns {string} the canonical surviving binding/callee relation
 */
module.exports = (code) => {
	const { body } = parse(code, {
		ecmaVersion: "latest",
		sourceType: "module"
	});
	const hasFunction = body.length === 4;
	if (!hasFunction && body.length !== 3)
		throw new Error("extra diagnostic code");
	let fnName = "";
	if (hasFunction) {
		const fn = body[0];
		if (
			fn.type !== "FunctionDeclaration" ||
			fn.id === null ||
			fn.id === undefined ||
			fn.async ||
			fn.generator ||
			fn.params.length !== 1 ||
			fn.params[0].type !== "Identifier"
		) {
			throw new Error("unexpected diagnostic function");
		}
		fnName = fn.id.name;
		const param = fn.params[0].name;
		const statements = fn.body.body;
		if (statements.length === 1) {
			const statement = statements[0];
			if (
				statement.type !== "ReturnStatement" ||
				statement.argument === null ||
				statement.argument === undefined ||
				statement.argument.type !== "LogicalExpression" ||
				statement.argument.operator !== "||" ||
				statement.argument.left.type !== "Identifier" ||
				statement.argument.left.name !== param ||
				statement.argument.right.type !== "Literal" ||
				statement.argument.right.value !== 3
			) {
				throw new Error("unexpected diagnostic return");
			}
		} else {
			const [declaration, assignment, returned] = statements;
			if (
				statements.length !== 3 ||
				declaration.type !== "VariableDeclaration" ||
				declaration.kind !== "var" ||
				declaration.declarations.length !== 1 ||
				declaration.declarations[0].id.type !== "Identifier" ||
				declaration.declarations[0].id.name === param ||
				declaration.declarations[0].init === null ||
				declaration.declarations[0].init === undefined ||
				declaration.declarations[0].init.type !== "Literal" ||
				declaration.declarations[0].init.value !== 3 ||
				assignment.type !== "ExpressionStatement" ||
				assignment.expression.type !== "AssignmentExpression" ||
				assignment.expression.operator !== "||=" ||
				assignment.expression.left.type !== "Identifier" ||
				assignment.expression.left.name !== param ||
				assignment.expression.right.type !== "Identifier" ||
				assignment.expression.right.name !==
					declaration.declarations[0].id.name ||
				returned.type !== "ReturnStatement" ||
				returned.argument === null ||
				returned.argument === undefined ||
				returned.argument.type !== "Identifier" ||
				returned.argument.name !== param
			) {
				throw new Error("unexpected original diagnostic body");
			}
		}
	}
	const offset = hasFunction ? 1 : 0;
	const output = body[offset];
	if (
		output.type !== "ExpressionStatement" ||
		output.expression.type !== "CallExpression" ||
		output.expression.optional ||
		output.expression.callee.type !== "MemberExpression" ||
		output.expression.callee.computed ||
		output.expression.callee.object.type !== "Identifier" ||
		output.expression.callee.object.name !== "console" ||
		output.expression.callee.property.type !== "Identifier" ||
		output.expression.callee.property.name !== "log" ||
		output.expression.arguments.length !== 2
	) {
		throw new Error("unexpected diagnostic value output");
	}
	for (const [index, argument] of output.expression.arguments.entries()) {
		if (hasFunction) {
			if (
				argument.type !== "CallExpression" ||
				argument.optional ||
				argument.callee.type !== "Identifier" ||
				argument.callee.name !== fnName ||
				argument.arguments.length !== 1 ||
				argument.arguments[0].type !== "Literal" ||
				argument.arguments[0].value !== index
			) {
				throw new Error("unexpected diagnostic scalar call");
			}
		} else if (
			argument.type !== "Literal" ||
			argument.value !== (index === 0 ? 3 : 1)
		) {
			throw new Error("unexpected diagnostic scalar value");
		}
	}
	const declaration = body[offset + 1];
	if (
		declaration.type !== "VariableDeclaration" ||
		declaration.kind !== "var" ||
		declaration.declarations.length !== 1
	) {
		throw new Error("unexpected diagnostic binding");
	}
	const binding = declaration.declarations[0];
	if (
		binding.id.type !== "Identifier" ||
		binding.init === null ||
		binding.init === undefined ||
		binding.init.type !== "MemberExpression" ||
		binding.init.computed ||
		binding.init.object.type !== "Identifier" ||
		binding.init.object.name !== "globalThis" ||
		binding.init.property.type !== "Identifier" ||
		binding.init.property.name !== "bad"
	) {
		throw new Error("unexpected diagnostic value origin");
	}
	const bindingName = binding.id.name;
	const attempt = body[offset + 2];
	if (
		attempt.type !== "TryStatement" ||
		attempt.finalizer !== null ||
		attempt.handler === null ||
		attempt.handler === undefined ||
		attempt.block.body.length < 1 ||
		attempt.block.body.length > 2
	) {
		throw new Error("unexpected diagnostic try");
	}
	const statements = attempt.block.body;
	if (
		!statements.every((statement) => statement.type === "ExpressionStatement")
	) {
		throw new Error("diagnostic try holds other code");
	}
	const calls =
		statements.length === 2
			? statements.map((statement) => statement.expression)
			: statements[0].expression.type === "SequenceExpression"
			? statements[0].expression.expressions
			: [];
	if (
		calls.length !== 2 ||
		!calls.every(
			(call) =>
				call.type === "CallExpression" &&
				!call.optional &&
				call.arguments.length === 0 &&
				call.callee.type === "Identifier" &&
				call.callee.name === bindingName
		)
	) {
		throw new Error("diagnostic calls lost their Program binding");
	}
	const handler = attempt.handler;
	if (
		handler.param === null ||
		handler.param === undefined ||
		handler.param.type !== "Identifier" ||
		handler.body.body.length !== 1 ||
		handler.body.body[0].type !== "ExpressionStatement"
	) {
		throw new Error("unexpected diagnostic catch");
	}
	const errorName = handler.param.name;
	const logged = handler.body.body[0].expression;
	if (
		logged.type !== "CallExpression" ||
		logged.optional ||
		logged.callee.type !== "MemberExpression" ||
		logged.callee.computed ||
		logged.callee.object.type !== "Identifier" ||
		logged.callee.object.name !== "console" ||
		logged.callee.property.type !== "Identifier" ||
		logged.callee.property.name !== "log" ||
		logged.arguments.length !== 3 ||
		logged.arguments[0].type !== "Literal" ||
		logged.arguments[0].value !== "caught"
	) {
		throw new Error("unexpected diagnostic custom prefix");
	}
	for (const [index, property] of ["name", "message"].entries()) {
		const value = logged.arguments[index + 1];
		if (
			value.type !== "MemberExpression" ||
			value.computed ||
			value.object.type !== "Identifier" ||
			value.object.name !== errorName ||
			value.property.type !== "Identifier" ||
			value.property.name !== property
		) {
			throw new Error("diagnostic catch constructs its message");
		}
	}
	return "Program B=globalThis.bad;try B(),B();catch E: caught,E.name,E.message";
};
