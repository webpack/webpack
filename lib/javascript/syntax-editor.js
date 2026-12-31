/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const memoize = require("../util/memoize");
const { Field, Flag, NodeType, Part } = require("./data");

/** @import { JavascriptSourceType, SyntaxTree, TreeValue } from "./syntax-parser.js" */
/** @import { MinifierScope, MinifierVariable, TreeDefinition, TreeNames } from "./syntax-printer.js" */
/** @import { EditContext, EditableTree } from "../util/SourceProcessor.js" */
/** @typedef {Omit<EditableTree, "language" | "typeName" | "fieldName" | "isList" | "isOptional" | "locate" | "itemsOf" | "write" | "parse" | "check" | "offsetOf">} WalkSteps the walk's steps, which `EditContext` takes over once a visitor edits */

/**
 * What the edits read of the walk they are made in, the walk's place with
 * each node kept by the `EditContext` every language shares.
 * @typedef {object} EditedWalk
 * @property {SyntaxTree} tree the tree walked
 * @property {number} program its program
 * @property {JavascriptSourceType} sourceType what the walked source is read as
 * @property {EditContext} ctx the edits every language makes alike
 * @property {() => ({ fieldSlots: Int8Array, fields: { name: string, kind: number, slot: number }[], nameSlot: number, valueSlot: number, partSlots: Int8Array } | undefined)[]} types every node type's descriptor, by `NodeType`
 * @property {(tree: SyntaxTree, node: number) => number[]} childrenOf a node's children in source order
 * @property {(text: string, sourceType: JavascriptSourceType) => number} parse parses text into the tree, returning its program
 * @property {(code: number, astral: boolean) => boolean} isIdentifierStart whether a code point starts an identifier
 * @property {(code: number, astral: boolean) => boolean} isIdentifierChar whether a code point continues an identifier
 */

/**
 * What a field takes: the goal its text parses as, whether it may be empty,
 * and the node types it holds.
 * @typedef {object} FieldGoal
 * @property {string} goal the goal, as `FIELD_GOALS` names it
 * @property {boolean} nullable whether it may hold no node, or a list a hole
 * @property {Set<number> | null} accepts the `NodeType`s it holds, null where it takes none
 */

/**
 * @param {Record<string, number>} table a numbered table
 * @returns {string[]} its member names, by number
 */
const namesOf = (table) => {
	/** @type {string[]} */
	const names = [];
	for (const name of Object.keys(table)) names[table[name]] = name;
	return names;
};

// Names of the members of each table, by number, for an error.
const getEditNames = memoize(() => ({
	types: namesOf(NodeType),
	fields: namesOf(Field),
	parts: namesOf(Part),
	flags: new Map(
		Object.keys(Flag).map((name) => [
			/** @type {Record<string, number>} */ (Flag)[name],
			name
		])
	)
}));

/** @type {(FieldGoal | undefined)[][] | undefined} */
let fieldGoals;

/**
 * @returns {(FieldGoal | undefined)[][]} by `NodeType` and `Field`, what the field takes
 */
const getFieldGoals = () => {
	if (fieldGoals !== undefined) return fieldGoals;

	const { FIELD_GOALS, FIELD_TYPE_SETS } = require("./field-goals");

	const sets = FIELD_TYPE_SETS.map(
		(names) =>
			new Set(
				names
					.split(" ")
					.map((name) => /** @type {Record<string, number>} */ (NodeType)[name])
			)
	);
	/** @type {(FieldGoal | undefined)[][]} */
	const byType = [];
	for (const typeName of Object.keys(FIELD_GOALS)) {
		/** @type {(FieldGoal | undefined)[]} */
		const byField = [];
		const spec = FIELD_GOALS[typeName];
		for (const part of spec === "" ? [] : spec.split(" ")) {
			const [fieldName, goal, set] = part.split(":", 3);
			const nullable = goal.endsWith("?");
			byField[/** @type {Record<string, number>} */ (Field)[fieldName]] = {
				goal: nullable ? goal.slice(0, -1) : goal,
				nullable,
				accepts: set === "-1" ? null : sets[Number(set)]
			};
		}
		byType[/** @type {Record<string, number>} */ (NodeType)[typeName]] =
			byField;
	}
	return (fieldGoals = byType);
};

/**
 * @param {SyntaxTree} tree the tree
 * @param {number} node a node
 * @returns {string} its ESTree type, for an error
 */
const typeName = (tree, node) => getEditNames().types[tree.type(node)];

/**
 * @param {string} name a node type's name
 * @returns {string} it after its indefinite article, for an error
 */
const article = (name) => `${/^(?:A|E|I|O|U)/.test(name) ? "an" : "a"} ${name}`;

/**
 * @param {number} type a `NodeType`
 * @returns {Error} the error of an edit of what it holds
 */
const refusedEdit = (type) =>
	new Error(
		`javascript syntax: ${article(getEditNames().types[type])} takes no edit yet`
	);

/**
 * @param {EditedWalk} walk the walk
 * @param {number} type a `NodeType`
 * @returns {NonNullable<ReturnType<EditedWalk["types"]>[number]>} its descriptor, throwing for TypeScript's own nodes, which take no edit yet
 */
const descriptorOf = (walk, type) => {
	const descriptor = walk.types()[type];
	if (descriptor === undefined) throw refusedEdit(type);
	return descriptor;
};

/**
 * Throws for JSX's own nodes, which take an edit only of an expression in them.
 * @param {EditedWalk} walk the walk
 * @param {number} node a node whose name or flag is set
 * @returns {void}
 */
const checkSettable = (walk, node) => {
	const type = walk.tree.type(node);
	if (getFieldGoals()[type] === undefined) throw refusedEdit(type);
};

/**
 * @param {EditedWalk} walk the walk
 * @param {number} node a node
 * @param {number} field a `Field`
 * @returns {boolean} whether the field holds a list
 */
const isList = (walk, node, field) =>
	(descriptorOf(walk, walk.tree.type(node)).fieldSlots[field] & 1) === 1;

/**
 * @param {EditedWalk} walk the walk
 * @param {number} node a node
 * @param {number} field a `Field`
 * @returns {FieldGoal} what the field takes, throwing where the node's type has no such field
 */
const goalOf = (walk, node, field) => {
	const type = walk.tree.type(node);
	const goals = getFieldGoals()[type];
	// JSX's own nodes have descriptors, but only an expression in them has a goal.
	if (goals === undefined) throw refusedEdit(type);
	const goal = goals[field];
	if (goal === undefined) {
		throw new Error(
			`javascript syntax: ${article(typeName(walk.tree, node))} has no field ${
				getEditNames().fields[field] || field
			}`
		);
	}
	return goal;
};

/**
 * @param {SyntaxTree} tree the tree
 * @param {number} node a node
 * @param {number} field a `Field`
 * @returns {number[]} the field's items, `0` for a hole
 */
const itemsOf = (tree, node, field) => {
	/** @type {number[]} */
	const items = [];
	const count = tree.fieldCount(field, node);
	for (let i = 0; i < count; i++) items.push(tree.field(i, field, node));
	return items;
};

/**
 * @param {SyntaxTree} tree the tree
 * @param {number} node a node
 * @param {number} field a `Field` holding one node
 * @returns {number} the node it holds, `0` for none
 */
const one = (tree, node, field) => tree.field(0, field, node);

/**
 * @param {EditedWalk} walk the walk
 * @param {number} node a node
 * @param {string} flagName a flag's ESTree name
 * @returns {boolean} whether the node's type has the flag, false for TypeScript's own nodes
 */
const hasFlag = (walk, node, flagName) => {
	const descriptor = walk.types()[walk.tree.type(node)];
	return (
		descriptor !== undefined &&
		descriptor.fields.some(
			(field) => field.name === flagName && field.kind === FLAG_KIND
		)
	);
};

// A descriptor field's kind for a flag, as the parser numbers field kinds.
const FLAG_KIND = 3;

/**
 * The function whose body holds a node, read off its flags, so a fragment
 * parses where `await`, `yield` and `super` read as they do there.
 * @param {EditedWalk} walk the walk
 * @param {number} node a node
 * @returns {number} the nearest function holding it or being it, `0` at the top level
 */
