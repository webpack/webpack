/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const syntax = require("../../lib/javascript/syntax");
const { readSource } = require("./externals");
const { withoutOwnership } = require("./markers");
const types = require("./types");

const { Field, Flag, NodeType, Part, parseProgram, takeParsedTree } =
	syntax.parser;

/** @import { CollectedComment as Comment, SyntaxTree } from "../../lib/javascript/syntax-parser.js" */
/** @import { Facts } from "./typecheck.js" */

/**
 * `usize`, a length, offset or index, is never negative; `isize` is one that may
 * be, `-1` for none. Both are compiled as an `i32`, so this alone tells them
 * apart: what may be negative goes to no `usize` until it is tested or cast, and
 * a `usize` is never asked whether it is negative.
 */

/** @typedef {"usize" | "isize"} Size */

/**
 * @typedef {object} Written
 * @property {string} type a JSDoc type, as it is written
 * @property {string} filename the file it is written in
 */

/**
 * @typedef {object} SizedFunction
 * @property {(Written | null)[]} parameters each parameter's type, `null` without one
 * @property {Written | null} returns what it returns
 */

/**
 * @typedef {object} Sizes
 * @property {Map<string, SizedFunction>} functions each top-level function, and method as `Class.method`
 * @property {Map<string, Written>} fields each field of a class, as `Class.field`
 */

/**
 * @typedef {object} Variable
 * @property {Written | null} type what it is declared as, or what it starts as is
 * @property {boolean} isDeclared whether it is declared so, which holds for all it is given
 * @property {SizedFunction | null} called what it is when it is called
 * @property {number} declared where it is declared
 * @property {boolean} isFixed whether nothing gives it another value, a `const`
 */

/**
 * @typedef {object} Exits
 * @property {boolean} isLoop whether it is a loop, a `switch` otherwise
 * @property {Map<string, boolean>[]} breaks what each `break` leaves it with
 * @property {Map<string, boolean>[]} continues what each `continue` starts its next round with
 */

/**
 * @typedef {object} SizeProblem
 * @property {"negative-usize" | "compared-usize"} rule the broken rule
 * @property {number} start where
 * @property {string} message what is wrong
 */

/** @type {Set<number>} */
const FUNCTIONS = new Set([
	NodeType.FunctionDeclaration,
	NodeType.FunctionExpression,
	NodeType.ArrowFunctionExpression
]);

// What JavaScript gives `-1` from when nothing is found.
const SEARCHES = new Set([
	"findIndex",
	"findLastIndex",
	"indexOf",
	"lastIndexOf",
	"search"
]);

// Each comparison read from its other side: `0 <= x` as `x >= 0`.
/** @type {Map<string, string>} */
const MIRRORED = new Map([
	["<", ">"],
	["<=", ">="],
	[">", "<"],
	[">=", "<="],
	["===", "==="],
	["!==", "!=="]
]);

/**
 * @param {Written | null} written a type
 * @returns {Written | null} it, each name followed to what it stands for, without its owner and `undefined` or `null`
 */
const resolved = (written) => {
	for (let depth = 0; written !== null && depth < 20; depth++) {
		/** @type {Written} */
		const { filename } = written;
		const type = withoutOwnership(written.type.replace(/[=]\s*$/, "").trim());
		const parts = types
			.splitTopLevel(type, "|")
			.map((part) => part.trim())
			.filter((part) => part !== "undefined" && part !== "null");
		if (parts.length !== 1) return { type: parts.join(" | "), filename };
		const [part] = parts;
		/** @type {Written | null} */
		let next = null;
		if (/^\([^]*\)$/.test(part) && !part.includes("=>")) {
			next = { type: part.slice(1, -1), filename };
		} else if (part !== type || type !== written.type) {
			next = { type: part, filename };
		} else if (/^[A-Za-z_$][\w$]*$/.test(part)) {
			next =
				types.numberType(part, filename) === null
					? types.aliasOf(part, filename)
					: null;
		}
		if (next === null) return { type: part, filename };
		written = next;
	}
	return written;
};

/**
 * @param {Written | null} written a type
 * @returns {Size | null} the size type it names, perhaps of a value that may be absent
 */
const sizeOf = (written) => {
	const found = resolved(written);
	if (found === null || !/^[A-Za-z_$][\w$]*$/.test(found.type)) return null;
	const type = types.numberType(found.type, found.filename);
	return type === "usize" || type === "isize" ? type : null;
};

/**
 * @param {Written | null} written a type
 * @param {string} name a generic's name
 * @returns {Written[]} its arguments, when it is that generic
 */
const argumentsOf = (written, name) => {
	const found = resolved(written);
	const match = found && /^([\w$]+)<([^]*)>$/.exec(found.type);
	return found && match && match[1] === name
		? types
				.splitTopLevel(match[2], ",")
				.map((type) => ({ type: type.trim(), filename: found.filename }))
		: [];
};

/**
 * @param {Written | null} written an array's type
 * @returns {Written | null} its elements' type
 */
const elementOf = (written) => {
	const found = resolved(written);
	if (found === null) return null;
	const { type, filename } = found;
	if (type.endsWith("[]")) return { type: type.slice(0, -2), filename };
	const [element] = [
		...argumentsOf(found, "Array"),
		...argumentsOf(found, "ReadonlyArray")
	];
	return element || null;
};

/**
 * @param {Written | null} written an object type
 * @param {string} name a field
 * @returns {Written | null} that field's type
 */
const fieldOf = (written, name) => {
	const found = resolved(written);
	if (found === null) return null;
	const { type, filename } = found;
	const isName = /^[A-Za-z_$][\w$]*$/.test(type);
	const declared = isName ? types.lookup(type, filename) : null;
	const record = isName ? types.recordType(type, filename) : type;
	if (record === null || !/^\{[^]*\}$/.test(record)) return null;
	for (const part of types.splitTopLevel(record.slice(1, -1), ",")) {
		const field = /^\s*(?:readonly\s+)?([\w$]+)\??\s*:([^]*)$/.exec(part);
		if (field !== null && field[1] === name) {
			return {
				type: field[2].trim(),
				filename: declared === null ? filename : declared.filename
			};
		}
	}
	return null;
};

