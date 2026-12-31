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

const { giveScratch, scratchInts } = require("../util/scratchTables");
const { DECLARES_FUNARG, isMinifierVariable } = require("./ScopeAnalyzer");
const { A, Field, Flag, NodeType, Part } = require("./syntax-parser");
const {
	childOf,
	heldValue,
	isDirective,
	isScriptGlobalProperty,
	isScriptLexicalBinding,
	itemOf,
	typeOf
} = require("./syntax-reader");

/** @import { MinifierVariable, SyntaxTree, TreeDefinition } from "./syntax-printer.js" */

/**
 * What was found of a script's global object.
 * @typedef {object} ScriptReads
 * @property {boolean} scriptReadsGlobals whether a script reads a name off the global object that is not known, as a dynamic one or an `eval` or `Function` string that is not literal is, which keeps every one
 * @property {Uint8Array | null} scriptGlobalThis `this` roles: 1 can be the script's global object; 2 is undefined in a strict ordinary function called directly where it is written
 */

// The methods of an object read by one key, which is their argument.
const OWN_KEY_METHODS = new Set(["hasOwnProperty", "propertyIsEnumerable"]);
// Those of `Object` and `Reflect` that take the object, then the key.
const KEYED_METHODS = new Set([
	"defineProperty",
	"deleteProperty",
	"get",
	"getOwnPropertyDescriptor",
	"has",
	"hasOwn",
	"set"
]);
// The globals whose methods read keys of what they are given.
const KEY_READERS = new Set(["JSON", "Object", "Reflect"]);
// The slot of a value stored under a key not known, which any key may read.
const UNKNOWN_KEY = "\0";

// By `NodeType`, 1 for what sets, calls, makes or reads something, which alone
// tells a name read off the global object.
const SCANNED_TYPES = new Uint8Array(256);
for (const type of [
	NodeType.ArrowFunctionExpression,
	NodeType.AssignmentExpression,
	NodeType.BinaryExpression,
	NodeType.CallExpression,
	NodeType.ForInStatement,
	NodeType.FunctionDeclaration,
	NodeType.FunctionExpression,
	NodeType.MemberExpression,
	NodeType.NewExpression,
	NodeType.SpreadElement,
	NodeType.VariableDeclarator
]) {
	SCANNED_TYPES[type] = 1;
}

/** @type {Mutable<ScriptReads>} */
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
 * @param {number} node a member or `in` key
 * @returns {string | undefined} the name it spells, if it is a constant
 */
const spelledKey = (node) => {
	node = heldValue(node);
	const type = typeOf(node);
	if (type === NodeType.Identifier) return A.name(node);
	if (type === NodeType.Literal && typeof A.value(node) === "string") {
		return /** @type {string} */ (A.value(node));
	}
	if (
		type === NodeType.TemplateLiteral &&
		A.fieldCount(Field.expressions, node) === 0 &&
		A.fieldCount(Field.quasis, node) === 1
	) {
		const cooked = /** @type {{ cooked: string | null }} */ (
			A.value(A.field(0, Field.quasis, node))
		).cooked;
		return cooked === null ? undefined : cooked;
	}
	if (
		type === NodeType.BinaryExpression &&
		A.textOf(Part.operator, node) === "+"
	) {
		const left = childOf(Field.left, node);
		const right = childOf(Field.right, node);
		// A name joined in is a variable, whose text is not known.
		if (
			typeOf(heldValue(left)) === NodeType.Identifier ||
			typeOf(heldValue(right)) === NodeType.Identifier
		) {
			return undefined;
		}
		const before = spelledKey(left);
		const after = spelledKey(right);
		if (before !== undefined && after !== undefined) return before + after;
	}
	return undefined;
};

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
 * @param {MutablyBorrowed<Int32Array>} ownerFunction the enclosing function of each node
 * @returns {boolean} whether some `this` can be the script's global object
 */