const enclosingFunction = (walk, node) => {
	for (let n = node; n !== 0; n = walk.ctx.holderOf(n)) {
		if (hasFlag(walk, n, "generator")) return n;
	}
	return 0;
};

/**
 * Whether the program's code is strict where it is not a module: its
 * directive prologue says `"use strict"`.
 * @param {EditedWalk} walk the walk
 * @returns {boolean} whether it is
 */
const isStrictScript = (walk) => {
	const tree = walk.tree;
	const count = tree.fieldCount(Field.body, walk.program);
	for (let i = 0; i < count; i++) {
		const directive = tree.textOf(
			Part.directive,
			tree.field(i, Field.body, walk.program)
		);
		if (directive === null) return false;
		if (directive === "use strict") return true;
	}
	return false;
};

/**
 * Whether code at a node is strict: a class holds it, or the directive
 * prologue of a function holding it says `"use strict"`, or the program's.
 * @param {EditedWalk} walk the walk
 * @param {number} node the node
 * @returns {boolean} whether it is
 */
const isStrictAt = (walk, node) => {
	const tree = walk.tree;
	for (let n = node; n !== 0; n = walk.ctx.holderOf(n)) {
		if (tree.type(n) === NodeType.ClassBody) return true;
		if (!hasFlag(walk, n, "generator")) continue;
		const body = one(tree, n, Field.body);
		if (tree.type(body) !== NodeType.BlockStatement) continue;
		for (const statement of itemsOf(tree, body, Field.body)) {
			const directive = tree.textOf(Part.directive, statement);
			if (directive === null) break;
			if (directive === "use strict") return true;
		}
	}
	return isStrictScript(walk);
};

/**
 * @param {SyntaxTree} tree the tree
 * @param {number} node a node
 * @returns {boolean} whether it is an IterationStatement, ECMA-262 §14.7, which `continue` reads
 */
const isLoop = (tree, node) => {
	const type = tree.type(node);
	return (
		type === NodeType.ForStatement ||
		type === NodeType.ForInStatement ||
		type === NodeType.ForOfStatement ||
		type === NodeType.WhileStatement ||
		type === NodeType.DoWhileStatement
	);
};

/**
 * What `break` and `continue` can reach from `node` inside its function:
 * the loops, switches and labels holding it, outermost first, each as what
 * stands in for it around a fragment and how to read the fragment out.
 * @param {EditedWalk} walk the walk
 * @param {number} node a node
 * @param {number} fn the function holding it, `0` for none
 * @returns {{ open: string, close: string, read: (statements: number[]) => number[] }[]} the levels
 */
const jumpTargets = (walk, node, fn) => {
	const tree = walk.tree;
	/** @type {{ open: string, close: string, read: (statements: number[]) => number[] }[]} */
	const levels = [];
	for (let n = node; n !== 0 && n !== fn; n = walk.ctx.holderOf(n)) {
		if (isLoop(tree, n)) {
			levels.push({
				open: "for(;;){",
				close: "}",
				read: (statements) =>
					itemsOf(tree, one(tree, statements[0], Field.body), Field.body)
			});
		} else if (tree.type(n) === NodeType.SwitchStatement) {
			levels.push({
				open: "switch(0){default:",
				close: "}",
				read: (statements) =>
					itemsOf(
						tree,
						tree.field(0, Field.cases, statements[0]),
						Field.consequent
					)
			});
		} else if (tree.type(n) === NodeType.LabeledStatement) {
			const name = tree.name(one(tree, n, Field.label));
			let body = one(tree, n, Field.body);
			while (tree.type(body) === NodeType.LabeledStatement) {
				body = one(tree, body, Field.body);
			}
			// A loop's label goes on the loop standing in for it, so `continue` reaches it.
			levels.push(
				isLoop(tree, body)
					? {
							open: `${name}:`,
							close: "",
							read: (statements) => [one(tree, statements[0], Field.body)]
						}
					: {
							open: `${name}:{`,
							close: "}",
							read: (statements) =>
								itemsOf(tree, one(tree, statements[0], Field.body), Field.body)
						}
			);
		}
	}
	return levels.reverse();
};

/**
 * @param {SyntaxTree} tree the tree
 * @param {number} holder a node
 * @param {number} node a node it holds
 * @returns {boolean} whether `node` is the one statement `holder` holds as a body, an `if`'s branch among them
 */
const isBodyOf = (tree, holder, node) => {
	const type = tree.type(holder);
	if (type === NodeType.IfStatement) {
		return (
			one(tree, holder, Field.consequent) === node ||
			one(tree, holder, Field.alternate) === node
		);
	}
	return (
		(isLoop(tree, holder) ||
			type === NodeType.WithStatement ||
			type === NodeType.LabeledStatement) &&
		one(tree, holder, Field.body) === node
	);
};

/**
 * Makes the innermost of `node`'s levels read text as its one statement, an
 * `if`'s branch, a loop's, a `with`'s or a label's body, unbraced, so only a declaration that stands there parses.
 * @param {SyntaxTree} tree the tree
 * @param {number} node an `if`, a loop, a `with` or a label
 * @param {{ open: string, close: string, read: (statements: number[]) => number[] }[]} levels its jump targets, outermost first
 * @returns {void}
 */
const readAsBody = (tree, node, levels) => {
	const type = tree.type(node);
	const field = type === NodeType.IfStatement ? Field.consequent : Field.body;
	const level = {
		open:
			type === NodeType.IfStatement
				? "if(0)"
				: type === NodeType.WithStatement
					? "with(0)"
					: isLoop(tree, node)
						? "for(;;)"
						: `${tree.name(one(tree, node, Field.label))}:`,
		close: "",
		/**
		 * @param {number[]} statements the probe's statements
		 * @returns {number[]} the body it read, then any statement the text added after it or as an `else`, which the count refuses
		 */
		read: (statements) => {
			/** @type {number[]} */
			const nodes = [one(tree, statements[0], field), ...statements.slice(1)];
			if (type === NodeType.IfStatement) {
				const alternate = one(tree, statements[0], Field.alternate);
				if (alternate !== 0) nodes.push(alternate);
			}
			return nodes;
		}
	};
	// A loop or a label is a jump target already, read braced.
	if (type === NodeType.IfStatement || type === NodeType.WithStatement) {
		levels.push(level);
	} else {
		levels[levels.length - 1] = level;
	}
};

/**
 * Parses text into the tree inside what reads it as the code around `node`
 * reads: the nearest function's kind, the loops and labels a jump reaches,
 * or the program's goal.
 * @param {EditedWalk} walk the walk
 * @param {number} node the node the text will stand under
 * @param {string} text the source, a statement list
 * @param {boolean} moduleOnly whether only a module's top level reads it
 * @param {boolean=} asBody whether the text is `node`'s one statement body
 * @returns {number[]} the statements it parsed to
 */
const parseInContext = (walk, node, text, moduleOnly, asBody = false) => {
	const fn = moduleOnly ? 0 : enclosingFunction(walk, node);
	const levels = moduleOnly ? [] : jumpTargets(walk, node, fn);
	if (asBody) readAsBody(walk.tree, node, levels);
	let inner = text;
	for (let i = levels.length - 1; i >= 0; i--) {
		inner = `${levels[i].open}${inner}${levels[i].close}`;
	}
	// Code is strict from where it stands: a class's static block and field
	// values are strict outside any function.
	const strict =
		!moduleOnly && walk.sourceType !== "module" && isStrictAt(walk, node);
	let statements = parseInFunction(walk, fn, inner, moduleOnly, strict);
	for (const level of levels) statements = level.read(statements);
	return statements;
};

/**
 * Parses statements into the tree inside a function of `fn`'s kind, or at
 * the top level where `fn` is `0`.
 * @param {EditedWalk} walk the walk
 * @param {number} fn the function, `0` for none
 * @param {string} inner the source, a statement list
 * @param {boolean} moduleOnly whether only a module's top level reads it
 * @param {boolean} strict whether the code the statements stand in is strict where a script is not
 * @returns {number[]} the statements it parsed to
 */