/**
 * @param {SyntaxTree} tree a tree
 * @param {number} node a parameter
 * @returns {number} what it binds, without a default or `...`
 */
const boundBy = (tree, node) => {
	if (tree.type(node) === NodeType.AssignmentPattern) {
		return tree.field(0, Field.left, node);
	}
	return tree.type(node) === NodeType.RestElement
		? tree.field(0, Field.argument, node)
		: node;
};

/**
 * @param {SyntaxTree} tree a tree
 * @param {number} node a node
 * @returns {number[]} what it holds, in source order
 */
const childrenOf = (tree, node) => {
	/** @type {number[]} */
	const children = [];
	tree.pushChildren(node, children);
	return children;
};

/**
 * A file's source, parsed, with what its JSDoc says of sizes.
 */
class SizedFile {
	/**
	 * @param {string} code a JavaScript file's source
	 * @param {string} filename its absolute path
	 */
	constructor(code, filename) {
		this.code = code;
		this.filename = filename;
		/** @type {Comment[]} */
		this.comments = [];
		this.root = parseProgram(code, 0, {
			sourceType: "script",
			comments: this.comments
		});
		this.tree = /** @type {SyntaxTree} */ (takeParsedTree());
		/** @type {Sizes} */
		this.sizes = { functions: new Map(), fields: new Map() };
		this.describe(this.root, null);
	}

	/**
	 * @param {number} position where a declaration, or a cast's value, starts
	 * @returns {string} the JSDoc right before it, `""` for none
	 */
	docBefore(position) {
		let low = 0;
		let high = this.comments.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (this.comments[middle].end <= position) low = middle + 1;
			else high = middle;
		}
		if (low === 0) return "";
		const { start, end } = this.comments[low - 1];
		return this.code.startsWith("/**", start) &&
			/^[\s(]*$/.test(this.code.slice(end, position))
			? this.code.slice(start, end)
			: "";
	}

	/**
	 * @param {string | null} type a JSDoc type of this file, `null` for none
	 * @returns {Written | null} it, with where it is written
	 */
	written(type) {
		return type === null ? null : { type, filename: this.filename };
	}