const markScriptGlobalThis = (script, ownerFunction) => {
	scriptFacts.scriptGlobalThis = new Uint8Array(script._nodeCount + 1);
	let program = script._nodeCount;
	while (program !== 0 && typeOf(program) !== NodeType.Program) program--;
	if (program === 0) return false;
	let found = false;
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
	 * @param {number} parent a function's parent
	 * @returns {boolean} whether the function is a method, whose `this` is the receiver
	 */
	const isMethod = (parent) =>
		typeOf(parent) === NodeType.MethodDefinition ||
		(typeOf(parent) === NodeType.Property && A.flag(Flag.method, parent));
	/** @type {Mutable<number[]>} */
	const nodes = [program];
	/** @type {Mutable<number[]>} */
	const parents = [0];
	/** @type {Mutable<number[]>} */
	const globals = [1];
	/** @type {Mutable<number[]>} */
	const strictFlags = [bodyHasStrict(program) ? 1 : 0];
	/** @type {Mutable<number[]>} */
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
			if (childGlobal === 1) found = true;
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
				strict === 0 && !isMethod(parent)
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
	return found;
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
	const ownerFunction = scratchInts(tree._nodeCount + 1).fill(0);
	// Every alias, slot and result below comes from a `this` or `globalThis`:
	// where none is, nothing holds the global object.
	let namesGlobal = markScriptGlobalThis(tree, ownerFunction);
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
	/** @type {Map<MinifierVariable, number[]>} */
	const functionsByDefinition = new Map();
	/** @type {Map<string, Set<string>>} */
	const globalSlots = new Map();
	/** @type {Map<number, Set<string>>} */
	const argumentSlots = new Map();
	/** @type {Map<number, Set<string>>} */
	const returnSlots = new Map();
	/** @type {Map<number, number[]>} */
	const returnedFunctions = new Map();
	// The values each function's own statements return, found by its first scan.
	/** @type {Map<number, number[]>} */
	const returnedValues = new Map();
	// By the variable holding them, then by key.
	/** @type {Map<string, Map<string, number[]>>} */
	const methods = new Map();
	/**
	 * @template T
	 * @param {Map<T, number[]>} held by what holds them, functions
	 * @param {T} holder the one that takes another
	 * @param {number} fn the function
	 * @returns {boolean} whether it was new
	 */
	const addFunction = (held, holder, fn) => {
		const functions = held.get(holder);
		if (functions === undefined) {
			held.set(holder, [fn]);
			return true;
		}
		if (functions.includes(fn)) return false;
		functions.push(fn);
		return true;
	};
	/**
	 * @param {number} node an expression
	 * @param {number} depth how many wrappers this walk has already opened
	 * @returns {boolean} whether the value may be the script's global object
	 */
	const mayHoldGlobal = (node, depth) => {
		if (!namesGlobal || node === 0 || depth > 12) return false;
		if (isGlobalObject(node)) return true;
		node = heldValue(node);
		const type = typeOf(node);
		if (type === NodeType.Identifier) {
			if (aliases.has(A.name(node))) return true;
			const definition = mangledNames === null ? null : mangledNames[node];
			return isMinifierVariable(definition) && globalParams.has(definition);
		}
		if (type === NodeType.ChainExpression) {
			return mayHoldGlobal(childOf(Field.expression, node), depth + 1);
		}
		if (type === NodeType.AssignmentExpression) {
			return mayHoldGlobal(childOf(Field.right, node), depth + 1);
		}
		if (type === NodeType.AwaitExpression) {
			return mayHoldGlobal(childOf(Field.argument, node), depth + 1);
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
			const object = childOf(Field.object, node);
			const key = memberKey(node);
			// A script's `var` set to the global object is a property of it too.
			return (
				holdsSlot(slotsOf(object, depth + 1), key) ||
				(key !== undefined &&
					(key === "globalThis" || aliases.has(key)) &&
					mayHoldGlobal(object, depth + 1))
			);
		}
		if (type === NodeType.CallExpression || type === NodeType.NewExpression) {
			const callee = heldValue(childOf(Field.callee, node));
			if (typeOf(callee) === NodeType.CallExpression) {
				for (const outer of functionsOf(childOf(Field.callee, callee))) {
					const inner = returnedFunctions.get(outer);
					if (
						inner !== undefined &&
						inner.some((fn) => globalReturns.has(fn))
					) {
						return true;
					}
				}
			}
			return functionsCalled(callee).some((fn) => globalReturns.has(fn));
		}
		return false;
	};
	/**
	 * @param {number} node an expression
	 * @param {number} depth how many wrappers this walk has already opened
	 * @returns {Set<string> | undefined} the keys of it that may hold the global object, undefined for none known
	 */
	const slotsOf = (node, depth) => {
		node = heldValue(node);
		switch (typeOf(node)) {
			case NodeType.Identifier: {
				if (A.name(node) !== "arguments") return globalSlots.get(A.name(node));
				const definition = mangledNames === null ? null : mangledNames[node];
				return !isMinifierVariable(definition) ||
					definition.kind === DECLARES_FUNARG ||
					definition.undeclared ||
					definition.global
					? argumentSlots.get(ownerFunction[node])
					: undefined;
			}
			case NodeType.CallExpression:
			case NodeType.NewExpression:
				return functionsCalled(childOf(Field.callee, node)).reduce(
					(slots, fn) => unionSlots(slots, returnSlots.get(fn)),
					/** @type {Set<string> | undefined} */ (undefined)
				);
			case NodeType.ArrayExpression:
			case NodeType.ObjectExpression:
				return literalSlots(node, depth);
			default:
				return depth > 12 ? undefined : wrappedSlots(node, depth + 1);
		}
	};
	/**
	 * @param {number} node an expression
	 * @param {number} depth how many wrappers this walk has opened, this one too
	 * @returns {Set<string> | undefined} the keys that may hold the global object of what it gives of others, undefined for none known
	 */
	const wrappedSlots = (node, depth) => {
		switch (typeOf(node)) {
			case NodeType.ConditionalExpression:
				return unionSlots(
					slotsOf(childOf(Field.consequent, node), depth),
					slotsOf(childOf(Field.alternate, node), depth)
				);
			case NodeType.LogicalExpression:
				return unionSlots(
					slotsOf(childOf(Field.left, node), depth),
					slotsOf(childOf(Field.right, node), depth)
				);
			case NodeType.AssignmentExpression:
				return slotsOf(childOf(Field.right, node), depth);
			case NodeType.AwaitExpression:
				return slotsOf(childOf(Field.argument, node), depth);
			case NodeType.ChainExpression:
				return slotsOf(childOf(Field.expression, node), depth);
			default:
				return undefined;
		}
	};
	/**
	 * @param {Set<string> | undefined} first keys that may hold the global object
	 * @param {Set<string> | undefined} second more of them
	 * @returns {Set<string> | undefined} the keys of both
	 */
	const unionSlots = (first, second) =>
		first === undefined
			? second
			: second === undefined
				? first
				: new Set([...first, ...second]);
	/**
	 * @param {Set<string> | undefined} slots the keys that may hold the global object
	 * @param {string | undefined} key the key read, undefined where not known
	 * @returns {boolean} whether it may read one of them
	 */
	const holdsSlot = (slots, key) =>
		slots !== undefined &&
		(key === undefined
			? slots.size !== 0
			: slots.has(key) || slots.has(UNKNOWN_KEY));
	/**
	 * @param {number} node an object or array literal
	 * @param {number} depth how many wrappers this walk has already opened
	 * @returns {Set<string>} its keys that may hold the global object
	 */
	const literalSlots = (node, depth) => {
		/** @type {Set<string>} */
		const slots = new Set();
		const array = typeOf(node) === NodeType.ArrayExpression;
		const field = array ? Field.elements : Field.properties;
		// An item after a spread has an index not known.
		let spread = false;
		for (let i = 0; i < A.fieldCount(field, node); i++) {
			const item = itemOf(i, field, node);
			if (typeOf(item) === NodeType.SpreadElement) spread = true;
			if (item === 0 || (!array && typeOf(item) !== NodeType.Property)) {
				continue;
			}
			const value = array ? item : childOf(Field.value, item);
			if (
				!mayHoldGlobal(value, depth) &&
				(array ||
					A.textOf(Part.kind, item) !== "get" ||
					!globalReturns.has(value))
			) {
				continue;
			}
			const key = array
				? spread
					? undefined
					: String(i)
				: keyText(childOf(Field.key, item), A.flag(Flag.computed, item));
			slots.add(key === undefined ? UNKNOWN_KEY : key);
		}
		return slots;
	};
	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether it may be the global object or hold it in a slot
	 */
	const carriesGlobal = (node) =>
		mayHoldGlobal(node, 0) || holdsSlot(slotsOf(node, 0), undefined);
	/**
	 * @param {number} node a member's property or a property's key
	 * @param {boolean} computed whether brackets hold it
	 * @returns {string | undefined} its text, undefined where a variable or value not known gives it
	 */
	const keyText = (node, computed) => {
		const held = heldValue(node);
		const type = typeOf(held);
		if (type === NodeType.Identifier) {
			return computed ? undefined : A.name(held);
		}
		return type === NodeType.Literal && typeof A.value(held) === "number"
			? String(A.value(held))
			: spelledKey(held);
	};
	/**
	 * @param {number} node a member expression
	 * @returns {string | undefined} the property name it reads, when constant
	 */
	const memberKey = (node) =>
		keyText(childOf(Field.property, node), A.flag(Flag.computed, node));
	/**
	 * @param {number} property an object property
	 * @returns {string | undefined} its name, when constant
	 */
	const propertyKey = (property) =>
		keyText(childOf(Field.key, property), A.flag(Flag.computed, property));
	/**
	 * @param {number} callee a call's callee
	 * @returns {number[]} each function it may name, as a key not known may be any
	 */
	const functionsOf = (callee) => {
		callee = heldValue(callee);
		const type = typeOf(callee);
		if (
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression
		) {
			return [callee];
		}
		if (type === NodeType.MemberExpression) {
			const object = heldValue(childOf(Field.object, callee));
			const held =
				typeOf(object) === NodeType.Identifier
					? methods.get(A.name(object))
					: typeOf(object) === NodeType.ObjectExpression
						? literalMethods(object)
						: undefined;
			if (held === undefined) return [];
			const key = memberKey(callee);
			if (key === undefined) {
				/** @type {number[]} */
				const functions = [];
				for (const named of held.values()) functions.push(...named);
				return functions;
			}
			return [...(held.get(key) || []), ...(held.get(UNKNOWN_KEY) || [])];
		}
		const definition =
			type !== NodeType.Identifier || mangledNames === null
				? null
				: mangledNames[callee];
		return (
			(isMinifierVariable(definition) &&
				functionsByDefinition.get(definition)) ||
			[]
		);
	};
	/**
	 * @param {number} callee a call's callee
	 * @returns {number[]} each function it may run, itself or through its `call` or `apply`
	 */
	const functionsCalled = (callee) => {
		callee = heldValue(callee);
		const functions = functionsOf(callee);
		if (typeOf(callee) !== NodeType.MemberExpression) return functions;
		const method = memberKey(callee);
		return method === undefined || method === "call" || method === "apply"
			? [...functions, ...functionsOf(childOf(Field.object, callee))]
			: functions;
	};
	/**
	 * @param {number} object an object literal
	 * @returns {Map<string, number[]>} the functions it holds, by key
	 */
	const literalMethods = (object) => {
		/** @type {Map<string, number[]>} */
		const held = new Map();
		for (let i = 0; i < A.fieldCount(Field.properties, object); i++) {
			const property = A.field(i, Field.properties, object);
			if (typeOf(property) !== NodeType.Property) continue;
			const value = heldValue(childOf(Field.value, property));
			if (
				typeOf(value) === NodeType.FunctionExpression ||
				typeOf(value) === NodeType.ArrowFunctionExpression
			) {
				const key = propertyKey(property);
				addFunction(held, key === undefined ? UNKNOWN_KEY : key, value);
			}
		}
		return held;
	};
	/**
	 * @param {string} name a variable holding an object
	 * @param {string | undefined} key the key of a method of it, undefined where not known
	 * @param {number} fn the method
	 * @returns {boolean} whether it was new
	 */
	const noteMethod = (name, key, fn) => {
		let held = methods.get(name);
		if (held === undefined) {
			held = new Map();
			methods.set(name, held);
		}
		return addFunction(held, key === undefined ? UNKNOWN_KEY : key, fn);
	};
	/**
	 * @param {number} fn a function
	 * @param {number} index a parameter index
	 * @returns {void}
	 */
	const noteGlobalParam = (fn, index) => {
		const count = A.fieldCount(Field.params, fn);
		if (count === 0) return;
		const param = itemOf(Math.min(index, count - 1), Field.params, fn);
		if (index >= count && typeOf(param) !== NodeType.RestElement) return;
		const id =
			typeOf(param) === NodeType.AssignmentPattern
				? childOf(Field.left, param)
				: param;
		if (typeOf(id) !== NodeType.Identifier) {
			scriptFacts.scriptReadsGlobals = true;
			return;
		}
		if (mangledNames === null) return;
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
	 * @template T
	 * @param {Map<T, Set<string>>} held by variable or function, the slots it holds
	 * @param {T} holder the one that takes more
	 * @param {Set<string> | undefined} slots keys that may hold the global object
	 * @returns {boolean} whether a slot was new
	 */
	const copySlots = (held, holder, slots) => {
		if (slots === undefined || slots.size === 0) return false;
		let into = held.get(holder);
		if (into === undefined) {
			into = new Set();
			held.set(holder, into);
		}
		const { size } = into;
		for (const key of slots) into.add(key);
		return into.size !== size;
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
			for (const returned of functionsOf(held)) {
				if (addFunction(returnedFunctions, fn, returned)) changed = true;
			}
			if (copySlots(returnSlots, fn, slotsOf(held, 0))) changed = true;
		};
		const body = childOf(Field.body, fn);
		if (typeOf(body) !== NodeType.BlockStatement) {
			noteReturn(body);
			return changed;
		}
		let values = returnedValues.get(fn);
		if (values === undefined) {
			values = [];
			returnedValues.set(fn, values);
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
					values.push(childOf(Field.argument, node));
					continue;
				}
				A._tree.pushChildren(node, pending);
			}
		}
		for (let i = 0; i < values.length; i++) noteReturn(values[i]);
		return changed;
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
		for (const [key, functions] of literalMethods(value)) {
			for (const fn of functions) {
				if (noteMethod(name, key, fn)) added = true;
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
		if (typeOf(argument) === NodeType.SpreadElement) return false;
		if (!mayHoldGlobal(argument, 0)) {
			const slots = slotsOf(argument, 0);
			const param =
				!holdsSlot(slots, undefined) || index >= A.fieldCount(Field.params, fn)
					? 0
					: itemOf(index, Field.params, fn);
			return (
				typeOf(param) === NodeType.Identifier &&
				copySlots(globalSlots, A.name(param), slots)
			);
		}
		const before = globalParams.size;
		noteGlobalParam(fn, index);
		return globalParams.size !== before || noteArgumentSlot(fn, index);
	};
	/**
	 * @param {number[]} functions the functions that may take them
	 * @param {number} list a call or array of arguments
	 * @param {number} start the first argument that binds a parameter
	 * @returns {boolean} whether a parameter newly may hold the global
	 */
	const noteArgumentList = (functions, list, start) => {
		const array = typeOf(list) === NodeType.ArrayExpression;
		const field = array ? Field.elements : Field.arguments;
		let changed = false;
		for (let i = start; i < A.fieldCount(field, list); i++) {
			const argument = array ? itemOf(i, field, list) : A.field(i, field, list);
			if (argument === 0) continue;
			for (const fn of functions) {
				if (notePassedGlobal(fn, i - start, argument)) changed = true;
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
		let changed = noteArgumentList(functionsOf(callee), node, 0);
		if (typeOf(callee) === NodeType.MemberExpression) {
			const method = memberKey(callee);
			const functions = functionsOf(childOf(Field.object, callee));
			if (method === "call" || method === "bind") {
				if (noteArgumentList(functions, node, 1)) changed = true;
			} else if (
				method === "apply" &&
				A.fieldCount(Field.arguments, node) >= 2
			) {
				const list = heldValue(A.field(1, Field.arguments, node));
				if (
					typeOf(list) === NodeType.ArrayExpression &&
					noteArgumentList(functions, list, 0)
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
				const functions = functionsOf(childOf(Field.object, bind));
				const bound = Math.max(0, A.fieldCount(Field.arguments, callee) - 1);
				for (let i = 0; i < A.fieldCount(Field.arguments, node); i++) {
					const argument = A.field(i, Field.arguments, node);
					for (const fn of functions) {
						if (notePassedGlobal(fn, bound + i, argument)) changed = true;
					}
				}
				if (noteArgumentList(functions, callee, 1)) changed = true;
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
			const functions = functionsOf(A.field(0, Field.arguments, node));
			const list = heldValue(A.field(2, Field.arguments, node));
			if (
				typeOf(list) === NodeType.ArrayExpression &&
				noteArgumentList(functions, list, 0)
			) {
				changed = true;
			}
		}
		return changed;
	};
	/**
	 * @param {number} callee a call's callee
	 * @returns {boolean} whether what it calls may read any key of an object given to it: a key not known names it, or `Object`, `Reflect` or `JSON` holds it
	 */
	const readsAnyKey = (callee) => {
		for (;;) {
			callee = heldValue(callee);
			switch (typeOf(callee)) {
				case NodeType.MemberExpression:
					if (memberKey(callee) === undefined) return true;
					callee = childOf(Field.object, callee);
					break;
				// What `bind` made.
				case NodeType.CallExpression:
					callee = childOf(Field.callee, callee);
					break;
				case NodeType.ChainExpression:
					callee = childOf(Field.expression, callee);
					break;
				case NodeType.Identifier:
					return KEY_READERS.has(A.name(callee));
				default:
					return false;
			}
		}
	};
	/**
	 * @param {number} node a call or `new`
	 * @returns {boolean} whether it may read any key of the global object, passed to it or in what its method is called on
	 */
	const readsAnyGlobal = (node) => {
		const callee = heldValue(childOf(Field.callee, node));
		if (!readsAnyKey(callee)) return false;
		if (
			typeOf(callee) === NodeType.MemberExpression &&
			holdsSlot(slotsOf(childOf(Field.object, callee), 0), undefined)
		) {
			return true;
		}
		for (let i = 0; i < A.fieldCount(Field.arguments, node); i++) {
			const argument = A.field(i, Field.arguments, node);
			if (
				carriesGlobal(
					typeOf(argument) === NodeType.SpreadElement
						? childOf(Field.argument, argument)
						: argument
				)
			) {
				return true;
			}
		}
		return false;
	};
	/**
	 * @param {number} receiver the object read
	 * @param {number} keyNode the key, a name only when it is a constant
	 * @returns {void}
	 */
	const noteGlobalKey = (receiver, keyNode) => {
		if (!isGlobalReceiver(receiver)) return;
		const key = keyText(keyNode, true);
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
			const key = propertyKey(property);
			if (key !== undefined) scriptThisNames.add(key);
			else scriptFacts.scriptReadsGlobals = true;
		}
	};
	/**
	 * @param {number} pattern an object pattern
	 * @param {Set<string> | undefined} slots the keys that may hold the global object of what it takes apart
	 * @returns {boolean} whether a name it sets newly is an alias
	 */
	const noteSlotPattern = (pattern, slots) => {
		const { size } = aliases;
		for (let i = 0; i < A.fieldCount(Field.properties, pattern); i++) {
			const property = A.field(i, Field.properties, pattern);
			if (typeOf(property) !== NodeType.Property) continue;
			const name = childOf(Field.value, property);
			if (
				typeOf(name) === NodeType.Identifier &&
				holdsSlot(slots, propertyKey(property))
			) {
				aliases.add(A.name(name));
			}
		}
		return aliases.size !== size;
	};
	// The nodes the scans below read, in order: few of a tree's are.
	const scanned = scratchInts(tree._nodeCount);
	let scannedCount = 0;
	for (let node = 1; node <= tree._nodeCount; node++) {
		const type = typeOf(node);
		if (SCANNED_TYPES[type] === 1) {
			scanned[scannedCount++] = node;
		} else if (
			!namesGlobal &&
			type === NodeType.Identifier &&
			A.name(node) === "globalThis"
		) {
			namesGlobal = true;
		}
	}
	/** @type {Set<string>} */
	const evalAliases = new Set();
	/** @type {Set<string>} */
	const functionAliases = new Set();
	if (namesGlobal && mangledNames !== null) {
		for (let i = 0; i < scannedCount; i++) {
			const node = scanned[i];
			const type = typeOf(node);
			if (type === NodeType.FunctionDeclaration) {
				const id = childOf(Field.id, node);
				const definition =
					typeOf(id) === NodeType.Identifier ? mangledNames[id] : null;
				if (isMinifierVariable(definition)) {
					addFunction(functionsByDefinition, definition, node);
				}
			} else if (
				type === NodeType.VariableDeclarator ||
				(type === NodeType.AssignmentExpression &&
					A.textOf(Part.operator, node) === "=")
			) {
				const declares = type === NodeType.VariableDeclarator;
				const id = childOf(declares ? Field.id : Field.left, node);
				const init = heldValue(
					childOf(declares ? Field.init : Field.right, node)
				);
				if (
					typeOf(id) === NodeType.Identifier &&
					(typeOf(init) === NodeType.FunctionExpression ||
						typeOf(init) === NodeType.ArrowFunctionExpression)
				) {
					const definition = mangledNames[id];
					if (isMinifierVariable(definition)) {
						addFunction(functionsByDefinition, definition, init);
					}
				}
			}
		}
	}
	let grew = true;
	while (grew) {
		grew = false;
		for (let i = 0; i < scannedCount; i++) {
			const node = scanned[i];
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
	grew = namesGlobal;
	while (grew) {
		grew = false;
		for (let i = 0; i < scannedCount; i++) {
			const node = scanned[i];
			const type = typeOf(node);
			if (
				type === NodeType.FunctionDeclaration ||
				type === NodeType.FunctionExpression ||
				type === NodeType.ArrowFunctionExpression
			) {
				if (noteFunctionReturns(node)) grew = true;
				for (let j = 0; j < A.fieldCount(Field.params, node); j++) {
					const param = itemOf(j, Field.params, node);
					if (
						typeOf(param) === NodeType.AssignmentPattern &&
						mayHoldGlobal(childOf(Field.right, param), 0)
					) {
						const beforeParams = globalParams.size;
						noteGlobalParam(node, j);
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
					if (copySlots(globalSlots, A.name(id), slotsOf(init, 0))) grew = true;
					if (noteMethods(A.name(id), init)) grew = true;
				} else if (typeOf(id) === NodeType.ObjectPattern) {
					if (noteSlotPattern(id, slotsOf(init, 0))) grew = true;
				} else if (typeOf(id) === NodeType.MemberExpression) {
					const object = heldValue(childOf(Field.object, id));
					const method = heldValue(init);
					if (
						typeOf(object) === NodeType.Identifier &&
						mayHoldGlobal(init, 0) &&
						copySlots(
							globalSlots,
							A.name(object),
							new Set([memberKey(id) || UNKNOWN_KEY])
						)
					) {
						grew = true;
					}
					if (
						typeOf(object) === NodeType.Identifier &&
						(typeOf(method) === NodeType.FunctionExpression ||
							typeOf(method) === NodeType.ArrowFunctionExpression) &&
						noteMethod(A.name(object), memberKey(id), method)
					) {
						grew = true;
					}
				}
			}
		}
	}
	for (let i = 0; i < scannedCount; i++) {
		const node = scanned[i];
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
				const method = memberKey(callee);
				if (
					(method === "eval" || method === "Function") &&
					isGlobalReceiver(childOf(Field.object, callee))
				) {
					noteEvalCall(node);
				}
			}
		}
	}
	// The reads below are all of the global object.
	const readCount = namesGlobal ? scannedCount : 0;
	for (let i = 0; i < readCount; i++) {
		const node = scanned[i];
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
			if (typeOf(callee) !== NodeType.MemberExpression) {
				if (readsAnyGlobal(node)) scriptFacts.scriptReadsGlobals = true;
				continue;
			}
			const owner = heldValue(childOf(Field.object, callee));
			const method = memberKey(callee);
			const count = A.fieldCount(Field.arguments, node);
			const first = count === 0 ? 0 : A.field(0, Field.arguments, node);
			if (method !== undefined && OWN_KEY_METHODS.has(method) && count !== 0) {
				noteGlobalKey(owner, first);
			}
			if (
				method !== undefined &&
				(typeOf(owner) === NodeType.MemberExpression
					? method === "call" &&
						count >= 2 &&
						OWN_KEY_METHODS.has(memberKey(owner) || "")
					: typeOf(owner) === NodeType.Identifier &&
						(A.name(owner) === "Reflect" || A.name(owner) === "Object") &&
						KEYED_METHODS.has(method) &&
						(count === 2 || count === 3) &&
						isGlobalReceiver(first) &&
						!carriesGlobal(A.field(count - 1, Field.arguments, node)))
			) {
				noteGlobalKey(first, A.field(1, Field.arguments, node));
			} else if (readsAnyGlobal(node)) {
				scriptFacts.scriptReadsGlobals = true;
			}
		} else if (type === NodeType.NewExpression) {
			if (readsAnyGlobal(node)) scriptFacts.scriptReadsGlobals = true;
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
		} else if (
			type === NodeType.SpreadElement &&
			isGlobalReceiver(childOf(Field.argument, node))
		) {
			scriptFacts.scriptReadsGlobals = true;
		}
	}
	giveScratch(scanned);
	giveScratch(ownerFunction);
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