const parseInFunction = (walk, fn, inner, moduleOnly, strict) => {
	const tree = walk.tree;
	let sourceType = moduleOnly ? "module" : walk.sourceType;
	if (fn === 0) {
		if (!strict) {
			return itemsOf(tree, walk.parse(inner, sourceType), Field.body);
		}
		// The directive that makes the text strict is no statement of its own.
		const program = walk.parse(`"use strict";${inner}`, sourceType);
		return itemsOf(tree, program, Field.body).slice(1);
	}
	const isAsync = tree.flag(Flag.async, fn);
	const isGenerator = tree.flag(Flag.generator, fn);
	const flags = `${isAsync ? "async " : ""}${isGenerator ? "*" : ""}`;
	const body = strict ? `"use strict";${inner}` : inner;
	const holder = walk.ctx.holderOf(fn);
	const holderType = holder === 0 ? 0 : tree.type(holder);
	const kind = holder === 0 ? null : tree.textOf(Part.kind, holder);
	if (sourceType === "commonjs" || sourceType === "event-handler") {
		sourceType = "script";
	}
	/**
	 * @param {number} fnNode a function the probe parsed
	 * @returns {number[]} its body's statements
	 */
	const bodyOf = (fnNode) =>
		itemsOf(tree, one(tree, fnNode, Field.body), Field.body).slice(
			strict ? 1 : 0
		);
	if (holderType === NodeType.MethodDefinition) {
		// A class method reads `super`, and a derived constructor `super()`.
		const name = kind === "constructor" ? "constructor" : `${flags}f`;
		const program = walk.parse(
			`(class extends Object{${name}(){${body}}});`,
			sourceType
		);
		const classBody = one(tree, firstExpression(tree, program), Field.body);
		return bodyOf(one(tree, tree.field(0, Field.body, classBody), Field.value));
	}
	if (
		holderType === NodeType.Property &&
		(kind !== "init" || tree.flag(Flag.method, holder))
	) {
		const program = walk.parse(`({${flags}f(){${body}}});`, sourceType);
		const object = firstExpression(tree, program);
		return bodyOf(
			one(tree, tree.field(0, Field.properties, object), Field.value)
		);
	}
	const program = walk.parse(
		`${isAsync ? "async " : ""}function${isGenerator ? "*" : ""} f(){${body}}`,
		sourceType
	);
	return bodyOf(tree.field(0, Field.body, program));
};

/**
 * @param {SyntaxTree} tree the tree
 * @param {number} program a probe's program
 * @returns {number} its first statement's expression
 */
const firstExpression = (tree, program) =>
	one(tree, tree.field(0, Field.body, program), Field.expression);

/**
 * Whether a pattern under `node` binds names, as a declaration's or a
 * parameter's does, rather than assigning to targets.
 * @param {EditedWalk} walk the walk
 * @param {number} node the node a pattern stands under
 * @returns {boolean} whether it binds
 */
const isBinding = (walk, node) => {
	const tree = walk.tree;
	for (let n = node; n !== 0; n = walk.ctx.holderOf(n)) {
		const type = tree.type(n);
		if (
			type === NodeType.AssignmentExpression ||
			type === NodeType.ForInStatement ||
			type === NodeType.ForOfStatement
		) {
			return false;
		}
		if (
			type !== NodeType.ArrayPattern &&
			type !== NodeType.ObjectPattern &&
			type !== NodeType.AssignmentPattern &&
			type !== NodeType.RestElement &&
			type !== NodeType.Property
		) {
			return true;
		}
	}
	return true;
};

/**
 * Parses text for a field: the field's goal names the source it is read in
 * and where the nodes it means stand there.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node the text goes under
 * @param {number} field its `Field`
 * @param {FieldGoal} goal what the field takes
 * @param {string} text the text
 * @returns {number[]} the nodes it parsed to, `0` for a hole
 */
const parseForField = (walk, container, field, goal, text) => {
	const tree = walk.tree;
	/**
	 * @param {string} inner the source the text stands in
	 * @param {boolean=} moduleOnly whether only a module's top level reads it
	 * @returns {number[]} its statements
	 */
	const read = (inner, moduleOnly = false) =>
		parseInContext(walk, container, inner, moduleOnly);
	/**
	 * @param {number[]} statements a fragment's statements
	 * @returns {number} the first one's expression
	 */
	const expressionOf = (statements) =>
		one(tree, statements[0], Field.expression);
	switch (goal.goal) {
		case "statement":
			return parseInContext(
				walk,
				container,
				text,
				false,
				!isList(walk, container, field)
			);
		case "declaration":
		case "block":
			return read(text);
		case "exportDefault":
			return [
				one(tree, read(`export default ${text}`, true)[0], Field.declaration)
			];
		case "expression":
		case "argument":
		case "identifier":
		case "moduleName":
		case "string":
		case "template":
			return itemsOf(tree, expressionOf(read(`[${text}];`)), Field.elements);
		case "arrowBody":
			return [one(tree, expressionOf(read(`(()=>${text});`)), Field.body)];
		case "pattern":
			if (field === Field.params) {
				return itemsOf(
					tree,
					expressionOf(read(`(function(${text}){});`)),
					Field.params
				);
			}
			if (isBinding(walk, container)) {
				const params = itemsOf(
					tree,
					expressionOf(read(`(function([${text}]){});`)),
					Field.params
				);
				return itemsOf(tree, params[0], Field.elements);
			}
			return itemsOf(
				tree,
				one(tree, expressionOf(read(`[${text}]=0;`)), Field.left),
				Field.elements
			);
		case "patternProperty":
			if (isBinding(walk, container)) {
				const params = itemsOf(
					tree,
					expressionOf(read(`(function({${text}}){});`)),
					Field.params
				);
				return itemsOf(tree, params[0], Field.properties);
			}
			return itemsOf(
				tree,
				one(tree, expressionOf(read(`({${text}}=0);`)), Field.left),
				Field.properties
			);
		case "property":
			return itemsOf(
				tree,
				expressionOf(read(`({${text}});`)),
				Field.properties
			);
		case "classMember":
			return itemsOf(
				tree,
				one(tree, expressionOf(read(`(class{${text}});`)), Field.body),
				Field.body
			);
		case "switchCase":
			return itemsOf(tree, read(`switch(0){${text}}`)[0], Field.cases);
		case "declarator":
			return itemsOf(tree, read(`var ${text};`)[0], Field.declarations);
		case "forInit":
			return [one(tree, read(`for(${text};;);`)[0], Field.init)];
		case "forLeft":
			return [one(tree, read(`for(${text} of 0);`)[0], Field.left)];
		case "catchClause":
			return [one(tree, read(`try{}${text}`)[0], Field.handler)];
		case "importSpecifier": {
			// Beside named imports a name reads as one, else as the default.
			const named = itemsOf(tree, container, Field.specifiers).some(
				(item) => tree.type(item) === NodeType.ImportSpecifier
			);
			const forms = named
				? [`import{${text}}from"";`, `import ${text} from"";`]
				: [`import ${text} from"";`, `import{${text}}from"";`];
			let statements;
			try {
				statements = read(forms[0], true);
			} catch (error) {
				if (!(error instanceof SyntaxError)) throw error;
				statements = read(forms[1], true);
			}
			return itemsOf(tree, statements[0], Field.specifiers);
		}
		case "importAttribute":
			return itemsOf(
				tree,
				read(`import""with{${text}};`, true)[0],
				Field.attributes
			);
		case "exportSpecifier":
			return itemsOf(
				tree,
				read(`export{${text}}from"";`, true)[0],
				Field.specifiers
			);
		default:
			throw new Error(
				`javascript syntax: ${article(typeName(tree, container))}'s ${
					getEditNames().fields[field]
				} takes no text`
			);
	}
};

/**
 * Parses text for a field, placing the nodes at `offset` in the input.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node the text goes under
 * @param {number} field its `Field`
 * @param {FieldGoal} goal what the field takes
 * @param {string} text the text
 * @param {number} offset where the nodes stand
 * @returns {number[]} the nodes, `0` for a hole
 */
