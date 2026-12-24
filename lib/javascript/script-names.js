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

// cspell:ignore Mihai Bazon FUNARG

// The global names a script reads off `this` or `globalThis`, which its bindings keep.

const { DECLARES_FUNARG, isMinifierVariable } = require("./ScopeAnalyzer");
const { A, Field, Flag, NodeType, Part } = require("./syntax-parser");
const {
	childOf,
	heldValue,
	isDirective,
	isScriptGlobalProperty,
	isScriptLexicalBinding,
	itemOf,
	spelledKey,
	typeOf
} = require("./syntax-reader");

/** @import { MinifierVariable, SyntaxTree, TreeDefinition } from "./syntax-printer.js" */

/**
 * What was found of a script's global object.
 * @typedef {object} ScriptReads
 * @property {boolean} scriptReadsGlobals whether a script reads a name off the global object that is not known, as a dynamic one or an `eval` or `Function` string that is not literal is, which keeps every one
 * @property {Uint8Array | null} scriptGlobalThis `this` roles: 1 can be the script's global object; 2 is undefined in a strict ordinary function called directly where it is written
 */

/** @type {ScriptReads} */
const scriptFacts = {
	scriptReadsGlobals: false,
	scriptGlobalThis: null
};
/** @type {Set<string>} */
const scriptThisNames = new Set();
// Lexical names an `eval` or `Function` string spells. A property read does not name them.
/** @type {Set<string>} */
const scriptEvalNames = new Set();

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is the script's global object
 */
const isGlobalObject = (node) => {
	node = heldValue(node);
	const type = typeOf(node);
	if (type === NodeType.ThisExpression) {
		return (
			scriptFacts.scriptGlobalThis !== null &&
			scriptFacts.scriptGlobalThis[node] === 1
		);
	}
	return type === NodeType.Identifier && A.name(node) === "globalThis";
};

/**
 * Marks global `this` reads and records the nearest non-arrow function in one walk.
 * @param {SyntaxTree} script the current script tree
 * @param {Int32Array} ownerFunction the enclosing function of each node
 * @returns {void}
 */
const markScriptGlobalThis = (script, ownerFunction) => {
	scriptFacts.scriptGlobalThis = new Uint8Array(script._nodeCount + 1);
	let program = script._nodeCount;
	while (program !== 0 && typeOf(program) !== NodeType.Program) program--;
	if (program === 0) return;
	/**
	 * @param {number} statements a program or function body
	 * @returns {boolean} whether a directive marks it strict
	 */
	const bodyHasStrict = (statements) => {
		if (
			typeOf(statements) !== NodeType.BlockStatement &&
			typeOf(statements) !== NodeType.Program
		) {
			return false;
		}
		for (let i = 0; i < A.fieldCount(Field.body, statements); i++) {
			const statement = A.field(i, Field.body, statements);
			if (!isDirective(statement)) return false;
			if (A.textOf(Part.directive, statement) === "use strict") return true;
		}
		return false;
	};
	/**
	 * @param {number} fn a function
	 * @param {number} parent its parent
	 * @returns {boolean} whether the function is a method, whose `this` is the receiver
	 */
	const isMethod = (fn, parent) =>
		typeOf(parent) === NodeType.MethodDefinition ||
		(typeOf(parent) === NodeType.Property && A.flag(Flag.method, parent));
	/** @type {number[]} */
	const nodes = [program];
	/** @type {number[]} */
	const parents = [0];
	/** @type {number[]} */
	const globals = [1];
	/** @type {number[]} */
	const strictFlags = [bodyHasStrict(program) ? 1 : 0];
	/** @type {number[]} */
	const owners = [0];
	let length = 1;
	while (length !== 0) {
		const node = nodes[--length];
		const type = typeOf(node);
		const parent = parents[length];
		let owner = owners[length];
		ownerFunction[node] = owner;
		let childGlobal = globals[length];
		let strict = strictFlags[length];
		if (type === NodeType.ThisExpression && childGlobal !== 0) {
			scriptFacts.scriptGlobalThis[node] = childGlobal;
		}
		const start = length;
		length = script.writeChildren(node, nodes, start);
		if (start === length) continue;
		let superClass = 0;
		if (
			type === NodeType.FunctionDeclaration ||
			type === NodeType.FunctionExpression
		) {
			owner = node;
			strict = strict === 1 || bodyHasStrict(childOf(Field.body, node)) ? 1 : 0;
			childGlobal =
				strict === 0 && !isMethod(node, parent)
					? 1
					: type === NodeType.FunctionExpression &&
						  strict === 1 &&
						  childOf(Field.id, node) === 0 &&
						  typeOf(parent) === NodeType.CallExpression &&
						  childOf(Field.callee, parent) === node &&
						  !A.flag(Flag.optional, parent) &&
						  !A.flag(Flag.async, node) &&
						  !A.flag(Flag.generator, node) &&
						  A.fieldCount(Field.params, node) === 0 &&
						  A.fieldCount(Field.arguments, parent) === 0
						? 2
						: 0;
		} else if (type === NodeType.ArrowFunctionExpression) {
			const body = childOf(Field.body, node);
			if (typeOf(body) === NodeType.BlockStatement && bodyHasStrict(body)) {
				strict = 1;
			}
		} else if (
			type === NodeType.ClassDeclaration ||
			type === NodeType.ClassExpression
		) {
			strict = 1;
			superClass = childOf(Field.superClass, node);
			childGlobal = 0;
		} else if (type === NodeType.StaticBlock) {
			strict = 1;
			childGlobal = 0;
		}
		const inherited = globals[start];
		for (let i = start; i < length; i++) {
			parents[i] = type === NodeType.ParenthesizedExpression ? parent : node;
			globals[i] = nodes[i] === superClass ? inherited : childGlobal;
			strictFlags[i] = strict;
			owners[i] = owner;
		}
	}
};