	/**
	 * @param {number} node a value
	 * @returns {Written | null} the type a cast around it gives it, `null` without a cast
	 */
	castOf(node) {
		const end = this.tree.end(node);
		// `(x)` of `/** @type {T} */ (x).y` is cast, its `.y` is not.
		if (!/^\s*\)/.test(this.code.slice(end, end + 20))) return null;
		const doc = this.docBefore(this.tree.start(node));
		return doc === "" ? null : this.written(types.tagType(doc, "type"));
	}

	/**
	 * @param {number} fn a function
	 * @param {string} doc its JSDoc
	 * @returns {SizedFunction} the sizes it takes and gives
	 */
	functionOf(fn, doc) {
		const { tree } = this;
		/** @type {Map<string, Written>} */
		const tagged = new Map();
		for (const match of doc.matchAll(/@param\s*(?=\{)/g)) {
			const rest = doc.slice(match.index);
			const type = this.written(types.tagType(rest, "param"));
			const name = /^\s*\[?([A-Za-z_$][\w$]*)/.exec(
				rest.slice(types.tagEnd(rest, "param"))
			);
			if (type !== null && name !== null) tagged.set(name[1], type);
		}
		/** @type {(Written | null)[]} */
		const parameters = [];
		for (let i = 0; i < tree.fieldCount(Field.params, fn); i++) {
			const bound = boundBy(tree, tree.field(i, Field.params, fn));
			parameters.push(
				(tree.type(bound) === NodeType.Identifier &&
					tagged.get(tree.name(bound))) ||
					null
			);
		}
		return {
			parameters,
			returns: this.written(
				types.tagType(doc, "returns") || types.tagType(doc, "return")
			)
		};
	}

	/**
	 * Reads what the JSDoc of each function and field under a node says.
	 * @param {number} node a node
	 * @param {string | null} className the class around it
	 */
	describe(node, className) {
		const { tree, sizes } = this;
		const type = tree.type(node);
		let inside = className;
		if (type === NodeType.ClassDeclaration) {
			inside = tree.name(tree.field(0, Field.id, node));
		} else if (type === NodeType.FunctionDeclaration) {
			const name = tree.name(tree.field(0, Field.id, node));
			if (!sizes.functions.has(name)) {
				sizes.functions.set(
					name,
					this.functionOf(node, this.docBefore(tree.start(node)))
				);
			}
		} else if (type === NodeType.VariableDeclaration) {
			for (let i = 0; i < tree.fieldCount(Field.declarations, node); i++) {
				const declarator = tree.field(i, Field.declarations, node);
				const id = tree.field(0, Field.id, declarator);
				const init = tree.field(0, Field.init, declarator);
				if (
					init !== 0 &&
					FUNCTIONS.has(tree.type(init)) &&
					tree.type(id) === NodeType.Identifier &&
					!sizes.functions.has(tree.name(id))
				) {
					sizes.functions.set(
						tree.name(id),
						this.functionOf(init, this.docBefore(tree.start(node)))
					);
				}
			}
		} else if (type === NodeType.MethodDefinition && className !== null) {
			const key = tree.field(0, Field.key, node);
			if (tree.type(key) === NodeType.Identifier) {
				const method = this.functionOf(
					tree.field(0, Field.value, node),
					this.docBefore(tree.start(node))
				);
				// A getter is read, and a setter written, as a field is.
				const kind = tree.textOf(Part.kind, node);
				const name = `${className}.${tree.name(key)}`;
				if (kind === "get" || kind === "set") {
					const held = kind === "get" ? method.returns : method.parameters[0];
					if (held) sizes.fields.set(name, held);
				} else {
					sizes.functions.set(name, method);
				}
			}
		} else if (
			type === NodeType.AssignmentExpression &&
			className !== null &&
			tree.textOf(Part.operator, node) === "="
		) {
			const left = tree.field(0, Field.left, node);
			if (
				tree.type(left) === NodeType.MemberExpression &&
				tree.type(tree.field(0, Field.object, left)) ===
					NodeType.ThisExpression &&
				!tree.flag(Flag.computed, left)
			) {
				const held = this.written(
					types.tagType(this.docBefore(tree.start(node)), "type")
				);
				if (held !== null) {
					sizes.fields.set(
						`${className}.${tree.name(tree.field(0, Field.property, left))}`,
						held
					);
				}
			}
		}
		for (const child of childrenOf(tree, node)) this.describe(child, inside);
	}
}

// Each file read for its sizes, while its source stays the same.
/** @type {Map<string, { code: string, sizes: Sizes }>} */
const read = new Map();

/**
 * @param {string} filename a file another one requires
 * @returns {Sizes | null} what it declares of sizes, `null` when it cannot be read
 */
const sizesOfFile = (filename) => {
	const code = readSource(filename);
	if (code === null) return null;
	const known = read.get(filename);
	if (known !== undefined && known.code === code) return known.sizes;
	const { sizes } = new SizedFile(code, filename);
	read.set(filename, { code, sizes });
	return sizes;
};

/**
 * @param {string | null | undefined} type a checker type
 * @returns {string} the class of an instance that may be absent
 */
const presentClass = (type) =>
	(type || "").replace(/\s*\|\s*(?:undefined|null)\b/g, "");

/**
 * Follows one file's values, in the order it runs: what may be negative, by the
 * variable or the field path holding it.
 */
class SizeChecker {
	/**
	 * @param {string} code a JavaScript file's source
	 * @param {string} filename its absolute path
	 * @param {Facts} facts what the checker recorded on it
	 */
	constructor(code, filename, facts) {
		this.file = new SizedFile(code, filename);
		this.tree = this.file.tree;
		this.facts = facts;
		/** @type {Map<string, SizeProblem>} */
		this.problems = new Map();
		/** @type {Map<string, Sizes | null>} */
		this.required = new Map();
		/** @type {Map<string, Variable>[]} */
		this.scopes = [new Map()];
		// Whether each place holds a negative number now, where its type alone does not say.
		/** @type {Map<string, boolean>} */
		this.negative = new Map();
		// Variables that ever do, for the functions that read one later.
		/** @type {Set<string>} */
		this.everNegative = new Set();
		/** @type {Written | null} */
		this.returns = null;
		/** @type {string | null} */
		this.className = null;
		/** @type {Exits[]} */
		this.exits = [];
		// What was found of each node while a chain is asked about, and how deep into it.
		/** @type {Map<number, string>} */
		this.classesFound = new Map();
		/** @type {Map<number, Written | null>} */
		this.typesFound = new Map();
		this.asking = 0;
	}

	/**
	 * @returns {SizeProblem[]} each place that breaks a rule, in source order
	 */
	check() {
		// Once more, as a function may run after what is written below it.
		for (let pass = 0; pass < 2; pass++) {
			this.scopes = [new Map()];
			this.negative = new Map();
			this.problems.clear();
			this.block(this.file.root);
		}
		return [...this.problems.values()].sort((a, b) => a.start - b.start);
	}

	/**
	 * @param {SizeProblem["rule"]} rule the broken rule
	 * @param {number} node where
	 * @param {string} message what is wrong
	 */
	report(rule, node, message) {
		const start = this.tree.start(node);
		this.problems.set(`${rule}:${start}`, { rule, start, message });
	}

	/**
	 * @param {string} name a name
	 * @returns {Variable | null} the variable it names here
	 */
	lookup(name) {
		for (let i = this.scopes.length - 1; i >= 0; i--) {
			const variable = this.scopes[i].get(name);
			if (variable !== undefined) return variable;
		}
		return null;
	}

	/**
	 * @param {number} node a name or a field read, `this.a.b`
	 * @returns {string | null} what its value is followed by, `null` for anything else
	 */
	placeOf(node) {
		const { tree } = this;
		switch (tree.type(node)) {
			case NodeType.ThisExpression:
				return "this";
			case NodeType.Identifier: {
				const variable = this.lookup(tree.name(node));
				return `${tree.name(node)}@${variable === null ? "" : variable.declared}`;
			}
			case NodeType.MemberExpression: {
				if (tree.flag(Flag.computed, node)) return null;
				const object = this.placeOf(tree.field(0, Field.object, node));
				return object === null
					? null
					: `${object}.${tree.name(tree.field(0, Field.property, node))}`;
			}
			default:
				return null;
		}
	}

	/**
	 * A chain of calls asks the same of each link it goes through more than
	 * once: what a link is found to be stays known until its chain is.
	 * @template T
	 * @param {Map<number, T>} answers what was found of each node of the chain
	 * @param {number} node a node
	 * @param {() => T} find finds it
	 * @returns {T} what is found of the node
	 */
	answer(answers, node, find) {
		const known = answers.get(node);
		if (known !== undefined) return known;
		this.asking++;
		try {
			const found = find();
			answers.set(node, found);
			return found;
		} finally {
			if (--this.asking === 0) {
				this.classesFound.clear();
				this.typesFound.clear();
			}
		}
	}

	/**
	 * @param {number} node an object
	 * @returns {string} the class it is an instance of, `""` when not known
	 */
	classOf(node) {
		return this.answer(this.classesFound, node, () => this.findClass(node));
	}

	/**
	 * @param {number} node an object
	 * @returns {string} what `classOf` gives
	 */
	findClass(node) {
		const { tree, facts } = this;
		const type = tree.type(node);
		if (type === NodeType.ThisExpression) return this.className || "";
		const written = resolved(this.typeOf(node));
		if (written !== null && facts.classes.has(written.type)) {
			return written.type;
		}
		if (type === NodeType.Identifier) {
			return presentClass(
				facts.types.get(`${tree.start(node)}:${tree.end(node)}`) ||
					facts.constants.get(tree.name(node))
			);
		}
		if (type !== NodeType.MemberExpression || tree.flag(Flag.computed, node)) {
			return "";
		}
		const name = tree.name(tree.field(0, Field.property, node));
		for (const owner of this.ownersOf(
			this.classOf(tree.field(0, Field.object, node))
		)) {
			const fields = facts.classes.get(owner);
			if (fields !== undefined && fields.has(name)) {
				return presentClass(fields.get(name));
			}
		}
		return "";
	}

	/**
	 * @param {string} filename a file this one requires from
	 * @returns {Sizes | null} what it declares of sizes, read from the disk once a check
	 */
	sizesIn(filename) {
		let sizes = this.required.get(filename);
		if (sizes === undefined) {
			sizes = sizesOfFile(filename);
			this.required.set(filename, sizes);
		}
		return sizes;
	}

	/**
	 * @param {string} className a class, `""` for none
	 * @returns {string[]} it, and each it extends
	 */
	ownersOf(className) {
		const owners = [];
		for (
			let owner = className;
			owner !== "";
			owner = this.facts.parents.get(owner) || ""
		) {
			owners.push(owner);
		}
		return owners;
	}

	/**
	 * @template T
	 * @param {number} object what a member is read off
	 * @param {string} name the member
	 * @param {(sizes: Sizes) => Map<string, T>} from where such members are
	 * @returns {T | null} what its class, or one it extends, declares of it
	 */
	memberOf(object, name, from) {
		for (const owner of this.ownersOf(this.classOf(object))) {
			const origin = this.facts.origins.get(owner);
			const sizes =
				origin === undefined ? this.file.sizes : this.sizesIn(origin.filename);
			const found =
				sizes === null ? undefined : from(sizes).get(`${owner}.${name}`);
			if (found !== undefined) return found;
		}
		return null;
	}

	/**
	 * @param {number} node a value
	 * @returns {Written | null} its type as it is written, where it is declared
	 */
	typeOf(node) {
		return this.answer(this.typesFound, node, () => this.findType(node));
	}

	/**
	 * @param {number} node a value
	 * @returns {Written | null} what `typeOf` gives
	 */
	findType(node) {
		const { tree } = this;
		const cast = this.file.castOf(node);
		if (cast !== null) return cast;
		switch (tree.type(node)) {
			case NodeType.Identifier: {
				const variable = this.lookup(tree.name(node));
				return variable === null ? null : variable.type;
			}
			case NodeType.ThisExpression:
				return this.file.written(this.className);
			case NodeType.MemberExpression: {
				const object = tree.field(0, Field.object, node);
				const property = tree.field(0, Field.property, node);
				if (tree.flag(Flag.computed, node)) {
					return elementOf(this.typeOf(object));
				}
				const name = tree.name(property);
				return (
					this.memberOf(object, name, (sizes) => sizes.fields) ||
					fieldOf(this.typeOf(object), name)
				);
			}
			case NodeType.CallExpression: {
				const called = this.calledBy(node);
				if (called !== null) return called.returns;
				const callee = tree.field(0, Field.callee, node);
				if (
					tree.type(callee) !== NodeType.MemberExpression ||
					tree.flag(Flag.computed, callee)
				) {
					return null;
				}
				const object = this.typeOf(tree.field(0, Field.object, callee));
				const method = tree.name(tree.field(0, Field.property, callee));
				if (method === "get") return argumentsOf(object, "Map")[1] || null;
				return method === "pop" || method === "shift" || method === "at"
					? elementOf(object)
					: null;
			}
			case NodeType.NewExpression: {
				const callee = tree.field(0, Field.callee, node);
				return tree.type(callee) === NodeType.Identifier
					? this.file.written(tree.name(callee))
					: null;
			}
			case NodeType.ConditionalExpression:
				return (
					this.typeOf(tree.field(0, Field.consequent, node)) ||
					this.typeOf(tree.field(0, Field.alternate, node))
				);
			case NodeType.LogicalExpression:
				return (
					this.typeOf(tree.field(0, Field.left, node)) ||
					this.typeOf(tree.field(0, Field.right, node))
				);
			case NodeType.AssignmentExpression:
				return this.typeOf(tree.field(0, Field.right, node));
			default:
				return null;
		}
	}

	/**
	 * @param {number} node a value
	 * @returns {Size | null} the size type it is declared with, not one it only starts as
	 */
	declaredSize(node) {
		const { tree } = this;
		if (tree.type(node) === NodeType.Identifier) {
			const variable = this.lookup(tree.name(node));
			if (
				variable !== null &&
				!variable.isDeclared &&
				this.file.castOf(node) === null
			) {
				return null;
			}
		}
		return sizeOf(this.typeOf(node));
	}

	/**
	 * @param {number} node a call or a `new`
	 * @returns {SizedFunction | null} the function it calls, when it is known
	 */
	calledBy(node) {
		const { tree, facts } = this;
		const callee = tree.field(0, Field.callee, node);
		if (tree.type(callee) === NodeType.Identifier) {
			const name = tree.name(callee);
			if (tree.type(node) === NodeType.NewExpression) {
				for (const owner of this.ownersOf(name)) {
					const origin = facts.origins.get(owner);
					const sizes =
						origin === undefined
							? this.file.sizes
							: this.sizesIn(origin.filename);
					const made = sizes && sizes.functions.get(`${owner}.constructor`);
					if (made) return made;
				}
				return null;
			}
			const variable = this.lookup(name);
			if (variable !== null) {
				if (variable.called !== null) return variable.called;
				// A parameter or a local is no function another file gives.
				if (this.scopes[0].get(name) !== variable) return null;
			}
			const origin = facts.origins.get(name);
			if (origin === undefined) return null;
			const sizes = this.sizesIn(origin.filename);
			return (sizes && sizes.functions.get(origin.name)) || null;
		}
		if (
			tree.type(callee) !== NodeType.MemberExpression ||
			tree.flag(Flag.computed, callee)
		) {
			return null;
		}
		return this.memberOf(
			tree.field(0, Field.object, callee),
			tree.name(tree.field(0, Field.property, callee)),
			(sizes) => sizes.functions
		);
	}

	/**
	 * @param {number} node a value
	 * @returns {number | null} the number a literal is, `-1` among them
	 */
	numberOf(node) {
		const { tree } = this;
		if (
			tree.type(node) === NodeType.UnaryExpression &&
			tree.textOf(Part.operator, node) === "-"
		) {
			const value = this.numberOf(tree.field(0, Field.argument, node));
			return value === null ? null : -value;
		}
		const value =
			tree.type(node) === NodeType.Literal ? tree.value(node) : null;
		return typeof value === "number" ? value : null;
	}

	/**
	 * @param {number} node a test
	 * @param {boolean} holds whether it is true
	 */
	narrow(node, holds) {
		const { tree } = this;
		const type = tree.type(node);
		if (type === NodeType.UnaryExpression) {
			if (tree.textOf(Part.operator, node) === "!") {
				this.narrow(tree.field(0, Field.argument, node), !holds);
			}
			return;
		}
		const operator = tree.textOf(Part.operator, node);
		if (type === NodeType.LogicalExpression) {
			if (operator === (holds ? "&&" : "||")) {
				this.narrow(tree.field(0, Field.left, node), holds);
				this.narrow(tree.field(0, Field.right, node), holds);
			}
			return;
		}
		if (type !== NodeType.BinaryExpression) return;
		const compared = this.comparisonOf(node) || this.boundOf(node);
		if (compared === null) return;
		const { value, bound, operator: asked } = compared;
		const isSafe = holds
			? (asked === "!==" && bound === -1) ||
				(asked === ">" && bound >= -1) ||
				(asked === ">=" && bound >= 0) ||
				(asked === "===" && bound >= 0)
			: (asked === "===" && bound === -1) ||
				(asked === "<" && bound >= 0) ||
				(asked === "<=" && bound >= -1);
		if (!isSafe) return;
		const place = this.placeOf(
			tree.type(value) === NodeType.AssignmentExpression
				? tree.field(0, Field.left, value)
				: value
		);
		if (place !== null) this.negative.set(place, false);
	}

	/**
	 * @param {number} node a binary expression
	 * @returns {{ value: number, bound: number, operator: string } | null} the value that may be negative it compares with one that is not, `0` or more
	 */
	boundOf(node) {
		const { tree } = this;
		const operator = String(tree.textOf(Part.operator, node));
		const left = tree.field(0, Field.left, node);
		const right = tree.field(0, Field.right, node);
		const isLeft = this.isHeldNegative(left);
		if (!MIRRORED.has(operator) || isLeft === this.isHeldNegative(right)) {
			return null;
		}
		return {
			value: isLeft ? left : right,
			bound: 0,
			operator: isLeft ? operator : String(MIRRORED.get(operator))
		};
	}

	/**
	 * @param {number} node a value
	 * @returns {boolean} whether it is a name or field that may hold a negative number here, or anything else not known
	 */
	isHeldNegative(node) {
		const { tree } = this;
		if (tree.type(node) === NodeType.AssignmentExpression) return true;
		return (
			(tree.type(node) !== NodeType.Identifier &&
				tree.type(node) !== NodeType.MemberExpression) ||
			this.holdsNegative(node)
		);
	}

	/**
	 * @param {number} node a binary expression
	 * @returns {{ value: number, bound: number, operator: string } | null} the value it compares with a literal, as if that stood last
	 */
	comparisonOf(node) {
		const { tree } = this;
		const operator = MIRRORED.has(String(tree.textOf(Part.operator, node)))
			? String(tree.textOf(Part.operator, node))
			: null;
		if (operator === null) return null;
		const left = tree.field(0, Field.left, node);
		const right = tree.field(0, Field.right, node);
		const last = this.numberOf(right);
		if (last !== null) return { value: left, bound: last, operator };
		const first = this.numberOf(left);
		return first === null
			? null
			: {
					value: right,
					bound: first,
					operator: /** @type {string} */ (MIRRORED.get(operator))
				};
	}

	/**
	 * @param {number} node a value
	 * @param {Written | null} type what it is given to
	 * @returns {boolean} whether it may be negative
	 */
	take(node, type) {
		const isNegative = this.value(node, type);
		if (isNegative && sizeOf(type) === "usize") {
			const { code } = this.file;
			const text = code.slice(this.tree.start(node), this.tree.end(node));
			this.report(
				"negative-usize",
				node,
				`\`${text.length > 40 ? `${text.slice(0, 37)}…` : text}\` may be negative, which a \`usize\` never is: test it first, type the target \`isize\`, or cast it to \`usize\``
			);
		}
		return isNegative;
	}

	/**
	 * @param {number} target a name, field or pattern
	 * @param {boolean} isNegative whether what it is given may be negative
	 */
	assign(target, isNegative) {
		const place = this.placeOf(target);
		if (place === null) return;
		// What was known of a field of the object it held is not of the next one's.
		for (const known of this.negative.keys()) {
			if (known.startsWith(`${place}.`)) this.negative.delete(known);
		}
		this.note(place, isNegative, this.declaredSize(target));
	}

	/**
	 * Each branch copies what is known, so what a place's type says already is
	 * left out: that one no `isize` may be in is not negative.
	 * @param {string} place a name or a field just given a value
	 * @param {boolean} isNegative whether that may be negative
	 * @param {Size | null} size the size type it is declared with
	 */
	note(place, isNegative, size) {
		if (isNegative) this.everNegative.add(place);
		if (isNegative && size !== "usize") {
			this.negative.set(place, true);
		} else if (size === "isize" || this.everNegative.has(place)) {
			this.negative.set(place, false);
		} else {
			this.negative.delete(place);
		}
	}

	/**
	 * @param {number[]} nodes values, each read whatever the others are
	 * @returns {boolean} whether the last may be negative
	 */
	eachOf(nodes) {
		let last = false;
		for (const node of nodes) last = this.value(node);
		return last;
	}

	/**
	 * Runs one of two ways, then goes on with what either leaves.
	 * @param {number} test what decides, `0` for nothing known
	 * @param {() => boolean} first what runs when it holds, and whether its value may be negative
	 * @param {() => boolean} second what runs when it does not
	 * @returns {boolean} whether either value may be negative
	 */
	either(test, first, second) {
		const before = new Map(this.negative);
		if (test !== 0) this.narrow(test, true);
		const one = first();
		const after = this.negative;
		this.negative = before;
		if (test !== 0) this.narrow(test, false);
		const other = second();
		this.meet(after);
		return one || other;
	}

	/**
	 * @param {Map<string, boolean>} other what is negative on another path that comes here too
	 */
	meet(other) {
		for (const [place, isNegative] of other) {
			if (isNegative) this.negative.set(place, true);
		}
		// Where only one path knows it is not, its type says again.
		for (const [place, isNegative] of this.negative) {
			if (!isNegative && !other.has(place)) this.negative.delete(place);
		}
	}

	/**
	 * @param {number} node an expression
	 * @param {Written | null=} type what it is given to, for the fields of an object it makes
	 * @returns {boolean} whether its value may be negative, as a whole number that should not be
	 */
	value(node, type = null) {
		const cast = this.file.castOf(node);
		const isNegative = this.read(node, cast || type);
		const size = sizeOf(cast);
		return size === null ? isNegative : size === "isize";
	}

	/**
	 * @param {number} node a name or a field read
	 * @returns {boolean} whether it may hold a negative number here
	 */
	holdsNegative(node) {
		const size = this.declaredSize(node);
		if (size === "usize") return false;
		const place = this.placeOf(node);
		const known = place === null ? undefined : this.negative.get(place);
		return known === undefined ? size === "isize" : known;
	}

	/**
	 * @param {number} node an expression
	 * @param {Written | null} given what it is given to
	 * @returns {boolean} whether its value may be negative, no cast around it read
	 */
	read(node, given) {
		const { tree } = this;
		const type = tree.type(node);
		if (FUNCTIONS.has(type)) {
			this.fn(node, this.file.docBefore(tree.start(node)));
			return false;
		}
		switch (type) {
			case NodeType.Identifier:
				return this.holdsNegative(node);
			case NodeType.MemberExpression: {
				this.value(tree.field(0, Field.object, node));
				if (tree.flag(Flag.computed, node)) {
					this.value(tree.field(0, Field.property, node));
				}
				return this.holdsNegative(node);
			}
			case NodeType.UnaryExpression: {
				const argument = tree.field(0, Field.argument, node);
				this.value(argument);
				const operator = tree.textOf(Part.operator, node);
				return (
					operator === "~" ||
					(operator === "-" && this.numberOf(argument) !== 0)
				);
			}
			case NodeType.ConditionalExpression: {
				const test = tree.field(0, Field.test, node);
				this.value(test);
				return this.either(
					test,
					() => this.value(tree.field(0, Field.consequent, node), given),
					() => this.value(tree.field(0, Field.alternate, node), given)
				);
			}
			case NodeType.LogicalExpression: {
				const left = tree.field(0, Field.left, node);
				const right = tree.field(0, Field.right, node);
				const isNegative = this.value(left, given);
				const operator = tree.textOf(Part.operator, node);
				return operator === "&&"
					? this.either(
							left,
							() => this.value(right, given),
							() => isNegative
						)
					: this.either(
							left,
							() => isNegative,
							() => this.value(right, given)
						);
			}
			case NodeType.BinaryExpression: {
				this.eachOf(childrenOf(tree, node));
				this.compare(node);
				return false;
			}
			case NodeType.SequenceExpression:
				return this.eachOf(childrenOf(tree, node));
			case NodeType.AssignmentExpression: {
				const left = tree.field(0, Field.left, node);
				const right = tree.field(0, Field.right, node);
				if (tree.type(left) === NodeType.MemberExpression) {
					this.value(tree.field(0, Field.object, left));
					if (tree.flag(Flag.computed, left)) {
						this.value(tree.field(0, Field.property, left));
					}
				}
				if (tree.textOf(Part.operator, node) !== "=") {
					this.value(right);
					return false;
				}
				const isVariable = tree.type(left) === NodeType.Identifier;
				const variable = isVariable ? this.lookup(tree.name(left)) : null;
				const isNegative = this.take(
					right,
					variable !== null && !variable.isDeclared ? null : this.typeOf(left)
				);
				this.assign(left, isNegative);
				return isNegative;
			}
			case NodeType.ObjectExpression: {
				for (const part of childrenOf(tree, node)) {
					if (tree.type(part) !== NodeType.Property) {
						this.value(part);
						continue;
					}
					const key = tree.field(0, Field.key, part);
					const isNamed =
						!tree.flag(Flag.computed, part) &&
						tree.type(key) === NodeType.Identifier;
					this.take(
						tree.field(0, Field.value, part),
						isNamed ? fieldOf(given, tree.name(key)) : null
					);
				}
				return false;
			}
			case NodeType.ArrayExpression: {
				const element = elementOf(given);
				for (const part of childrenOf(tree, node)) this.take(part, element);
				return false;
			}
			case NodeType.CallExpression:
			case NodeType.NewExpression: {
				const callee = tree.field(0, Field.callee, node);
				this.value(callee);
				const called = this.calledBy(node);
				const method =
					tree.type(callee) === NodeType.MemberExpression &&
					!tree.flag(Flag.computed, callee)
						? tree.name(tree.field(0, Field.property, callee))
						: "";
				/** @type {(Written | null)[]} */
				let parameters = [];
				if (called !== null) {
					parameters = called.parameters;
				} else if (method === "set" || method === "push") {
					const object = this.typeOf(tree.field(0, Field.object, callee));
					parameters =
						method === "set" ? argumentsOf(object, "Map") : [elementOf(object)];
				}
				for (let i = 0; i < tree.fieldCount(Field.arguments, node); i++) {
					this.take(
						tree.field(i, Field.arguments, node),
						i < parameters.length ? parameters[i] : null
					);
				}
				return SEARCHES.has(method) && called === null
					? true
					: sizeOf(this.typeOf(node)) === "isize";
			}
			default:
				this.eachOf(childrenOf(tree, node));
				return false;
		}
	}

	/**
	 * @param {number} id what a declaration or parameter binds
	 * @param {Written | null} type what it is declared as, or what it starts as is
	 * @param {boolean} isDeclared whether it is declared so
	 * @param {boolean} isNegative whether what it starts as may be negative
	 * @param {boolean} isFixed whether nothing gives it another value
	 * @param {SizedFunction | null=} called what it is when it is called
	 */
	declare(id, type, isDeclared, isNegative, isFixed, called = null) {
		const { tree } = this;
		if (tree.type(id) !== NodeType.Identifier) {
			for (const child of childrenOf(tree, id)) {
				const bound = boundBy(tree, child);
				const part =
					tree.type(bound) === NodeType.Property
						? tree.field(0, Field.value, bound)
						: bound;
				let held = null;
				if (tree.type(id) === NodeType.ArrayPattern) {
					held = elementOf(type);
				} else if (
					tree.type(bound) === NodeType.Property &&
					tree.type(tree.field(0, Field.key, bound)) === NodeType.Identifier
				) {
					held = fieldOf(type, tree.name(tree.field(0, Field.key, bound)));
				}
				this.declare(
					boundBy(tree, part),
					held,
					false,
					sizeOf(held) === "isize",
					isFixed
				);
			}
			return;
		}
		const scope = this.scopes[this.scopes.length - 1];
		const declared = tree.start(id);
		scope.set(tree.name(id), {
			type,
			isDeclared,
			called,
			declared,
			isFixed
		});
		const place = `${tree.name(id)}@${declared}`;
		this.note(place, isNegative, isDeclared ? sizeOf(type) : null);
	}

	/**
	 * @param {number} node a function
	 * @param {string} doc its JSDoc
	 * @param {string | null=} className the class whose method it is
	 */
	fn(node, doc, className = null) {
		const { tree } = this;
		const { negative, returns, exits, className: outer } = this;
		const sized = this.file.functionOf(node, doc);
		if (tree.type(node) !== NodeType.ArrowFunctionExpression) {
			this.className = className;
		}
		this.returns = sized.returns;
		this.exits = [];
		// It runs later: a variable may hold by then whatever it is ever given.
		this.negative = new Map();
		for (const scope of this.scopes) {
			for (const [name, { declared, isFixed }] of scope) {
				const place = `${name}@${declared}`;
				const now = negative.get(place);
				if (isFixed && now !== undefined) this.negative.set(place, now);
				else if (this.everNegative.has(place)) this.negative.set(place, true);
			}
		}
		this.scopes.push(new Map());
		for (const [i, type] of sized.parameters.entries()) {
			const parameter = tree.field(i, Field.params, node);
			const bound = boundBy(tree, parameter);
			let isNegative = sizeOf(type) === "isize";
			if (tree.type(parameter) === NodeType.AssignmentPattern) {
				const mayBe = this.take(tree.field(0, Field.right, parameter), type);
				isNegative = isNegative || mayBe;
			}
			this.declare(bound, type, type !== null, isNegative, false);
		}
		const body = tree.field(0, Field.body, node);
		if (tree.type(body) === NodeType.BlockStatement) this.block(body);
		else this.take(body, sized.returns);
		this.scopes.pop();
		this.negative = negative;
		this.returns = returns;
		this.exits = exits;
		this.className = outer;
	}

	/**
	 * @param {number} node a program, a block or a `case`
	 * @returns {boolean} whether nothing after it runs
	 */
	block(node) {
		const { tree } = this;
		const isProgram = tree.type(node) === NodeType.Program;
		if (!isProgram) this.scopes.push(new Map());
		const children = childrenOf(tree, node);
		// A function declaration is called above where it is written.
		for (const child of children) {
			if (tree.type(child) !== NodeType.FunctionDeclaration) continue;
			this.declare(
				tree.field(0, Field.id, child),
				null,
				false,
				false,
				true,
				this.file.functionOf(child, this.file.docBefore(tree.start(child)))
			);
		}
		let stops = false;
		for (const child of children) stops = this.statement(child) || stops;
		if (!isProgram) this.scopes.pop();
		return stops;
	}

	/**
	 * @param {number} test what decides
	 * @param {number} consequent what runs when it holds
	 * @param {number} alternate what runs when it does not, `0` for nothing
	 * @returns {boolean} whether nothing after both runs
	 */
	branch(test, consequent, alternate) {
		this.value(test);
		const before = new Map(this.negative);
		this.narrow(test, true);
		const first = this.statement(consequent);
		const after = this.negative;
		this.negative = before;
		this.narrow(test, false);
		const second = alternate !== 0 && this.statement(alternate);
		if (second) this.negative = after;
		else if (!first) this.meet(after);
		return first && second;
	}

	/**
	 * @param {number} node a loop
	 */
	loop(node) {
		const { tree } = this;
		const type = tree.type(node);
		const body = tree.field(0, Field.body, node);
		const isEach =
			type === NodeType.ForInStatement || type === NodeType.ForOfStatement;
		const test = isEach ? 0 : tree.field(0, Field.test, node);
		this.scopes.push(new Map());
		if (isEach) {
			this.value(tree.field(0, Field.right, node));
			const left = tree.field(0, Field.left, node);
			if (tree.type(left) === NodeType.VariableDeclaration) {
				this.variables(
					left,
					type === NodeType.ForOfStatement
						? elementOf(this.typeOf(tree.field(0, Field.right, node)))
						: null
				);
			}
		} else if (type === NodeType.ForStatement) {
			const init = tree.field(0, Field.init, node);
			if (init !== 0) this.statement(init);
		}
		/** @type {Exits} */
		const exits = { isLoop: true, breaks: [], continues: [] };
		this.exits.push(exits);
		let isFirst = type === NodeType.DoWhileStatement;
		// What one round leaves may be what the next starts with.
		for (let round = 0; round < 3; round++) {
			const entry = new Map(this.negative);
			if (test !== 0 && !isFirst) {
				this.value(test);
				this.narrow(test, true);
			}
			exits.continues = [];
			const stops = this.statement(body);
			if (stops) this.negative = exits.continues.pop() || entry;
			for (const state of exits.continues) this.meet(state);
			if (type === NodeType.ForStatement) {
				const update = tree.field(0, Field.update, node);
				if (update !== 0) this.value(update);
			}
			if (!isFirst) this.meet(entry);
			isFirst = false;
		}
		if (test !== 0) {
			this.value(test);
			this.narrow(test, false);
		}
		for (const state of exits.breaks) this.meet(state);
		this.exits.pop();
		this.scopes.pop();
	}

	/**
	 * @param {number} node a `switch`
	 */
	choose(node) {
		const { tree } = this;
		this.value(tree.field(0, Field.discriminant, node));
		const before = this.negative;
		/** @type {Exits} */
		const exits = { isLoop: false, breaks: [], continues: [] };
		this.exits.push(exits);
		let stops = true;
		for (let i = 0; i < tree.fieldCount(Field.cases, node); i++) {
			const entry = new Map(before);
			if (!stops) {
				const fallen = this.negative;
				this.negative = entry;
				this.meet(fallen);
			} else {
				this.negative = entry;
			}
			stops = this.block(tree.field(i, Field.cases, node));
		}
		if (stops) this.negative = new Map(before);
		else this.meet(before);
		for (const state of exits.breaks) this.meet(state);
		this.exits.pop();
	}

	/**
	 * @param {number} node a `let` or `const`
	 * @param {Written | null=} each what a `for…of` gives it
	 */
	variables(node, each = null) {
		const { tree, file } = this;
		const doc = file.docBefore(tree.start(node));
		const type = file.written(types.tagType(doc, "type"));
		const isFixed = tree.textOf(Part.kind, node) === "const";
		for (let i = 0; i < tree.fieldCount(Field.declarations, node); i++) {
			const declarator = tree.field(i, Field.declarations, node);
			const id = tree.field(0, Field.id, declarator);
			const init = tree.field(0, Field.init, declarator);
			if (init !== 0 && FUNCTIONS.has(tree.type(init))) {
				this.declare(
					id,
					null,
					false,
					false,
					isFixed,
					file.functionOf(init, doc)
				);
				this.fn(init, doc);
				continue;
			}
			const held = type || (init === 0 ? each : this.typeOf(init));
			const isNegative =
				init === 0 ? sizeOf(held) === "isize" : this.take(init, type);
			this.declare(id, held, type !== null, isNegative, isFixed);
		}
	}

	/**
	 * @param {number} node a class
	 */
	members(node) {
		const { tree, file, className } = this;
		const id = tree.field(0, Field.id, node);
		const name = id === 0 ? null : tree.name(id);
		const body = tree.field(0, Field.body, node);
		for (const member of childrenOf(tree, body)) {
			if (tree.type(member) === NodeType.MethodDefinition) {
				this.fn(
					tree.field(0, Field.value, member),
					file.docBefore(tree.start(member)),
					name
				);
			} else {
				this.className = name;
				this.value(member);
				this.className = className;
			}
		}
	}

	/**
	 * @param {number} node a `break` or `continue`
	 * @param {boolean} isBreak which
	 */
	leave(node, isBreak) {
		const isLabeled = this.tree.field(0, Field.label, node) !== 0;
		for (let i = this.exits.length - 1; i >= 0; i--) {
			const exit = this.exits[i];
			if (!isBreak && !exit.isLoop) continue;
			(isBreak ? exit.breaks : exit.continues).push(new Map(this.negative));
			// A labeled one may leave any loop around it.
			if (!isLabeled) break;
		}
	}

	/**
	 * @param {number} node a statement
	 * @returns {boolean} whether nothing after it runs
	 */
	statement(node) {
		const { tree } = this;
		switch (tree.type(node)) {
			case NodeType.BlockStatement:
				return this.block(node);
			case NodeType.VariableDeclaration:
				this.variables(node);
				return false;
			case NodeType.FunctionDeclaration:
				this.fn(node, this.file.docBefore(tree.start(node)));
				return false;
			case NodeType.ClassDeclaration:
				this.members(node);
				return false;
			case NodeType.IfStatement:
				return this.branch(
					tree.field(0, Field.test, node),
					tree.field(0, Field.consequent, node),
					tree.field(0, Field.alternate, node)
				);
			case NodeType.DoWhileStatement:
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement:
			case NodeType.ForStatement:
			case NodeType.WhileStatement:
				this.loop(node);
				return false;
			case NodeType.SwitchStatement:
				this.choose(node);
				return false;
			case NodeType.LabeledStatement:
				return this.statement(tree.field(0, Field.body, node));
			case NodeType.TryStatement: {
				const before = new Map(this.negative);
				const stops = this.statement(tree.field(0, Field.block, node));
				const handler = tree.field(0, Field.handler, node);
				const finalizer = tree.field(0, Field.finalizer, node);
				let handled = true;
				if (handler !== 0) {
					const after = this.negative;
					this.negative = new Map(before);
					this.meet(after);
					handled = this.statement(tree.field(0, Field.body, handler));
					if (handled) this.negative = after;
					else if (!stops) this.meet(after);
				}
				if (finalizer !== 0 && this.statement(finalizer)) return true;
				return stops && handled;
			}
			case NodeType.ReturnStatement: {
				const argument = tree.field(0, Field.argument, node);
				if (argument !== 0) this.take(argument, this.returns);
				return true;
			}
			case NodeType.ThrowStatement:
				this.value(tree.field(0, Field.argument, node));
				return true;
			case NodeType.BreakStatement:
			case NodeType.ContinueStatement:
				this.leave(node, tree.type(node) === NodeType.BreakStatement);
				return true;
			case NodeType.ExpressionStatement: {
				const expression = tree.field(0, Field.expression, node);
				this.value(expression);
				// What gives `never` always throws.
				const given =
					tree.type(expression) === NodeType.CallExpression
						? this.typeOf(expression)
						: null;
				return given !== null && given.type === "never";
			}
			default:
				this.value(node);
				return false;
		}
	}

	/**
	 * @param {number} node a comparison
	 */
	compare(node) {
		const compared = this.comparisonOf(node);
		if (compared === null || this.declaredSize(compared.value) !== "usize") {
			return;
		}
		const { bound, operator } = compared;
		const isDecided =
			bound < 0 || (bound === 0 && (operator === "<" || operator === ">="));
		if (!isDecided) return;
		const { code } = this.file;
		this.report(
			"compared-usize",
			node,
			`\`${code.slice(this.tree.start(node), this.tree.end(node))}\` never changes, as a \`usize\` is never negative: type it \`isize\`, or drop the comparison`
		);
	}
}

/**
 * @param {string} code a JavaScript file's source
 * @param {string} filename its absolute path
 * @param {Facts} facts what the checker recorded on it
 * @returns {SizeProblem[]} each place that takes a `usize` for a number that may be negative
 */
const checkSizes = (code, filename, facts) =>
	new SizeChecker(code, filename, facts).check();

module.exports = { checkSizes };