const parseText = (walk, container, field, goal, text, offset) => {
	const tree = walk.tree;
	const first = tree.size + 1;
	let items;
	try {
		items = parseForField(walk, container, field, goal, text);
	} catch (error) {
		if (!(error instanceof SyntaxError)) throw error;
		throw new Error(
			`javascript syntax: ${JSON.stringify(text)} does not read as ${article(
				typeName(tree, container)
			)}'s ${getEditNames().fields[field]}: ${error.message}`,
			{ cause: error }
		);
	}
	tree.place(first, tree.size, offset);
	return items;
};

/**
 * Throws where text or a node does not stand in a field.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node holding the field
 * @param {number} field its `Field`
 * @param {FieldGoal} goal what it takes
 * @param {number[]} items what would stand in it
 * @returns {void}
 */
const checkItems = (walk, container, field, goal, items) => {
	const tree = walk.tree;
	const where = `${article(typeName(tree, container))}'s ${
		getEditNames().fields[field]
	}`;
	for (const item of items) {
		if (item === 0) {
			if (!goal.nullable || !isList(walk, container, field)) {
				throw new Error(`javascript syntax: ${where} holds no hole`);
			}
			continue;
		}
		if (goal.accepts === null || !goal.accepts.has(tree.type(item))) {
			throw new Error(
				`javascript syntax: ${where} holds no ${typeName(tree, item)}`
			);
		}
		if (
			(goal.goal === "string" || goal.goal === "moduleName") &&
			tree.type(item) === NodeType.Literal &&
			typeof tree.value(item) !== "string"
		) {
			throw new Error(`javascript syntax: ${where} holds a string`);
		}
	}
};

/**
 * What keeps declarators from a declaration of a kind: `const` and `using`
 * give each a value outside a `for...in` or `for...of` head, `using` binds names.
 * @param {EditedWalk} walk the walk
 * @param {number} declaration the declaration
 * @param {string} kind its kind
 * @param {number[]} declarators the declarators it would hold
 * @param {number} valueless one of them about to lose its value, `-1` for none
 * @returns {string | null} why they cannot stand, null where they can
 */
const declaratorProblem = (walk, declaration, kind, declarators, valueless) => {
	const tree = walk.tree;
	const holder = walk.ctx.holderOf(declaration);
	const isForLeft =
		holder !== 0 &&
		(tree.type(holder) === NodeType.ForInStatement ||
			tree.type(holder) === NodeType.ForOfStatement) &&
		one(tree, holder, Field.left) === declaration;
	for (const declarator of declarators) {
		if (
			kind !== "var" &&
			kind !== "let" &&
			!isForLeft &&
			(declarator === valueless || one(tree, declarator, Field.init) === 0)
		) {
			return `a ${kind} declaration gives each declarator a value`;
		}
		if (
			isForLeft &&
			kind !== "var" &&
			one(tree, declarator, Field.init) !== 0
		) {
			return "only a var declaration gives a value in a for-in head";
		}
		if (
			kind.endsWith("using") &&
			tree.type(one(tree, declarator, Field.id)) !== NodeType.Identifier
		) {
			return "a using declaration binds names only";
		}
	}
	return null;
};

/**
 * Throws where declarators an edit leaves would not stand in their
 * declaration, as `declaratorProblem` reads them.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node edited
 * @param {number} field the `Field` edited
 * @param {number[]} items what the edit puts there
 * @param {boolean} emptied whether it leaves a single-node field empty
 * @returns {void}
 */
const checkDeclarators = (walk, container, field, items, emptied) => {
	const tree = walk.tree;
	let declaration = container;
	let declarators = items;
	let valueless = -1;
	if (tree.type(container) === NodeType.VariableDeclarator) {
		if (field !== Field.init || !emptied) return;
		declaration = walk.ctx.holderOf(container);
		declarators = [container];
		valueless = container;
	} else if (
		tree.type(container) !== NodeType.VariableDeclaration ||
		field !== Field.declarations
	) {
		return;
	}
	if (declaration === 0) return;
	const problem = declaratorProblem(
		walk,
		declaration,
		/** @type {string} */ (tree.textOf(Part.kind, declaration)),
		declarators,
		valueless
	);
	if (problem !== null) throw new Error(`javascript syntax: ${problem}`);
};

/**
 * Throws where an export with no `from` would export what is no binding:
 * without a module to read it from, each local name is a reference here.
 * @param {EditedWalk} walk the walk
 * @param {number} declaration the export
 * @param {number[]} specifiers its specifiers, or those an edit adds
 * @returns {void}
 */
const checkExportLocals = (walk, declaration, specifiers) => {
	const tree = walk.tree;
	if (one(tree, declaration, Field.source) !== 0) return;
	for (const specifier of specifiers) {
		const local = one(tree, specifier, Field.local);
		let reads = tree.type(local) === NodeType.Identifier;
		if (reads) {
			try {
				parseInContext(walk, declaration, `[${tree.name(local)}];`, false);
			} catch (error) {
				if (!(error instanceof SyntaxError)) throw error;
				reads = false;
			}
		}
		if (!reads) {
			throw new Error(
				`javascript syntax: an export with no source exports a binding, not ${JSON.stringify(
					tree.name(local) || tree.value(local)
				)}`
			);
		}
	}
};

/**
 * Throws where a list would be left with a length its node cannot have:
 * ESTree's types do not say which lists must hold an item, or match another.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node holding the list
 * @param {number} field its `Field`
 * @param {number} length the length it would have
 * @returns {void}
 */
const checkLength = (walk, container, field, length) => {
	const tree = walk.tree;
	const type = tree.type(container);
	if (
		type === NodeType.TemplateLiteral &&
		length !== tree.fieldCount(field, container)
	) {
		throw new Error(
			"javascript syntax: a TemplateLiteral keeps one more quasi than expressions; replace them one by one"
		);
	}
	if (
		length === 0 &&
		(type === NodeType.SequenceExpression ||
			type === NodeType.VariableDeclaration)
	) {
		throw new Error(
			`javascript syntax: ${article(typeName(tree, container))}'s ${
				getEditNames().fields[field]
			} cannot be empty; remove the ${typeName(tree, container)}`
		);
	}
};

/**
 * Where a node put at the end of a field stands in the input: after what
 * the node holds in that field and in the fields before it.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node
 * @param {number} field its `Field`
 * @returns {number} the offset
 */
const endOfField = (walk, container, field) => {
	const tree = walk.tree;
	let offset = tree.start(container);
	for (const { name } of descriptorOf(walk, tree.type(container)).fields) {
		const each = /** @type {Record<string, number>} */ (Field)[name];
		if (each === undefined) continue;
		for (const item of itemsOf(tree, container, each)) {
			if (item !== 0) offset = Math.max(offset, tree.end(item));
		}
		if (each === field) break;
	}
	return offset;
};

/**
 * Checks an import's specifiers against `ImportClause`: a default first, then
 * a namespace or named imports, never both.
 * @param {SyntaxTree} tree the tree
 * @param {number[]} specifiers the specifiers after the edit
 * @returns {void}
 */
const checkImportSpecifiers = (tree, specifiers) => {
	let namespace = false;
	for (let i = 0; i < specifiers.length; i++) {
		const type = tree.type(specifiers[i]);
		if (
			type === NodeType.ImportDefaultSpecifier
				? i !== 0
				: type === NodeType.ImportNamespaceSpecifier
					? i > 1 ||
						(i === 1 &&
							tree.type(specifiers[0]) !== NodeType.ImportDefaultSpecifier)
					: namespace
		) {
			throw new Error(
				"javascript syntax: an ImportDeclaration's specifiers take a default first, then a namespace or named ones, not both"
			);
		}
		if (type === NodeType.ImportNamespaceSpecifier) namespace = true;
	}
};

/**
 * Checks what a single-node field or a list would hold after an edit.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node
 * @param {number} field the `Field`
 * @param {number} count how many nodes the edit leaves in a single-node field, or the list's new length
 * @returns {void}
 */
