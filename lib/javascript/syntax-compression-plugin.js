/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/*
	Ported from terser (https://github.com/terser/terser), under its license:

	Copyright 2012-2018 (c) Mihai Bazon <mihai.bazon@gmail.com>

	Redistribution and use in source and binary forms, with or without
	modification, are permitted provided that the following conditions
	are met:

	    * Redistributions of source code must retain the above
	      copyright notice, this list of conditions and the following
	      disclaimer.

	    * Redistributions in binary form must reproduce the above
	      copyright notice, this list of conditions and the following
	      disclaimer in the documentation and/or other materials
	      provided with the distribution.

	THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDER "AS IS" AND ANY
	EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
	IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
	PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER BE
	LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY,
	OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
	PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
	PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
	THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR
	TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF
	THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
	SUCH DAMAGE.
*/

"use strict";

// cspell:ignore Mihai Bazon

const {
	EQUALITIES,
	RELATION_OPERATORS,
	TYPEOF_RESULTS
} = require("./side-effects");

/** @import { CompressOptions, DriverFormatOptions, GivenCompressOptions, NamedDefinition, ParsedTree, SyntaxTree, TreeTokens } from "./syntax-printer.js" */

// Somewhere in a slice of source, a comment `comments: "some"` keeps or an annotation.
const KEPT_COMMENT =
	/\/\*+!|\/\/!|@preserve|@copyright|@lic|@cc_on|[@#]__[A-Z_]+__/i;

/**
 * `top_retain`, read into what answers whether it keeps a name: a
 * list of names, one string of them split by commas, a pattern, or a test.
 * @param {CompressOptions["topRetain"] | undefined} setting the option
 * @returns {((definition: NamedDefinition) => boolean) | null} the test, null where it keeps none
 */
const topRetainOf = (setting) => {
	if (!setting) return null;
	if (typeof setting === "function") return setting;
	if (setting instanceof RegExp) {
		return (definition) => {
			setting.lastIndex = 0;
			return setting.test(definition.name);
		};
	}
	const names = new Set(
		typeof setting === "string"
			? setting.split(/,/).map((name) => name.trim())
			: setting
	);
	return (definition) => names.has(definition.name);
};

/**
 * `global_defs`, the globals it replaces with a value, kept where the
 * value is a primitive one a literal prints. Empty function expressions in
 * the `@` form are read separately.
 * @param {CompressOptions["globalDefs"] | undefined} setting the option
 * @returns {Map<string, string | number | boolean | null> | null} the values by name, null where none
 */
const globalDefsOf = (setting) => {
	if (!setting) return null;
	/** @type {Map<string, string | number | boolean | null>} */
	const values = new Map();
	for (const name of Object.keys(setting)) {
		const value = setting[name];
		if (
			name[0] !== "@" &&
			(value === null ||
				typeof value === "string" ||
				typeof value === "number" ||
				typeof value === "boolean")
		) {
			values.set(name, value);
		}
	}
	return values.size === 0 ? null : values;
};

/**
 * @param {DriverFormatOptions} format the format options, as given
 * @returns {boolean} whether `comments` may keep a comment `KEPT_COMMENT` misses: any but its default `"some"` or none
 */
const keepsEveryComment = (format) =>
	format.comments !== undefined &&
	format.comments !== "some" &&
	Boolean(format.comments);
/** @type {number[][] | undefined} */
let statementListFields;

/**
 * Combines a function declaration with the adjacent export of its own name.
 * @param {SyntaxTree} tree the tree read for minification
 * @param {number} program its program
 * @param {string} text the source
 * @returns {void}
 */
const joinFunctionExports = (tree, program, text) => {
	const { A, Field, NodeType } = require("./syntax-parser");

	/** @type {number[] | undefined} */
	let kept;
	let previous = 0;
	const count = A.fieldCount(Field.body, program);
	for (let i = 0; i < count; i++) {
		const declaration = A.field(i, Field.body, program);
		const exported = A.field(i + 1, Field.body, program);
		if (
			A.type(declaration) === NodeType.FunctionDeclaration &&
			A.type(exported) === NodeType.ExportNamedDeclaration &&
			A.fieldCount(Field.specifiers, exported) === 1 &&
			A.field(0, Field.source, exported) === 0
		) {
			const specifier = A.field(0, Field.specifiers, exported);
			const local = A.field(0, Field.local, specifier);
			const name = A.field(0, Field.exported, specifier);
			if (
				A.type(name) === NodeType.Identifier &&
				A.name(name) === A.name(local) &&
				A.name(local) === A.name(A.field(0, Field.id, declaration)) &&
				!/\/[*/]/.test(text.slice(previous, A.end(exported)))
			) {
				tree.set(exported, "declaration", declaration);
				tree.set(exported, "specifiers", []);
				if (kept === undefined) {
					kept = [];
					for (let j = 0; j < i; j++) {
						kept.push(A.field(j, Field.body, program));
					}
				}
				kept.push(exported);
				previous = A.end(exported);
				i++;
				continue;
			}
		}
		if (kept !== undefined) kept.push(declaration);
		previous = A.end(declaration);
	}
	if (kept !== undefined) tree.set(program, "body", kept);
};

/**
 * `unused` of a class declared and read once: a class whose making
 * runs nothing moves into its one read in the next statement, past other such
 * classes, as a class expression without its name.
 * @param {SyntaxTree} tree the tree, read for `minify`
 * @param {number} program its program
 * @param {string} text the source it was read from
 * @param {(name: string) => boolean} keepsGlobal whether a class of this name declared outside every function is a global no rule drops or moves
 * @param {TreeTokens} read the tokens read for the tree, a node turned into another retyped there too
 * @returns {void}
 */
const moveClassesOnce = (tree, program, text, keepsGlobal, read) => {
	const { A, Field, Flag, NodeType, Part } = require("./syntax-parser");

	if (!tree._types.includes(NodeType.ClassDeclaration)) return;

	const { NODE_FIELDS } = require("./data");

	// How often each class declaration's name is spelled, which a scope then
	// reads at most so often; `eval` and `with` may read any name.
	/** @type {Map<string, number>} */
	const spelled = new Map();
	/** @type {Map<string, number>} */
	const declarations = new Map();
	/** @type {Set<number>} */
	const named = new Set();
	for (let node = 1; node <= tree._nodeCount; node++) {
		const type = A.type(node);
		if (
			type === NodeType.ClassDeclaration &&
			A.field(0, Field.id, node) !== 0
		) {
			const name = A.name(A.field(0, Field.id, node));
			declarations.set(name, declarations.has(name) ? 0 : node);
			spelled.set(name, 0);
		} else if (type === NodeType.WithStatement) {
			return;
		}
	}
	if (spelled.size === 0) return;
	spelled.set("eval", 0);
	for (let node = 1; node <= tree._nodeCount; node++) {
		if (A.type(node) !== NodeType.Identifier) continue;
		const name = A.name(node);
		const count = spelled.get(name);
		if (count === undefined) continue;
		const declaration = declarations.get(name);
		if (
			name !== "eval" &&
			declaration &&
			node !== A.field(0, Field.id, declaration) &&
			A.start(node) >= A.start(declaration) &&
			A.end(node) <= A.end(declaration)
		) {
			named.add(declaration);
		} else {
			spelled.set(name, count + 1);
		}
	}
	if (spelled.get("eval") !== 0) return;
	// A class moves only where its name is spelled twice, so none may skip the walk.
	let movable = false;
	for (const count of spelled.values()) {
		if (count === 2) {
			movable = true;
			break;
		}
	}
	if (!movable) return;
	/** @type {Map<number, [number, string, string][]>} */
	const fieldsOf = new Map();
	/**
	 * @param {number} type a node type
	 * @returns {[number, string, string][]} each child field's number, name and kind
	 */
	const childFieldsOf = (type) => {
		let fields = fieldsOf.get(type);
		if (fields !== undefined) return fields;
		fields = [];
		const name = Object.keys(NodeType).find(
			(key) => /** @type {Record<string, number>} */ (NodeType)[key] === type
		);
		const spec = name === undefined ? "" : NODE_FIELDS[name] || "";
		for (const part of spec === "" ? [] : spec.split(" ")) {
			const [fieldName, kind] = part.split(":", 2);
			if (kind === "node" || kind === "list") {
				fields.push([
					/** @type {Record<string, number>} */ (Field)[fieldName],
					fieldName,
					kind
				]);
			}
		}
		fieldsOf.set(type, fields);
		return fields;
	};
	/**
	 * @param {number} node a class declaration
	 * @returns {boolean} whether making it runs nothing: no heritage, computed key, static field or static block
	 */
	const makesNothing = (node) => {
		if (A.field(0, Field.superClass, node) !== 0) return false;
		const body = A.field(0, Field.body, node);
		const count = A.fieldCount(Field.body, body);
		for (let i = 0; i < count; i++) {
			const member = A.field(i, Field.body, body);
			const type = A.type(member);
			if (
				(type !== NodeType.MethodDefinition &&
					type !== NodeType.PropertyDefinition) ||
				A.flag(Flag.computed, member) ||
				(type === NodeType.PropertyDefinition && A.flag(Flag.static, member))
			) {
				return false;
			}
		}
		return true;
	};
	/**
	 * @param {number} parent a node
	 * @param {number} field the field holding a read
	 * @param {number} holder what holds the parent
	 * @returns {boolean} whether a class there reads as the name did: a value made, passed, read off but not to set, set, listed or chosen
	 */
	const readsValue = (parent, field, holder) => {
		switch (A.type(parent)) {
			case NodeType.NewExpression:
			case NodeType.ArrayExpression:
			case NodeType.SequenceExpression:
			case NodeType.ReturnStatement:
				return true;
			case NodeType.CallExpression:
				return field === Field.arguments;
			case NodeType.MemberExpression: {
				// A property set on a class nothing else reads sets nothing read.
				const type = A.type(holder);
				return (
					field === Field.object &&
					!(
						(type === NodeType.AssignmentExpression ||
							type === NodeType.ForInStatement ||
							type === NodeType.ForOfStatement) &&
						A.field(0, Field.left, holder) === parent
					) &&
					type !== NodeType.UpdateExpression &&
					!(
						type === NodeType.UnaryExpression &&
						A.textOf(Part.operator, holder) === "delete"
					) &&
					type !== NodeType.ArrayPattern &&
					type !== NodeType.ObjectPattern &&
					type !== NodeType.AssignmentPattern &&
					type !== NodeType.Property
				);
			}
			case NodeType.VariableDeclarator:
				return field === Field.init;
			case NodeType.AssignmentExpression:
				return field === Field.right;
			case NodeType.ConditionalExpression:
				return field !== Field.test;
			case NodeType.Property:
				return field === Field.value && !A.flag(Flag.shorthand, parent);
			default:
				return false;
		}
	};
	/**
	 * @param {number} scope a block, `switch` or `catch` clause the class would move into
	 * @param {number} cls the class
	 * @returns {boolean} whether the scope declares a name the class spells, which would then bind there
	 */
	const shadows = (scope, cls) => {
		/** @type {Set<string>} */
		const declared = new Set();
		/**
		 * @param {number} target a declared name or pattern, 0 for none
		 * @returns {void}
		 */
		const declare = (target) => {
			if (target === 0) return;
			tree.findNode(target, (inner) => {
				if (A.type(inner) === NodeType.Identifier) declared.add(A.name(inner));
				return undefined;
			});
		};
		/**
		 * @param {number} statement a statement listed in the scope
		 * @returns {void}
		 */
		const declareIn = (statement) => {
			const type = A.type(statement);
			if (type === NodeType.VariableDeclaration) {
				const count = A.fieldCount(Field.declarations, statement);
				for (let i = 0; i < count; i++) {
					declare(
						A.field(0, Field.id, A.field(i, Field.declarations, statement))
					);
				}
			} else if (
				type === NodeType.ClassDeclaration ||
				type === NodeType.FunctionDeclaration
			) {
				declare(A.field(0, Field.id, statement));
			}
		};
		const type = A.type(scope);
		if (type === NodeType.CatchClause) {
			declare(A.field(0, Field.param, scope));
		} else if (type === NodeType.BlockStatement) {
			const count = A.fieldCount(Field.body, scope);
			for (let i = 0; i < count; i++) declareIn(A.field(i, Field.body, scope));
		} else {
			const cases = A.fieldCount(Field.cases, scope);
			for (let i = 0; i < cases; i++) {
				const item = A.field(i, Field.cases, scope);
				const count = A.fieldCount(Field.consequent, item);
				for (let j = 0; j < count; j++) {
					declareIn(A.field(j, Field.consequent, item));
				}
			}
		}
		return (
			declared.size !== 0 &&
			tree.findNode(
				cls,
				(inner) =>
					(A.type(inner) === NodeType.Identifier &&
						declared.has(A.name(inner))) ||
					undefined
			)
		);
	};
	/**
	 * @param {number} cls the inert class
	 * @param {number} target the statement holding its only read
	 * @param {string} name the class name
	 * @returns {boolean} whether a fresh instance only returns a literal or closed-over name through its own method
	 */
	const callsOwnMethod = (cls, target, name) => {
		const body = A.field(0, Field.body, cls);
		if (A.fieldCount(Field.body, body) !== 1) return false;
		const method = A.field(0, Field.body, body);
		if (
			A.type(method) !== NodeType.MethodDefinition ||
			A.flag(Flag.static, method) ||
			A.textOf(Part.kind, method) !== "method"
		) {
			return false;
		}
		const key = A.field(0, Field.key, method);
		const fn = A.field(0, Field.value, method);
		const statements = A.field(0, Field.body, fn);
		if (
			A.type(key) !== NodeType.Identifier ||
			A.fieldCount(Field.params, fn) !== 0 ||
			A.fieldCount(Field.body, statements) !== 1
		) {
			return false;
		}
		const returned = A.field(0, Field.body, statements);
		if (A.type(returned) !== NodeType.ReturnStatement) return false;
		const value = A.field(0, Field.argument, returned);
		if (
			A.type(value) !== NodeType.Literal &&
			(A.type(value) !== NodeType.Identifier ||
				A.name(value) === name ||
				A.name(value) === "arguments")
		) {
			return false;
		}
		return tree.findNode(target, (call) => {
			if (A.type(call) !== NodeType.CallExpression) return undefined;
			const member = A.field(0, Field.callee, call);
			if (
				A.type(member) !== NodeType.MemberExpression ||
				A.flag(Flag.computed, member) ||
				A.name(A.field(0, Field.property, member)) !== A.name(key)
			) {
				return undefined;
			}
			let instance = A.field(0, Field.object, member);
			while (A.type(instance) === NodeType.ParenthesizedExpression) {
				instance = A.field(0, Field.expression, instance);
			}
			if (A.type(instance) !== NodeType.NewExpression) return undefined;
			const callee = A.field(0, Field.callee, instance);
			return (
				(A.type(callee) === NodeType.Identifier && A.name(callee) === name) ||
				undefined
			);
		});
	};
	/**
	 * @param {number} node a node of the statement the class moves into
	 * @param {string} name the class's name
	 * @param {number} cls the class
	 * @param {number} holder what holds the node, 0 for none
	 * @returns {boolean | undefined} true where the read took the class, false where a read was found that may not, undefined where none was
	 */
	const moveInto = (node, name, cls, holder) => {
		const type = A.type(node);
		// What a function, class or loop holds may run again, or never.
		if (
			type === NodeType.FunctionExpression ||
			type === NodeType.FunctionDeclaration ||
			type === NodeType.ArrowFunctionExpression ||
			type === NodeType.ClassExpression ||
			type === NodeType.ClassDeclaration ||
			type === NodeType.ForStatement ||
			type === NodeType.ForInStatement ||
			type === NodeType.ForOfStatement ||
			type === NodeType.WhileStatement ||
			type === NodeType.DoWhileStatement ||
			// A name the class spells may bind to a declaration in a scope it enters.
			((type === NodeType.BlockStatement ||
				type === NodeType.SwitchStatement ||
				type === NodeType.CatchClause) &&
				shadows(node, cls))
		) {
			return tree.findNode(
				node,
				(inner) =>
					(A.type(inner) === NodeType.Identifier && A.name(inner) === name) ||
					undefined
			)
				? false
				: undefined;
		}
		for (const [field, fieldName, kind] of childFieldsOf(type)) {
			const count = A.fieldCount(field, node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, field, node);
				if (child === 0) continue;
				if (A.type(child) === NodeType.Identifier && A.name(child) === name) {
					if (!readsValue(node, field, holder)) return false;
					if (kind === "node") {
						tree.set(node, fieldName, cls);
					} else {
						/** @type {number[]} */
						const items = [];
						for (let j = 0; j < count; j++) items.push(A.field(j, field, node));
						items[i] = cls;
						tree.set(node, fieldName, items);
					}
					return true;
				}
				const moved = moveInto(child, name, cls, node);
				if (moved !== undefined) return moved;
			}
		}
		return undefined;
	};
	/**
	 * @param {number} owner a node listing statements in its `body`
	 * @param {boolean} global whether a declaration there is outside every function
	 * @returns {void}
	 */
	const moveIn = (owner, global) => {
		const count = A.fieldCount(Field.body, owner);
		/** @type {number[] | undefined} */
		let kept;
		// The statement after the run of inert classes past the last candidate,
		// the same for every candidate in that run.
		let next = 0;
		for (let i = 0; i < count; i++) {
			const statement = A.field(i, Field.body, owner);
			const id =
				A.type(statement) === NodeType.ClassDeclaration
					? A.field(0, Field.id, statement)
					: 0;
			const candidate =
				id !== 0 &&
				!(global && keepsGlobal(A.name(id))) &&
				// The declaration and one read are each spelling of the name.
				spelled.get(A.name(id)) === 2 &&
				makesNothing(statement) &&
				!/\/[*/]/.test(text.slice(A.start(statement), A.end(statement)));
			if (candidate && next <= i) {
				next = i + 1;
				while (
					next < count &&
					A.type(A.field(next, Field.body, owner)) ===
						NodeType.ClassDeclaration &&
					makesNothing(A.field(next, Field.body, owner))
				) {
					next++;
				}
			}
			let moved;
			let at = next;
			if (candidate) {
				for (; at < count; at++) {
					const target = A.field(at, Field.body, owner);
					if (at === next || callsOwnMethod(statement, target, A.name(id))) {
						moved = moveInto(target, A.name(id), statement, 0);
					}
					if (
						moved !== undefined ||
						(A.type(target) !== NodeType.VariableDeclaration &&
							A.type(target) !== NodeType.FunctionDeclaration)
					) {
						break;
					}
				}
			}
			if (moved !== true) {
				if (kept !== undefined) kept.push(statement);
				continue;
			}
			tree.setType(statement, NodeType.ClassExpression);
			read.types[statement] = NodeType.ClassExpression;
			if (!named.has(statement) && at === next) tree.set(statement, "id", 0);
			if (kept === undefined) {
				kept = [];
				for (let j = 0; j < i; j++) kept.push(A.field(j, Field.body, owner));
			}
		}
		if (kept !== undefined) tree.set(owner, "body", kept);
	};
	// A 0 on the stack ends the function or static block entered before it.
	/** @type {number[]} */
	const stack = [program];
	// How many functions and static blocks hold the node walked.
	let depth = 0;
	while (stack.length !== 0) {
		const node = /** @type {number} */ (stack.pop());
		if (node === 0) {
			depth--;
			continue;
		}
		const type = A.type(node);
		const enters =
			type === NodeType.FunctionDeclaration ||
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression ||
			type === NodeType.StaticBlock;
		if (
			type === NodeType.Program ||
			type === NodeType.BlockStatement ||
			type === NodeType.StaticBlock
		) {
			moveIn(node, depth === 0 && !enters);
		}
		if (enters) {
			depth++;
			stack.push(0);
		}
		tree.pushChildren(node, stack);
	}
};

/**
 * `unsafe` of a function written where `call` calls it, `call` read
 * as the built-in: `function(){}.call(0,a)` reads as `function(){}(a)`. One
 * reading `this`, `super` or `eval` stays, as does a `this` passed that runs code.
 * @param {SyntaxTree} tree the tree, read for `minify`
 * @param {string} text the source the tree was read from
 * @returns {void}
 */
const callsWithoutThis = (tree, text) => {
	const { A, Field, Flag, NodeType } = require("./syntax-parser");

	/**
	 * @param {number} node a node walked
	 * @returns {boolean | undefined} true for what reads the `this` a call passes, false for a function, which has its own
	 */
	const readsThis = (node) => {
		switch (A.type(node)) {
			case NodeType.ThisExpression:
			case NodeType.Super:
				return true;
			case NodeType.Identifier:
				return A.name(node) === "eval" || undefined;
			case NodeType.FunctionExpression:
			case NodeType.FunctionDeclaration:
				return false;
			default:
				return undefined;
		}
	};
	for (let node = 1; node <= tree._nodeCount; node++) {
		if (
			A.type(node) !== NodeType.CallExpression ||
			A.flag(Flag.optional, node)
		) {
			continue;
		}
		const callee = A.field(0, Field.callee, node);
		if (
			A.type(callee) !== NodeType.MemberExpression ||
			A.flag(Flag.optional, callee) ||
			A.flag(Flag.computed, callee) ||
			A.type(A.field(0, Field.property, callee)) !== NodeType.Identifier ||
			A.name(A.field(0, Field.property, callee)) !== "call"
		) {
			continue;
		}
		const object = A.field(0, Field.object, callee);
		let fn = object;
		while (A.type(fn) === NodeType.ParenthesizedExpression) {
			fn = A.field(0, Field.expression, fn);
		}
		const passed = A.fieldCount(Field.arguments, node);
		const receiver = passed === 0 ? 0 : A.field(0, Field.arguments, node);
		if (
			(A.type(fn) !== NodeType.FunctionExpression &&
				A.type(fn) !== NodeType.ArrowFunctionExpression) ||
			(receiver !== 0 && A.type(receiver) !== NodeType.Literal) ||
			// A comment there would print nowhere.
			/\/[*/]/.test(
				text.slice(
					A.end(object),
					passed > 1 ? A.start(A.field(1, Field.arguments, node)) : A.end(node)
				)
			)
		) {
			continue;
		}
		// An arrow's own `this` is where it is made, never the one passed.
		if (A.type(fn) === NodeType.FunctionExpression) {
			let reads = false;
			const count = A.fieldCount(Field.params, fn);
			for (let i = 0; i < count && !reads; i++) {
				reads = Boolean(tree.findNode(A.field(i, Field.params, fn), readsThis));
			}
			if (reads || tree.findNode(A.field(0, Field.body, fn), readsThis)) {
				continue;
			}
		}
		/** @type {number[]} */
		const args = [];
		for (let i = 1; i < passed; i++) {
			args.push(A.field(i, Field.arguments, node));
		}
		tree.set(node, "callee", object);
		tree.set(node, "arguments", args);
	}
};