/**
 * Notes each global property a script can read off `this` or `globalThis`.
 * @param {SyntaxTree | null} tree the script, null to forget the last one's
 * @param {TreeDefinition[] | null} mangledNames each name's definition, by its node, null without scopes
 * @returns {void}
 */
const noteScriptThisNames = (tree, mangledNames) => {
	scriptFacts.scriptReadsGlobals = false;
	scriptThisNames.clear();
	scriptEvalNames.clear();
	scriptFacts.scriptGlobalThis = null;
	if (tree === null) return;
	const ownerFunction = new Int32Array(tree._nodeCount + 1);
	markScriptGlobalThis(tree, ownerFunction);
	/** @type {Set<string>} */
	const aliases = new Set();
	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether it is the global object or a name set to it
	 */
	const isGlobalReceiver = (node) => mayHoldGlobal(node, 0);
	/** @type {Set<MinifierVariable>} */
	const globalParams = new Set();
	/** @type {Set<number>} */
	const globalReturns = new Set();
	/** @type {Map<MinifierVariable, number>} */
	const functionsByDefinition = new Map();
	/** @type {Map<string, Set<string>>} */
	const globalSlots = new Map();
	/** @type {Map<number, Set<string>>} */
	const argumentSlots = new Map();
	/** @type {Map<number, Set<string>>} */
	const returnSlots = new Map();
	/** @type {Map<number, number>} */
	const returnedFunctions = new Map();
	/** @type {Map<string, number>} */
	const methods = new Map();
	/**
	 * @param {number} node an expression
	 * @param {number} depth how many wrappers this walk has already opened
	 * @returns {boolean} whether the value may be the script's global object
	 */
	const mayHoldGlobal = (node, depth) => {
		if (node === 0 || depth > 12) return false;
		if (isGlobalObject(node)) return true;
		node = heldValue(node);
		const type = typeOf(node);
		if (type === NodeType.Identifier) {
			if (aliases.has(A.name(node))) return true;
			const definition = mangledNames === null ? null : mangledNames[node];
			return isMinifierVariable(definition) && globalParams.has(definition);
		}
		if (type === NodeType.ConditionalExpression) {
			return (
				mayHoldGlobal(childOf(Field.consequent, node), depth + 1) ||
				mayHoldGlobal(childOf(Field.alternate, node), depth + 1)
			);
		}
		if (type === NodeType.LogicalExpression) {
			return (
				mayHoldGlobal(childOf(Field.left, node), depth + 1) ||
				mayHoldGlobal(childOf(Field.right, node), depth + 1)
			);
		}
		if (type === NodeType.MemberExpression) {
			const object = heldValue(childOf(Field.object, node));
			const key = memberKey(node);
			if (key === undefined) return false;
			if (
				typeOf(object) === NodeType.Identifier &&
				A.name(object) === "arguments"
			) {
				const definition = mangledNames === null ? null : mangledNames[object];
				const fn = ownerFunction[node];
				const slots = fn === 0 ? undefined : argumentSlots.get(fn);
				return (
					(!isMinifierVariable(definition) ||
						definition.kind === DECLARES_FUNARG ||
						definition.undeclared ||
						definition.global) &&
					slots !== undefined &&
					slots.has(key)
				);
			}
			if (typeOf(object) === NodeType.Identifier) {
				const slots = globalSlots.get(A.name(object));
				if (slots !== undefined && slots.has(key)) return true;
			}
			if (
				typeOf(object) === NodeType.CallExpression ||
				typeOf(object) === NodeType.NewExpression
			) {
				const fn = functionOfCallee(childOf(Field.callee, object));
				const slots = fn === 0 ? undefined : returnSlots.get(fn);
				if (slots !== undefined && slots.has(key)) return true;
			}
			if (typeOf(object) === NodeType.ObjectExpression) {
				for (let i = 0; i < A.fieldCount(Field.properties, object); i++) {
					const property = A.field(i, Field.properties, object);
					if (typeOf(property) !== NodeType.Property) continue;
					if (
						propertyKey(property) === key &&
						mayHoldGlobal(childOf(Field.value, property), depth + 1)
					) {
						return true;
					}
				}
			} else if (
				typeOf(object) === NodeType.ArrayExpression &&
				/^(0|[1-9]\d*)$/.test(key)
			) {
				const item = itemOf(Number(key), Field.elements, object);
				return item !== 0 && mayHoldGlobal(item, depth + 1);
			}
			return false;
		}
		if (type === NodeType.CallExpression || type === NodeType.NewExpression) {
			const callee = heldValue(childOf(Field.callee, node));
			if (typeOf(callee) === NodeType.CallExpression) {
				const outer = functionOfCallee(childOf(Field.callee, callee));
				const inner = outer === 0 ? undefined : returnedFunctions.get(outer);
				if (inner !== undefined && globalReturns.has(inner)) return true;
			}
			const fn = functionOfCallee(callee);
			return fn !== 0 && globalReturns.has(fn);
		}
		return false;
	};
	/**
	 * @param {number} callee a member called
	 * @returns {string | undefined} the method's name, undefined where a variable or value not known gives it
	 */
	const methodName = (callee) => {
		const property = childOf(Field.property, callee);
		const named = typeOf(heldValue(property)) === NodeType.Identifier;
		if (!A.flag(Flag.computed, callee)) {
			return named ? A.name(property) : undefined;
		}
		return named ? undefined : spelledKey(property);
	};
	/**
	 * @param {number} node a member expression
	 * @returns {string | undefined} the property name it reads, when constant
	 */
	const memberKey = (node) => {
		const property = childOf(Field.property, node);
		if (
			!A.flag(Flag.computed, node) &&
			typeOf(property) === NodeType.Identifier
		) {
			return A.name(property);
		}
		const spelled = spelledKey(property);
		if (spelled !== undefined) return spelled;
		const held = heldValue(property);
		if (typeOf(held) !== NodeType.Literal) return undefined;
		const value = A.value(held);
		return typeof value === "number" &&
			value >= 0 &&
			value === Math.floor(value)
			? String(value)
			: undefined;
	};
	/**
	 * @param {number} property an object property
	 * @returns {string | undefined} its name, when constant
	 */
	const propertyKey = (property) => {
		const key = childOf(Field.key, property);
		if (
			!A.flag(Flag.computed, property) &&
			typeOf(key) === NodeType.Identifier
		) {
			return A.name(key);
		}
		return spelledKey(key);
	};
	/**
	 * @param {number} callee a call's callee
	 * @returns {number} the function it names, or 0
	 */
	const functionOfCallee = (callee) => {
		callee = heldValue(callee);
		if (
			typeOf(callee) === NodeType.FunctionExpression ||
			typeOf(callee) === NodeType.ArrowFunctionExpression
		) {
			return callee;
		}
		if (typeOf(callee) === NodeType.MemberExpression) {
			const key = memberKey(callee);
			if (key === undefined) return 0;
			const object = heldValue(childOf(Field.object, callee));
			if (typeOf(object) === NodeType.Identifier) {
				return methods.get(`${A.name(object)}\0${key}`) || 0;
			}
			if (typeOf(object) === NodeType.ObjectExpression) {
				return methodOfObject(object, key);
			}
			return 0;
		}
		if (typeOf(callee) !== NodeType.Identifier || mangledNames === null) {
			return 0;
		}
		const definition = mangledNames[callee];
		return isMinifierVariable(definition)
			? functionsByDefinition.get(definition) || 0
			: 0;
	};
	/**
	 * @param {number} object an object literal
	 * @param {string} key a method name
	 * @returns {number} the function that property holds, or 0
	 */
	const methodOfObject = (object, key) => {
		for (let i = 0; i < A.fieldCount(Field.properties, object); i++) {
			const property = A.field(i, Field.properties, object);
			if (typeOf(property) !== NodeType.Property) continue;
			if (propertyKey(property) !== key) continue;
			const value = heldValue(childOf(Field.value, property));
			if (
				typeOf(value) === NodeType.FunctionExpression ||
				typeOf(value) === NodeType.ArrowFunctionExpression
			) {
				return value;
			}
		}
		return 0;
	};
	/**
	 * @param {number} fn a function
	 * @param {number} index a parameter index
	 * @returns {void}
	 */
	const noteGlobalParam = (fn, index) => {
		if (index >= A.fieldCount(Field.params, fn)) return;
		const param = itemOf(index, Field.params, fn);
		const id =
			typeOf(param) === NodeType.AssignmentPattern
				? childOf(Field.left, param)
				: param;
		if (typeOf(id) !== NodeType.Identifier || mangledNames === null) return;
		const definition = mangledNames[id];
		if (isMinifierVariable(definition)) globalParams.add(definition);
	};
	/**
	 * @param {number} fn a function
	 * @param {number} index an argument index that may be the global object
	 * @returns {boolean} whether this index was new
	 */
	const noteArgumentSlot = (fn, index) => {
		let slots = argumentSlots.get(fn);
		if (slots === undefined) {
			slots = new Set();
			argumentSlots.set(fn, slots);
		}
		const key = String(index);
		if (slots.has(key)) return false;
		slots.add(key);
		return true;
	};
	/**
	 * @param {number} fn a function whose result may be read
	 * @returns {boolean} whether a return newly may hold the global
	 */
	const noteFunctionReturns = (fn) => {
		let changed = false;
		/**
		 * @param {number} value a returned expression
		 * @returns {void}
		 */
		const noteReturn = (value) => {
			if (mayHoldGlobal(value, 0) && !globalReturns.has(fn)) {
				globalReturns.add(fn);
				changed = true;
			}
			const held = heldValue(value);
			const returned =
				typeOf(held) === NodeType.FunctionExpression ||
				typeOf(held) === NodeType.ArrowFunctionExpression
					? held
					: functionOfCallee(held);
			if (returned !== 0 && !returnedFunctions.has(fn)) {
				returnedFunctions.set(fn, returned);
				changed = true;
			}
			if (noteReturnSlots(fn, held)) changed = true;
		};
		const body = childOf(Field.body, fn);
		if (typeOf(body) !== NodeType.BlockStatement) {
			noteReturn(body);
			return changed;
		}
		/** @type {number[]} */
		const pending = [body];
		while (pending.length !== 0) {
			const node = /** @type {number} */ (pending.pop());
			const type = typeOf(node);
			if (
				node !== body &&
				(type === NodeType.FunctionDeclaration ||
					type === NodeType.FunctionExpression ||
					type === NodeType.ArrowFunctionExpression ||
					type === NodeType.ClassDeclaration ||
					type === NodeType.ClassExpression)
			) {
				continue;
			}
			if (type === NodeType.ReturnStatement) {
				noteReturn(childOf(Field.argument, node));
				continue;
			}
			A._tree.pushChildren(node, pending);
		}
		return changed;
	};
	/**
	 * @param {number} fn a function
	 * @param {number} value its returned object or array
	 * @returns {boolean} whether a returned slot that may hold the global was new
	 */
	const noteReturnSlots = (fn, value) => {
		/** @type {string[]} */
		const keys = [];
		if (typeOf(value) === NodeType.Identifier) {
			const slots = globalSlots.get(A.name(value));
			if (slots !== undefined) {
				for (const key of slots) keys.push(key);
			}
		} else if (typeOf(value) === NodeType.ArrayExpression) {
			for (let i = 0; i < A.fieldCount(Field.elements, value); i++) {
				const item = itemOf(i, Field.elements, value);
				if (item !== 0 && mayHoldGlobal(item, 0)) keys.push(String(i));
			}
		} else if (typeOf(value) === NodeType.ObjectExpression) {
			for (let i = 0; i < A.fieldCount(Field.properties, value); i++) {
				const property = A.field(i, Field.properties, value);
				if (typeOf(property) !== NodeType.Property) continue;
				const key = propertyKey(property);
				if (
					key !== undefined &&
					mayHoldGlobal(childOf(Field.value, property), 0)
				) {
					keys.push(key);
				}
			}
		}
		if (keys.length === 0) return false;
		let slots = returnSlots.get(fn);
		if (slots === undefined) {
			slots = new Set();
			returnSlots.set(fn, slots);
		}
		let added = false;
		for (const key of keys) {
			if (!slots.has(key)) {
				slots.add(key);
				added = true;
			}
		}
		return added;
	};
	/**
	 * @param {string} name a variable holding an object
	 * @param {number} value the object
	 * @returns {boolean} whether a method was new
	 */
	const noteMethods = (name, value) => {
		value = heldValue(value);
		if (typeOf(value) !== NodeType.ObjectExpression) return false;
		let added = false;
		for (let i = 0; i < A.fieldCount(Field.properties, value); i++) {
			const property = A.field(i, Field.properties, value);
			if (typeOf(property) !== NodeType.Property) continue;
			const key = propertyKey(property);
			if (key === undefined) continue;
			const method = heldValue(childOf(Field.value, property));
			const type = typeOf(method);
			if (
				type !== NodeType.FunctionExpression &&
				type !== NodeType.ArrowFunctionExpression
			) {
				continue;
			}
			const id = `${name}\0${key}`;
			if (!methods.has(id)) {
				methods.set(id, method);
				added = true;
			}
		}
		return added;
	};
	/**
	 * @param {number} fn a function
	 * @param {number} index an argument index
	 * @param {number} argument the argument
	 * @returns {boolean} whether the argument newly marks that parameter
	 */
	const notePassedGlobal = (fn, index, argument) => {
		if (
			fn === 0 ||
			typeOf(argument) === NodeType.SpreadElement ||
			!mayHoldGlobal(argument, 0)
		) {
			return false;
		}
		const before = globalParams.size;
		noteGlobalParam(fn, index);
		return globalParams.size !== before || noteArgumentSlot(fn, index);
	};
	/**
	 * @param {number} fn a function
	 * @param {number} list a call or array of arguments
	 * @param {number} start the first argument that binds a parameter
	 * @returns {boolean} whether a parameter newly may hold the global
	 */
	const noteArgumentList = (fn, list, start) => {
		const array = typeOf(list) === NodeType.ArrayExpression;
		const field = array ? Field.elements : Field.arguments;
		let changed = false;
		for (let i = start; i < A.fieldCount(field, list); i++) {
			const argument = array ? itemOf(i, field, list) : A.field(i, field, list);
			if (argument !== 0 && notePassedGlobal(fn, i - start, argument)) {
				changed = true;
			}
		}
		return changed;
	};
	/**
	 * @param {number} node a call
	 * @returns {boolean} whether it newly passes the global object
	 */
	const noteCallGlobals = (node) => {
		const callee = heldValue(childOf(Field.callee, node));
		let changed = noteArgumentList(functionOfCallee(callee), node, 0);
		if (typeOf(callee) === NodeType.MemberExpression) {
			const method = memberKey(callee);
			const fn = functionOfCallee(childOf(Field.object, callee));
			if (method === "call" || method === "bind") {
				if (noteArgumentList(fn, node, 1)) changed = true;
			} else if (
				method === "apply" &&
				A.fieldCount(Field.arguments, node) >= 2
			) {
				const list = heldValue(A.field(1, Field.arguments, node));
				if (
					typeOf(list) === NodeType.ArrayExpression &&
					noteArgumentList(fn, list, 0)
				) {
					changed = true;
				}
			}
		} else if (
			typeOf(callee) === NodeType.CallExpression &&
			typeOf(heldValue(childOf(Field.callee, callee))) ===
				NodeType.MemberExpression
		) {
			const bind = heldValue(childOf(Field.callee, callee));
			if (memberKey(bind) === "bind") {
				const fn = functionOfCallee(childOf(Field.object, bind));
				const bound = Math.max(0, A.fieldCount(Field.arguments, callee) - 1);
				for (let i = 0; i < A.fieldCount(Field.arguments, node); i++) {
					if (
						notePassedGlobal(fn, bound + i, A.field(i, Field.arguments, node))
					) {
						changed = true;
					}
				}
				if (noteArgumentList(fn, callee, 1)) changed = true;
			}
		}
		if (
			typeOf(callee) === NodeType.MemberExpression &&
			memberKey(callee) === "apply" &&
			typeOf(heldValue(childOf(Field.object, callee))) ===
				NodeType.Identifier &&
			A.name(heldValue(childOf(Field.object, callee))) === "Reflect" &&
			A.fieldCount(Field.arguments, node) >= 3
		) {
			const fn = functionOfCallee(A.field(0, Field.arguments, node));
			const list = heldValue(A.field(2, Field.arguments, node));
			if (
				typeOf(list) === NodeType.ArrayExpression &&
				noteArgumentList(fn, list, 0)
			) {
				changed = true;
			}
		}
		return changed;
	};
	/**
	 * @param {string} name a variable
	 * @param {Set<string>} slots keys that may hold the global
	 * @returns {boolean} whether a slot was new
	 */
	const copySlots = (name, slots) => {
		let into = globalSlots.get(name);
		if (into === undefined) {
			into = new Set();
			globalSlots.set(name, into);
		}
		let added = false;
		for (const key of slots) {
			if (!into.has(key)) {
				into.add(key);
				added = true;
			}
		}
		return added;
	};
	/**
	 * @param {string} name a variable that holds an object or array
	 * @param {number} value the object or array
	 * @returns {boolean} whether a slot that may hold the global was new
	 */
	const noteGlobalSlots = (name, value) => {
		value = heldValue(value);
		/** @type {string[]} */
		const keys = [];
		if (typeOf(value) === NodeType.ArrayExpression) {
			for (let i = 0; i < A.fieldCount(Field.elements, value); i++) {
				const item = itemOf(i, Field.elements, value);
				if (item !== 0 && mayHoldGlobal(item, 0)) keys.push(String(i));
			}
		} else if (typeOf(value) === NodeType.ObjectExpression) {
			for (let i = 0; i < A.fieldCount(Field.properties, value); i++) {
				const property = A.field(i, Field.properties, value);
				if (typeOf(property) !== NodeType.Property) continue;
				const key = propertyKey(property);
				if (
					key !== undefined &&
					mayHoldGlobal(childOf(Field.value, property), 0)
				) {
					keys.push(key);
				}
			}
		}
		if (keys.length === 0) return false;
		let slots = globalSlots.get(name);
		if (slots === undefined) {
			slots = new Set();
			globalSlots.set(name, slots);
		}
		let added = false;
		for (const key of keys) {
			if (!slots.has(key)) {
				slots.add(key);
				added = true;
			}
		}
		return added;
	};
	/**
	 * @param {number} receiver the object read
	 * @param {number} keyNode the key, a name only when it is a constant
	 * @returns {void}
	 */
	const noteGlobalKey = (receiver, keyNode) => {
		if (!isGlobalReceiver(receiver)) return;
		const key =
			typeOf(heldValue(keyNode)) === NodeType.Identifier
				? undefined
				: spelledKey(keyNode);
		if (key !== undefined) scriptThisNames.add(key);
		else scriptFacts.scriptReadsGlobals = true;
	};
	/**
	 * @param {number} node an `eval` or `Function` call
	 * @returns {void}
	 */
	const noteEvalCall = (node) => {
		const count = A.fieldCount(Field.arguments, node);
		// With no argument, `eval` and `Function` run no code that reads a name.
		let literal = true;
		for (let i = 0; i < count && literal; i++) {
			const argument = heldValue(A.field(i, Field.arguments, node));
			if (
				typeOf(argument) !== NodeType.Literal ||
				typeof A.value(argument) !== "string" ||
				/** @type {string} */ (A.value(argument)).includes("\\")
			) {
				literal = false;
			}
		}
		if (!literal) {
			scriptFacts.scriptReadsGlobals = true;
		} else {
			for (let i = 0; i < count; i++) {
				const text = /** @type {string} */ (
					A.value(heldValue(A.field(i, Field.arguments, node)))
				);
				const names = text.match(
					/[_$\p{ID_Start}][$\u200C\u200D\p{ID_Continue}]*/gu
				);
				if (names !== null) {
					for (const name of names) {
						scriptThisNames.add(name);
						scriptEvalNames.add(name);
					}
				}
			}
		}
	};
	/**
	 * @param {number} pattern an object pattern read off the global object
	 * @returns {void}
	 */
	const notePatternKeys = (pattern) => {
		for (let i = 0; i < A.fieldCount(Field.properties, pattern); i++) {
			const property = A.field(i, Field.properties, pattern);
			if (typeOf(property) !== NodeType.Property) {
				scriptFacts.scriptReadsGlobals = true;
				continue;
			}
			const keyNode = childOf(Field.key, property);
			if (
				A.flag(Flag.computed, property) &&
				typeOf(heldValue(keyNode)) === NodeType.Identifier
			) {
				scriptFacts.scriptReadsGlobals = true;
				continue;
			}
			const key =
				typeOf(heldValue(keyNode)) === NodeType.Identifier
					? A.name(heldValue(keyNode))
					: spelledKey(keyNode);
			if (key !== undefined) scriptThisNames.add(key);
			else scriptFacts.scriptReadsGlobals = true;
		}
	};
	/** @type {Set<string>} */
	const evalAliases = new Set();
	/** @type {Set<string>} */
	const functionAliases = new Set();
	if (mangledNames !== null) {
		for (let node = 1; node <= tree._nodeCount; node++) {
			const type = typeOf(node);
			if (type === NodeType.FunctionDeclaration) {
				const id = childOf(Field.id, node);
				const definition =
					typeOf(id) === NodeType.Identifier ? mangledNames[id] : null;
				if (isMinifierVariable(definition)) {
					functionsByDefinition.set(definition, node);
				}
			} else if (type === NodeType.VariableDeclarator) {
				const id = childOf(Field.id, node);
				const init = heldValue(childOf(Field.init, node));
				if (
					typeOf(id) === NodeType.Identifier &&
					(typeOf(init) === NodeType.FunctionExpression ||
						typeOf(init) === NodeType.ArrowFunctionExpression)
				) {
					const definition = mangledNames[id];
					if (isMinifierVariable(definition)) {
						functionsByDefinition.set(definition, init);
					}
				}
			}
		}
	}
	let grew = true;
	while (grew) {
		grew = false;
		for (let node = 1; node <= tree._nodeCount; node++) {
			const type = typeOf(node);
			let id = 0;
			let init = 0;
			if (type === NodeType.VariableDeclarator) {
				id = childOf(Field.id, node);
				init = childOf(Field.init, node);
			} else if (
				type === NodeType.AssignmentExpression &&
				A.textOf(Part.operator, node) === "="
			) {
				id = childOf(Field.left, node);
				init = childOf(Field.right, node);
			}
			if (
				id !== 0 &&
				typeOf(id) === NodeType.Identifier &&
				mayHoldGlobal(init, 0) &&
				!aliases.has(A.name(id))
			) {
				aliases.add(A.name(id));
				grew = true;
			}
			if (id !== 0 && typeOf(id) === NodeType.Identifier) {
				const bound = heldValue(init);
				const boundDefinition =
					mangledNames === null || typeOf(bound) !== NodeType.Identifier
						? null
						: mangledNames[bound];
				const globalName =
					typeOf(bound) === NodeType.Identifier &&
					(!isMinifierVariable(boundDefinition) ||
						boundDefinition.undeclared ||
						boundDefinition.global)
						? A.name(bound)
						: "";
				if (globalName === "eval" && !evalAliases.has(A.name(id))) {
					evalAliases.add(A.name(id));
					grew = true;
				} else if (
					globalName === "Function" &&
					!functionAliases.has(A.name(id))
				) {
					functionAliases.add(A.name(id));
					grew = true;
				} else if (
					typeOf(bound) === NodeType.Identifier &&
					evalAliases.has(A.name(bound)) &&
					!evalAliases.has(A.name(id))
				) {
					evalAliases.add(A.name(id));
					grew = true;
				} else if (
					typeOf(bound) === NodeType.Identifier &&
					functionAliases.has(A.name(bound)) &&
					!functionAliases.has(A.name(id))
				) {
					functionAliases.add(A.name(id));
					grew = true;
				}
			}
		}
	}
	grew = true;
	while (grew) {
		grew = false;
		for (let node = 1; node <= tree._nodeCount; node++) {
			const type = typeOf(node);
			if (
				type === NodeType.FunctionDeclaration ||
				type === NodeType.FunctionExpression ||
				type === NodeType.ArrowFunctionExpression
			) {
				if (noteFunctionReturns(node)) grew = true;
				for (let i = 0; i < A.fieldCount(Field.params, node); i++) {
					const param = itemOf(i, Field.params, node);
					if (
						typeOf(param) === NodeType.AssignmentPattern &&
						mayHoldGlobal(childOf(Field.right, param), 0)
					) {
						const beforeParams = globalParams.size;
						noteGlobalParam(node, i);
						if (globalParams.size !== beforeParams) grew = true;
					}
				}
			} else if (
				type === NodeType.CallExpression ||
				type === NodeType.NewExpression
			) {
				if (noteCallGlobals(node)) grew = true;
			} else if (
				type === NodeType.VariableDeclarator ||
				(type === NodeType.AssignmentExpression &&
					A.textOf(Part.operator, node) === "=")
			) {
				const id = childOf(
					type === NodeType.VariableDeclarator ? Field.id : Field.left,
					node
				);
				const init = childOf(
					type === NodeType.VariableDeclarator ? Field.init : Field.right,
					node
				);
				if (typeOf(id) === NodeType.Identifier) {
					if (mayHoldGlobal(init, 0) && !aliases.has(A.name(id))) {
						aliases.add(A.name(id));
						grew = true;
					}
					if (noteGlobalSlots(A.name(id), init)) grew = true;
					if (noteMethods(A.name(id), init)) grew = true;
					const held = heldValue(init);
					if (typeOf(held) === NodeType.Identifier) {
						const slots = globalSlots.get(A.name(held));
						if (slots !== undefined && copySlots(A.name(id), slots)) {
							grew = true;
						}
					} else if (
						typeOf(held) === NodeType.CallExpression ||
						typeOf(held) === NodeType.NewExpression
					) {
						const fn = functionOfCallee(childOf(Field.callee, held));
						const slots = fn === 0 ? undefined : returnSlots.get(fn);
						if (slots !== undefined && copySlots(A.name(id), slots)) {
							grew = true;
						}
					}
				} else if (
					typeOf(id) === NodeType.MemberExpression &&
					!A.flag(Flag.computed, id)
				) {
					const object = heldValue(childOf(Field.object, id));
					const method = heldValue(init);
					if (
						typeOf(object) === NodeType.Identifier &&
						(typeOf(method) === NodeType.FunctionExpression ||
							typeOf(method) === NodeType.ArrowFunctionExpression)
					) {
						const key =
							typeOf(childOf(Field.property, id)) === NodeType.Identifier
								? A.name(childOf(Field.property, id))
								: undefined;
						if (key !== undefined) {
							const slot = `${A.name(object)}\0${key}`;
							if (!methods.has(slot)) {
								methods.set(slot, method);
								grew = true;
							}
						}
					}
				}
			}
		}
	}
	for (let node = 1; node <= tree._nodeCount; node++) {
		const type = typeOf(node);
		if (type === NodeType.CallExpression || type === NodeType.NewExpression) {
			const callee = heldValue(childOf(Field.callee, node));
			const definition =
				mangledNames === null || typeOf(callee) !== NodeType.Identifier
					? null
					: mangledNames[callee];
			if (
				typeOf(callee) === NodeType.Identifier &&
				(((A.name(callee) === "eval" || A.name(callee) === "Function") &&
					(!isMinifierVariable(definition) ||
						definition.undeclared ||
						definition.global)) ||
					evalAliases.has(A.name(callee)) ||
					functionAliases.has(A.name(callee)))
			) {
				noteEvalCall(node);
			} else if (typeOf(callee) === NodeType.MemberExpression) {
				const method = methodName(callee);
				if (
					(method === "eval" || method === "Function") &&
					isGlobalReceiver(childOf(Field.object, callee))
				) {
					noteEvalCall(node);
				}
			}
		}
	}
	for (let node = 1; node <= tree._nodeCount; node++) {
		const type = typeOf(node);
		if (type === NodeType.MemberExpression) {
			const object = childOf(Field.object, node);
			if (!isGlobalReceiver(object)) continue;
			if (A.flag(Flag.computed, node)) {
				noteGlobalKey(object, childOf(Field.property, node));
			} else if (
				typeOf(childOf(Field.property, node)) === NodeType.Identifier
			) {
				scriptThisNames.add(A.name(childOf(Field.property, node)));
			}
		} else if (
			type === NodeType.BinaryExpression &&
			A.textOf(Part.operator, node) === "in"
		) {
			noteGlobalKey(childOf(Field.right, node), childOf(Field.left, node));
		} else if (
			type === NodeType.ForInStatement &&
			isGlobalReceiver(childOf(Field.right, node))
		) {
			scriptFacts.scriptReadsGlobals = true;
		} else if (type === NodeType.CallExpression) {
			const callee = heldValue(childOf(Field.callee, node));
			if (typeOf(callee) !== NodeType.MemberExpression) continue;
			const owner = heldValue(childOf(Field.object, callee));
			const method = methodName(callee);
			const count = A.fieldCount(Field.arguments, node);
			if (
				method === undefined &&
				typeOf(owner) === NodeType.Identifier &&
				(A.name(owner) === "Reflect" || A.name(owner) === "Object") &&
				count >= 1 &&
				isGlobalReceiver(A.field(0, Field.arguments, node))
			) {
				// What a computed name calls may read any global.
				scriptFacts.scriptReadsGlobals = true;
			} else if (
				typeOf(owner) === NodeType.Identifier &&
				(A.name(owner) === "Reflect" || A.name(owner) === "Object") &&
				count >= 2 &&
				(method === "get" ||
					method === "has" ||
					method === "hasOwn" ||
					method === "getOwnPropertyDescriptor")
			) {
				noteGlobalKey(
					A.field(0, Field.arguments, node),
					A.field(1, Field.arguments, node)
				);
			} else if (
				typeOf(owner) === NodeType.Identifier &&
				count >= 1 &&
				((A.name(owner) === "Object" &&
					(method === "keys" ||
						method === "values" ||
						method === "entries" ||
						method === "getOwnPropertyNames")) ||
					(A.name(owner) === "Reflect" && method === "ownKeys")) &&
				isGlobalReceiver(A.field(0, Field.arguments, node))
			) {
				scriptFacts.scriptReadsGlobals = true;
			} else if (
				method === "hasOwnProperty" &&
				count >= 1 &&
				isGlobalReceiver(owner)
			) {
				noteGlobalKey(owner, A.field(0, Field.arguments, node));
			} else if (
				method === "call" &&
				count >= 2 &&
				typeOf(owner) === NodeType.MemberExpression &&
				!A.flag(Flag.computed, owner) &&
				typeOf(childOf(Field.property, owner)) === NodeType.Identifier &&
				A.name(childOf(Field.property, owner)) === "hasOwnProperty"
			) {
				noteGlobalKey(
					A.field(0, Field.arguments, node),
					A.field(1, Field.arguments, node)
				);
			} else if (
				typeOf(owner) === NodeType.Identifier &&
				A.name(owner) === "JSON" &&
				method === "stringify" &&
				count >= 1 &&
				isGlobalReceiver(A.field(0, Field.arguments, node))
			) {
				scriptFacts.scriptReadsGlobals = true;
			} else if (
				typeOf(owner) === NodeType.Identifier &&
				A.name(owner) === "Object" &&
				method === "assign"
			) {
				for (let i = 1; i < count; i++) {
					if (isGlobalReceiver(A.field(i, Field.arguments, node))) {
						scriptFacts.scriptReadsGlobals = true;
						break;
					}
				}
			}
		} else if (
			type === NodeType.VariableDeclarator &&
			isGlobalReceiver(childOf(Field.init, node)) &&
			typeOf(childOf(Field.id, node)) === NodeType.ObjectPattern
		) {
			notePatternKeys(childOf(Field.id, node));
		} else if (
			type === NodeType.AssignmentExpression &&
			A.textOf(Part.operator, node) === "=" &&
			typeOf(childOf(Field.left, node)) === NodeType.ObjectPattern &&
			isGlobalReceiver(childOf(Field.right, node))
		) {
			notePatternKeys(childOf(Field.left, node));
		} else if (type === NodeType.ObjectExpression) {
			for (let i = 0; i < A.fieldCount(Field.properties, node); i++) {
				const property = A.field(i, Field.properties, node);
				if (
					typeOf(property) === NodeType.SpreadElement &&
					isGlobalReceiver(childOf(Field.argument, property))
				) {
					scriptFacts.scriptReadsGlobals = true;
					break;
				}
			}
		}
	}
	if (scriptFacts.scriptReadsGlobals && mangledNames !== null) {
		for (let node = 1; node < mangledNames.length; node++) {
			const definition = mangledNames[node];
			if (
				isMinifierVariable(definition) &&
				(isScriptGlobalProperty(definition) ||
					isScriptLexicalBinding(definition))
			) {
				scriptThisNames.add(definition.name);
			}
		}
	}
};

module.exports = {
	isGlobalObject,
	noteScriptThisNames,
	scriptEvalNames,
	scriptFacts,
	scriptThisNames
};