const checkCount = (walk, container, field, count) => {
	const tree = walk.tree;
	if (isList(walk, container, field)) {
		checkLength(walk, container, field, count);
		return;
	}
	const where = `${article(typeName(tree, container))}'s ${
		getEditNames().fields[field]
	}`;
	if (count > 1) {
		throw new Error(`javascript syntax: ${where} holds one node, not ${count}`);
	}
	if (count === 0 && !goalOf(walk, container, field).nullable) {
		throw new Error(`javascript syntax: ${where} cannot be empty`);
	}
};

/**
 * @param {EditedWalk} walk the walk
 * @param {string} name a name
 * @returns {boolean} whether it is an IdentifierName, ECMA-262 §12.7
 */
const isIdentifierName = (walk, name) => {
	if (name.length === 0) return false;
	let first = true;
	for (const char of name) {
		const code = /** @type {number} */ (char.codePointAt(0));
		if (
			first
				? !walk.isIdentifierStart(code, true)
				: !walk.isIdentifierChar(code, true)
		) {
			return false;
		}
		first = false;
	}
	return true;
};

/**
 * Whether a field holds a name that is no reference or binding, which any
 * IdentifierName may spell: a property's key, a member's property, a
 * module's export name.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node holding the identifier
 * @param {number} field the `Field` it is in
 * @returns {boolean} whether it does
 */
const isPropertyName = (walk, container, field) => {
	const tree = walk.tree;
	if (field === Field.key || field === Field.property) {
		return !tree.flag(Flag.computed, container);
	}
	return (
		field === Field.imported ||
		field === Field.exported ||
		// `export { a as b } from "c"` names `a` in "c", binding nothing here.
		(field === Field.local &&
			tree.type(container) === NodeType.ExportSpecifier &&
			one(tree, walk.ctx.holderOf(container), Field.source) !== 0)
	);
};

/**
 * @param {EditedWalk} walk the walk
 * @param {string} name the name
 * @param {number} node an identifier
 * @returns {void}
 */
const setName = (walk, name, node) => {
	walk.ctx.checkNode(node);
	checkSettable(walk, node);
	const tree = walk.tree;
	if (descriptorOf(walk, tree.type(node)).nameSlot === -1) {
		throw new Error(
			`javascript syntax: ${article(typeName(tree, node))} has no name`
		);
	}
	if (typeof name !== "string" || !isIdentifierName(walk, name)) {
		throw new Error(
			`javascript syntax: ${JSON.stringify(name)} is no identifier name`
		);
	}
	walk.ctx.checkWritable(node);
	const container = walk.ctx.holderOf(node);
	if (tree.type(node) === NodeType.Identifier && container !== 0) {
		const { field } = walk.ctx.locate(node);
		if (tree.type(container) === NodeType.MetaProperty) {
			throw new Error(
				"javascript syntax: a MetaProperty's names are its syntax; replace it instead"
			);
		}
		if (!isPropertyName(walk, container, field)) {
			// A reserved word reads as no name where the name is a reference.
			const goal = goalOf(walk, container, field);
			try {
				parseForField(
					walk,
					container,
					field,
					goal.goal === "identifier" ? { ...goal, goal: "expression" } : goal,
					name
				);
			} catch (error) {
				if (!(error instanceof SyntaxError)) throw error;
				throw new Error(
					`javascript syntax: ${JSON.stringify(name)} cannot name ${article(
						typeName(tree, container)
					)}'s ${getEditNames().fields[field]}: ${error.message}`,
					{ cause: error }
				);
			}
		}
		clearShorthand(walk, container);
	}
	tree.set(node, "name", name);
};

/**
 * A shorthand property names its key and value once: renamed apart, it is
 * written in full.
 * @param {EditedWalk} walk the walk
 * @param {number} container the node holding the renamed identifier
 * @returns {void}
 */
const clearShorthand = (walk, container) => {
	const tree = walk.tree;
	let property = container;
	if (tree.type(property) === NodeType.AssignmentPattern) {
		property = walk.ctx.holderOf(property);
	}
	if (
		property !== 0 &&
		tree.type(property) === NodeType.Property &&
		tree.flag(Flag.shorthand, property)
	) {
		tree.set(property, "shorthand", false);
	}
};

/**
 * @param {TreeValue} value a literal's value
 * @returns {string} how it is written
 */
const rawOf = (value) => {
	if (typeof value === "string") return JSON.stringify(value);
	if (typeof value === "number") {
		if (!Number.isFinite(value) || value < 0 || Object.is(value, -0)) {
			throw new Error(
				`javascript syntax: a Literal holds no ${value}; replace it with an expression`
			);
		}
		return String(value);
	}
	if (typeof value === "bigint") {
		if (value < 0) {
			throw new Error(
				"javascript syntax: a Literal holds no negative bigint; replace it with an expression"
			);
		}
		return `${value}n`;
	}
	if (typeof value === "boolean" || value === null) return String(value);
	if (value instanceof RegExp) return `/${value.source}/${value.flags}`;
	throw new Error(`javascript syntax: a Literal holds no ${typeof value}`);
};

/**
 * Writes a literal's value from how it is written, read by the parser, and
 * keeps the directive it spells in step.
 * @param {EditedWalk} walk the walk
 * @param {number} node a literal
 * @param {string} raw how it is written
 * @returns {void}
 */
const writeLiteral = (walk, node, raw) => {
	const tree = walk.tree;
	/** @type {number[]} */
	let read;
	try {
		const program = walk.parse(`[${raw}];`, "module");
		read = itemsOf(
			tree,
			one(tree, tree.field(0, Field.body, program), Field.expression),
			Field.elements
		);
	} catch (error) {
		if (!(error instanceof SyntaxError)) throw error;
		read = [];
	}
	if (read.length !== 1 || tree.type(read[0]) !== NodeType.Literal) {
		throw new Error(`javascript syntax: ${JSON.stringify(raw)} is no literal`);
	}
	const holder = walk.ctx.holderOf(node);
	if (holder !== 0) {
		// The field holding it decides what it may hold: a module's name is a string.
		const { field } = walk.ctx.locate(node);
		checkItems(walk, holder, field, goalOf(walk, holder, field), [read[0]]);
		const value = tree.value(read[0]);
		if (
			field === Field.key &&
			!tree.flag(Flag.computed, holder) &&
			typeof value !== "string" &&
			typeof value !== "number" &&
			typeof value !== "bigint"
		) {
			throw new Error(
				`javascript syntax: a key that is not computed is a string or a number, not ${raw}`
			);
		}
	}
	if (
		holder !== 0 &&
		tree.textOf(Part.directive, holder) !== null &&
		typeof tree.value(read[0]) !== "string"
	) {
		throw new Error(
			"javascript syntax: a directive's literal holds a string; replace its statement instead"
		);
	}
	tree.set(node, "value", tree.value(read[0]));
	tree.set(node, "raw", raw);
	if (holder !== 0 && tree.textOf(Part.directive, holder) !== null) {
		tree.set(holder, "directive", raw.slice(1, -1));
	}
};

/**
 * @param {string} cooked a template element's text
 * @returns {string} how it is written between backticks
 */