/**
 * A call of `(0,f)` reads as one of `f`, a name passing no `this` either
 * way, so a function it names may fold in: `(0,f)(a)` reads as `f(a)`. A
 * program holding `with` stays, where a name may be an object's method.
 * @param {SyntaxTree} tree the tree, read for `minify`
 * @param {string} text the source the tree was read from
 * @param {(string[] | null)=} pureFuncs the calls assumed pure, by how their callee is written, which `(0,f)` is not
 * @returns {void}
 */
const callsNamesDirectly = (tree, text, pureFuncs) => {
	const { A, Field, Flag, NodeType } = require("./syntax-parser");

	// A reused column can still contain a `with` beyond the last live node.
	const types = tree._types.subarray(0, tree._nodeCount + 1);
	if (
		!types.includes(NodeType.SequenceExpression) ||
		types.includes(NodeType.WithStatement)
	) {
		return;
	}
	/** @type {number[]} pending callee/name pairs */
	const pending = [];
	/** @type {Set<number>} direct calls retaining a repeated unbound prefix */
	const retained = new Set();
	/**
	 * @param {number} node a parenthesized value
	 * @returns {number} its expression
	 */
	const bare = (node) => {
		while (A.type(node) === NodeType.ParenthesizedExpression) {
			node = A.field(0, Field.expression, node);
		}
		return node;
	};
	/**
	 * @param {number} call a call
	 * @returns {number} the reference following zero, or zero
	 */
	const unbound = (call) => {
		if (
			A.type(call) !== NodeType.CallExpression ||
			A.fieldCount(Field.arguments, call) !== 0
		) {
			return 0;
		}
		const callee = bare(A.field(0, Field.callee, call));
		const head = A.field(0, Field.expressions, callee);
		return A.type(callee) === NodeType.SequenceExpression &&
			A.fieldCount(Field.expressions, callee) === 2 &&
			A.type(head) === NodeType.Literal &&
			A.value(head) === 0
			? A.field(1, Field.expressions, callee)
			: 0;
	};
	for (
		let node = types.indexOf(NodeType.CallExpression, 1);
		node !== -1;
		node = types.indexOf(NodeType.CallExpression, node + 1)
	) {
		if (A.flag(Flag.optional, node)) continue;
		const fn = bare(A.field(0, Field.callee, node));
		if (
			A.type(fn) === NodeType.FunctionExpression &&
			A.fieldCount(Field.params, fn) === 1 &&
			A.fieldCount(Field.arguments, node) === 0
		) {
			const body = A.field(0, Field.body, fn);
			const count = A.fieldCount(Field.body, body);
			if (count === 3 || count === 4) {
				const first = A.field(
					0,
					Field.expression,
					A.field(count - 3, Field.body, body)
				);
				const next = A.field(
					0,
					Field.expression,
					A.field(count - 2, Field.body, body)
				);
				const read = unbound(first);
				const member = unbound(next);
				const parameter = A.field(0, Field.params, fn);
				const receiver = A.field(0, Field.object, member);
				if (
					A.type(parameter) === NodeType.Identifier &&
					A.type(read) === NodeType.Identifier &&
					A.type(member) === NodeType.MemberExpression &&
					A.type(receiver) === NodeType.Identifier &&
					A.name(parameter) === A.name(read) &&
					A.name(read) === A.name(receiver)
				) {
					retained.add(first);
				}
			}
		}

		let callee = A.field(0, Field.callee, node);
		while (A.type(callee) === NodeType.ParenthesizedExpression) {
			callee = A.field(0, Field.expression, callee);
		}
		if (
			A.type(callee) !== NodeType.SequenceExpression ||
			A.fieldCount(Field.expressions, callee) !== 2 ||
			A.type(A.field(0, Field.expressions, callee)) !== NodeType.Literal
		) {
			continue;
		}
		const name = A.field(1, Field.expressions, callee);
		if (
			A.type(name) !== NodeType.Identifier ||
			A.name(name) === "eval" ||
			(Array.isArray(pureFuncs) && pureFuncs.includes(A.name(name))) ||
			// A comment there would print nowhere.
			/\/[*/]/.test(
				text.slice(
					A.start(A.field(0, Field.callee, node)),
					A.end(A.field(0, Field.callee, node))
				)
			)
		) {
			continue;
		}
		pending.push(node, name);
	}
	for (let i = 0; i < pending.length; i += 2) {
		if (!retained.has(pending[i])) {
			tree.set(pending[i], "callee", pending[i + 1]);
		}
	}
};
/**
 * @param {SyntaxTree} tree the tree, read for minify
 * @param {TreeTokens} read the tree's tokens and conversion types
 * @param {boolean} methods whether methods turn into arrows
 * @param {boolean} unsafe whether unsafeArrows permits anonymous function conversion
 * @param {string=} text the source, used to retain commented function headers
 * @returns {void}
 */
const methodsAsArrows = (tree, read, methods, unsafe, text = "") => {
	const { A, Field, Flag, NodeType, Part } = require("./syntax-parser");

	/**
	 * @param {number} node a node walked
	 * @returns {boolean | undefined} true for what an arrow would read otherwise, false for a function, which has its own
	 */
	const readsOwnContext = (node) => {
		switch (A.type(node)) {
			case NodeType.ThisExpression:
			case NodeType.Super:
			case NodeType.MetaProperty:
				return true;
			case NodeType.Identifier: {
				const name = A.name(node);
				return name === "arguments" ||
					name === "eval" ||
					name === "yield" ||
					name === "await"
					? true
					: undefined;
			}
			case NodeType.FunctionExpression:
			case NodeType.FunctionDeclaration:
				return false;
			default:
				return undefined;
		}
	};
	/**
	 * @param {number} fn a function
	 * @returns {boolean} whether its parameters or body read its own context
	 */
	const readsContext = (fn) => {
		/** @type {Set<string>} */
		const names = new Set();
		for (let i = A.fieldCount(Field.params, fn) - 1; i >= 0; i--) {
			const param = A.field(i, Field.params, fn);
			if (A.type(param) === NodeType.Identifier) {
				const name = A.name(param);
				if (names.has(name)) return true;
				names.add(name);
			}
			if (tree.findNode(param, readsOwnContext)) {
				return true;
			}
		}
		return Boolean(tree.findNode(A.field(0, Field.body, fn), readsOwnContext));
	};
	/**
	 * @param {number} fn a function
	 * @param {boolean=} simple whether only distinct identifier parameters are safe
	 * @returns {boolean} whether its header and directives can be retained as an arrow
	 */
	const keepsHeader = (fn, simple = false) => {
		const body = A.field(0, Field.body, fn);
		if (
			A.type(body) !== NodeType.BlockStatement ||
			/\/[*/]/.test(text.slice(A.start(fn), A.start(body)))
		) {
			return false;
		}
		const count = A.fieldCount(Field.body, body);
		if (
			count !== 0 &&
			A.textOf(Part.directive, A.field(0, Field.body, body)) !== null
		) {
			return false;
		}
		if (simple) {
			/** @type {Set<string>} */
			const names = new Set();
			for (let i = 0; i < A.fieldCount(Field.params, fn); i++) {
				const param = A.field(i, Field.params, fn);
				if (
					A.type(param) !== NodeType.Identifier ||
					names.has(A.name(param)) ||
					readsOwnContext(param)
				) {
					return false;
				}
				names.add(A.name(param));
			}
		}
		return true;
	};
	if (unsafe) {
		// Methods and accessors, and what `new` calls, stay functions.
		/** @type {Set<number>} */
		const methodValues = new Set();
		/** @type {number[]} */
		const constructors = [];
		for (let node = 1; node <= tree._nodeCount; node++) {
			const type = A.type(node);
			if (type === NodeType.Property) {
				const key = A.field(0, Field.key, node);
				if (
					A.flag(Flag.method, node) ||
					A.textOf(Part.kind, node) !== "init" ||
					(!A.flag(Flag.computed, node) &&
						(A.type(key) === NodeType.Identifier
							? A.name(key)
							: A.value(key)) === "__proto__")
				) {
					methodValues.add(A.field(0, Field.value, node));
				}
			} else if (type === NodeType.MethodDefinition) {
				methodValues.add(A.field(0, Field.value, node));
			} else if (type === NodeType.NewExpression) {
				constructors.push(A.field(0, Field.callee, node));
			}
		}
		while (constructors.length > 0) {
			const callee = /** @type {number} */ (constructors.pop());
			switch (A.type(callee)) {
				case NodeType.FunctionExpression:
					methodValues.add(callee);
					break;
				case NodeType.ParenthesizedExpression:
					constructors.push(A.field(0, Field.expression, callee));
					break;
				case NodeType.ConditionalExpression:
					constructors.push(
						A.field(0, Field.consequent, callee),
						A.field(0, Field.alternate, callee)
					);
					break;
				case NodeType.SequenceExpression:
					constructors.push(
						A.field(
							A.fieldCount(Field.expressions, callee) - 1,
							Field.expressions,
							callee
						)
					);
					break;
				case NodeType.LogicalExpression:
					if (A.textOf(Part.operator, callee) !== "&&") {
						constructors.push(A.field(0, Field.left, callee));
					}
					constructors.push(A.field(0, Field.right, callee));
					break;
				case NodeType.AssignmentExpression:
					if (A.textOf(Part.operator, callee) === "=") {
						constructors.push(A.field(0, Field.right, callee));
					}
					break;
			}
		}
		for (let fn = 1; fn <= tree._nodeCount; fn++) {
			if (
				A.type(fn) === NodeType.FunctionExpression &&
				A.field(0, Field.id, fn) === 0 &&
				!A.flag(Flag.generator, fn) &&
				!methodValues.has(fn) &&
				keepsHeader(fn, true) &&
				!readsContext(fn)
			) {
				tree.setType(fn, NodeType.ArrowFunctionExpression);
				read.types[fn] = NodeType.ArrowFunctionExpression;
			}
		}
	}
	if (!methods) return;
	// Immediate calls need the arrow form to expose their returned value.
	/** @type {Set<number>} */
	const calledObjects = new Set();
	/** @type {Set<number>} */
	const passedObjects = new Set();
	let callsRead = false;
	/**
	 * Reads once which objects a call reads a method of directly, and which it is passed.
	 */
	const readCalls = () => {
		callsRead = true;
		for (let call = 1; call <= tree._nodeCount; call++) {
			if (tree._types[call] !== NodeType.CallExpression) continue;
			for (let i = 0; i < A.fieldCount(Field.arguments, call); i++) {
				const argument = A.field(i, Field.arguments, call);
				if (A.type(argument) === NodeType.ObjectExpression) {
					passedObjects.add(argument);
				}
			}
			const callee = A.field(0, Field.callee, call);
			if (A.type(callee) !== NodeType.MemberExpression) continue;
			const receiver = A.field(0, Field.object, callee);
			if (A.type(receiver) === NodeType.ObjectExpression) {
				calledObjects.add(receiver);
			}
		}
	};
	/**
	 * @param {number} object an object with a method that would otherwise stay
	 * @returns {boolean} whether a call reads the method directly
	 */
	const calledImmediately = (object) => {
		if (!callsRead) readCalls();
		return calledObjects.has(object);
	};
	/**
	 * @param {number} object an object with a method that would otherwise stay
	 * @returns {boolean} whether a call is passed the object
	 */
	const passedToCall = (object) => {
		if (!callsRead) readCalls();
		return passedObjects.has(object);
	};
	// Multi-member objects keep their method syntax, which gzips better than
	// mixing methods and property arrows; `unsafe_arrows` turns them all.
	for (let object = 1; object <= tree._nodeCount; object++) {
		const members =
			tree._types[object] === NodeType.ObjectExpression
				? A.fieldCount(Field.properties, object)
				: 0;
		if (members === 0 || (!unsafe && members !== 1)) continue;
		for (let member = 0; member < members; member++) {
			const node = A.field(member, Field.properties, object);
			if (
				A.type(node) !== NodeType.Property ||
				!A.flag(Flag.method, node) ||
				A.textOf(Part.kind, node) !== "init"
			) {
				continue;
			}
			const fn = A.field(0, Field.value, node);
			const key = A.field(0, Field.key, node);
			const body = A.field(0, Field.body, fn);
			const count = A.fieldCount(Field.body, body);
			const statement = count === 0 ? 0 : A.field(count - 1, Field.body, body);
			const returned = A.field(0, Field.argument, statement);
			// Expressions before it print with its value as one sequence.
			let expressions = true;
			for (let i = 0; expressions && i < count - 1; i++) {
				const item = A.field(i, Field.body, body);
				expressions =
					A.type(item) === NodeType.ExpressionStatement &&
					A.textOf(Part.directive, item) === null;
			}
			if (
				!expressions ||
				!keepsHeader(fn) ||
				A.flag(Flag.generator, fn) ||
				A.type(statement) !== NodeType.ReturnStatement ||
				returned === 0 ||
				// Await keeps a direct async call, so the arrow exposes no inline value.
				(!unsafe &&
					A.flag(Flag.async, fn) &&
					A.type(returned) === NodeType.AwaitExpression &&
					calledImmediately(object)) ||
				(!A.flag(Flag.computed, node) &&
					(A.type(key) === NodeType.Identifier ? A.name(key) : A.value(key)) ===
						"__proto__")
			) {
				continue;
			}
			// Several parameters or returned fields repeat method syntax that gzips better.
			if (
				!unsafe &&
				(A.fieldCount(Field.params, fn) > 1 ||
					(A.type(returned) === NodeType.ObjectExpression &&
						A.fieldCount(Field.properties, returned) > 1) ||
					(A.type(returned) === NodeType.ConditionalExpression &&
						A.type(A.field(0, Field.consequent, returned)) ===
							NodeType.ObjectExpression &&
						A.type(A.field(0, Field.alternate, returned)) ===
							NodeType.ObjectExpression &&
						(A.fieldCount(
							Field.properties,
							A.field(0, Field.consequent, returned)
						) > 1 ||
							A.fieldCount(
								Field.properties,
								A.field(0, Field.alternate, returned)
							) > 1)) ||
					(A.type(returned) === NodeType.ArrayExpression &&
						passedToCall(object))) &&
				!calledImmediately(object)
			) {
				continue;
			}
			if (readsContext(fn)) continue;
			tree.setType(fn, NodeType.ArrowFunctionExpression);
			read.types[fn] = NodeType.ArrowFunctionExpression;
			tree.set(node, "method", false);
		}
	}
};

/**
 * @param {GivenCompressOptions} options the compressor options
 * @returns {boolean} whether statements may join into a sequence
 */
const allowsSequences = (options) =>
	options.sequences !== false &&
	options.sequences !== 0 &&
	(options.sequences !== undefined || options.defaults !== false);

/**
 * `join_vars` of a declaration and the statement after it setting
 * its last name: `var a; a = b;` reads as `var a = b;`, the assignment's
 * statement gone, so every rule a declarator's value folds by holds for it.
 * A declaration of the same kind after it joins it alike.
 * @param {SyntaxTree} tree the tree, read for `minify`
 * @param {number} program its program
 * @param {string} text the source it was read from
 * @param {(name: string) => boolean} keepsGlobal whether a `var` of this name outside every function is a global no rule drops or folds
 * @param {TreeTokens} read the tokens read for the tree, a node turned into another retyped there too
 * @param {boolean} pristine whether `Object.prototype` holds no setter a store on an object literal may run
 * @param {boolean} joinsVars whether `join_vars` is on
 * @param {boolean} dropsDead whether `dead_code` is on, see `hoistDeadVars`
 * @param {boolean} foldsLoops whether `loops` is on
 * @param {Map<string, string | number | boolean | null> | null} globalDefs `global_defs`, as `globalDefsOf` reads it
 * @param {boolean} keepsEveryComment whether `comments` may keep a comment `KEPT_COMMENT` misses
 * @param {boolean} asksForComments whether `comments` is a callback, which can't be asked ahead of printing
 * @param {boolean} choosesValues whether `conditionals` is on, see `chooseAssignments`
 * @param {boolean} dropsEffects whether unused values with no side effects may go
 * @param {boolean} inlinesFunctions whether a call may print as its body
 * @param {boolean} foldsFlags whether comparison flags may lose their numeric branches
 * @param {boolean} joinsSequences whether statements may join into a sequence
 * @param {boolean} dropsUnusedNames whether an unreferenced definition may go
 * @param {boolean} foldsExclusiveNumbers whether evaluation and unused-variable reduction are on
 * @returns {void}
 */