const templateRawOf = (cooked) =>
	cooked.replace(/\\|`|\$\{|\r/g, (match) =>
		match === "\r" ? "\\r" : `\\${match}`
	);

/**
 * @param {EditedWalk} walk the walk
 * @param {TreeValue} value the value
 * @param {number} node a literal or template element
 * @returns {void}
 */
const setValue = (walk, value, node) => {
	walk.ctx.checkNode(node);
	const tree = walk.tree;
	const type = tree.type(node);
	if (type === NodeType.Literal) {
		const raw = rawOf(value);
		walk.ctx.checkWritable(node);
		writeLiteral(walk, node, raw);
		return;
	}
	if (type === NodeType.TemplateElement) {
		let raw;
		/** @type {string | null | undefined} */
		let cooked;
		if (typeof value === "string") {
			raw = templateRawOf(value);
		} else if (
			value !== null &&
			typeof value === "object" &&
			!(value instanceof RegExp) &&
			typeof value.raw === "string"
		) {
			raw = value.raw;
			cooked = value.cooked;
		} else {
			throw new Error(
				"javascript syntax: a TemplateElement's value is its text, or `{ raw, cooked }`"
			);
		}
		walk.ctx.checkWritable(node);
		let element = 0;
		try {
			const program = walk.parse(`\`${raw}\`;`, "module");
			element = tree.field(
				0,
				Field.quasis,
				one(tree, tree.field(0, Field.body, program), Field.expression)
			);
		} catch (error) {
			if (!(error instanceof SyntaxError)) throw error;
		}
		if (element === 0) {
			throw new Error(
				`javascript syntax: ${JSON.stringify(raw)} is no template text`
			);
		}
		const read = /** @type {{ raw: string, cooked: string | null }} */ (
			tree.value(element)
		);
		if (cooked !== undefined && cooked !== read.cooked) {
			throw new Error(
				`javascript syntax: ${JSON.stringify(raw)} cooks to ${JSON.stringify(
					read.cooked
				)}`
			);
		}
		tree.set(node, "value", { raw: read.raw, cooked: read.cooked });
		return;
	}
	throw new Error(
		`javascript syntax: ${article(typeName(tree, node))} has no value`
	);
};

/**
 * @param {EditedWalk} walk the walk
 * @param {number} node a node
 * @returns {boolean} whether a `ChainExpression` holds it through the calls and member reads it opens
 */
const isInChain = (walk, node) => {
	const tree = walk.tree;
	for (let n = node; n !== 0;) {
		const parent = walk.ctx.holderOf(n);
		if (parent === 0) return false;
		const type = tree.type(parent);
		if (type === NodeType.ChainExpression) return true;
		if (
			!(
				type === NodeType.MemberExpression &&
				one(tree, parent, Field.object) === n
			) &&
			!(
				type === NodeType.CallExpression &&
				one(tree, parent, Field.callee) === n
			)
		) {
			return false;
		}
		n = parent;
	}
	return false;
};

/**
 * Whether a function's own code holds a node `matches` picks: the functions
 * nested in it are left out, but for `await` an arrow, which reads it as the
 * function holding it does.
 * @param {EditedWalk} walk the walk
 * @param {number} fn the function
 * @param {boolean} intoArrows whether the arrows nested in it count as its own code
 * @param {(child: number, parent: number) => boolean} matches the test
 * @returns {boolean} whether it does
 */
const holdsOwn = (walk, fn, intoArrows, matches) => {
	const tree = walk.tree;
	/**
	 * @param {number} node a node of the function's own code
	 * @returns {boolean} whether it holds a match
	 */
	const search = (node) => {
		for (const child of walk.childrenOf(tree, node)) {
			if (matches(child, node)) return true;
			const nested =
				hasFlag(walk, child, "generator") &&
				(!intoArrows ||
					tree.type(child) !== NodeType.ArrowFunctionExpression ||
					tree.flag(Flag.async, child));
			if (!nested && search(child)) return true;
		}
		return false;
	};
	return search(fn);
};

/**
 * @param {EditedWalk} walk the walk
 * @param {number} node a node
 * @returns {boolean} whether `await` reads as an operator where the node is
 */
const isAwaitAllowed = (walk, node) => {
	const fn = enclosingFunction(walk, walk.ctx.holderOf(node));
	return fn === 0
		? walk.sourceType === "module"
		: walk.tree.flag(Flag.async, fn);
};

/**
 * @param {EditedWalk} walk the walk
 * @param {number} flag a `Flag`
 * @param {boolean} on whether it is set
 * @param {number} node the node
 * @returns {void}
 */
const setFlag = (walk, flag, on, node) => {
	walk.ctx.checkNode(node);
	const tree = walk.tree;
	const name = getEditNames().flags.get(flag);
	checkSettable(walk, node);
	if (name === undefined || !hasFlag(walk, node, name)) {
		throw new Error(
			`javascript syntax: ${article(typeName(tree, node))} has no flag ${
				name || flag
			}`
		);
	}
	if (tree.flag(flag, node) === on) return;
	walk.ctx.checkWritable(node);
	const type = tree.type(node);
	/**
	 * @param {string} why what keeps the flag as it is
	 * @returns {Error} the error to throw
	 */
	const refusal = (why) =>
		new Error(
			`javascript syntax: ${article(
				typeName(tree, node)
			)}'s ${name} cannot be ${on ? "set" : "cleared"}: ${why}`
		);
	const key = one(
		tree,
		node,
		type === NodeType.MemberExpression ? Field.property : Field.key
	);
	const kind = tree.textOf(Part.kind, node);
	switch (name) {
		case "computed": {
			const keyType = tree.type(key);
			if (on && keyType === NodeType.PrivateIdentifier) {
				throw refusal("a private name is never computed");
			}
			if (on && tree.flag(Flag.shorthand, node)) {
				throw refusal("it is shorthand");
			}
			if (
				!on &&
				keyType !== NodeType.Identifier &&
				!(
					keyType === NodeType.Literal &&
					type !== NodeType.MemberExpression &&
					(typeof tree.value(key) === "string" ||
						typeof tree.value(key) === "number")
				)
			) {
				throw refusal(`its ${typeName(tree, key)} key is no name`);
			}
			break;
		}
		case "optional":
			if (on && !isInChain(walk, node)) {
				throw refusal("no ChainExpression holds it; replace it with one");
			}
			break;
		case "method":
			if (
				on &&
				(tree.type(one(tree, node, Field.value)) !==
					NodeType.FunctionExpression ||
					kind !== "init" ||
					tree.flag(Flag.shorthand, node))
			) {
				throw refusal("its value is no plain function");
			}
			break;
		case "shorthand": {
			if (!on) break;
			let value = one(tree, node, Field.value);
			if (tree.type(value) === NodeType.AssignmentPattern) {
				value = one(tree, value, Field.left);
			}
			if (
				tree.flag(Flag.computed, node) ||
				tree.flag(Flag.method, node) ||
				kind !== "init" ||
				tree.type(key) !== NodeType.Identifier ||
				tree.type(value) !== NodeType.Identifier ||
				tree.name(key) !== tree.name(value)
			) {
				throw refusal("its key and value are not one name");
			}
			break;
		}
		case "delegate":
			if (on && one(tree, node, Field.argument) === 0) {
				throw refusal("it yields nothing");
			}
			break;
		case "prefix":
			if (type === NodeType.UnaryExpression) {
				throw refusal("a unary operator is always a prefix");
			}
			break;
		case "expression":
		case "tail":
			throw refusal("it follows from where the node stands");
		case "generator":
		case "async": {
			if (name === "generator" && type === NodeType.ArrowFunctionExpression) {
				throw refusal("an arrow function is never a generator");
			}
			const holder = walk.ctx.holderOf(node);
			const holderKind = holder === 0 ? null : tree.textOf(Part.kind, holder);
			if (
				on &&
				(holderKind === "get" ||
					holderKind === "set" ||
					holderKind === "constructor")
			) {
				throw refusal(`a ${holderKind} is a plain function`);
			}
			// Its own code reads `await` or `yield` as the flag says: an operator
			// with it, a name without it.
			const word = name === "async" ? "await" : "yield";
			if (
				holdsOwn(walk, node, name === "async", (child, parent) => {
					const childType = tree.type(child);
					if (on) {
						return (
							childType === NodeType.Identifier &&
							tree.name(child) === word &&
							!isPropertyName(walk, parent, walk.ctx.locate(child).field)
						);
					}
					return name === "async"
						? childType === NodeType.AwaitExpression ||
								(childType === NodeType.ForOfStatement &&
									tree.flag(Flag.await, child))
						: childType === NodeType.YieldExpression;
				})
			) {
				throw refusal(
					on
						? `its code names something ${word}`
						: `its code holds ${name === "async" ? "await" : "yield"}`
				);
			}
			break;
		}
		case "static":
			if (on && kind === "constructor") {
				throw refusal("a constructor is never static");
			}
			break;
		case "await":
			if (on && !isAwaitAllowed(walk, node)) {
				throw refusal("no async function or module holds it");
			}
			break;
	}
	tree.set(node, name, on);
};

/**
 * Reads text as an operator or keyword of a node's type: the probe, its
 * `PART` slot filled, must parse to that type with that text.
 * @param {EditedWalk} walk the walk
 * @param {number} node the node
 * @param {number} part the `Part`
 * @param {string} probe the source to read
 * @param {string} text the text the part must read as
 * @param {(statement: number) => number} pick the node of the statement read to compare
 * @param {boolean=} asBody whether the probe stands as the holder's one statement body, as the node does
 * @returns {boolean} whether it does
 */
const readsAs = (walk, node, part, probe, text, pick, asBody = false) => {
	const tree = walk.tree;
	try {
		const statements = parseInContext(
			walk,
			walk.ctx.holderOf(node),
			probe,
			false,
			asBody
		);
		const read = pick(statements[0]);
		return (
			read !== 0 &&
			tree.type(read) === tree.type(node) &&
			tree.textOf(part, read) === text
		);
	} catch (error) {
		if (!(error instanceof SyntaxError)) throw error;
		return false;
	}
};

/**
 * @param {EditedWalk} walk the walk
 * @param {number} part a `Part`
 * @param {string} text its text
 * @param {number} node the node
 * @returns {void}
 */
const setText = (walk, part, text, node) => {
	walk.ctx.checkNode(node);
	const tree = walk.tree;
	const type = tree.type(node);
	const name = getEditNames().parts[part];
	if (name === undefined || descriptorOf(walk, type).partSlots[part] === -1) {
		throw new Error(
			`javascript syntax: ${article(typeName(tree, node))} has no part ${
				name || part
			}`
		);
	}
	if (typeof text !== "string") {
		throw new Error(`javascript syntax: a ${name} is text`);
	}
	/**
	 * @param {string} why what keeps the part as it is
	 * @returns {Error} the error to throw
	 */
	const refusal = (why) =>
		new Error(
			`javascript syntax: ${article(
				typeName(tree, node)
			)}'s ${name} cannot be ${JSON.stringify(text)}: ${why}`
		);
	walk.ctx.checkWritable(node);
	/**
	 * @param {number} statement a probe's statement
	 * @returns {number} its expression
	 */
	const expression = (statement) => one(tree, statement, Field.expression);
	switch (name) {
		case "raw":
			writeLiteral(walk, node, text);
			return;
		case "directive":
		case "sourceType":
			throw refusal("it follows from the node's other fields");
		case "operator": {
			const prefix =
				type !== NodeType.UpdateExpression || tree.flag(Flag.prefix, node);
			const probe =
				type === NodeType.UnaryExpression
					? `(${text} a);`
					: type === NodeType.UpdateExpression
						? prefix
							? `(${text}a);`
							: `(a${text});`
						: `(a ${text} b);`;
			if (!readsAs(walk, node, part, probe, text, expression)) {
				throw refusal("it is no such operator");
			}
			if (
				type === NodeType.AssignmentExpression &&
				text !== "=" &&
				tree.type(one(tree, node, Field.left)) !== NodeType.Identifier &&
				tree.type(one(tree, node, Field.left)) !== NodeType.MemberExpression
			) {
				throw refusal("a pattern is only assigned with =");
			}
			break;
		}
		case "kind": {
			if (type === NodeType.VariableDeclaration) {
				const holder = walk.ctx.holderOf(node);
				if (
					!readsAs(
						walk,
						node,
						part,
						`${text} a=0;`,
						text,
						(s) => s,
						holder !== 0 && isBodyOf(tree, holder, node)
					)
				) {
					throw refusal("no declaration reads so here");
				}
				const problem = declaratorProblem(
					walk,
					node,
					text,
					itemsOf(tree, node, Field.declarations),
					-1
				);
				if (problem !== null) throw refusal(problem);
				break;
			}
			const value = one(tree, node, Field.value);
			const params =
				value !== 0 && tree.type(value) === NodeType.FunctionExpression
					? itemsOf(tree, value, Field.params)
					: null;
			const isPlain =
				params !== null &&
				!tree.flag(Flag.async, value) &&
				!tree.flag(Flag.generator, value);
			if (text === "get" && (!isPlain || params.length !== 0)) {
				throw refusal("a getter is a plain function of no parameters");
			} else if (
				text === "set" &&
				(!isPlain ||
					params.length !== 1 ||
					tree.type(params[0]) === NodeType.RestElement)
			) {
				throw refusal("a setter is a plain function of one parameter");
			} else if (type === NodeType.Property) {
				if (text !== "init" && text !== "get" && text !== "set") {
					throw refusal("a property is init, get or set");
				}
				if (
					text !== "init" &&
					(tree.flag(Flag.method, node) || tree.flag(Flag.shorthand, node))
				) {
					throw refusal("it is a method or shorthand");
				}
			} else if (text === "constructor") {
				const key = one(tree, node, Field.key);
				if (
					!isPlain ||
					tree.flag(Flag.static, node) ||
					tree.flag(Flag.computed, node) ||
					(tree.name(key) !== "constructor" &&
						tree.value(key) !== "constructor")
				) {
					throw refusal("a constructor is a plain method named constructor");
				}
			} else if (text !== "method" && text !== "get" && text !== "set") {
				throw refusal("a method is method, get, set or constructor");
			}
			break;
		}
		case "phase": {
			if (text !== "" && text !== "defer" && text !== "source") {
				throw refusal("a phase is defer or source");
			}
			if (type === NodeType.ImportDeclaration && text !== "") {
				const specifiers = itemsOf(tree, node, Field.specifiers);
				const wanted =
					text === "defer"
						? NodeType.ImportNamespaceSpecifier
						: NodeType.ImportDefaultSpecifier;
				if (specifiers.length !== 1 || tree.type(specifiers[0]) !== wanted) {
					throw refusal(
						text === "defer"
							? "a deferred import imports a namespace alone"
							: "a source import imports a default alone"
					);
				}
			}
			tree.set(node, name, text === "" ? undefined : text);
			return;
		}
	}
	tree.set(node, name, text);
};

/**
 * The tree and walk as `EditContext` reads them: fields by `FIELD_GOALS`,
 * text parsed where the field stands, and the walk's steps once it edits.
 * @param {EditedWalk} walk the walk the edits are made in
 * @param {WalkSteps} steps the walk's steps
 * @returns {EditableTree} the tree
 */
const editableTreeOf = (walk, steps) => ({
	...steps,
	language: "javascript",
	typeName: (node) => getEditNames().types[walk.tree.type(node)],
	fieldName: (field) => getEditNames().fields[field] || String(field),
	isList: (container, field) => {
		goalOf(walk, container, field);
		return isList(walk, container, field);
	},
	isOptional: (container, field) => goalOf(walk, container, field).nullable,
	locate: (container, node) => {
		const tree = walk.tree;
		const fields = descriptorOf(walk, tree.type(container)).fieldSlots;
		for (let field = 1; field < fields.length; field++) {
			if (fields[field] === -1) continue;
			const count = tree.fieldCount(field, container);
			for (let i = 0; i < count; i++) {
				if (tree.field(i, field, container) === node) {
					return { field, index: (fields[field] & 1) === 1 ? i : -1 };
				}
			}
		}
		return undefined;
	},
	itemsOf: (container, field) => itemsOf(walk.tree, container, field),
	write: (container, field, index, removeCount, items) => {
		const tree = walk.tree;
		if (index === -1) {
			tree.set(
				container,
				getEditNames().fields[field],
				items.length === 0 ? null : items[0]
			);
		} else {
			tree.spliceList(container, field, index, removeCount, items);
		}
	},
	parse: (container, field, text, offset) =>
		parseText(
			walk,
			container,
			field,
			goalOf(walk, container, field),
			text,
			offset
		),
	check: (container, field, added, after, emptied) => {
		const tree = walk.tree;
		const goal = goalOf(walk, container, field);
		checkItems(walk, container, field, goal, added);
		if (goal.goal === "exportSpecifier") {
			checkExportLocals(walk, container, added);
		}
		checkCount(walk, container, field, after.length);
		checkDeclarators(walk, container, field, added, emptied);
		if (
			field === Field.specifiers &&
			tree.type(container) === NodeType.ImportDeclaration
		) {
			checkImportSpecifiers(tree, after);
		}
		if (
			after.length === 0 &&
			field === Field.source &&
			tree.type(container) === NodeType.ExportNamedDeclaration
		) {
			// Without the module it named, its specifiers export bindings here.
			const source = one(tree, container, Field.source);
			tree.set(container, "source", null);
			try {
				checkExportLocals(
					walk,
					container,
					itemsOf(tree, container, Field.specifiers)
				);
			} finally {
				tree.set(container, "source", source);
			}
		}
	},
	offsetOf: (container, field, near, place) => {
		const tree = walk.tree;
		if (place === "end") return endOfField(walk, container, field);
		return place === "after" ? tree.end(near) : tree.start(near);
	}
});