const joinAssignedDeclarations = (
	tree,
	program,
	text,
	keepsGlobal,
	read,
	pristine,
	joinsVars,
	dropsDead,
	foldsLoops,
	globalDefs,
	keepsEveryComment,
	asksForComments,
	choosesValues,
	dropsEffects,
	inlinesFunctions,
	foldsFlags,
	joinsSequences,
	dropsUnusedNames,
	foldsExclusiveNumbers
) => {
	const { A, Field, Flag, NodeType, Part } = require("./syntax-parser");

	if (statementListFields === undefined) {
		const { NODE_FIELDS } = require("./data");

		statementListFields = [];
		for (const name of Object.keys(NODE_FIELDS)) {
			const spec = NODE_FIELDS[name];
			/** @type {number[]} */
			const fields = [];
			for (const part of spec === "" ? [] : spec.split(" ")) {
				const [fieldName, kind] = part.split(":", 2);
				if (kind === "node" || kind === "list") {
					fields.push(/** @type {Record<string, number>} */ (Field)[fieldName]);
				}
			}
			statementListFields[
				/** @type {Record<string, number>} */ (NodeType)[name]
			] = fields;
		}
	}
	const childFields = statementListFields;
	const keepsAsm = text.includes("use asm");
	const choosesReturns = choosesValues && !asksForComments && !keepsAsm;
	/** @type {boolean | undefined} */
	let mentionsEval;
	/**
	 * @param {string} source a slice of the source
	 * @returns {boolean} whether it may hold a comment that prints or an annotation, which a statement rewritten across it would move or lose
	 */
	const mayKeepComment = (source) =>
		/\/[*/]/.test(source) && (keepsEveryComment || KEPT_COMMENT.test(source));
	/**
	 * @param {number} node a node
	 * @param {string} name a name
	 * @returns {boolean} whether a name spelled so is anywhere in it
	 */
	const mentions = (node, name) => {
		if (A.type(node) === NodeType.Identifier) {
			return A.name(node) === name;
		}
		const fields = childFields[A.type(node)];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && mentions(child, name)) return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} node a node
	 * @param {string} name a label's name
	 * @returns {boolean} whether a `break` or `continue` in it names that label
	 */
	const jumpsTo = (node, name) => {
		const type = A.type(node);
		if (
			type === NodeType.BreakStatement ||
			type === NodeType.ContinueStatement
		) {
			const label = A.field(0, Field.label, node);
			return label !== 0 && A.name(label) === name;
		}
		const fields = childFields[type];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && jumpsTo(child, name)) return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether evaluating it runs no code: a literal, a function, or an array or object literal of those
	 */
	const runsNothing = (node) => {
		switch (A.type(node)) {
			case NodeType.Literal:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				return true;
			case NodeType.ArrayExpression: {
				const count = A.fieldCount(Field.elements, node);
				for (let i = 0; i < count; i++) {
					const element = A.field(i, Field.elements, node);
					if (element !== 0 && !runsNothing(element)) return false;
				}
				return true;
			}
			case NodeType.ObjectExpression: {
				const count = A.fieldCount(Field.properties, node);
				for (let i = 0; i < count; i++) {
					const property = A.field(i, Field.properties, node);
					if (
						A.type(property) !== NodeType.Property ||
						A.flag(Flag.computed, property) ||
						!runsNothing(A.field(0, Field.value, property))
					) {
						return false;
					}
				}
				return true;
			}
			default:
				return false;
		}
	};
	/**
	 * @param {string} name a name
	 * @returns {boolean} whether it is `NaN`, `Infinity` or `undefined`, a global no program may set
	 */
	const isGlobalKey = (name) => /^(?:NaN|Infinity|undefined)$/.test(name);
	// The names `isGlobalKey` takes that a binding may hide, and `eval` if read.
	/** @type {Set<string> | undefined} */
	let boundGlobalKeys;
	/**
	 * @param {number} node a binding's name or pattern, or a parameter
	 * @returns {void}
	 */
	const noteBoundKeys = (node) => {
		if (A.type(node) === NodeType.Identifier) {
			if (isGlobalKey(A.name(node))) {
				/** @type {Set<string>} */ (boundGlobalKeys).add(A.name(node));
			}
			return;
		}
		const fields = childFields[A.type(node)];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0) noteBoundKeys(child);
			}
		}
	};
	/**
	 * @param {string} name a name `isGlobalKey` takes
	 * @returns {boolean} whether a binding of the program, or one a direct `eval` may make, may name it
	 */
	const bindsGlobalKey = (name) => {
		if (boundGlobalKeys === undefined) {
			boundGlobalKeys = new Set();
			for (let node = 1; node <= tree._nodeCount; node++) {
				switch (A.type(node)) {
					case NodeType.Identifier:
						if (A.name(node) === "eval") boundGlobalKeys.add("eval");
						break;
					case NodeType.VariableDeclarator:
						noteBoundKeys(A.field(0, Field.id, node));
						break;
					case NodeType.ClassDeclaration:
					case NodeType.ClassExpression: {
						const id = A.field(0, Field.id, node);
						if (id !== 0) noteBoundKeys(id);
						break;
					}
					case NodeType.FunctionDeclaration:
					case NodeType.FunctionExpression:
					case NodeType.ArrowFunctionExpression: {
						const id = A.field(0, Field.id, node);
						if (id !== 0) noteBoundKeys(id);
						const count = A.fieldCount(Field.params, node);
						for (let i = 0; i < count; i++) {
							noteBoundKeys(A.field(i, Field.params, node));
						}
						break;
					}
					case NodeType.CatchClause: {
						const param = A.field(0, Field.param, node);
						if (param !== 0) noteBoundKeys(param);
						break;
					}
					case NodeType.ImportSpecifier:
					case NodeType.ImportDefaultSpecifier:
					case NodeType.ImportNamespaceSpecifier:
						noteBoundKeys(A.field(0, Field.local, node));
						break;
				}
			}
		}
		return boundGlobalKeys.has(name) || boundGlobalKeys.has("eval");
	};
	/**
	 * @param {number} node a property's key or a member's property
	 * @param {boolean} computed whether it is written in brackets
	 * @returns {string | undefined} the property name it spells, undefined for any key but a name, a string, a number, a boolean, `null`, `void 0` or a negated number
	 */
	const keyName = (node, computed) => {
		const type = A.type(node);
		if (type === NodeType.Identifier) {
			const name = A.name(node);
			if (!computed) return name;
			// `o[NaN]` names the key `"NaN"` where no binding hides the global
			// and `global_defs` prints no other value for it.
			return isGlobalKey(name) &&
				!bindsGlobalKey(name) &&
				(globalDefs === null || !globalDefs.has(name))
				? name
				: undefined;
		}
		if (type === NodeType.UnaryExpression) {
			const argument = A.field(0, Field.argument, node);
			if (A.type(argument) !== NodeType.Literal) return undefined;
			const value = A.value(argument);
			const operator = A.textOf(Part.operator, node);
			return operator === "void" && typeof value === "number"
				? "undefined"
				: operator === "-" && typeof value === "number"
					? String(-value)
					: undefined;
		}
		// `0/0` and `1/0`, as `NaN` and `Infinity` print.
		if (
			type === NodeType.BinaryExpression &&
			A.textOf(Part.operator, node) === "/"
		) {
			const left = A.field(0, Field.left, node);
			const right = A.field(0, Field.right, node);
			return A.type(left) === NodeType.Literal &&
				A.type(right) === NodeType.Literal &&
				typeof A.value(left) === "number" &&
				typeof A.value(right) === "number"
				? String(
						/** @type {number} */ (A.value(left)) /
							/** @type {number} */ (A.value(right))
					)
				: undefined;
		}
		if (type !== NodeType.Literal) return undefined;
		const value = A.value(node);
		return typeof value === "string" ||
			typeof value === "number" ||
			typeof value === "boolean" ||
			A.textOf(Part.raw, node) === "null"
			? String(value)
			: undefined;
	};
	/** @type {boolean | undefined} */
	let reachesPrototypes;
	/** @type {{ object: number, properties: number[], byName: Map<string, number> } | undefined} */
	let joinedObject;
	/**
	 * @param {number} node a node
	 * @returns {boolean} whether it is a name the global object or `Object` goes by
	 */
	const namesGlobalObject = (node) =>
		A.type(node) === NodeType.Identifier &&
		/^(?:Object|globalThis|window|self|global)$/.test(A.name(node));
	/**
	 * @param {number} node an expression written or handed to a writer
	 * @returns {boolean} whether it is a member chain from a name `namesGlobalObject` takes, or such a name
	 */
	const fromGlobalObject = (node) => {
		while (A.type(node) === NodeType.MemberExpression) {
			node = A.field(0, Field.object, node);
		}
		return namesGlobalObject(node);
	};
	/**
	 * @param {number} node a node of the program
	 * @returns {boolean} whether it may set what `Object.prototype` holds: may reach it (a `prototype` read past anything but a name, a `constructor` read, `getPrototypeOf`, `Object` handed on, `with`), names `__proto__` or `setPrototypeOf`, or writes past the global object
	 */
	const reachesPrototype = (node) => {
		const type = A.type(node);
		if (type === NodeType.Identifier) {
			return /^(?:__proto__|[sg]etPrototypeOf|prototype|Object)$/.test(
				A.name(node)
			);
		}
		if (type === NodeType.Literal) {
			const value = A.value(node);
			return (
				typeof value === "string" &&
				/^(?:__proto__|[sg]etPrototypeOf|prototype|constructor|Object)$/.test(
					value
				)
			);
		}
		if (type === NodeType.WithStatement) return true;
		if (type === NodeType.MemberExpression) {
			const object = A.field(0, Field.object, node);
			const property = A.field(0, Field.property, node);
			const computed = A.flag(Flag.computed, node);
			const key = keyName(property, computed);
			if (
				(key !== undefined &&
					/^(?:__proto__|[sg]etPrototypeOf|constructor)$/.test(key)) ||
				(key === "prototype" &&
					(A.type(object) !== NodeType.Identifier || namesGlobalObject(object)))
			) {
				return true;
			}
			return (
				(computed && reachesPrototype(property)) ||
				(!(
					A.type(object) === NodeType.Identifier && A.name(object) === "Object"
				) &&
					reachesPrototype(object))
			);
		}
		if (type === NodeType.ObjectPattern) {
			const count = A.fieldCount(Field.properties, node);
			for (let i = 0; i < count; i++) {
				const property = A.field(i, Field.properties, node);
				if (
					A.type(property) === NodeType.Property &&
					keyName(
						A.field(0, Field.key, property),
						A.flag(Flag.computed, property)
					) === "constructor"
				) {
					return true;
				}
			}
		}
		const target =
			type === NodeType.AssignmentExpression
				? A.field(0, Field.left, node)
				: type === NodeType.UpdateExpression ||
					  (type === NodeType.UnaryExpression &&
							A.textOf(Part.operator, node) === "delete")
					? A.field(0, Field.argument, node)
					: type === NodeType.CallExpression &&
						  A.fieldCount(Field.arguments, node) !== 0
						? A.field(0, Field.arguments, node)
						: 0;
		if (target !== 0 && fromGlobalObject(target)) return true;
		const fields = childFields[type];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && reachesPrototype(child)) return true;
			}
		}
		return false;
	};
	/**
	 * `join_vars` of an object literal and the assignments after it
	 * setting its properties: `var o={};o.a=1,f()` reads as `var o={a:1};f()`.
	 * @param {number} declaration a declaration whose last declarator may set its name to an object literal
	 * @param {number} expression the expression after it, an assignment or a sequence starting with them
	 * @param {boolean} global whether a `var` there is outside every function
	 * @returns {number} how many of the expression's leading assignments now set a property in the literal
	 */
	const joinedProperties = (declaration, expression, global) => {
		const last = A.fieldCount(Field.declarations, declaration) - 1;
		const declarator = A.field(last, Field.declarations, declaration);
		const id = A.field(0, Field.id, declarator);
		const object = A.field(0, Field.init, declarator);
		if (
			A.type(id) !== NodeType.Identifier ||
			object === 0 ||
			A.type(object) !== NodeType.ObjectExpression ||
			// Kept global names repeat in their stores, which gzip better apart.
			(global &&
				A.textOf(Part.kind, declaration) === "var" &&
				keepsGlobal(A.name(id)))
		) {
			return 0;
		}
		// A store runs a setter a program put on `Object.prototype`, and one
		// of `__proto__` sets the prototype.
		if (reachesPrototypes === undefined) {
			reachesPrototypes = reachesPrototype(program);
		}
		if (reachesPrototypes) return 0;
		const propertyCount = A.fieldCount(Field.properties, object);
		// The literal joined into last, its properties as this left them.
		const cached =
			joinedObject !== undefined &&
			joinedObject.object === object &&
			joinedObject.properties.length === propertyCount &&
			(propertyCount === 0 ||
				joinedObject.properties[propertyCount - 1] ===
					A.field(propertyCount - 1, Field.properties, object))
				? joinedObject
				: undefined;
		/** @type {number[]} */
		const properties = cached === undefined ? [] : cached.properties;
		// Each name the literal sets, to the property a value can replace, else 0.
		/** @type {Map<string, number>} */
		const byName = cached === undefined ? new Map() : cached.byName;
		for (
			let i = cached === undefined ? 0 : propertyCount;
			i < propertyCount;
			i++
		) {
			const property = A.field(i, Field.properties, object);
			if (A.type(property) !== NodeType.Property) return 0;
			const name = keyName(
				A.field(0, Field.key, property),
				A.flag(Flag.computed, property)
			);
			if (name === undefined) return 0;
			byName.set(
				name,
				A.textOf(Part.kind, property) === "init" &&
					!A.flag(Flag.method, property) &&
					!A.flag(Flag.shorthand, property) &&
					runsNothing(A.field(0, Field.value, property))
					? property
					: 0
			);
			properties.push(property);
		}
		const isSequence = A.type(expression) === NodeType.SequenceExpression;
		const count = isSequence ? A.fieldCount(Field.expressions, expression) : 1;
		let joined = 0;
		for (; joined < count; joined++) {
			const item = isSequence
				? A.field(joined, Field.expressions, expression)
				: expression;
			if (
				A.type(item) !== NodeType.AssignmentExpression ||
				A.textOf(Part.operator, item) !== "="
			) {
				break;
			}
			const target = A.field(0, Field.left, item);
			const value = A.field(0, Field.right, item);
			if (A.type(target) !== NodeType.MemberExpression) break;
			const owner = A.field(0, Field.object, target);
			const key = A.field(0, Field.property, target);
			const computed = A.flag(Flag.computed, target);
			const name = keyName(key, computed);
			const valueType = A.type(value);
			// A literal names an anonymous function or class it sets, `=` on a
			// property does not.
			if (
				A.type(owner) !== NodeType.Identifier ||
				A.name(owner) !== A.name(id) ||
				name === undefined ||
				!runsNothing(value) ||
				valueType === NodeType.ArrowFunctionExpression ||
				(valueType === NodeType.FunctionExpression &&
					A.field(0, Field.id, value) === 0)
			) {
				break;
			}
			const existing = byName.get(name);
			if (existing === 0) break;
			if (existing !== undefined) {
				tree.set(existing, "value", value);
				continue;
			}
			// The assignment's record reads as a property's, key and value alike.
			tree.setType(item, NodeType.Property);
			read.types[item] = NodeType.Property;
			tree.set(item, "key", key);
			tree.set(item, "kind", "init");
			tree.set(item, "computed", computed);
			tree.set(item, "method", false);
			tree.set(item, "shorthand", false);
			properties.push(item);
			byName.set(name, item);
		}
		if (joined !== 0) {
			tree.set(object, "properties", properties);
			joinedObject = { object, properties, byName };
		}
		return joined;
	};
	/**
	 * Joins the assignments a statement starts with into the object literal the
	 * declaration before it ends with, see `joinedProperties`.
	 * @param {number} declaration a declaration
	 * @param {number} statement the statement after it
	 * @param {number} previous the statement before it, the declaration or one joined into it
	 * @param {boolean} global whether a `var` there is outside every function
	 * @returns {boolean} whether the statement was an expression statement, now gone
	 */
	const joinsPropertiesBefore = (declaration, statement, previous, global) => {
		const kind = A.textOf(Part.kind, declaration);
		const type = A.type(statement);
		const field =
			type === NodeType.ExpressionStatement
				? "expression"
				: type === NodeType.ForStatement
					? "init"
					: type === NodeType.ReturnStatement ||
						  type === NodeType.ThrowStatement
						? "argument"
						: type === NodeType.IfStatement
							? "test"
							: type === NodeType.ForInStatement ||
								  type === NodeType.ForOfStatement
								? "right"
								: type === NodeType.SwitchStatement
									? "discriminant"
									: undefined;
		if (
			!pristine ||
			field === undefined ||
			(kind !== "var" && kind !== "let" && kind !== "const")
		) {
			return false;
		}
		const expression = A.field(
			0,
			/** @type {number} */ (Field[field]),
			statement
		);
		if (
			expression === 0 ||
			// No comment there, which would print nowhere.
			mayKeepComment(text.slice(A.end(previous), A.end(expression)))
		) {
			return false;
		}
		const isSequence = A.type(expression) === NodeType.SequenceExpression;
		const count = isSequence ? A.fieldCount(Field.expressions, expression) : 1;
		const tail = isSequence
			? A.field(count - 1, Field.expressions, expression)
			: expression;
		// Read before the assignment may turn into a property.
		const tailTarget =
			A.type(tail) === NodeType.AssignmentExpression
				? A.field(0, Field.left, tail)
				: 0;
		const joined = joinedProperties(declaration, expression, global);
		if (joined === 0) return false;
		if (joined === count) {
			if (type === NodeType.ExpressionStatement) return true;
			if (type === NodeType.ForStatement) {
				tree.set(statement, field, 0);
				return false;
			}
			// The value read is the one the last assignment set.
			tree.set(statement, field, tailTarget);
			return false;
		}
		/** @type {number[]} */
		const rest = [];
		for (let i = joined; i < count; i++) {
			rest.push(A.field(i, Field.expressions, expression));
		}
		if (rest.length === 1) tree.set(statement, field, rest[0]);
		else tree.set(expression, "expressions", rest);
		return false;
	};
	/**
	 * `join_vars` of `var a,b;for(a=0,b=n;;)` as `for(var a=0,b=n;;)`: each
	 * name set in turn is one of the last declarators, in their order, none
	 * set before; a literal after them runs nothing and goes.
	 * @param {number} declaration a `var` declaration
	 * @param {number} sequence a `for` start, a sequence
	 * @returns {boolean} whether it set the declarators to the values, the declaration taking the sequence's place
	 */
	const setsLastDeclarators = (declaration, sequence) => {
		const items = A.fieldCount(Field.expressions, sequence);
		let sets = 0;
		while (sets < items) {
			const item = A.field(sets, Field.expressions, sequence);
			if (
				A.type(item) !== NodeType.AssignmentExpression ||
				A.textOf(Part.operator, item) !== "=" ||
				A.type(A.field(0, Field.left, item)) !== NodeType.Identifier
			) {
				break;
			}
			sets++;
		}
		for (let i = sets; i < items; i++) {
			if (
				A.type(A.field(i, Field.expressions, sequence)) !== NodeType.Literal
			) {
				return false;
			}
		}
		const count = A.fieldCount(Field.declarations, declaration);
		if (sets === 0 || sets > count) return false;
		for (let i = 0; i < sets; i++) {
			const declarator = A.field(
				count - sets + i,
				Field.declarations,
				declaration
			);
			const id = A.field(0, Field.id, declarator);
			const item = A.field(i, Field.expressions, sequence);
			if (
				A.type(id) !== NodeType.Identifier ||
				A.field(0, Field.init, declarator) !== 0 ||
				A.name(A.field(0, Field.left, item)) !== A.name(id) ||
				mentions(A.field(0, Field.right, item), A.name(id))
			) {
				return false;
			}
		}
		for (let i = 0; i < sets; i++) {
			tree.set(
				A.field(count - sets + i, Field.declarations, declaration),
				"init",
				A.field(0, Field.right, A.field(i, Field.expressions, sequence))
			);
		}
		return true;
	};
	/**
	 * @param {number} declaration a `var` or `let` declaration
	 * @param {number} assignment an expression
	 * @param {boolean} global whether a `var` there is outside every function
	 * @returns {number} the declaration's last declarator when the expression is `name = value` setting it, its value running no code for a `let`, else 0
	 */
	const assignedDeclarator = (declaration, assignment, global) => {
		const last = A.fieldCount(Field.declarations, declaration) - 1;
		const declarator = A.field(last, Field.declarations, declaration);
		const id = A.field(0, Field.id, declarator);
		if (
			A.type(id) !== NodeType.Identifier ||
			A.type(assignment) !== NodeType.AssignmentExpression ||
			A.textOf(Part.operator, assignment) !== "="
		) {
			return 0;
		}
		const target = A.field(0, Field.left, assignment);
		const value = A.field(0, Field.right, assignment);
		const name = A.name(id);
		const init = A.field(0, Field.init, declarator);
		if (init !== 0) {
			// `collapse_vars` of `var a=1;a=b`: a value running no code
			// is seen by nothing before a value throwing nothing sets it again;
			// a global's setter sees both.
			return !(global && keepsGlobal(name)) &&
				A.type(target) === NodeType.Identifier &&
				A.name(target) === name &&
				(A.textOf(Part.kind, declaration) === "var" ||
					// Running nothing, the value reads no `let` in its dead zone.
					runsNothing(value)) &&
				runsNothing(init) &&
				!mayKeepComment(text.slice(A.start(init), A.end(init))) &&
				!mentions(value, name) &&
				(runsNothing(value) || declaredBefore(declaration, value))
				? declarator
				: 0;
		}
		// A `let` set by its declarator is in its dead zone while the value runs,
		// which reads nothing but in functions it makes; a `var` reads there what
		// it held before, but `x=x+1` prints as `x+=1`, measured smaller gzipped apart.
		return A.type(target) === NodeType.Identifier &&
			A.name(target) === name &&
			(A.textOf(Part.kind, declaration) === "var"
				? !(
						A.type(value) === NodeType.BinaryExpression &&
						mentions(A.field(0, Field.left, value), name)
					)
				: runsNothing(value))
			? declarator
			: 0;
	};
	/**
	 * @param {number} declaration a `var` declaration
	 * @param {number} value an expression
	 * @returns {boolean} whether it is a name a declarator of the declaration but its last declares, which reading throws nothing for
	 */
	const declaredBefore = (declaration, value) => {
		if (A.type(value) !== NodeType.Identifier) return false;
		const last = A.fieldCount(Field.declarations, declaration) - 1;
		for (let i = 0; i < last; i++) {
			const id = A.field(
				0,
				Field.id,
				A.field(i, Field.declarations, declaration)
			);
			if (A.type(id) === NodeType.Identifier && A.name(id) === A.name(value)) {
				return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} declaration a statement of a list
	 * @param {number} statement the statement after it
	 * @param {number} previous the statement before it, the declaration or one joined into it
	 * @returns {boolean} whether the statement declares alike, its declarators joining the declaration's
	 */
	const declaresAlike = (declaration, statement, previous) => {
		if (A.type(declaration) !== NodeType.VariableDeclaration) return false;
		const kind = A.textOf(Part.kind, declaration);
		return (
			A.type(statement) === NodeType.VariableDeclaration &&
			A.textOf(Part.kind, statement) === kind &&
			(kind === "var" || kind === "let" || kind === "const") &&
			// No comment between them, which would print nowhere.
			/^[\s;]*$/.test(text.slice(A.end(previous), A.start(statement)))
		);
	};
	/**
	 * @param {number} owner a node listing statements in its `body`
	 * @param {number} from the declaration the statements after it join
	 * @param {number} to the last statement joining it
	 * @returns {void}
	 */
	const joinDeclarations = (owner, from, to) => {
		const declaration = A.field(from, Field.body, owner);
		/** @type {number[]} */
		const declarators = [];
		for (let i = from; i <= to; i++) {
			const statement = A.field(i, Field.body, owner);
			const count = A.fieldCount(Field.declarations, statement);
			for (let j = 0; j < count; j++) {
				declarators.push(A.field(j, Field.declarations, statement));
			}
		}
		tree.set(declaration, "declarations", declarators);
	};
	/**
	 * @param {number} declaration a statement of a list
	 * @param {number} statement the statement after it
	 * @param {number} previous the statement before it, the declaration or one joined into it
	 * @param {boolean} global whether a `var` there is outside every function
	 * @returns {boolean} whether the statement sets the declaration's last name, which now takes the value, or declares alike, its declarators now the declaration's
	 */
	const joins = (declaration, statement, previous, global) => {
		if (A.type(declaration) !== NodeType.VariableDeclaration) return false;
		const kind = A.textOf(Part.kind, declaration);
		if (declaresAlike(declaration, statement, previous)) {
			/** @type {number[]} */
			const declarators = [];
			for (const owner of [declaration, statement]) {
				const count = A.fieldCount(Field.declarations, owner);
				for (let i = 0; i < count; i++) {
					declarators.push(A.field(i, Field.declarations, owner));
				}
			}
			tree.set(declaration, "declarations", declarators);
			return true;
		}
		if (joinsPropertiesBefore(declaration, statement, previous, global)) {
			return true;
		}
		const set =
			kind === "var" &&
			choosesValues &&
			(A.type(statement) === NodeType.IfStatement ||
				A.type(statement) === NodeType.SwitchStatement)
				? firstSetIn(statement)
				: 0;
		if (set !== 0) {
			const target = A.field(0, Field.left, A.field(0, Field.expression, set));
			if (
				A.type(target) !== NodeType.Identifier ||
				mayKeepComment(text.slice(A.end(previous), A.end(statement)))
			) {
				return false;
			}
			const name = A.name(target);
			// Any `var` set to nothing from the first such on: every other one
			// there holds what it held before the `if` either way.
			const count = A.fieldCount(Field.declarations, declaration);
			for (let i = unsetFrom(declaration); i < count; i++) {
				const declarator = A.field(i, Field.declarations, declaration);
				const id = A.field(0, Field.id, declarator);
				if (A.type(id) !== NodeType.Identifier) return false;
				if (A.name(id) !== name) continue;
				if (!setsOnly(statement, name)) return false;
				tree.set(declarator, "init", chosenValue(statement));
				return true;
			}
			return false;
		}
		if (
			(kind !== "var" && kind !== "let") ||
			// WHY: a comment printing between them would print past the declaration.
			// A callback is asked only when printing, stateful or by node, and a
			// comment moved still reaches it, so it counts as `"some"` here.
			(asksForComments
				? KEPT_COMMENT.test(text.slice(A.end(previous), A.start(statement)))
				: mayKeepComment(text.slice(A.end(previous), A.start(statement))))
		) {
			return false;
		}
		if (A.type(statement) !== NodeType.ExpressionStatement) {
			// `var a;return a=f(),g(a)` reads as `var a=f();return g(a)`, the
			// value the head gives left last.
			const field = headField(statement);
			if (field === undefined) return false;
			const head = A.field(0, Field[field], statement);
			if (
				head === 0 ||
				A.type(head) !== NodeType.SequenceExpression ||
				mayKeepComment(text.slice(A.start(statement), A.end(statement)))
			) {
				return false;
			}
			const count = A.fieldCount(Field.expressions, head);
			const joined = joinSets(declaration, head, count - 1);
			if (joined === 0) return false;
			/** @type {number[]} */
			const rest = [];
			for (let i = joined; i < count; i++) {
				rest.push(A.field(i, Field.expressions, head));
			}
			if (rest.length === 1) tree.set(statement, field, rest[0]);
			else tree.set(head, "expressions", rest);
			return false;
		}
		const assignment = A.field(0, Field.expression, statement);
		const declarator = assignedDeclarator(declaration, assignment, global);
		if (declarator !== 0) {
			tree.set(declarator, "init", A.field(0, Field.right, assignment));
			return true;
		}
		// `var a,b;a=f()` reads as `var a=f(),b`, what follows it set to nothing.
		const index =
			kind === "var"
				? setDeclaratorIndex(declaration, assignment, unsetFrom(declaration))
				: -1;
		if (index !== -1) {
			tree.set(
				A.field(index, Field.declarations, declaration),
				"init",
				A.field(0, Field.right, assignment)
			);
			return true;
		}
		if (
			A.type(assignment) !== NodeType.SequenceExpression ||
			mayKeepComment(text.slice(A.start(statement), A.end(statement)))
		) {
			return false;
		}
		// `var a,b;a=f(),b=g()` reads as `var a=f(),b=g()`, in order.
		const count = A.fieldCount(Field.expressions, assignment);
		const joined = joinSets(declaration, assignment, count);
		if (joined === 0) return false;
		if (joined === count) return true;
		/** @type {number[]} */
		const rest = [];
		for (let i = joined; i < count; i++) {
			rest.push(A.field(i, Field.expressions, assignment));
		}
		if (rest.length === 1) tree.set(statement, "expression", rest[0]);
		else tree.set(assignment, "expressions", rest);
		return false;
	};
	/**
	 * @param {number} declaration a `var` or `let` declaration
	 * @param {number} sequence a sequence right after it
	 * @param {number} limit how many of its first items may join
	 * @returns {number} how many of its first items, each `name = value` setting a declarator `setDeclaratorIndex` finds in order, now set those instead
	 */
	const joinSets = (declaration, sequence, limit) => {
		let from = 0;
		let joined = 0;
		while (joined < limit) {
			let item = A.field(joined, Field.expressions, sequence);
			while (A.type(item) === NodeType.ParenthesizedExpression) {
				item = A.field(0, Field.expression, item);
			}
			const index = setDeclaratorIndex(declaration, item, from);
			if (index === -1) break;
			tree.set(
				A.field(index, Field.declarations, declaration),
				"init",
				A.field(0, Field.right, item)
			);
			from = index + 1;
			joined++;
		}
		return joined;
	};
	/**
	 * @param {number} node a node
	 * @param {string} name a name
	 * @param {number} limit the count to stop at
	 * @returns {number} how many names spelled so are in it, at most the limit
	 */
	const mentionCount = (node, name, limit) => {
		if (A.type(node) === NodeType.Identifier) {
			return A.name(node) === name ? 1 : 0;
		}
		let found = 0;
		const fields = childFields[A.type(node)];
		for (let f = 0; f < fields.length && found < limit; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count && found < limit; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0) found += mentionCount(child, name, limit - found);
			}
		}
		return found;
	};
	/**
	 * @param {number} node a node
	 * @param {string} name a name
	 * @returns {boolean} whether a declarator, function, class, parameter or `catch` in it may bind a name spelled so
	 */
	const bindsIn = (node, name) => {
		switch (A.type(node)) {
			case NodeType.VariableDeclarator:
				if (mentions(A.field(0, Field.id, node), name)) return true;
				break;
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
			case NodeType.ClassDeclaration:
			case NodeType.ClassExpression: {
				const id = A.field(0, Field.id, node);
				if (id !== 0 && A.name(id) === name) return true;
				const count = A.fieldCount(Field.params, node);
				for (let i = 0; i < count; i++) {
					if (mentions(A.field(i, Field.params, node), name)) return true;
				}
				break;
			}
			case NodeType.CatchClause: {
				const param = A.field(0, Field.param, node);
				if (param !== 0 && mentions(param, name)) return true;
				break;
			}
		}
		const fields = childFields[A.type(node)];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && bindsIn(child, name)) return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} node a flag's initial or assigned value
	 * @param {boolean} value the boolean the value must be
	 * @returns {boolean} whether the value is that boolean or its compressed spelling
	 */
	const isFlagValue = (node, value) => {
		if (A.type(node) === NodeType.Literal) return A.value(node) === value;
		const operand = A.field(0, Field.argument, node);
		return (
			A.type(node) === NodeType.UnaryExpression &&
			A.textOf(Part.operator, node) === "!" &&
			A.type(operand) === NodeType.Literal &&
			A.value(operand) === (value ? 0 : 1)
		);
	};
	/**
	 * Removes the body of a single-use helper that only tests and updates a private flag.
	 * @param {number} declaration the flag declaration
	 * @param {number} next the following helper declaration or immediate call
	 * @param {number} following the statement after the helper declaration, 0 if absent
	 * @returns {void}
	 */
	const dropsPrivateFlagHelper = (declaration, next, following) => {
		if (
			A.type(declaration) !== NodeType.VariableDeclaration ||
			A.textOf(Part.kind, declaration) !== "var"
		) {
			return;
		}
		const declared = A.type(next) === NodeType.FunctionDeclaration;
		const statement = declared ? following : next;
		if (A.type(statement) !== NodeType.ExpressionStatement) return;
		const expression = A.field(0, Field.expression, statement);
		const call =
			!declared &&
			A.type(expression) === NodeType.UnaryExpression &&
			A.textOf(Part.operator, expression) === "!"
				? A.field(0, Field.argument, expression)
				: expression;
		if (
			A.type(call) !== NodeType.CallExpression ||
			A.fieldCount(Field.arguments, call) !== 0
		) {
			return;
		}
		const callee = A.field(0, Field.callee, call);
		const fn = declared ? next : callee;
		if (
			(declared
				? A.type(callee) !== NodeType.Identifier ||
					A.name(callee) !== A.name(A.field(0, Field.id, fn))
				: A.type(fn) !== NodeType.FunctionExpression) ||
			A.flag(Flag.async, fn) ||
			A.flag(Flag.generator, fn) ||
			A.fieldCount(Field.params, fn) !== 0
		) {
			return;
		}
		const count = A.fieldCount(Field.declarations, declaration);
		const declarator = A.field(count - 1, Field.declarations, declaration);
		const id = A.field(0, Field.id, declarator);
		const init = A.field(0, Field.init, declarator);
		if (A.type(id) !== NodeType.Identifier || !isFlagValue(init, false)) return;
		const body = A.field(0, Field.body, fn);
		if (A.fieldCount(Field.body, body) !== (declared ? 2 : 1)) return;
		const guard = A.field(0, Field.body, body);
		if (
			A.type(guard) !== NodeType.IfStatement ||
			A.field(0, Field.alternate, guard) !== 0
		) {
			return;
		}
		const test = A.field(0, Field.test, guard);
		const condition = declared ? test : A.field(0, Field.argument, test);
		const name = A.name(id);
		const branch = A.field(0, Field.consequent, guard);
		let effect = branch;
		if (declared) {
			const exit =
				A.type(branch) === NodeType.BlockStatement &&
				A.fieldCount(Field.body, branch) === 1
					? A.field(0, Field.body, branch)
					: branch;
			if (
				A.type(exit) !== NodeType.ReturnStatement ||
				A.field(0, Field.argument, exit) !== 0
			) {
				return;
			}
			effect = A.field(1, Field.body, body);
		} else if (
			A.type(test) !== NodeType.UnaryExpression ||
			A.textOf(Part.operator, test) !== "!"
		) {
			return;
		}
		if (A.type(effect) !== NodeType.ExpressionStatement) return;
		const write = A.field(0, Field.expression, effect);
		const target = A.field(0, Field.left, write);
		const value = A.field(0, Field.right, write);
		if (
			A.type(condition) !== NodeType.Identifier ||
			A.name(condition) !== name ||
			A.type(write) !== NodeType.AssignmentExpression ||
			A.textOf(Part.operator, write) !== "=" ||
			A.type(target) !== NodeType.Identifier ||
			A.name(target) !== name ||
			!isFlagValue(value, true) ||
			mayKeepComment(text.slice(A.start(next), A.end(statement))) ||
			/\bwith\b/.test(text)
		) {
			return;
		}
		if (mentionsEval === undefined) mentionsEval = mentions(program, "eval");
		if (
			mentionsEval ||
			(declared && mentionCount(program, A.name(callee), 3) !== 2) ||
			mentionCount(program, name, 4) !== 3
		) {
			return;
		}
		tree.set(body, "body", []);
	};

	/**
	 * `let a;function f(){a=1;g(a)}f()` reads as `let a=1;function f(){g(a)}f()`:
	 * no code runs between the declaration and the only call of the function.
	 * @param {number} declaration a statement of a list
	 * @param {number} fn the statement after it
	 * @param {number} call the statement after that
	 * @param {boolean} global whether a `var` there is outside every function
	 * @returns {void}
	 */
	const joinCalledSet = (declaration, fn, call, global) => {
		if (
			A.type(declaration) !== NodeType.VariableDeclaration ||
			A.type(fn) !== NodeType.FunctionDeclaration ||
			A.type(call) !== NodeType.ExpressionStatement ||
			A.flag(Flag.async, fn) ||
			A.flag(Flag.generator, fn) ||
			A.fieldCount(Field.params, fn) !== 0
		) {
			return;
		}
		const kind = A.textOf(Part.kind, declaration);
		const last = A.fieldCount(Field.declarations, declaration) - 1;
		const declarator = A.field(last, Field.declarations, declaration);
		const id = A.field(0, Field.id, declarator);
		const expression = A.field(0, Field.expression, call);
		const callee = A.field(0, Field.callee, expression);
		const fnId = A.field(0, Field.id, fn);
		const body = A.field(0, Field.body, fn);
		const first = A.field(0, Field.body, body);
		const assignment =
			first !== 0 && A.type(first) === NodeType.ExpressionStatement
				? A.field(0, Field.expression, first)
				: 0;
		if (
			kind !== "let" ||
			A.type(id) !== NodeType.Identifier ||
			// A function's own `arguments` hides a `let arguments` outside it.
			A.name(id) === "arguments" ||
			A.field(0, Field.init, declarator) !== 0 ||
			A.type(expression) !== NodeType.CallExpression ||
			A.fieldCount(Field.arguments, expression) !== 0 ||
			A.type(callee) !== NodeType.Identifier ||
			A.name(callee) !== A.name(fnId) ||
			assignment === 0 ||
			A.type(assignment) !== NodeType.AssignmentExpression ||
			A.textOf(Part.operator, assignment) !== "=" ||
			A.type(A.field(0, Field.left, assignment)) !== NodeType.Identifier ||
			A.name(A.field(0, Field.left, assignment)) !== A.name(id) ||
			A.type(A.field(0, Field.right, assignment)) !== NodeType.Literal ||
			(global && keepsGlobal(A.name(fnId))) ||
			/\bwith\b/.test(text) ||
			mayKeepComment(text.slice(A.end(declaration), A.end(first)))
		) {
			return;
		}
		// A function called again or read elsewhere would see the name set early.
		if (mentionsEval === undefined) mentionsEval = mentions(program, "eval");
		if (
			mentionsEval ||
			mentionCount(program, A.name(fnId), 3) !== 2 ||
			bindsIn(fn, A.name(id))
		) {
			return;
		}
		tree.set(declarator, "init", A.field(0, Field.right, assignment));
		/** @type {number[]} */
		const rest = [];
		const count = A.fieldCount(Field.body, body);
		for (let i = 1; i < count; i++) rest.push(A.field(i, Field.body, body));
		tree.set(body, "body", rest);
	};
	/**
	 * @param {number} statement a statement
	 * @returns {"argument" | "test" | "discriminant" | undefined} the field of the expression it runs first, a `return`'s, `throw`'s, `if`'s or `switch`'s
	 */
	const headField = (statement) => {
		switch (A.type(statement)) {
			case NodeType.ReturnStatement:
			case NodeType.ThrowStatement:
				return "argument";
			case NodeType.IfStatement:
				return "test";
			case NodeType.SwitchStatement:
				return "discriminant";
			default:
				return undefined;
		}
	};
	/**
	 * `var a; if (t) a = b; else a = c;` reads as `var a = t ? b : c;`.
	 * @param {number} statement a statement
	 * @param {string} name a `var` declared right before it, set to nothing
	 * @returns {boolean} whether it only sets the name with `=` on every path, an `if` with an `else` choosing the value, no test or value mentioning it and no value a function or class that `=` names
	 */
	const setsOnly = (statement, name) => {
		switch (A.type(statement)) {
			case NodeType.BlockStatement:
				return (
					A.fieldCount(Field.body, statement) === 1 &&
					setsOnly(A.field(0, Field.body, statement), name)
				);
			case NodeType.IfStatement: {
				const consequent = A.field(0, Field.consequent, statement);
				const alternate = A.field(0, Field.alternate, statement);
				// Branches written alike print once as the `if` already.
				return (
					alternate !== 0 &&
					!mentions(A.field(0, Field.test, statement), name) &&
					setsOnly(consequent, name) &&
					setsOnly(alternate, name) &&
					writtenAs(consequent) !== writtenAs(alternate)
				);
			}
			case NodeType.SwitchStatement: {
				// `switch (d) { case t: ...; break; default: ... }` chooses as `d === t`.
				if (A.fieldCount(Field.cases, statement) !== 2) return false;
				const item = A.field(0, Field.cases, statement);
				const fallback = A.field(1, Field.cases, statement);
				const test = A.field(0, Field.test, item);
				const count = A.fieldCount(Field.consequent, fallback);
				return (
					test !== 0 &&
					A.field(0, Field.test, fallback) === 0 &&
					A.fieldCount(Field.consequent, item) === 2 &&
					isBareBreak(A.field(1, Field.consequent, item)) &&
					(count === 1 ||
						(count === 2 &&
							isBareBreak(A.field(1, Field.consequent, fallback)))) &&
					!mentions(A.field(0, Field.discriminant, statement), name) &&
					!mentions(test, name) &&
					setsOnly(A.field(0, Field.consequent, item), name) &&
					setsOnly(A.field(0, Field.consequent, fallback), name) &&
					writtenAs(A.field(0, Field.consequent, item)) !==
						writtenAs(A.field(0, Field.consequent, fallback))
				);
			}
			case NodeType.ExpressionStatement: {
				const assignment = A.field(0, Field.expression, statement);
				if (
					A.type(assignment) !== NodeType.AssignmentExpression ||
					A.textOf(Part.operator, assignment) !== "="
				) {
					return false;
				}
				const target = A.field(0, Field.left, assignment);
				const value = A.field(0, Field.right, assignment);
				let named = value;
				while (A.type(named) === NodeType.ParenthesizedExpression) {
					named = A.field(0, Field.expression, named);
				}
				const type = A.type(named);
				return (
					A.type(target) === NodeType.Identifier &&
					A.name(target) === name &&
					!mentions(value, name) &&
					type !== NodeType.ArrowFunctionExpression &&
					((type !== NodeType.FunctionExpression &&
						type !== NodeType.ClassExpression) ||
						A.field(0, Field.id, named) !== 0)
				);
			}
			default:
				return false;
		}
	};
	/**
	 * @param {number} statement an `if` or `switch`
	 * @returns {number} the expression statement its first branch opens with, as `setsOnly` reads it, 0 for none
	 */
	const firstSetIn = (statement) => {
		let set = statement;
		for (;;) {
			switch (A.type(set)) {
				case NodeType.ExpressionStatement:
					return A.type(A.field(0, Field.expression, set)) ===
						NodeType.AssignmentExpression
						? set
						: 0;
				case NodeType.BlockStatement:
					if (A.fieldCount(Field.body, set) === 0) return 0;
					set = A.field(0, Field.body, set);
					break;
				case NodeType.IfStatement:
					set = A.field(0, Field.consequent, set);
					break;
				case NodeType.SwitchStatement: {
					if (A.fieldCount(Field.cases, set) === 0) return 0;
					const item = A.field(0, Field.cases, set);
					if (A.fieldCount(Field.consequent, item) === 0) return 0;
					set = A.field(0, Field.consequent, item);
					break;
				}
				default:
					return 0;
			}
		}
	};
	/**
	 * @param {number} statement a statement
	 * @returns {boolean} whether it is a `break` without a label
	 */
	const isBareBreak = (statement) =>
		A.type(statement) === NodeType.BreakStatement &&
		A.field(0, Field.label, statement) === 0;
	/**
	 * @param {number} statement a branch `setsOnly` accepts
	 * @returns {string} its source without the braces, spaces and `;` around it
	 */
	const writtenAs = (statement) =>
		text
			.slice(A.start(statement), A.end(statement))
			.replace(/^[\s{]+|[\s;}]+$/g, "");
	/**
	 * @param {number} statement a statement `setsOnly` accepts
	 * @returns {number} the value it sets, a new conditional for each `if`
	 */
	const chosenValue = (statement) => {
		switch (A.type(statement)) {
			case NodeType.BlockStatement:
				return chosenValue(A.field(0, Field.body, statement));
			case NodeType.IfStatement: {
				const test = A.field(0, Field.test, statement);
				const consequent = chosenValue(A.field(0, Field.consequent, statement));
				const alternate = chosenValue(A.field(0, Field.alternate, statement));
				// The `if` turns into the conditional, its fields laid out alike.
				tree.setType(statement, NodeType.ConditionalExpression);
				tree.set(statement, "consequent", consequent);
				tree.set(statement, "alternate", alternate);
				read.types[statement] = NodeType.ConditionalExpression;
				read.starts[statement] = read.starts[test];
				read.ends[statement] = read.ends[alternate];
				return statement;
			}
			case NodeType.SwitchStatement: {
				const discriminant = A.field(0, Field.discriminant, statement);
				const item = A.field(0, Field.cases, statement);
				const test = A.field(0, Field.test, item);
				const consequent = chosenValue(A.field(0, Field.consequent, item));
				const alternate = chosenValue(
					A.field(0, Field.consequent, A.field(1, Field.cases, statement))
				);
				// The first case turns into `d === t`, the `switch` into the conditional.
				tree.setTypeEmpty(item, NodeType.BinaryExpression);
				read.types[item] = NodeType.BinaryExpression;
				tree.set(item, "left", discriminant);
				tree.set(item, "operator", "===");
				tree.set(item, "right", test);
				read.starts[item] = read.starts[discriminant];
				read.ends[item] = read.ends[test];
				tree.setTypeEmpty(statement, NodeType.ConditionalExpression);
				read.types[statement] = NodeType.ConditionalExpression;
				tree.set(statement, "test", item);
				tree.set(statement, "consequent", consequent);
				tree.set(statement, "alternate", alternate);
				read.starts[statement] = read.starts[discriminant];
				read.ends[statement] = read.ends[alternate];
				return statement;
			}
			default:
				return A.field(0, Field.right, A.field(0, Field.expression, statement));
		}
	};
	/**
	 * @param {number} declaration a `var` or `let` declaration
	 * @returns {number} the index of its first declarator that it and every one after it sets nothing
	 */
	const unsetFrom = (declaration) => {
		let from = A.fieldCount(Field.declarations, declaration);
		while (
			from > 0 &&
			A.field(
				0,
				Field.init,
				A.field(from - 1, Field.declarations, declaration)
			) === 0
		) {
			from--;
		}
		return from;
	};
	/**
	 * @param {number} declaration a `var` or `let` declaration
	 * @param {number} assignment an expression
	 * @param {number} from the first declarator it may set
	 * @returns {number} the index of the declarator from `from` on the expression, `name = value`, sets, where it and every one after it is set to nothing and the value mentions none of them, else -1
	 */
	const setDeclaratorIndex = (declaration, assignment, from) => {
		if (
			A.type(assignment) !== NodeType.AssignmentExpression ||
			A.textOf(Part.operator, assignment) !== "="
		) {
			return -1;
		}
		const target = A.field(0, Field.left, assignment);
		const value = A.field(0, Field.right, assignment);
		if (A.type(target) !== NodeType.Identifier) return -1;
		const name = A.name(target);
		const count = A.fieldCount(Field.declarations, declaration);
		const isVar = A.textOf(Part.kind, declaration) === "var";
		let found = -1;
		for (let i = from; i < count; i++) {
			const declarator = A.field(i, Field.declarations, declaration);
			const id = A.field(0, Field.id, declarator);
			// A `var` listed after the one set reads, there too, what it held.
			if (
				A.type(id) !== NodeType.Identifier ||
				A.field(0, Field.init, declarator) !== 0 ||
				((!isVar || found === -1) && mentions(value, A.name(id)))
			) {
				return -1;
			}
			if (found === -1 && A.name(id) === name) found = i;
		}
		return found !== -1 && (isVar || runsNothing(value)) ? found : -1;
	};
	/**
	 * @param {number} statement a statement
	 * @param {number} before the statement before it
	 * @returns {boolean} whether the statement mentions a name the declaration before it declares
	 */
	const readsDeclared = (statement, before) => {
		if (A.type(before) !== NodeType.VariableDeclaration) return false;
		const count = A.fieldCount(Field.declarations, before);
		for (let i = 0; i < count; i++) {
			const id = A.field(0, Field.id, A.field(i, Field.declarations, before));
			if (
				A.type(id) === NodeType.Identifier &&
				mentions(statement, A.name(id))
			) {
				return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} node a node, 0 for none
	 * @param {string} name a name
	 * @returns {boolean} whether an assignment, update or `for`-`in` or `for`-`of` in it sets a name spelled so
	 */
	const sets = (node, name) => {
		if (node === 0) return false;
		const type = A.type(node);
		const target =
			type === NodeType.AssignmentExpression ||
			type === NodeType.ForInStatement ||
			type === NodeType.ForOfStatement
				? A.field(0, Field.left, node)
				: type === NodeType.UpdateExpression
					? A.field(0, Field.argument, node)
					: 0;
		if (
			target !== 0 &&
			A.type(target) === NodeType.Identifier &&
			A.name(target) === name
		) {
			return true;
		}
		const fields = childFields[type];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && sets(child, name)) return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} declarator a `var` declarator
	 * @returns {boolean} whether it sets its name to a function of more than one statement, which no call a loop repeats prints in its place
	 */
	const foldsNowhere = (declarator) => {
		const init = A.field(0, Field.init, declarator);
		const type = A.type(init);
		if (
			type !== NodeType.FunctionExpression &&
			type !== NodeType.ArrowFunctionExpression
		) {
			return false;
		}
		// A body of one statement or expression can still print in place of a call.
		const body = A.field(0, Field.body, init);
		return (
			A.type(body) === NodeType.BlockStatement &&
			A.fieldCount(Field.body, body) > 1
		);
	};
	/**
	 * @param {number} loop a loop
	 * @param {number} declaration a declaration
	 * @param {boolean} global whether it is outside every function
	 * @returns {boolean} whether the loop sets each name the declaration declares, past what a `for` sets up, or, inside a function and before a loop setting nothing up, it `foldsNowhere`
	 */
	const setsEach = (loop, declaration, global) => {
		const count = A.fieldCount(Field.declarations, declaration);
		const head = A.type(loop) === NodeType.ForStatement;
		const test = head ? A.field(0, Field.test, loop) : 0;
		let body = head ? A.field(0, Field.body, loop) : 0;
		if (
			A.type(body) === NodeType.BlockStatement &&
			A.fieldCount(Field.body, body) === 1
		) {
			body = A.field(0, Field.body, body);
		}
		// Past a test known false nothing runs, past a `break` leaving at once no update.
		const never =
			test !== 0 && A.type(test) === NodeType.Literal && !A.value(test);
		// A head setting names already gzips smaller apart from a function.
		const bare = !global && (!head || A.field(0, Field.init, loop) === 0);
		const once =
			never ||
			(A.type(body) === NodeType.BreakStatement &&
				A.field(0, Field.label, body) === 0);
		for (let i = 0; i < count; i++) {
			const declarator = A.field(i, Field.declarations, declaration);
			const id = A.field(0, Field.id, declarator);
			if (A.type(id) !== NodeType.Identifier) return false;
			const name = A.name(id);
			if (bare && foldsNowhere(declarator)) continue;
			if (
				head
					? (never || !sets(A.field(0, Field.body, loop), name)) &&
						!sets(test, name) &&
						(once || !sets(A.field(0, Field.update, loop), name))
					: !sets(loop, name)
			) {
				return false;
			}
		}
		return true;
	};
	/**
	 * @param {number} statement a statement
	 * @returns {boolean} whether it is a `var` declaring names only
	 */
	const declaresOnly = (statement) => {
		if (
			A.type(statement) !== NodeType.VariableDeclaration ||
			A.textOf(Part.kind, statement) !== "var"
		) {
			return false;
		}
		const count = A.fieldCount(Field.declarations, statement);
		for (let i = 0; i < count; i++) {
			if (
				A.field(0, Field.init, A.field(i, Field.declarations, statement)) !== 0
			) {
				return false;
			}
		}
		return true;
	};
	/**
	 * Joining the write into the discriminant lets a branch drop its braces.
	 * @param {number} before the first statement in a two-statement block
	 * @param {number} statement the second statement
	 * @returns {boolean} whether the switch now evaluates the write first
	 */
	const joinsSwitchWrite = (before, statement) => {
		if (
			A.type(statement) !== NodeType.SwitchStatement ||
			A.type(before) !== NodeType.ExpressionStatement
		) {
			return false;
		}
		const write = A.field(0, Field.expression, before);
		const test = A.field(0, Field.discriminant, statement);
		if (
			A.type(write) !== NodeType.AssignmentExpression ||
			A.type(test) !== NodeType.MemberExpression ||
			mayKeepComment(text.slice(A.start(before), A.end(test)))
		) {
			return false;
		}
		tree.setTypeEmpty(before, NodeType.SequenceExpression);
		read.types[before] = NodeType.SequenceExpression;
		tree.set(before, "expressions", [write, test]);
		tree.set(statement, "discriminant", before);
		return true;
	};

	/**
	 * @param {number} declaration a statement before the switch
	 * @param {number} statement the next statement
	 * @returns {boolean} whether a case now initializes the bare var at its original assignment
	 */
	const joinsSwitchCase = (declaration, statement) => {
		if (
			A.type(statement) !== NodeType.SwitchStatement ||
			!declaresOnly(declaration) ||
			A.fieldCount(Field.declarations, declaration) !== 1 ||
			A.fieldCount(Field.cases, statement) < 3
		) {
			return false;
		}
		const item = A.field(0, Field.cases, statement);
		const first = A.field(0, Field.consequent, item);
		if (first === 0 || A.type(first) !== NodeType.ExpressionStatement) {
			return false;
		}
		const assignment = A.field(0, Field.expression, first);
		const declarator = assignedDeclarator(declaration, assignment, false);
		if (
			declarator === 0 ||
			mayKeepComment(text.slice(A.start(declaration), A.end(first)))
		) {
			return false;
		}
		// A var moved into the cases shares their lexical scope.
		const count = A.fieldCount(Field.cases, statement);
		for (let i = 0; i < count; i++) {
			const clause = A.field(i, Field.cases, statement);
			const length = A.fieldCount(Field.consequent, clause);
			for (let j = 0; j < length; j++) {
				const child = A.field(j, Field.consequent, clause);
				const type = A.type(child);
				if (
					type === NodeType.ClassDeclaration ||
					type === NodeType.FunctionDeclaration ||
					(type === NodeType.VariableDeclaration &&
						A.textOf(Part.kind, child) !== "var")
				) {
					return false;
				}
			}
		}
		tree.set(declarator, "init", A.field(0, Field.right, assignment));
		const body = [declaration];
		for (let i = 1; i < A.fieldCount(Field.consequent, item); i++) {
			body.push(A.field(i, Field.consequent, item));
		}
		tree.set(item, "consequent", body);
		return true;
	};

	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether an update or assignment is in it, outside every function
	 */
	const writesIn = (node) => {
		const type = A.type(node);
		if (
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression ||
			type === NodeType.ClassExpression
		) {
			return false;
		}
		if (
			type === NodeType.UpdateExpression ||
			type === NodeType.AssignmentExpression
		) {
			return true;
		}
		const fields = childFields[type];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && writesIn(child)) return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether an `in` operator is in it, outside every function
	 */
	const holdsIn = (node) => {
		const type = A.type(node);
		if (
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression ||
			type === NodeType.ClassExpression
		) {
			return false;
		}
		if (
			type === NodeType.BinaryExpression &&
			A.textOf(Part.operator, node) === "in"
		) {
			return true;
		}
		const fields = childFields[type];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && holdsIn(child)) return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} declaration a declaration outside every function
	 * @returns {boolean} whether it declares a global no rule drops or folds, or a pattern
	 */
	const keepsDeclared = (declaration) => {
		const count = A.fieldCount(Field.declarations, declaration);
		for (let i = 0; i < count; i++) {
			const id = A.field(
				0,
				Field.id,
				A.field(i, Field.declarations, declaration)
			);
			if (A.type(id) !== NodeType.Identifier || keepsGlobal(A.name(id))) {
				return true;
			}
		}
		return false;
	};
	/**
	 * `loops`: `while(t)` as `for(;t;)`, whose head a `var` before it then joins.
	 * @param {number} loop a `while`, retyped in place
	 * @returns {void}
	 */
	const whileAsFor = (loop) => {
		const test = A.field(0, Field.test, loop);
		const body = A.field(0, Field.body, loop);
		tree.setTypeEmpty(loop, NodeType.ForStatement);
		read.types[loop] = NodeType.ForStatement;
		tree.set(loop, "test", test);
		tree.set(loop, "body", body);
	};
	/**
	 * `join_vars` of a statement and the loop after it: `var a=0;for(;;)`
	 * reads as `for(var a=0;;)`, `x();for(;;)` as `for(x();;)` and
	 * `var a;for(a in b)` as `for(var a in b)`; `let a;for(a=0;;)` as `let a=0;for(;;)`.
	 * @param {number} statement a statement of a list
	 * @param {number} loop the statement after it
	 * @param {number} previous the statement before the loop, the statement or one joined into it
	 * @param {number} before the statement before the statement, 0 for none
	 * @param {boolean} afterVar whether a `var` is listed before the statement
	 * @param {boolean} global whether a `var` there is outside every function
	 * @returns {boolean} whether the statement now prints in the loop's head, gone from the list
	 */
	const joinsLoop = (statement, loop, previous, before, afterVar, global) => {
		const originalLoop = loop;
		// A label nothing names prints nowhere: `var a;b:for(;;)` is `for(var a;;)`;
		// one printed kept its loop's head apart, measured smaller gzipped.
		while (
			A.type(loop) === NodeType.LabeledStatement &&
			!jumpsTo(
				A.field(0, Field.body, loop),
				A.name(A.field(0, Field.label, loop))
			)
		) {
			loop = A.field(0, Field.body, loop);
		}
		const loopType = A.type(loop);
		if (
			loopType !== NodeType.ForStatement &&
			loopType !== NodeType.ForInStatement &&
			loopType !== NodeType.ForOfStatement &&
			loopType !== NodeType.WhileStatement
		) {
			return false;
		}
		// No comment between them, which would print nowhere.
		const between = text.slice(A.end(previous), A.start(originalLoop));
		const type = A.type(statement);
		const head =
			loopType === NodeType.ForStatement ? A.field(0, Field.init, loop) : 0;
		const joinVarHead =
			A.type(head) === NodeType.VariableDeclaration &&
			A.textOf(Part.kind, head) === "var" &&
			type === NodeType.VariableDeclaration &&
			A.textOf(Part.kind, statement) === "var" &&
			A.fieldCount(Field.declarations, statement) > 1 &&
			A.type(
				A.field(
					0,
					Field.init,
					A.field(
						A.fieldCount(Field.declarations, statement) - 1,
						Field.declarations,
						statement
					)
				)
			) === NodeType.FunctionExpression &&
			!holdsIn(statement) &&
			!mayKeepComment(between);
		if (
			(!joinVarHead && !/^[\s;]*$/.test(between)) ||
			// A name declared right before collapses into its read there only.
			(before !== 0 && readsDeclared(statement, before)) ||
			// A bare `var` joins the first `var` listed instead, shorter.
			(afterVar && declaresOnly(statement))
		) {
			return false;
		}
		if (type === NodeType.ExpressionStatement) {
			const expression = A.field(0, Field.expression, statement);
			if (
				loopType === NodeType.ForInStatement &&
				A.type(expression) === NodeType.AssignmentExpression &&
				((before !== 0 &&
					A.type(before) === NodeType.VariableDeclaration &&
					A.type(A.field(0, Field.right, loop)) === NodeType.Identifier) ||
					(A.type(A.field(0, Field.left, expression)) ===
						NodeType.MemberExpression &&
						A.type(
							A.field(0, Field.object, A.field(0, Field.left, expression))
						) === NodeType.ThisExpression &&
						A.type(A.field(0, Field.right, expression)) ===
							NodeType.ObjectExpression)) &&
				!mayKeepComment(text.slice(A.start(statement), A.end(loop)))
			) {
				const left = A.field(0, Field.left, loop);
				if (
					A.type(left) === NodeType.VariableDeclaration &&
					(A.textOf(Part.kind, left) !== "var" ||
						A.field(0, Field.init, A.field(0, Field.declarations, left)) !== 0)
				) {
					return false;
				}
				const right = A.field(0, Field.right, loop);
				tree.setTypeEmpty(statement, NodeType.SequenceExpression);
				read.types[statement] = NodeType.SequenceExpression;
				tree.set(statement, "expressions", [expression, right]);
				tree.set(loop, "right", statement);
				return true;
			}
			const test =
				loopType === NodeType.ForStatement ? A.field(0, Field.test, loop) : 0;
			// A directive stays where it is, a dead loop goes whole, and `in`
			// takes parentheses there.
			if (
				loopType !== NodeType.ForStatement ||
				A.field(0, Field.init, loop) !== 0 ||
				A.type(expression) === NodeType.Literal ||
				(test !== 0 && A.type(test) === NodeType.Literal && !A.value(test)) ||
				holdsIn(expression)
			) {
				return false;
			}
			tree.set(loop, "init", expression);
			return true;
		}
		if (type !== NodeType.VariableDeclaration) return false;
		const kind = A.textOf(Part.kind, statement);
		// A name the loop never sets may fold or go where it is listed instead,
		// and a `var` right after another joins that one, shorter.
		if (
			kind === "var" &&
			!joinVarHead &&
			((!(global && keepsDeclared(statement)) &&
				!setsEach(loop, statement, global)) ||
				(before !== 0 &&
					A.type(before) === NodeType.VariableDeclaration &&
					A.textOf(Part.kind, before) === "var"))
		) {
			return false;
		}
		if (loopType === NodeType.WhileStatement) {
			// `x();while(t)` as `for(x();t;)`, and `while(i--)` joined, measured
			// larger once gzipped.
			if (kind !== "var" || writesIn(A.field(0, Field.test, loop))) {
				return false;
			}
			whileAsFor(loop);
			tree.set(loop, "init", statement);
			return true;
		}
		if (loopType !== NodeType.ForStatement) {
			if (kind !== "var" || A.fieldCount(Field.declarations, statement) !== 1) {
				return false;
			}
			const declarator = A.field(0, Field.declarations, statement);
			const id = A.field(0, Field.id, declarator);
			const left = A.field(0, Field.left, loop);
			if (
				A.type(id) !== NodeType.Identifier ||
				A.field(0, Field.init, declarator) !== 0 ||
				A.type(left) !== NodeType.Identifier ||
				A.name(left) !== A.name(id)
			) {
				return false;
			}
			tree.set(loop, "left", statement);
			return true;
		}
		if (kind !== "var" && kind !== "let") return false;
		const init = A.field(0, Field.init, loop);
		if (init === 0) {
			if (kind !== "var") return false;
			tree.set(loop, "init", statement);
			return true;
		}
		if (A.type(init) === NodeType.VariableDeclaration) {
			if (kind !== "var" || A.textOf(Part.kind, init) !== "var") {
				return false;
			}
			/** @type {number[]} */
			const declarators = [];
			for (const owner of [statement, init]) {
				const count = A.fieldCount(Field.declarations, owner);
				for (let i = 0; i < count; i++) {
					declarators.push(A.field(i, Field.declarations, owner));
				}
			}
			tree.set(init, "declarations", declarators);
			return true;
		}
		if (
			kind === "var" &&
			A.type(init) === NodeType.SequenceExpression &&
			setsLastDeclarators(statement, init)
		) {
			tree.set(loop, "init", statement);
			return true;
		}
		const declarator = assignedDeclarator(statement, init, global);
		if (declarator === 0) return false;
		tree.set(declarator, "init", A.field(0, Field.right, init));
		if (kind !== "var") {
			// A `let` scoped outside the loop keeps its place, the value moved to it.
			tree.set(loop, "init", 0);
			return false;
		}
		tree.set(loop, "init", statement);
		return true;
	};
	// The first `var` `collectDeadVars` met since it was last reset, 0 for none.
	let firstDeadVar = 0;
	/**
	 * @param {number} node a node of code that never runs
	 * @param {number[]} declarators the `var` declarators found so far, one per name
	 * @returns {boolean} whether each `var` in it, outside the functions and classes it holds, declares names only, and it declares no function a block scopes
	 */
	const collectDeadVars = (node, declarators) => {
		const type = A.type(node);
		switch (type) {
			case NodeType.FunctionDeclaration:
				return false;
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
			case NodeType.ClassExpression:
			case NodeType.ClassDeclaration:
				return true;
			case NodeType.VariableDeclaration: {
				if (A.textOf(Part.kind, node) !== "var") break;
				if (firstDeadVar === 0) firstDeadVar = node;
				const count = A.fieldCount(Field.declarations, node);
				for (let i = 0; i < count; i++) {
					const declarator = A.field(i, Field.declarations, node);
					const id = A.field(0, Field.id, declarator);
					if (A.type(id) !== NodeType.Identifier) return false;
					let seen = false;
					for (const other of declarators) {
						if (A.name(A.field(0, Field.id, other)) === A.name(id)) {
							seen = true;
						}
					}
					if (!seen) declarators.push(declarator);
				}
				return true;
			}
			default:
		}
		const fields = childFields[type];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && !collectDeadVars(child, declarators)) return false;
			}
		}
		return true;
	};
	/**
	 * @param {number} statement a statement
	 * @param {number[]} declarators declarators of names
	 * @returns {boolean} whether it is an expression statement setting one of those names with `=`
	 */
	const setsAny = (statement, declarators) => {
		if (A.type(statement) !== NodeType.ExpressionStatement) return false;
		const expression = A.field(0, Field.expression, statement);
		if (
			A.type(expression) !== NodeType.AssignmentExpression ||
			A.textOf(Part.operator, expression) !== "="
		) {
			return false;
		}
		const left = A.field(0, Field.left, expression);
		if (A.type(left) !== NodeType.Identifier) return false;
		for (const declarator of declarators) {
			if (A.name(A.field(0, Field.id, declarator)) === A.name(left)) {
				return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} statement a statement
	 * @returns {number[] | 0} what of it never runs: a labeled tail after a break, a falsy while body or an if branch with no alternate; 0 otherwise
	 */
	const deadPartOf = (statement) => {
		const type = A.type(statement);
		if (
			(type === NodeType.IfStatement &&
				A.field(0, Field.alternate, statement) === 0) ||
			(foldsLoops && type === NodeType.WhileStatement)
		) {
			const test = literalValue(A.field(0, Field.test, statement));
			return test !== undefined && !test
				? [
						A.field(
							0,
							type === NodeType.IfStatement ? Field.consequent : Field.body,
							statement
						)
					]
				: 0;
		}
		if (type !== NodeType.LabeledStatement) return 0;
		const body = A.field(0, Field.body, statement);
		if (A.type(body) !== NodeType.BlockStatement) return 0;
		const first = A.field(0, Field.body, body);
		if (first === 0 || A.type(first) !== NodeType.BreakStatement) return 0;
		const label = A.field(0, Field.label, first);
		if (
			label === 0 ||
			A.name(label) !== A.name(A.field(0, Field.label, statement))
		) {
			return 0;
		}
		/** @type {number[]} */
		const rest = [];
		const count = A.fieldCount(Field.body, body);
		for (let i = 1; i < count; i++) rest.push(A.field(i, Field.body, body));
		return rest;
	};
	/**
	 * `dead_code` of a statement after a `return`, `throw`, `break` or
	 * `continue` that holds `var`s: the first of them takes its place, declaring
	 * their names, the one a `catch` names the parameter of declaring it too.
	 * @param {number} owner a node listing statements in its `body`
	 * @returns {void}
	 */
	const hoistDeadVars = (owner) => {
		const count = A.fieldCount(Field.body, owner);
		/** @type {number[] | undefined} */
		let kept;
		let exited = false;
		// The declarators earlier statements of the list read as, one per name.
		/** @type {number[]} */
		const hoisted = [];
		for (let i = 0; i < count; i++) {
			const statement = A.field(i, Field.body, owner);
			const type = A.type(statement);
			let replacement = statement;
			const dead = exited ? 0 : deadPartOf(statement);
			if (
				dead !== 0 &&
				!mayKeepComment(text.slice(A.start(statement), A.end(statement)))
			) {
				// `a:{break a;var x=1}x=2` declares `x` alone, for `joinIn` to join.
				const from = hoisted.length;
				firstDeadVar = 0;
				let collects = true;
				for (const part of dead) {
					if (!collectDeadVars(part, hoisted)) collects = false;
				}
				if (
					!collects ||
					i + 1 === count ||
					!setsAny(A.field(i + 1, Field.body, owner), hoisted.slice(from))
				) {
					hoisted.length = from;
				} else {
					replacement = firstDeadVar;
					const declarators = hoisted.slice(from);
					for (const declarator of declarators) {
						tree.set(declarator, "init", 0);
					}
					tree.set(replacement, "declarations", declarators);
				}
			} else if (!exited) {
				exited =
					type === NodeType.ReturnStatement ||
					type === NodeType.ThrowStatement ||
					type === NodeType.BreakStatement ||
					type === NodeType.ContinueStatement;
			} else if (
				// A `var` joins them, so a name it declares again prints once.
				(type !== NodeType.VariableDeclaration ||
					A.textOf(Part.kind, statement) === "var") &&
				type !== NodeType.FunctionDeclaration &&
				type !== NodeType.ClassDeclaration &&
				// No comment in it, which would print nowhere.
				!mayKeepComment(text.slice(A.start(statement), A.end(statement)))
			) {
				const from = hoisted.length;
				firstDeadVar = 0;
				if (!collectDeadVars(statement, hoisted)) {
					hoisted.length = from;
				} else if (firstDeadVar !== 0) {
					// One declaring nothing new goes.
					replacement = hoisted.length === from ? 0 : firstDeadVar;
					const declarators = hoisted.slice(from);
					for (const declarator of declarators) {
						tree.set(declarator, "init", 0);
					}
					if (replacement !== 0) {
						tree.set(replacement, "declarations", declarators);
					}
				}
			}
			if (replacement !== statement && kept === undefined) {
				kept = [];
				for (let j = 0; j < i; j++) kept.push(A.field(j, Field.body, owner));
			}
			if (kept !== undefined && replacement !== 0) kept.push(replacement);
		}
		if (kept !== undefined) tree.set(owner, "body", kept);
	};
	/**
	 * @param {number} node an expression
	 * @returns {string | number | boolean | null | undefined} the value of a string, number, boolean or `null` literal, undefined for any other
	 */
	const literalValue = (node) => {
		if (A.type(node) !== NodeType.Literal) return undefined;
		if (A.textOf(Part.raw, node) === "null") return null;
		const value = A.value(node);
		return typeof value === "boolean" ||
			typeof value === "number" ||
			typeof value === "string"
			? value
			: undefined;
	};
	/**
	 * Opposite branches initialize at most one of two numeric locals. Their
	 * sum is always NaN, since the other local remains undefined.
	 * @param {number} fn a function before scope analysis
	 * @returns {void}
	 */
	const simplifyExclusiveNumberSum = (fn) => {
		if (!foldsExclusiveNumbers || !choosesReturns || !dropsDead) return;
		const body = A.field(0, Field.body, fn);
		if (
			A.fieldCount(Field.params, fn) !== 0 ||
			A.type(body) !== NodeType.BlockStatement ||
			A.fieldCount(Field.body, body) !== 2
		) {
			return;
		}
		const branch = A.field(0, Field.body, body);
		const exit = A.field(1, Field.body, body);
		const sum = A.field(0, Field.argument, exit);
		const left = A.field(0, Field.left, sum);
		const right = A.field(0, Field.right, sum);
		if (
			A.type(branch) !== NodeType.IfStatement ||
			A.type(exit) !== NodeType.ReturnStatement ||
			A.type(sum) !== NodeType.BinaryExpression ||
			A.textOf(Part.operator, sum) !== "+" ||
			A.type(left) !== NodeType.Identifier ||
			A.type(right) !== NodeType.Identifier
		) {
			return;
		}
		const first = A.name(left);
		const second = A.name(right);
		const id = A.field(0, Field.id, fn);
		const ownName = id === 0 ? "" : A.name(id);
		if (
			first === second ||
			first === "arguments" ||
			second === "arguments" ||
			first === ownName ||
			second === ownName ||
			mayKeepComment(text.slice(A.start(body), A.end(body)))
		) {
			return;
		}
		/** @type {number[]} */
		const pending = [branch];
		/** @type {number[]} */
		const tests = [];
		let declared = 0;
		while (pending.length !== 0) {
			const node = /** @type {number} */ (pending.pop());
			if (node === 0 || A.type(node) === NodeType.EmptyStatement) continue;
			const type = A.type(node);
			if (type === NodeType.IfStatement) {
				tests.push(A.field(0, Field.test, node));
				pending.push(
					A.field(0, Field.consequent, node),
					A.field(0, Field.alternate, node)
				);
			} else if (type === NodeType.BlockStatement) {
				const count = A.fieldCount(Field.body, node);
				if (count > 1) return;
				if (count === 1) pending.push(A.field(0, Field.body, node));
			} else if (
				type === NodeType.VariableDeclaration &&
				A.textOf(Part.kind, node) === "var" &&
				A.fieldCount(Field.declarations, node) === 1
			) {
				const declarator = A.field(0, Field.declarations, node);
				const name = A.field(0, Field.id, declarator);
				if (
					A.type(name) !== NodeType.Identifier ||
					typeof literalValue(A.field(0, Field.init, declarator)) !== "number"
				) {
					return;
				}
				const spelling = A.name(name);
				if (spelling === first) declared |= 1;
				else if (spelling === second) declared |= 2;
				else return;
			} else {
				return;
			}
		}
		if (declared !== 3) return;
		// Tests must neither expose these cells nor assign them before a leaf.
		while (tests.length !== 0) {
			const node = /** @type {number} */ (tests.pop());
			const type = A.type(node);
			if (
				type === NodeType.FunctionDeclaration ||
				type === NodeType.FunctionExpression ||
				type === NodeType.ArrowFunctionExpression ||
				type === NodeType.ClassExpression ||
				type === NodeType.ClassDeclaration ||
				type === NodeType.WithStatement
			) {
				return;
			}
			if (type === NodeType.Identifier) {
				const name = A.name(node);
				if (
					name === first ||
					name === second ||
					name === "eval" ||
					name === "arguments" ||
					name === ownName
				) {
					return;
				}
			}
			const fields = childFields[type];
			for (let f = 0; f < fields.length; f++) {
				for (let i = 0; i < A.fieldCount(fields[f], node); i++) {
					const child = A.field(i, fields[f], node);
					if (child !== 0) tests.push(child);
				}
			}
		}
		for (const node of [left, right]) {
			tree.setTypeEmpty(node, NodeType.Literal);
			tree.set(node, "value", 0);
			tree.set(node, "raw", "0");
			read.types[node] = NodeType.Literal;
		}
		tree.set(sum, "operator", "/");
	};
	/**
	 * `dead_code` of a `switch` on a literal: the cases before any
	 * that may match, each testing another literal, are never entered, so
	 * they go, the `var`s they hold declaring their names before it.
	 * @param {number} owner a node listing statements in its `body`
	 * @returns {void}
	 */
	const dropDeadCases = (owner) => {
		const count = A.fieldCount(Field.body, owner);
		/** @type {number[] | undefined} */
		let kept;
		for (let i = 0; i < count; i++) {
			const statement = A.field(i, Field.body, owner);
			if (kept !== undefined) kept.push(statement);
			if (A.type(statement) !== NodeType.SwitchStatement) continue;
			const value = literalValue(A.field(0, Field.discriminant, statement));
			if (value === undefined) continue;
			const cases = A.fieldCount(Field.cases, statement);
			let dead = 0;
			while (dead < cases) {
				const tested = literalValue(
					A.field(0, Field.test, A.field(dead, Field.cases, statement))
				);
				if (tested === undefined || tested === value) break;
				dead++;
			}
			if (
				dead === 0 ||
				dead === cases ||
				// No comment in what goes, which would print nowhere.
				mayKeepComment(
					text.slice(
						A.start(A.field(0, Field.cases, statement)),
						A.start(A.field(dead, Field.cases, statement))
					)
				)
			) {
				continue;
			}
			/** @type {number[]} */
			const hoisted = [];
			firstDeadVar = 0;
			let declares = true;
			for (let j = 0; j < dead && declares; j++) {
				const item = A.field(j, Field.cases, statement);
				const statements = A.fieldCount(Field.consequent, item);
				for (let k = 0; k < statements && declares; k++) {
					const inner = A.field(k, Field.consequent, item);
					const type = A.type(inner);
					// What the `switch` scopes may be read in the cases left.
					declares =
						type !== NodeType.ClassDeclaration &&
						(type !== NodeType.VariableDeclaration ||
							A.textOf(Part.kind, inner) === "var") &&
						collectDeadVars(inner, hoisted);
				}
			}
			if (!declares) continue;
			/** @type {number[]} */
			const left = [];
			for (let j = dead; j < cases; j++) {
				left.push(A.field(j, Field.cases, statement));
			}
			tree.set(statement, "cases", left);
			if (kept === undefined) {
				kept = [];
				for (let j = 0; j <= i; j++) kept.push(A.field(j, Field.body, owner));
			}
			if (hoisted.length !== 0) {
				for (const declarator of hoisted) tree.set(declarator, "init", 0);
				tree.set(firstDeadVar, "declarations", hoisted);
				kept.splice(-1, 0, firstDeadVar);
			}
		}
		if (kept !== undefined) tree.set(owner, "body", kept);
	};
	/**
	 * @param {number} node a node of what a `switch` runs
	 * @returns {boolean} whether an unlabeled `break` in it leaves that `switch`, outside the loops, `switch`es and functions it holds
	 */
	const breaksSwitchIn = (node) => {
		switch (A.type(node)) {
			case NodeType.BreakStatement:
				return A.field(0, Field.label, node) === 0;
			case NodeType.ForStatement:
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement:
			case NodeType.WhileStatement:
			case NodeType.DoWhileStatement:
			case NodeType.SwitchStatement:
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
			case NodeType.ClassDeclaration:
			case NodeType.ClassExpression:
				return false;
			default:
		}
		const fields = childFields[A.type(node)];
		for (let f = 0; f < fields.length; f++) {
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0 && breaksSwitchIn(child)) return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} statement a switch whose cases hold no comments
	 * @param {number} next the statement after it
	 * @returns {void}
	 */
	const shareExitAfterSwitch = (statement, next) => {
		const type = A.type(next);
		if (
			(type !== NodeType.ThrowStatement && type !== NodeType.ReturnStatement) ||
			A.fieldCount(Field.cases, statement) !== 2
		) {
			return;
		}
		const first = A.field(0, Field.cases, statement);
		const last = A.field(1, Field.cases, statement);
		if (
			A.field(0, Field.test, first) === 0 ||
			A.field(0, Field.test, last) !== 0 ||
			A.fieldCount(Field.consequent, first) !== 1 ||
			A.fieldCount(Field.consequent, last) !== 1 ||
			A.type(A.field(0, Field.consequent, last)) !==
				NodeType.ExpressionStatement
		) {
			return;
		}
		const exit = A.field(0, Field.consequent, first);
		if (A.type(exit) !== type) return;
		const argument = A.field(0, Field.argument, exit);
		const following = A.field(0, Field.argument, next);
		// Both cases lack lexical declarations, so the same name resolves outside.
		if (
			A.type(argument) === NodeType.Identifier &&
			A.type(following) === NodeType.Identifier &&
			A.name(argument) === A.name(following)
		) {
			tree.setTypeEmpty(exit, NodeType.BreakStatement);
			read.types[exit] = NodeType.BreakStatement;
		}
	};
	/**
	 * Simplifies statements that contain unreachable code or redundant patterns.
	 * @param {number} owner a node listing statements in its `body`
	 * @returns {void}
	 */
	const simplifyStatements = (owner) => {
		const count = A.fieldCount(Field.body, owner);
		/** @type {number[] | undefined} */
		let kept;
		for (let i = 0; i < count; i++) {
			const statement = A.field(i, Field.body, owner);
			const type = A.type(statement);
			/** @type {number[] | undefined} */
			let flat;
			if (
				type === NodeType.SwitchStatement &&
				// No comment in what goes, which would print nowhere.
				!mayKeepComment(text.slice(A.start(statement), A.end(statement)))
			) {
				if (i + 1 < count) {
					shareExitAfterSwitch(statement, A.field(i + 1, Field.body, owner));
				}
				flat = flatSwitch(statement, owner, i);
			} else if (type === NodeType.IfStatement) {
				if (i + 1 < count) {
					flat = joinDeadBranches(statement, A.field(i + 1, Field.body, owner));
				}
				if (flat === undefined) simplifyDeadSequenceBranch(statement);
			} else if (type === NodeType.ExpressionStatement) {
				simplifyEmptyObjectAssignment(statement);
			} else if (type === NodeType.ReturnStatement) {
				simplifyReturnedTypeof(statement);
			}
			if (flat !== undefined && kept === undefined) {
				kept = [];
				for (let j = 0; j < i; j++) kept.push(A.field(j, Field.body, owner));
			}
			if (kept === undefined) continue;
			if (flat === undefined) {
				kept.push(statement);
			} else {
				for (const item of flat) kept.push(item);
				if (type === NodeType.IfStatement) i++;
			}
		}
		if (kept !== undefined) tree.set(owner, "body", kept);
	};
	/**
	 * @param {number} statement an if statement or its neighboring statement
	 * @returns {{ dead: number, live: number } | undefined} the branches of a literal test with a single live expression
	 */
	const literalBranches = (statement) => {
		if (A.type(statement) !== NodeType.IfStatement) return undefined;
		const test = literalValue(A.field(0, Field.test, statement));
		if (typeof test !== "boolean") return undefined;
		const consequent = A.field(0, Field.consequent, statement);
		const alternate = A.field(0, Field.alternate, statement);
		if (alternate === 0) return undefined;
		let live = test ? consequent : alternate;
		if (
			A.type(live) === NodeType.BlockStatement &&
			A.fieldCount(Field.body, live) === 1
		) {
			live = A.field(0, Field.body, live);
		}
		return A.type(live) === NodeType.ExpressionStatement &&
			A.type(A.field(0, Field.expression, live)) !== NodeType.Literal
			? { dead: test ? alternate : consequent, live }
			: undefined;
	};
	/**
	 * @param {number} statement an if statement
	 * @param {number} next the statement after it
	 * @returns {number[] | undefined} the combined hoisted variables and two live expressions
	 */
	const joinDeadBranches = (statement, next) => {
		const first = literalBranches(statement);
		if (first === undefined) return undefined;
		const second = literalBranches(next);
		if (
			second === undefined ||
			asksForComments ||
			mayKeepComment(text.slice(A.start(statement), A.end(next)))
		) {
			return undefined;
		}
		/** @type {number[]} */
		const declarations = [];
		firstDeadVar = 0;
		if (
			!collectDeadVars(first.dead, declarations) ||
			!collectDeadVars(second.dead, declarations) ||
			declarations.length < 2
		) {
			return undefined;
		}
		for (const declaration of declarations) tree.set(declaration, "init", 0);
		tree.set(firstDeadVar, "declarations", declarations);
		return [firstDeadVar, first.live, second.live];
	};
	/**
	 * @param {number} statement a return statement
	 * @returns {void}
	 */
	const simplifyReturnedTypeof = (statement) => {
		const logical = A.field(0, Field.argument, statement);
		if (A.type(logical) !== NodeType.LogicalExpression) return;
		const logicalOperator = A.textOf(Part.operator, logical);
		if (logicalOperator !== "&&" && logicalOperator !== "||") return;
		const comparison = A.field(0, Field.left, logical);
		if (A.type(comparison) !== NodeType.BinaryExpression) return;
		const operator = A.textOf(Part.operator, comparison);
		if (operator === null || !EQUALITIES.includes(operator)) return;
		const truth = operator === "!=" || operator === "!==";
		if (truth !== (logicalOperator === "||")) return;
		const left = A.field(0, Field.left, comparison);
		const right = A.field(0, Field.right, comparison);
		const typed = A.type(left) === NodeType.Literal ? right : left;
		const literal = typed === left ? right : left;
		if (A.type(literal) !== NodeType.Literal) return;
		const value = A.value(literal);
		if (
			A.type(typed) !== NodeType.UnaryExpression ||
			A.textOf(Part.operator, typed) !== "typeof" ||
			typeof value !== "string" ||
			TYPEOF_RESULTS.has(value) ||
			asksForComments ||
			mayKeepComment(text.slice(A.start(statement), A.end(statement)))
		) {
			return;
		}
		let argument = A.field(0, Field.argument, typed);
		while (A.type(argument) === NodeType.ParenthesizedExpression) {
			argument = A.field(0, Field.expression, argument);
		}
		// A bare undeclared identifier throws without typeof.
		const effect = A.type(argument) === NodeType.Identifier ? typed : argument;
		tree.set(literal, "value", truth);
		tree.set(literal, "raw", String(truth));
		if (A.type(argument) === NodeType.Literal) {
			tree.set(statement, "argument", literal);
			return;
		}
		tree.setTypeEmpty(logical, NodeType.SequenceExpression);
		read.types[logical] = NodeType.SequenceExpression;
		tree.set(logical, "expressions", [effect, literal]);
	};
	/**
	 * @param {number} statement an expression statement
	 * @returns {void}
	 */
	const simplifyEmptyObjectAssignment = (statement) => {
		let assignment = A.field(0, Field.expression, statement);
		while (A.type(assignment) === NodeType.ParenthesizedExpression) {
			assignment = A.field(0, Field.expression, assignment);
		}
		if (A.type(assignment) !== NodeType.AssignmentExpression) return;
		const pattern = A.field(0, Field.left, assignment);
		if (
			A.type(pattern) !== NodeType.ObjectPattern ||
			A.fieldCount(Field.properties, pattern) !== 0
		) {
			return;
		}
		let value = A.field(0, Field.right, assignment);
		while (A.type(value) === NodeType.ParenthesizedExpression) {
			value = A.field(0, Field.expression, value);
		}
		if (A.type(value) !== NodeType.SequenceExpression) return;
		const last = A.field(
			A.fieldCount(Field.expressions, value) - 1,
			Field.expressions,
			value
		);
		if (
			A.type(last) === NodeType.ObjectExpression &&
			!asksForComments &&
			!mayKeepComment(text.slice(A.start(statement), A.end(statement)))
		) {
			tree.set(statement, "expression", value);
		}
	};
	/**
	 * @param {number} statement an if statement
	 * @returns {void}
	 */
	const simplifyDeadSequenceBranch = (statement) => {
		if (A.field(0, Field.alternate, statement) !== 0) return;
		let test = A.field(0, Field.test, statement);
		while (A.type(test) === NodeType.ParenthesizedExpression) {
			test = A.field(0, Field.expression, test);
		}
		if (
			A.type(test) !== NodeType.SequenceExpression ||
			discriminantValue(test) !== false ||
			asksForComments ||
			mayKeepComment(text.slice(A.start(statement), A.end(statement)))
		) {
			return;
		}
		const consequent = A.field(0, Field.consequent, statement);
		/** @type {number[]} */
		const declarations = [];
		firstDeadVar = 0;
		if (!collectDeadVars(consequent, declarations) || firstDeadVar === 0) {
			return;
		}
		for (const declaration of declarations) tree.set(declaration, "init", 0);
		tree.set(firstDeadVar, "declarations", declarations);
		tree.set(statement, "consequent", firstDeadVar);
		const last = A.field(
			A.fieldCount(Field.expressions, test) - 1,
			Field.expressions,
			test
		);
		tree.set(last, "value", 0);
		tree.set(last, "raw", "0");
	};
	/**
	 * @param {number} node a `switch`'s discriminant, unparenthesized
	 * @returns {string | number | boolean | null | undefined} its value where a literal gives it: itself, the one an `=` sets, or a sequence's last; else undefined
	 */
	const discriminantValue = (node) => {
		if (
			A.type(node) === NodeType.AssignmentExpression &&
			A.textOf(Part.operator, node) === "="
		) {
			return literalValue(A.field(0, Field.right, node));
		}
		if (A.type(node) === NodeType.SequenceExpression) {
			return literalValue(
				A.field(
					A.fieldCount(Field.expressions, node) - 1,
					Field.expressions,
					node
				)
			);
		}
		return literalValue(node);
	};
	/**
	 * @param {number} owner the list holding the switch
	 * @param {number} index the switch's index
	 * @param {number} name its discriminant
	 * @returns {string | number | boolean | null | undefined} a constant initialized in the declarations immediately before the switch
	 */
	const switchConstant = (owner, index, name) => {
		for (let i = index - 1; i >= 0; i--) {
			const statement = A.field(i, Field.body, owner);
			if (A.type(statement) !== NodeType.VariableDeclaration) return;
			if (A.textOf(Part.kind, statement) !== "const") continue;
			for (
				let j = A.fieldCount(Field.declarations, statement) - 1;
				j >= 0;
				j--
			) {
				const declaration = A.field(j, Field.declarations, statement);
				const id = A.field(0, Field.id, declaration);
				if (A.type(id) === NodeType.Identifier && A.name(id) === A.name(name)) {
					return literalValue(A.field(0, Field.init, declaration));
				}
			}
		}
	};
	/**
	 * @param {number} statement a `switch` holding no comment
	 * @param {number} owner the list holding it
	 * @param {number} index its index
	 * @returns {number[] | undefined} the statements it runs, in order, where `simplifyStatements` takes them, else undefined
	 */
	const flatSwitch = (statement, owner, index) => {
		const written = A.field(0, Field.discriminant, statement);
		let discriminant = written;
		while (A.type(discriminant) === NodeType.ParenthesizedExpression) {
			discriminant = A.field(0, Field.expression, discriminant);
		}
		const constant =
			A.type(discriminant) === NodeType.Identifier
				? switchConstant(owner, index, discriminant)
				: undefined;
		const named = constant !== undefined;
		const value = named ? constant : discriminantValue(discriminant);
		const cases = A.fieldCount(Field.cases, statement);
		let start = -1;
		let fallback = -1;
		// The cases whose tests run code, in order, up to the match.
		/** @type {number[]} */
		const tests = [];
		for (let i = 0; i < cases && start === -1; i++) {
			const item = A.field(i, Field.cases, statement);
			let test = A.field(0, Field.test, item);
			if (test === 0) {
				fallback = i;
				continue;
			}
			while (A.type(test) === NodeType.ParenthesizedExpression) {
				test = A.field(0, Field.expression, test);
			}
			const last =
				named && A.type(test) === NodeType.SequenceExpression
					? A.field(
							A.fieldCount(Field.expressions, test) - 1,
							Field.expressions,
							test
						)
					: test;
			const same =
				named &&
				A.type(last) === NodeType.Identifier &&
				A.name(last) === A.name(discriminant);
			const tested = same ? value : discriminantValue(test);
			if (tested === undefined || value === undefined) return;
			if (A.type(test) !== NodeType.Literal && (!same || last !== test)) {
				tests.push(item);
			}
			if (tested === value) start = i;
		}
		if (start === -1) start = fallback;
		/** @type {number[]} */
		const flat = [];
		// What never runs, before the entry or after a `break` of it, declares
		// its `var`s still.
		/** @type {number[]} */
		const hoisted = [];
		firstDeadVar = 0;
		let ended = start === -1;
		// Whether it declares what it scopes, which a statement run may read.
		let scopes = false;
		for (let i = 0; i < cases; i++) {
			const item = A.field(i, Field.cases, statement);
			const statements = A.fieldCount(Field.consequent, item);
			// A declaration in the switch could hide the discriminant in every test.
			if (named && statements !== 0) return;
			for (let j = 0; j < statements; j++) {
				const inner = A.field(j, Field.consequent, item);
				const type = A.type(inner);
				if (
					type === NodeType.FunctionDeclaration ||
					type === NodeType.ClassDeclaration ||
					(type === NodeType.VariableDeclaration &&
						A.textOf(Part.kind, inner) !== "var")
				) {
					scopes = true;
				}
				if (i < start || ended) {
					if (!collectDeadVars(inner, hoisted)) return;
					continue;
				}
				// A string would read as a directive there.
				if (
					type === NodeType.ExpressionStatement &&
					A.type(A.field(0, Field.expression, inner)) === NodeType.Literal
				) {
					return;
				}
				if (
					type === NodeType.BreakStatement &&
					A.field(0, Field.label, inner) === 0
				) {
					ended = true;
					continue;
				}
				if (breaksSwitchIn(inner)) return;
				flat.push(inner);
			}
		}
		// Its tests run in its scope too.
		if (scopes && (flat.length !== 0 || tests.length !== 0)) return;
		// What runs before the body, in order: the discriminant, then the tests.
		/** @type {number[]} */
		const prefix = [];
		if (!named && A.type(discriminant) !== NodeType.Literal) {
			// It prints as the statement of its discriminant, then what it runs.
			tree.setTypeEmpty(statement, NodeType.ExpressionStatement);
			read.types[statement] = NodeType.ExpressionStatement;
			tree.set(statement, "expression", written);
			prefix.push(statement);
		}
		// Each test run before prints as a statement, the case retyped in place.
		for (const item of tests) {
			const test = A.field(0, Field.test, item);
			tree.setTypeEmpty(item, NodeType.ExpressionStatement);
			read.types[item] = NodeType.ExpressionStatement;
			tree.set(item, "expression", test);
			prefix.push(item);
		}
		if (firstDeadVar !== 0) {
			for (const declarator of hoisted) tree.set(declarator, "init", 0);
			tree.set(firstDeadVar, "declarations", hoisted);
			flat.push(firstDeadVar);
		}
		return prefix.length === 0 ? flat : [...prefix, ...flat];
	};
	/**
	 * @param {number} statement a body of an `if`
	 * @returns {boolean} whether it is or ends in a `return`, `throw`, `break` or `continue`
	 */
	const leaves = (statement) => {
		let last = statement;
		if (A.type(statement) === NodeType.BlockStatement) {
			const count = A.fieldCount(Field.body, statement);
			if (count === 0) return false;
			last = A.field(count - 1, Field.body, statement);
		}
		const type = A.type(last);
		return (
			type === NodeType.ReturnStatement ||
			type === NodeType.ThrowStatement ||
			type === NodeType.BreakStatement ||
			type === NodeType.ContinueStatement
		);
	};
	/**
	 * @param {number} statement a statement
	 * @returns {boolean} whether it declares a name only its block sees
	 */
	const declaresInBlock = (statement) => {
		// A label's function is block-scoped too.
		while (A.type(statement) === NodeType.LabeledStatement) {
			statement = A.field(0, Field.body, statement);
		}
		const type = A.type(statement);
		return (
			type === NodeType.FunctionDeclaration ||
			type === NodeType.ClassDeclaration ||
			(type === NodeType.VariableDeclaration &&
				A.textOf(Part.kind, statement) !== "var")
		);
	};
	/**
	 * @param {number} branch an `else`, or a block in a list
	 * @param {number} from where the text going with it starts: the end of the body before the `else`, or the block's start
	 * @returns {number[] | undefined} the statements it reads as in the list holding it, undefined where it declares a name only its block sees, holds a string a function's body would read as a directive, or a comment where its braces or `else` go
	 */
	const liftedItems = (branch, from) => {
		/** @type {number[]} */
		const items = [];
		if (A.type(branch) === NodeType.BlockStatement) {
			const count = A.fieldCount(Field.body, branch);
			for (let i = 0; i < count; i++) {
				items.push(A.field(i, Field.body, branch));
			}
		} else {
			items.push(branch);
		}
		for (const item of items) {
			if (declaresInBlock(item)) return undefined;
			if (A.type(item) === NodeType.ExpressionStatement) {
				const expression = A.field(0, Field.expression, item);
				if (
					A.type(expression) === NodeType.Literal &&
					typeof A.value(expression) === "string"
				) {
					return undefined;
				}
			}
		}
		return mayKeepComment(
			items.length === 0
				? text.slice(from, A.end(branch))
				: text.slice(from, A.start(items[0])) +
						text.slice(A.end(items[items.length - 1]), A.end(branch))
		)
			? undefined
			: items;
	};
	/**
	 * @param {number} branch a body or `else` of an `if`
	 * @returns {number[]} the statements it runs, itself where it is no block
	 */
	const branchItems = (branch) => {
		if (A.type(branch) !== NodeType.BlockStatement) return [branch];
		/** @type {number[]} */
		const items = [];
		const count = A.fieldCount(Field.body, branch);
		for (let i = 0; i < count; i++) items.push(A.field(i, Field.body, branch));
		return items;
	};
	/**
	 * `if(c){a();x()}else{b();x()}` reads as `if(c)a();else b();x()`: the
	 * statements both branches end in, written alike, run once after the `if`.
	 * @param {number} owner a node listing statements in its `body`
	 * @returns {void}
	 */
	const hoistSharedTails = (owner) => {
		const count = A.fieldCount(Field.body, owner);
		/** @type {number[] | undefined} */
		let kept;
		for (let i = 0; i < count; i++) {
			const statement = A.field(i, Field.body, owner);
			if (kept !== undefined) kept.push(statement);
			const alternate =
				A.type(statement) === NodeType.IfStatement
					? A.field(0, Field.alternate, statement)
					: 0;
			if (alternate === 0) continue;
			const consequent = A.field(0, Field.consequent, statement);
			const first = branchItems(consequent);
			const second = branchItems(alternate);
			// A name a branch scopes could read otherwise after it.
			if (first.some(declaresInBlock) || second.some(declaresInBlock)) {
				continue;
			}
			const declaresVar =
				first.some((item) => A.type(item) === NodeType.VariableDeclaration) ||
				second.some((item) => A.type(item) === NodeType.VariableDeclaration);
			let shared = 0;
			while (
				shared < first.length &&
				shared < second.length &&
				text.slice(
					A.start(first[first.length - 1 - shared]),
					A.end(first[first.length - 1 - shared])
				) ===
					text.slice(
						A.start(second[second.length - 1 - shared]),
						A.end(second[second.length - 1 - shared])
					)
			) {
				// An exit stays where a `var` keeps a branch from printing as an
				// expression: there it folds with what it ends, as `if_return`.
				if (declaresVar && leaves(first[first.length - 1 - shared])) break;
				shared++;
			}
			if (
				shared === 0 ||
				// Both gone, the `if` would print a test of nothing.
				(shared === first.length && shared === second.length) ||
				// No comment where the tail goes from, which would print nowhere, nor
				// a template, which a tag reads apart at each site.
				/\/[*/]|`/.test(
					text.slice(A.start(first[first.length - shared]), A.end(consequent)) +
						text.slice(
							A.start(second[second.length - shared]),
							A.end(alternate)
						)
				)
			) {
				continue;
			}
			if (kept === undefined) {
				kept = [];
				for (let j = 0; j <= i; j++) kept.push(A.field(j, Field.body, owner));
			}
			for (const [
				field,
				branch,
				items
			] of /** @type {[string, number, number[]][]} */ ([
				["consequent", consequent, first],
				["alternate", alternate, second]
			])) {
				const left = items.slice(0, items.length - shared);
				if (A.type(branch) === NodeType.BlockStatement) {
					tree.set(branch, "body", left);
				} else if (left.length === 0) {
					tree.set(statement, field, 0);
				}
			}
			for (let j = first.length - shared; j < first.length; j++) {
				kept.push(first[j]);
			}
		}
		if (kept !== undefined) tree.set(owner, "body", kept);
	};
	/**
	 * Whether a statement is a `var` setting a name to another name.
	 * @param {number} statement a statement
	 * @returns {boolean} true for `var a = b`
	 */
	const declaresAlias = (statement) => {
		if (A.type(statement) !== NodeType.VariableDeclaration) return false;
		const count = A.fieldCount(Field.declarations, statement);
		for (let i = 0; i < count; i++) {
			const init = A.field(
				0,
				Field.init,
				A.field(i, Field.declarations, statement)
			);
			if (init !== 0 && A.type(init) === NodeType.Identifier) return true;
		}
		return false;
	};
	/**
	 * A block scoping no name reads as its statements in the list holding it,
	 * and so does an `else` after a body that always leaves (`if_return`):
	 * `if(a)return 1;else if(b)return 2;return 3` is the chain without `else`.
	 * @param {number} owner a node listing statements in its `body` or a case's `consequent`
	 * @returns {void}
	 */
	const liftBlocks = (owner) => {
		const field =
			A.type(owner) === NodeType.SwitchCase ? Field.consequent : Field.body;
		const count = A.fieldCount(field, owner);
		/** @type {number[] | undefined} */
		let kept;
		/**
		 * @param {number} statement a statement of the list
		 * @param {number} i the index of the one it is or came from there
		 * @param {number} before where the text after the statement before it starts
		 * @param {number} after where the statement after it starts
		 * @returns {void}
		 */
		const lift = (statement, i, before, after) => {
			/** @type {number[] | undefined} */
			let items;
			const type = A.type(statement);
			const block =
				type === NodeType.LabeledStatement && dropsDead
					? A.field(0, Field.body, statement)
					: statement;
			if (A.type(block) === NodeType.BlockStatement) {
				// A comment next to it would move to what joins around it.
				if (
					!mayKeepComment(text.slice(before, after)) &&
					(block === statement ||
						!jumpsTo(block, A.name(A.field(0, Field.label, statement))))
				) {
					items = liftedItems(block, A.start(statement));
					// A case's `var a = b` folds as an alias only in the block holding it.
					if (
						field === Field.consequent &&
						items !== undefined &&
						items.some(declaresAlias)
					) {
						items = undefined;
					}
				}
			} else if (A.type(statement) === NodeType.IfStatement) {
				const consequent = A.field(0, Field.consequent, statement);
				const alternate = A.field(0, Field.alternate, statement);
				items =
					alternate !== 0 && leaves(consequent)
						? liftedItems(alternate, A.end(consequent))
						: undefined;
				const last =
					items === undefined || items.length === 0
						? 0
						: items[items.length - 1];
				if (
					items !== undefined &&
					last !== 0 &&
					// One exit alone, or a bare `return` last, is what both branches
					// leaving merge by.
					((items.length === 1 &&
						leaves(last) &&
						A.type(last) !== NodeType.BlockStatement) ||
						(A.type(last) === NodeType.ReturnStatement &&
							A.field(0, Field.argument, last) === 0))
				) {
					items = undefined;
				}
			}
			if (items === undefined) {
				if (kept !== undefined) kept.push(statement);
				return;
			}
			if (kept === undefined) {
				kept = [];
				for (let j = 0; j < i; j++) kept.push(A.field(j, field, owner));
			}
			if (A.type(statement) === NodeType.IfStatement) {
				tree.set(statement, "alternate", 0);
				kept.push(statement);
			}
			for (let j = 0; j < items.length; j++) {
				// An empty statement lifted would part what joins around it.
				if (A.type(items[j]) === NodeType.EmptyStatement) continue;
				lift(
					items[j],
					i,
					j === 0 ? A.start(items[j]) : A.end(items[j - 1]),
					j + 1 < items.length ? A.start(items[j + 1]) : A.end(items[j])
				);
			}
		};
		for (let i = 0; i < count; i++) {
			lift(
				A.field(i, field, owner),
				i,
				i === 0 ? A.start(owner) : A.end(A.field(i - 1, field, owner)),
				i + 1 < count ? A.start(A.field(i + 1, field, owner)) : A.end(owner)
			);
		}
		if (kept !== undefined) {
			tree.set(owner, field === Field.consequent ? "consequent" : "body", kept);
		}
	};
	/**
	 * `let a; if (t) a = b; else a = c;` reads as `let a; a = t ? b : c;`,
	 * the `let` set where it was: unlike a `var`, its value would run in the
	 * name's dead zone joined into it.
	 * @param {number} declaration a statement of a list
	 * @param {number} statement the statement after it
	 * @param {number} previous the statement the statement follows
	 * @returns {number} the expression statement setting the name that takes the statement's place, 0 for none
	 */
	const letChosen = (declaration, statement, previous) => {
		if (!choosesValues) return 0;
		if (
			A.type(declaration) !== NodeType.VariableDeclaration ||
			A.textOf(Part.kind, declaration) !== "let" ||
			(A.type(statement) !== NodeType.IfStatement &&
				A.type(statement) !== NodeType.SwitchStatement)
		) {
			return 0;
		}
		const last = A.fieldCount(Field.declarations, declaration) - 1;
		const declarator = A.field(last, Field.declarations, declaration);
		const id = A.field(0, Field.id, declarator);
		if (
			A.type(id) !== NodeType.Identifier ||
			A.field(0, Field.init, declarator) !== 0 ||
			!setsOnly(statement, A.name(id)) ||
			mayKeepComment(text.slice(A.end(previous), A.end(statement)))
		) {
			return 0;
		}
		// The first branch's statement takes the `if`'s place, set to its choice.
		const set = firstSetIn(statement);
		const assignment = A.field(0, Field.expression, set);
		const start = read.starts[statement];
		const end = read.ends[statement];
		tree.set(assignment, "right", chosenValue(statement));
		read.starts[set] = start;
		read.ends[set] = end;
		read.starts[assignment] = start;
		read.ends[assignment] = end;
		return set;
	};
	/**
	 * Exposes a returned choice before scopes and folds are read, so its calls
	 * and shared tails use the same rules as a written conditional.
	 * @param {number} statement a statement before the return
	 * @param {number} next the following statement
	 * @param {boolean=} checked whether the return's existing source range was checked for comments
	 * @returns {boolean} whether the return now holds the conditional
	 */
	const chooseReturn = (statement, next, checked = false) => {
		if (
			!choosesReturns ||
			A.type(statement) !== NodeType.IfStatement ||
			A.type(next) !== NodeType.ReturnStatement
		) {
			return false;
		}
		const branch = A.field(0, Field.alternate, statement);
		if (branch !== 0 && returnIn(branch) !== next) return false;
		const exit = returnIn(A.field(0, Field.consequent, statement));
		const consequent = A.field(0, Field.argument, exit);
		const alternate = A.field(0, Field.argument, next);
		const end = A.end(branch === 0 ? next : statement);
		const commentEnd =
			checked && A.end(statement) <= A.start(next) ? A.start(next) : end;
		if (
			exit === 0 ||
			consequent === 0 ||
			alternate === 0 ||
			// Leave a possible bare return for guardedRest after scope analysis.
			(branch === 0 &&
				A.type(consequent) === NodeType.Identifier &&
				A.name(consequent) === "undefined") ||
			mayKeepComment(text.slice(A.start(statement), commentEnd))
		) {
			return false;
		}
		const test = A.field(0, Field.test, statement);
		tree._starts[next] = A.start(statement);
		read.starts[next] = read.starts[statement];
		if (branch !== 0) {
			tree._ends[next] = end;
			read.ends[next] = read.ends[statement];
		}
		tree.setType(statement, NodeType.ConditionalExpression);
		tree.set(statement, "consequent", consequent);
		tree.set(statement, "alternate", alternate);
		read.types[statement] = NodeType.ConditionalExpression;
		tree._starts[statement] = A.start(test);
		tree._ends[statement] = A.end(alternate);
		read.starts[statement] = read.starts[test];
		read.ends[statement] = read.ends[alternate];
		tree.set(next, "argument", statement);
		return true;
	};
	/**
	 * @param {number} branch a branch of an `if`
	 * @returns {number} its one return, 0 where it holds anything else
	 */
	const returnIn = (branch) => {
		if (
			A.type(branch) === NodeType.BlockStatement &&
			A.fieldCount(Field.body, branch) === 1
		) {
			branch = A.field(0, Field.body, branch);
		}
		return A.type(branch) === NodeType.ReturnStatement ? branch : 0;
	};
	/**
	 * `if (t) a = b; else a = c;` reads as `a = t ? b : c;`, as the printer
	 * hoists it, so a value may fold into the statement after it.
	 * @param {number} owner a node listing statements in its `body`
	 * @returns {void}
	 */
	const chooseAssignments = (owner) => {
		const count = A.fieldCount(Field.body, owner);
		/** @type {number[] | undefined} */
		let kept;
		for (let i = 0; i < count; i++) {
			const statement = A.field(i, Field.body, owner);
			const type = A.type(statement);
			const alternate =
				type === NodeType.IfStatement
					? returnIn(A.field(0, Field.alternate, statement))
					: 0;
			const next =
				alternate || (i + 1 < count ? A.field(i + 1, Field.body, owner) : 0);
			if (
				type === NodeType.IfStatement &&
				next !== 0 &&
				chooseReturn(statement, next)
			) {
				if (kept === undefined) {
					kept = [];
					for (let j = 0; j < i; j++) kept.push(A.field(j, Field.body, owner));
				}
				while (
					kept.length !== 0 &&
					chooseReturn(kept[kept.length - 1], next, true)
				) {
					kept.pop();
				}
				kept.push(next);
				if (alternate === 0) i++;
				continue;
			}
			const set =
				type === NodeType.IfStatement || type === NodeType.SwitchStatement
					? firstSetIn(statement)
					: 0;
			const target =
				set === 0
					? 0
					: A.field(0, Field.left, A.field(0, Field.expression, set));
			if (
				target === 0 ||
				A.type(target) !== NodeType.Identifier ||
				!setsOnly(statement, A.name(target)) ||
				mayKeepComment(text.slice(A.start(statement), A.end(statement)))
			) {
				if (kept !== undefined) kept.push(statement);
				continue;
			}
			// The first branch's statement takes its place, set to its choice.
			const assignment = A.field(0, Field.expression, set);
			const start = read.starts[statement];
			const end = read.ends[statement];
			tree.set(assignment, "right", chosenValue(statement));
			read.starts[set] = start;
			read.ends[set] = end;
			read.starts[assignment] = start;
			read.ends[assignment] = end;
			if (kept === undefined) {
				kept = [];
				for (let j = 0; j < i; j++) kept.push(A.field(j, Field.body, owner));
			}
			kept.push(set);
		}
		if (kept !== undefined) tree.set(owner, "body", kept);
	};
	/**
	 * Calls a local function directly when its object has only that call as a read.
	 * @param {number} owner the list containing the function, object and call
	 * @returns {void}
	 */
	const bypassSingleUseMethodObject = (owner) => {
		const count = A.fieldCount(Field.body, owner);
		for (let i = 1; i + 1 < count; i++) {
			const fn = A.field(i - 1, Field.body, owner);
			const decl = A.field(i, Field.body, owner);
			const st = A.field(i + 1, Field.body, owner);
			if (
				A.type(fn) !== NodeType.FunctionDeclaration ||
				A.type(decl) !== NodeType.VariableDeclaration ||
				A.textOf(Part.kind, decl) !== "const" ||
				A.fieldCount(Field.declarations, decl) !== 1 ||
				A.type(st) !== NodeType.ExpressionStatement
			) {
				continue;
			}
			const d = A.field(0, Field.declarations, decl);
			const id = A.field(0, Field.id, d);
			const object = A.field(0, Field.init, d);
			const call = A.field(0, Field.expression, st);
			const member = A.field(0, Field.callee, call);
			const receiver = A.field(0, Field.object, member);
			const key = A.field(0, Field.property, member);
			if (
				A.type(id) !== NodeType.Identifier ||
				A.type(object) !== NodeType.ObjectExpression ||
				A.type(call) !== NodeType.CallExpression ||
				A.flag(Flag.optional, call) ||
				A.type(member) !== NodeType.MemberExpression ||
				A.flag(Flag.optional, member) ||
				A.flag(Flag.computed, member) ||
				A.type(receiver) !== NodeType.Identifier ||
				A.name(receiver) !== A.name(id)
			) {
				continue;
			}
			const name = A.name(A.field(0, Field.id, fn));
			if (
				A.name(key) !== name ||
				mentionCount(program, A.name(id), 3) !== 2 ||
				mentions(fn, "arguments") ||
				/\b(?:this|super)\b/.test(text.slice(A.start(fn), A.end(fn))) ||
				/\bwith\b/.test(text) ||
				mayKeepComment(text.slice(A.start(fn), A.end(st)))
			) {
				continue;
			}
			if (mentionsEval === undefined) mentionsEval = mentions(program, "eval");
			if (mentionsEval) continue;
			let picked = 0;
			let safe = true;
			for (let j = 0; j < A.fieldCount(Field.properties, object); j++) {
				const prop = A.field(j, Field.properties, object);
				const k = A.field(0, Field.key, prop);
				if (
					A.type(prop) !== NodeType.Property ||
					A.flag(Flag.computed, prop) ||
					A.type(k) !== NodeType.Identifier
				) {
					safe = false;
					break;
				}
				if (A.name(k) === name) {
					if (picked || !A.flag(Flag.shorthand, prop)) {
						safe = false;
						break;
					}
					picked = A.field(0, Field.value, prop);
				} else if (
					A.textOf(Part.kind, prop) !== "get" &&
					A.textOf(Part.kind, prop) !== "set"
				) {
					safe = false;
					break;
				}
			}
			// Count the declaration, shorthand key and value, and member key.
			if (!safe || !picked || mentionCount(program, name, 5) !== 4) continue;
			tree.setTypeEmpty(decl, NodeType.EmptyStatement);
			read.types[decl] = NodeType.EmptyStatement;
			tree.set(call, "callee", picked);
		}
	};
	// The last boundary protected in the current, nonrecursive joinIn call.
	let separateVarCallThrough = -1;
	// The last var/call run a retained comment may hold, scanned once: by
	// statement from its start, 1 for a comment opener and 2 for a kept mark
	// in the text from that statement to the run's end.
	let commentedRunOwner = 0;
	let commentedRunStart = -1;
	let commentedRunEnd = -1;
	/** @type {Uint8Array | undefined} */
	let commentedRunMarks;
	/**
	 * @param {number} owner a statement list
	 * @param {number} index its value declaration, followed by a call declaration
	 * @returns {string | undefined} the dotted callee consuming that local
	 */
	const varCallTarget = (owner, index) => {
		if (index + 1 >= A.fieldCount(Field.body, owner)) return undefined;
		const first = A.field(index, Field.body, owner);
		const second = A.field(index + 1, Field.body, owner);
		if (
			A.type(first) !== NodeType.VariableDeclaration ||
			A.type(second) !== NodeType.VariableDeclaration ||
			A.textOf(Part.kind, first) !== "var" ||
			A.textOf(Part.kind, second) !== "var" ||
			A.fieldCount(Field.declarations, first) !== 1 ||
			A.fieldCount(Field.declarations, second) !== 1
		) {
			return undefined;
		}
		const value = A.field(0, Field.declarations, first);
		const result = A.field(0, Field.declarations, second);
		const id = A.field(0, Field.id, value);
		const resultId = A.field(0, Field.id, result);
		const call = A.field(0, Field.init, result);
		if (
			A.type(id) !== NodeType.Identifier ||
			A.type(resultId) !== NodeType.Identifier ||
			A.type(A.field(0, Field.init, value)) !== NodeType.Identifier ||
			A.type(call) !== NodeType.CallExpression ||
			A.flag(Flag.optional, call) ||
			A.fieldCount(Field.arguments, call) !== 1
		) {
			return undefined;
		}
		const argument = A.field(0, Field.arguments, call);
		const callee = A.field(0, Field.callee, call);
		const object = A.field(0, Field.object, callee);
		const property = A.field(0, Field.property, callee);
		return A.type(argument) === NodeType.Identifier &&
			A.name(argument) === A.name(id) &&
			A.type(callee) === NodeType.MemberExpression &&
			!A.flag(Flag.optional, callee) &&
			!A.flag(Flag.computed, callee) &&
			A.type(object) === NodeType.Identifier &&
			A.type(property) === NodeType.Identifier
			? `${A.name(object)}.${A.name(property)}`
			: undefined;
	};
	/**
	 * `mayKeepComment` of the run's text from `start`, each later start in
	 * the same run read from one backward scan rather than sliced again.
	 * @param {number} owner a statement list
	 * @param {number} start the run's first statement
	 * @param {number} end the statement after the run
	 * @returns {boolean} whether that text may hold a comment that prints
	 */
	const mayKeepRunComment = (owner, start, end) => {
		if (
			owner !== commentedRunOwner ||
			end !== commentedRunEnd ||
			start < commentedRunStart
		) {
			commentedRunOwner = owner;
			commentedRunStart = start;
			commentedRunEnd = end;
			commentedRunMarks = new Uint8Array(end - start);
			let marks = 0;
			for (let i = end - 1; i >= start; i--) {
				const statement = A.field(i, Field.body, owner);
				const own = text.slice(A.start(statement), A.end(statement));
				marks |=
					(/\/[*/]/.test(own) ? 1 : 0) | (KEPT_COMMENT.test(own) ? 2 : 0);
				commentedRunMarks[i - start] = marks;
				if (i > start) {
					const gap = text.slice(
						A.end(A.field(i - 1, Field.body, owner)),
						A.start(statement)
					);
					marks |=
						(/\/[*/]/.test(gap) ? 1 : 0) | (KEPT_COMMENT.test(gap) ? 2 : 0);
				}
			}
		}
		const marks = /** @type {Uint8Array} */ (commentedRunMarks)[
			start - commentedRunStart
		];
		return (marks & 1) !== 0 && (keepsEveryComment || (marks & 2) !== 0);
	};

	/**
	 * @param {number} owner an ordinary function body
	 * @param {number} index the boundary after its numeric declarations
	 * @param {boolean} ordinaryBody whether this is an ordinary function body
	 * @returns {boolean} whether arithmetic redeclarations keep their authored boundary
	 */
	const keepsNumericRedeclarations = (owner, index, ordinaryBody) => {
		if (!ordinaryBody || asksForComments) return false;
		const first = A.field(index, Field.body, owner);
		const next = A.field(index + 1, Field.body, owner);
		if (
			A.type(first) !== NodeType.VariableDeclaration ||
			A.type(next) !== NodeType.VariableDeclaration ||
			A.textOf(Part.kind, first) !== "var" ||
			A.textOf(Part.kind, next) !== "var" ||
			A.fieldCount(Field.declarations, first) < 2 ||
			A.fieldCount(Field.declarations, next) < 2 ||
			mayKeepComment(text.slice(A.start(first), A.end(next)))
		) {
			return false;
		}
		/** @type {Set<string>} */
		const names = new Set();
		for (let i = 0; i < A.fieldCount(Field.declarations, first); i++) {
			const d = A.field(i, Field.declarations, first);
			const id = A.field(0, Field.id, d);
			const init = A.field(0, Field.init, d);
			if (
				A.type(id) !== NodeType.Identifier ||
				A.type(init) !== NodeType.Literal ||
				typeof A.value(init) !== "number" ||
				names.has(A.name(id))
			) {
				return false;
			}
			names.add(A.name(id));
		}
		for (let i = 0; i < A.fieldCount(Field.declarations, next); i++) {
			const d = A.field(i, Field.declarations, next);
			const id = A.field(0, Field.id, d);
			const init = A.field(0, Field.init, d);
			if (
				A.type(id) !== NodeType.Identifier ||
				!names.has(A.name(id)) ||
				(A.type(init) !== NodeType.UpdateExpression &&
					A.type(init) !== NodeType.AssignmentExpression)
			) {
				return false;
			}
		}
		return true;
	};
	/**
	 * @param {number} owner a statement list
	 * @param {number} index the statement before a potential join
	 * @param {boolean} ordinaryBody whether this is an ordinary function body
	 * @returns {boolean} whether a repeated local var/call run keeps this boundary
	 */
	const keepsVarCallBoundary = (owner, index, ordinaryBody) => {
		if (!ordinaryBody || asksForComments) return false;
		if (index <= separateVarCallThrough) return true;
		const count = A.fieldCount(Field.body, owner);
		for (let start = index; start <= index + 1; start++) {
			const target = varCallTarget(owner, start);
			if (target === undefined || target !== varCallTarget(owner, start + 2)) {
				continue;
			}
			// A later start in the run scanned last ends where that run ends.
			let end;
			if (
				owner === commentedRunOwner &&
				start > commentedRunStart &&
				start < commentedRunEnd &&
				(start - commentedRunStart) % 2 === 0
			) {
				end = commentedRunEnd;
			} else {
				end = start + 4;
				while (end + 1 < count && target === varCallTarget(owner, end)) {
					end += 2;
				}
			}
			if (mayKeepRunComment(owner, start, end)) continue;
			separateVarCallThrough = end - 1;
			return true;
		}
		return false;
	};
	/**
	 * @param {number} owner a node listing statements in its `body`
	 * @param {boolean} global whether a `var` there is outside every function
	 * @param {boolean} ordinaryBody whether this is an ordinary function body
	 * @returns {void}
	 */
	const joinIn = (owner, global, ordinaryBody) => {
		separateVarCallThrough = -1;
		commentedRunOwner = 0;
		commentedRunMarks = undefined;
		if (choosesValues) chooseAssignments(owner);
		if (!global && dropsDead && dropsEffects && !asksForComments) {
			bypassSingleUseMethodObject(owner);
		}
		const count = A.fieldCount(Field.body, owner);
		/** @type {number[] | undefined} */
		let kept;
		let before = 0;
		let afterVar = false;
		for (let i = 0; i < count; i++) {
			const statement = A.field(i, Field.body, owner);
			if (kept !== undefined) kept.push(statement);
			// A run declaring alike joins as one list, set once.
			let last = i;
			while (
				last + 1 < count &&
				!keepsVarCallBoundary(owner, last, ordinaryBody) &&
				!keepsNumericRedeclarations(owner, last, ordinaryBody) &&
				declaresAlike(
					statement,
					A.field(last + 1, Field.body, owner),
					A.field(last, Field.body, owner)
				)
			) {
				last++;
			}
			if (last !== i) {
				joinDeclarations(owner, i, last);
				if (kept === undefined) {
					kept = [];
					for (let j = 0; j <= i; j++) {
						kept.push(A.field(j, Field.body, owner));
					}
				}
				i = last;
			}
			while (
				i + 1 < count &&
				!keepsVarCallBoundary(owner, i, ordinaryBody) &&
				!keepsNumericRedeclarations(owner, i, ordinaryBody) &&
				joins(
					statement,
					A.field(i + 1, Field.body, owner),
					A.field(i, Field.body, owner),
					global
				)
			) {
				if (kept === undefined) {
					kept = [];
					for (let j = 0; j <= i; j++) {
						kept.push(A.field(j, Field.body, owner));
					}
				}
				// The statement joined goes.
				i++;
			}
			if (i + 1 < count) {
				const next = A.field(i + 1, Field.body, owner);
				const following = i + 2 < count ? A.field(i + 2, Field.body, owner) : 0;
				if (following !== 0) joinCalledSet(statement, next, following, global);
				if (!global && choosesReturns && dropsDead) {
					dropsPrivateFlagHelper(statement, next, following);
				}
			}
			const chosen =
				i + 1 < count
					? letChosen(
							statement,
							A.field(i + 1, Field.body, owner),
							A.field(i, Field.body, owner)
						)
					: 0;
			if (chosen !== 0) {
				if (kept === undefined) {
					kept = [];
					for (let j = 0; j <= i; j++) {
						kept.push(A.field(j, Field.body, owner));
					}
				}
				kept.push(chosen);
				i++;
				continue;
			}
			if (
				i + 1 < count &&
				((count === 2 &&
					joinsSequences &&
					!asksForComments &&
					A.type(owner) === NodeType.BlockStatement &&
					joinsSwitchWrite(statement, A.field(1, Field.body, owner))) ||
					joinsSwitchCase(statement, A.field(i + 1, Field.body, owner)) ||
					joinsLoop(
						statement,
						A.field(i + 1, Field.body, owner),
						A.field(i, Field.body, owner),
						before,
						afterVar,
						global
					))
			) {
				if (kept === undefined) {
					kept = [];
					for (let j = 0; j < i; j++) {
						kept.push(A.field(j, Field.body, owner));
					}
				} else {
					kept.pop();
				}
				continue;
			}
			before = statement;
			if (
				A.type(statement) === NodeType.VariableDeclaration &&
				A.textOf(Part.kind, statement) === "var"
			) {
				afterVar = true;
			}
		}
		if (kept !== undefined) tree.set(owner, "body", kept);
	};
	/**
	 * A write to the loop's uninitialized lexical head cannot finish. Keep
	 * the whole write and its value, dropping only what would run after it.
	 * @param {number} loop an iteration over keys or values
	 * @returns {void}
	 */
	const trimUninitializedLoopHead = (loop) => {
		const head = A.field(0, Field.left, loop);
		const body = A.field(0, Field.body, loop);
		const kind = A.textOf(Part.kind, head);
		if (
			A.type(head) !== NodeType.VariableDeclaration ||
			(kind !== "let" && kind !== "const") ||
			A.fieldCount(Field.declarations, head) !== 1 ||
			(A.type(body) !== NodeType.ExpressionStatement &&
				A.type(body) !== NodeType.EmptyStatement)
		) {
			return;
		}
		const declarator = A.field(0, Field.declarations, head);
		const id = A.field(0, Field.id, declarator);
		if (
			A.type(id) !== NodeType.Identifier ||
			A.field(0, Field.init, declarator) !== 0
		) {
			return;
		}
		let first = A.field(0, Field.right, loop);
		while (A.type(first) === NodeType.ParenthesizedExpression) {
			first = A.field(0, Field.expression, first);
		}
		if (A.type(first) === NodeType.SequenceExpression) {
			first = A.field(0, Field.expressions, first);
		}
		while (A.type(first) === NodeType.ParenthesizedExpression) {
			first = A.field(0, Field.expression, first);
		}
		if (
			A.type(first) !== NodeType.AssignmentExpression ||
			A.textOf(Part.operator, first) !== "="
		) {
			return;
		}
		const target = A.field(0, Field.left, first);
		if (
			A.type(target) !== NodeType.Identifier ||
			A.name(target) !== A.name(id) ||
			mayKeepComment(text.slice(A.start(loop), A.end(loop)))
		) {
			return;
		}
		tree.set(loop, "right", first);
		if (A.type(body) !== NodeType.EmptyStatement) {
			tree.setTypeEmpty(body, NodeType.EmptyStatement);
			read.types[body] = NodeType.EmptyStatement;
		}
	};
	/**
	 * Joins a tail of loop branches that each finish the iteration.
	 * @param {number} loop a loop
	 * @returns {void}
	 */
	const nestLoopActions = (loop) => {
		const body = A.field(0, Field.body, loop);
		if (A.type(body) !== NodeType.BlockStatement) return;
		const count = A.fieldCount(Field.body, body);
		if (count < 3) return;
		let tail = A.field(count - 1, Field.body, body);
		if (
			A.type(tail) !== NodeType.ExpressionStatement ||
			A.type(A.field(0, Field.expression, tail)) !== NodeType.CallExpression
		) {
			return;
		}
		/** @type {[number, number, number][]} */
		const branches = [];
		let start = count - 1;
		for (let i = count - 2; i >= 0; i--) {
			const stmt = A.field(i, Field.body, body);
			if (
				A.type(stmt) !== NodeType.IfStatement ||
				A.field(0, Field.alternate, stmt) !== 0
			) {
				break;
			}
			const branch = A.field(0, Field.consequent, stmt);
			if (A.type(branch) !== NodeType.BlockStatement) break;
			const size = A.fieldCount(Field.body, branch);
			if (size < 2) break;
			const exit = A.field(size - 1, Field.body, branch);
			const action = A.field(size - 2, Field.body, branch);
			if (
				A.type(exit) !== NodeType.ContinueStatement ||
				A.field(0, Field.label, exit) !== 0 ||
				A.type(action) !== NodeType.ExpressionStatement ||
				A.type(A.field(0, Field.expression, action)) !== NodeType.CallExpression
			) {
				break;
			}
			branches.push([stmt, branch, size]);
			start = i;
		}
		if (
			branches.length < 2 ||
			mayKeepComment(
				text.slice(A.start(A.field(start, Field.body, body)), A.end(tail))
			)
		) {
			return;
		}
		for (const [stmt, branch, size] of branches) {
			/** @type {number[]} */
			const actions = [];
			for (let i = 0; i < size - 1; i++) {
				actions.push(A.field(i, Field.body, branch));
			}
			tree.set(branch, "body", actions);
			tree.set(stmt, "alternate", tail);
			read.ends[stmt] = A.end(tail);
			tail = stmt;
		}
		/** @type {number[]} */
		const prefix = [];
		for (let i = 0; i < start; i++) prefix.push(A.field(i, Field.body, body));
		prefix.push(tail);
		tree.set(body, "body", prefix);
	};

	/**
	 * A bitwise operator converts a comparison to the same number as its 1/0 branches.
	 * @param {number} node a binary expression
	 * @returns {void}
	 */
	const foldBitwiseTests = (node) => {
		const operator = A.textOf(Part.operator, node);
		if (operator !== "|" && operator !== "&" && operator !== "^") return;
		for (let i = 0; i < 2; i++) {
			const field = i === 0 ? Field.left : Field.right;
			const operand = A.field(0, field, node);
			let value = operand;
			while (A.type(value) === NodeType.ParenthesizedExpression) {
				value = A.field(0, Field.expression, value);
			}
			if (A.type(value) !== NodeType.ConditionalExpression) continue;
			const test = A.field(0, Field.test, value);
			if (
				A.type(test) === NodeType.BinaryExpression &&
				RELATION_OPERATORS.has(
					/** @type {string} */ (A.textOf(Part.operator, test))
				) &&
				literalValue(A.field(0, Field.consequent, value)) === 1 &&
				literalValue(A.field(0, Field.alternate, value)) === 0 &&
				!mayKeepComment(text.slice(A.start(operand), A.end(operand)))
			) {
				tree.set(node, field === Field.left ? "left" : "right", test);
			}
		}
	};

	/**
	 * A returned call to an empty-parameter function with one effect falls
	 * through with undefined, so the enclosing function can run that effect.
	 * @param {number} node the enclosing function
	 * @returns {void}
	 */
	const unwrapReturnedEffect = (node) => {
		const body = A.field(0, Field.body, node);
		if (
			A.type(body) !== NodeType.BlockStatement ||
			A.fieldCount(Field.body, body) !== 1
		) {
			return;
		}
		const exit = A.field(0, Field.body, body);
		if (A.type(exit) !== NodeType.ReturnStatement) return;
		const call = A.field(0, Field.argument, exit);
		if (
			A.type(call) !== NodeType.CallExpression ||
			A.fieldCount(Field.arguments, call) !== 0
		) {
			return;
		}
		const fn = A.field(0, Field.callee, call);
		if (
			A.type(fn) !== NodeType.FunctionExpression ||
			A.field(0, Field.id, fn) !== 0 ||
			A.fieldCount(Field.params, fn) !== 0 ||
			A.flag(Flag.async, fn) ||
			A.flag(Flag.generator, fn) ||
			A.flag(Flag.async, node) ||
			A.flag(Flag.generator, node)
		) {
			return;
		}
		const inner = A.field(0, Field.body, fn);
		if (A.fieldCount(Field.body, inner) !== 1) return;
		const effect = A.field(0, Field.body, inner);
		if (
			A.type(effect) !== NodeType.ExpressionStatement ||
			A.type(A.field(0, Field.expression, effect)) !==
				NodeType.CallExpression ||
			mayKeepComment(text.slice(A.start(body), A.end(body))) ||
			tree.findNode(effect, (child) => {
				switch (A.type(child)) {
					case NodeType.ThisExpression:
					case NodeType.MetaProperty:
						return true;
					case NodeType.Identifier:
						return A.name(child) === "arguments" || A.name(child) === "eval";
					default:
						return undefined;
				}
			})
		) {
			return;
		}
		tree.set(body, "body", [effect]);
	};

	/**
	 * Runs the call directly when the surrounding single-entry literals are unused.
	 * @param {number} statement the expression statement
	 * @returns {void}
	 */
	const unwrapUnreadLiteralCall = (statement) => {
		const array = A.field(0, Field.expression, statement);
		if (
			A.type(array) !== NodeType.ArrayExpression ||
			A.fieldCount(Field.elements, array) !== 1
		) {
			return;
		}
		const object = A.field(0, Field.elements, array);
		if (
			A.type(object) !== NodeType.ObjectExpression ||
			A.fieldCount(Field.properties, object) !== 1
		) {
			return;
		}
		const property = A.field(0, Field.properties, object);
		const call = A.field(0, Field.value, property);
		if (
			A.type(property) !== NodeType.Property ||
			A.flag(Flag.computed, property) ||
			A.textOf(Part.kind, property) !== "init" ||
			A.type(call) !== NodeType.CallExpression
		) {
			return;
		}
		let fn = A.field(0, Field.callee, call);
		while (A.type(fn) === NodeType.ParenthesizedExpression) {
			fn = A.field(0, Field.expression, fn);
		}
		if (
			A.type(fn) === NodeType.FunctionExpression &&
			!mayKeepComment(text.slice(A.start(statement), A.end(statement)))
		) {
			tree.set(statement, "expression", call);
		}
	};

	/**
	 * Drops an unused local declaration while keeping its branch test.
	 * @param {number} statement the conditional
	 * @returns {void}
	 */
	const dropEmptyConditionalFunction = (statement) => {
		const fn = A.field(0, Field.consequent, statement);
		if (
			A.type(fn) !== NodeType.FunctionDeclaration ||
			A.field(0, Field.alternate, statement) !== 0 ||
			A.fieldCount(Field.body, A.field(0, Field.body, fn)) !== 0 ||
			A.fieldCount(Field.params, fn) !== 0 ||
			mayKeepComment(text.slice(A.start(statement), A.end(statement))) ||
			/\bwith\b/.test(text)
		) {
			return;
		}
		const name = A.name(A.field(0, Field.id, fn));
		if (name === "arguments") return;
		if (mentionsEval === undefined) mentionsEval = mentions(program, "eval");
		// Annex B also creates a binding in the enclosing function.
		if (mentionsEval || mentionCount(program, name, 2) !== 1) return;
		tree.setTypeEmpty(fn, NodeType.EmptyStatement);
		read.types[fn] = NodeType.EmptyStatement;
	};

	/**
	 * Removes unread forwarding declarations before their calls affect reference counts.
	 * @returns {void}
	 */
	const dropUnusedForwarders = () => {
		if (!dropsUnusedNames || asksForComments || /\bwith\b/.test(text)) return;
		const count = A.fieldCount(Field.body, program);
		for (let i = 0; i < count; i++) {
			const fn = A.field(i, Field.body, program);
			if (
				A.type(fn) !== NodeType.FunctionDeclaration ||
				A.flag(Flag.async, fn) ||
				A.flag(Flag.generator, fn)
			) {
				continue;
			}
			const name = A.name(A.field(0, Field.id, fn));
			if (keepsGlobal(name) || A.fieldCount(Field.params, fn) !== 1) continue;
			const parameter = A.field(0, Field.params, fn);
			const body = A.field(0, Field.body, fn);
			const statement = A.field(0, Field.body, body);
			const call = A.field(0, Field.argument, statement);
			const callee = A.field(0, Field.callee, call);
			const argument = A.field(0, Field.arguments, call);
			if (
				A.type(parameter) !== NodeType.Identifier ||
				A.fieldCount(Field.body, body) !== 1 ||
				A.type(statement) !== NodeType.ReturnStatement ||
				A.type(call) !== NodeType.CallExpression ||
				A.flag(Flag.optional, call) ||
				A.type(callee) !== NodeType.Identifier ||
				A.fieldCount(Field.arguments, call) !== 1 ||
				A.type(argument) !== NodeType.Identifier ||
				A.name(argument) !== A.name(parameter) ||
				mayKeepComment(text.slice(A.start(fn), A.end(fn)))
			) {
				continue;
			}
			if (mentionsEval === undefined) mentionsEval = mentions(program, "eval");
			if (mentionsEval) return;
			if (mentionCount(program, name, 2) !== 1) continue;
			tree.setTypeEmpty(fn, NodeType.EmptyStatement);
			read.types[fn] = NodeType.EmptyStatement;
		}
	};
	dropUnusedForwarders();

	/** @type {number[]} */
	const stack = [program];
	// Each stack node: 0 nested, 1 outside functions/static blocks, 2 an ordinary body.
	/** @type {number[]} */
	const contexts = [1];
	while (stack.length !== 0) {
		const node = /** @type {number} */ (stack.pop());
		const type = A.type(node);
		if (
			type === NodeType.FunctionDeclaration ||
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression
		) {
			if (inlinesFunctions && dropsEffects && !asksForComments) {
				unwrapReturnedEffect(node);
			}
			simplifyExclusiveNumberSum(node);
		}
		const ordinaryFunction =
			joinsVars &&
			(type === NodeType.FunctionDeclaration ||
				type === NodeType.FunctionExpression) &&
			!A.flag(Flag.async, node) &&
			!A.flag(Flag.generator, node);
		const context = /** @type {number} */ (contexts.pop());
		const global =
			context === 1 &&
			type !== NodeType.FunctionDeclaration &&
			type !== NodeType.FunctionExpression &&
			type !== NodeType.ArrowFunctionExpression &&
			type !== NodeType.StaticBlock;
		if (dropsDead && !asksForComments) {
			if (dropsEffects && type === NodeType.ExpressionStatement) {
				unwrapUnreadLiteralCall(node);
			}
			if (!global && type === NodeType.IfStatement) {
				dropEmptyConditionalFunction(node);
			}
		}
		if (foldsFlags && choosesReturns && type === NodeType.BinaryExpression) {
			foldBitwiseTests(node);
		}
		if (
			dropsDead &&
			foldsLoops &&
			!asksForComments &&
			!keepsAsm &&
			!A.flag(Flag.await, node) &&
			(type === NodeType.ForInStatement || type === NodeType.ForOfStatement)
		) {
			trimUninitializedLoopHead(node);
		}
		if (type === NodeType.SwitchCase) liftBlocks(node);
		if (
			choosesReturns &&
			dropsDead &&
			(type === NodeType.ForStatement || type === NodeType.ForOfStatement)
		) {
			nestLoopActions(node);
		}
		if (
			type === NodeType.Program ||
			type === NodeType.BlockStatement ||
			type === NodeType.StaticBlock
		) {
			hoistSharedTails(node);
			liftBlocks(node);
			if (dropsDead) {
				hoistDeadVars(node);
				dropDeadCases(node);
				simplifyStatements(node);
			}
			if (joinsVars) joinIn(node, global, context === 2);
		}
		const fields = childFields[type];
		for (let f = 0; f < fields.length; f++) {
			const childContext =
				ordinaryFunction && fields[f] === Field.body ? 2 : global ? 1 : 0;
			const count = A.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = A.field(i, fields[f], node);
				if (child !== 0) {
					stack.push(child);
					contexts.push(childContext);
				}
			}
		}
	}
};

/**
 * The compression plugin: rewrites a parsed tree before it prints, joining,
 * moving and dropping what `compress` asks; the node printer compresses the rest.
 * @param {ParsedTree} parsed the tree, parsed for `minify`
 * @param {string} text the source it was read from
 * @param {GivenCompressOptions} compressOptions the compressor options
 * @param {DriverFormatOptions} givenFormat the format options, as given
 * @returns {void}
 */
const compressTree = (parsed, text, compressOptions, givenFormat) => {
	// The rule the unused drop reads: `topRetain` implies `toplevel` unless given.
	const dropsTop = Boolean(
		compressOptions &&
		(parsed.module ||
			Boolean(compressOptions.toplevel) ||
			(compressOptions.toplevel === undefined &&
				Boolean(compressOptions.topRetain)))
	);
	const retainsTop = compressOptions
		? topRetainOf(compressOptions.topRetain)
		: null;
	/**
	 * @param {string} name a name declared outside every function
	 * @returns {boolean} whether it is a global no rule drops, moves or folds
	 */
	const keepsGlobal = (name) =>
		!dropsTop || (retainsTop !== null && retainsTop({ name }));
	if (
		compressOptions &&
		(compressOptions.joinVars !== false || compressOptions.deadCode !== false)
	) {
		joinAssignedDeclarations(
			parsed.tree,
			parsed.program,
			text,
			keepsGlobal,
			/** @type {TreeTokens} */ (parsed.read),
			compressOptions.pristineGlobals !== false,
			compressOptions.joinVars !== false,
			compressOptions.deadCode !== false,
			compressOptions.loops !== false &&
				(compressOptions.defaults !== false || compressOptions.loops === true),
			globalDefsOf(compressOptions.globalDefs),
			keepsEveryComment(givenFormat),
			typeof givenFormat.comments === "function",
			compressOptions.conditionals !== false,
			compressOptions.sideEffects !== false,
			compressOptions.inline !== false &&
				compressOptions.inline !== 0 &&
				(compressOptions.defaults !== false ||
					(compressOptions.inline !== undefined &&
						compressOptions.sideEffects === true)),
			compressOptions.defaults !== false ||
				compressOptions.conditionals === true,
			allowsSequences(compressOptions),
			compressOptions.defaults === false
				? compressOptions.unused === true
				: compressOptions.unused !== false,
			compressOptions.defaults === false
				? compressOptions.evaluate === true &&
						compressOptions.reduce_vars === true &&
						compressOptions.unused === true &&
						compressOptions.conditionals === true &&
						compressOptions.deadCode === true
				: compressOptions.evaluate !== false &&
						compressOptions.reduce_vars !== false &&
						compressOptions.unused !== false
		);
	}
	const unsafeArrows = Boolean(
		compressOptions &&
		compressOptions.unsafeArrows &&
		compressOptions.ecma !== undefined &&
		compressOptions.ecma >= 2015
	);
	if (compressOptions && (compressOptions.arrows !== false || unsafeArrows)) {
		methodsAsArrows(
			parsed.tree,
			/** @type {TreeTokens} */ (parsed.read),
			compressOptions.arrows !== false,
			unsafeArrows,
			text
		);
	}
	if (compressOptions && compressOptions.unsafe) {
		callsWithoutThis(parsed.tree, text);
	}
	if (compressOptions) {
		callsNamesDirectly(parsed.tree, text, compressOptions.pureFuncs);
	}
	if (
		compressOptions &&
		compressOptions.unused !== false &&
		!compressOptions.keepClassnames
	) {
		moveClassesOnce(
			parsed.tree,
			parsed.program,
			text,
			keepsGlobal,
			/** @type {TreeTokens} */ (parsed.read)
		);
	}
	if (parsed.module && compressOptions && compressOptions.unused !== false) {
		joinFunctionExports(parsed.tree, parsed.program, text);
	}
};

module.exports.allowsSequences = allowsSequences;
module.exports.compressTree = compressTree;
module.exports.globalDefsOf = globalDefsOf;
module.exports.topRetainOf = topRetainOf;