/**
 * @param {EditedWalk} walk the walk
 * @param {number} node an identifier an edit added
 * @returns {boolean} whether it only reads what it names, declaring and writing nothing
 */
const onlyReads = (walk, node) => {
	const { tree } = walk;
	const container = walk.ctx.holderOf(node);
	const { field } = walk.ctx.locate(node);
	switch (tree.type(container)) {
		case NodeType.VariableDeclarator:
			return field === Field.init;
		case NodeType.AssignmentExpression:
		case NodeType.AssignmentPattern:
		case NodeType.ForInStatement:
		case NodeType.ForOfStatement:
			return field === Field.right || field === Field.body;
		case NodeType.ArrowFunctionExpression:
			return field === Field.body;
		case NodeType.ClassDeclaration:
		case NodeType.ClassExpression:
			return field === Field.superClass;
		case NodeType.Property:
			return (
				tree.type(walk.ctx.holderOf(container)) === NodeType.ObjectExpression
			);
		case NodeType.UpdateExpression:
		case NodeType.FunctionDeclaration:
		case NodeType.FunctionExpression:
		case NodeType.CatchClause:
		case NodeType.ArrayPattern:
		case NodeType.RestElement:
		case NodeType.ImportSpecifier:
		case NodeType.ImportDefaultSpecifier:
		case NodeType.ImportNamespaceSpecifier:
			return false;
		default:
			return true;
	}
};

/**
 * Has mangling name nothing in a scope, nor in one inside it, as a definition
 * whose read an edit moved, which may now stand in any of them.
 * @param {MinifierScope} scope the scope declaring what the read names
 * @param {MinifierVariable} definition what it names
 * @returns {void}
 */
const encloseMoved = (scope, definition) => {
	if (!scope.enclosed.includes(definition)) scope.enclosed.push(definition);
	for (const child of scope.childScopes) {
		encloseMoved(/** @type {MinifierScope} */ (child), definition);
	}
};

/**
 * @param {EditedWalk} walk the walk, its visitors done
 * @param {TreeNames} names the names
 * @param {number} node a node an edit moved
 * @returns {boolean} whether it is a name that still reads what it read, in the scope declaring that, and mangling keeps it so
 */
const keepsMovedRead = (walk, names, node) => {
	const { isMinifierVariable } = require("./ScopeAnalyzer");

	const definition = names.definitions[node];
	let holder = walk.ctx.holderOf(node);
	if (
		holder === 0 ||
		!isMinifierVariable(definition) ||
		!onlyReads(walk, node)
	) {
		return false;
	}
	const scope = /** @type {MinifierScope} */ (definition.scope);
	while (holder !== 0 && holder !== scope.node) {
		holder = walk.ctx.holderOf(holder);
	}
	if (holder === 0) return false;
	encloseMoved(scope, definition);
	return true;
};

/**
 * Settles what the names name once visitors edited a tree whose scopes were
 * read before. What an edit names prints as written, counted by nothing.
 * @param {EditedWalk} walk the walk, its visitors done
 * @param {TreeNames} names the names, in which each name an edit reaches gets a null definition
 * @param {number} size how many nodes the tree had before the edits
 * @param {Set<TreeDefinition>} reached what the names an edit took out or changed named
 * @param {number[]} placed the nodes of the tree an edit moved or renamed
 * @param {boolean} counts whether something counts the reads, as a print that only mangles does not
 * @returns {void}
 */
const settleNames = (walk, names, size, reached, placed, counts) => {
	const { isMinifierVariable } = require("./ScopeAnalyzer");

	const { tree } = walk;
	const { definitions } = names;
	/** @type {Set<string>} */
	const spelled = new Set();
	// Those of them an edit declares or writes, or a new name of a binding.
	/** @type {Set<string>} */
	const written = new Set();
	/** @type {number[]} */
	const named = [];
	let any = false;
	const nodes = counts
		? [...placed]
		: placed.filter((node) => !keepsMovedRead(walk, names, node));
	for (let node = size + 1; node <= tree.size; node++) nodes.push(node);
	for (const node of nodes) {
		// Out of the tree, as what a check of an edit parsed is too.
		if (!walk.ctx.holderOf(node)) continue;
		const type = tree.type(node);
		if (type === NodeType.WithStatement) any = true;
		if (
			type !== NodeType.Identifier ||
			isPropertyName(walk, walk.ctx.holderOf(node), walk.ctx.locate(node).field)
		) {
			continue;
		}
		/** @type {string} */
		const name = tree.name(node);
		// What either reads or runs no name tells.
		if (name === "eval" || name === "arguments") any = true;
		spelled.add(name);
		if (!onlyReads(walk, node)) written.add(name);
		named.push(node);
	}
	for (let node = definitions.length; node <= tree.size; node++) {
		definitions.push(null);
	}
	/** @type {Map<string, MinifierVariable>} */
	const globals = new Map();
	let count = -1;
	// Each read of an alias names what the alias is set to, but spells the alias.
	while (count !== spelled.size) {
		count = spelled.size;
		for (let node = 1; node <= size; node++) {
			const definition = definitions[node];
			if (!isMinifierVariable(definition)) continue;
			if (definition.undeclared && !any && !written.has(definition.name)) {
				globals.set(definition.name, definition);
				continue;
			}
			if (any || reached.has(definition) || spelled.has(definition.name)) {
				spelled.add(definition.name);
				spelled.add(tree.name(node));
				reached.add(definition);
				// A name an edit adds may read this one, not the global.
				written.add(definition.name);
			}
		}
	}
	for (let node = 1; node <= size; node++) {
		if (reached.has(definitions[node])) definitions[node] = null;
	}
	for (const node of named) {
		const definition = globals.get(tree.name(node));
		if (
			definition === undefined ||
			definitions[node] === definition ||
			written.has(definition.name)
		) {
			continue;
		}
		definition.referenceCount++;
		definitions[node] = definition;
	}
	if (names.reserved !== null) {
		for (const name of spelled) names.reserved.add(name);
	}
	if (names.aliases !== null) {
		names.aliases = names.aliases.filter(
			(declarator) =>
				definitions[tree.field(0, Field.id, declarator)] !== null &&
				definitions[tree.field(0, Field.init, declarator)] !== null
		);
	}
	const { deadFunctionReads, movedFunctions, selfMovedFunctions } = names;
	if (movedFunctions !== null) {
		/** @type {Set<number>} */
		const stays = new Set();
		names.movedFunctions = movedFunctions.filter((_, i) => {
			const holder = movedFunctions[i & ~1];
			if (definitions[tree.field(0, Field.id, holder)] !== null) return true;
			stays.add(holder);
			if (tree.type(holder) === NodeType.VariableDeclarator) {
				stays.add(tree.field(0, Field.init, holder));
			}
			return false;
		});
		if (selfMovedFunctions !== null) {
			names.selfMovedFunctions = selfMovedFunctions.filter(
				(fn) => !stays.has(fn)
			);
		}
	}
	if (deadFunctionReads !== null) {
		names.deadFunctionReads = deadFunctionReads.filter(
			(read) => definitions[read] !== null
		);
	}
};

module.exports = {
	editableTreeOf,
	isPropertyName,
	setFlag,
	setName,
	setText,
	setValue,
	settleNames
};
