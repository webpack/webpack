/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The scopes of a dynamic program: which binding each name means, which ones
 * closures keep, and which reads may come before the binding is initialized.
 */

const syntax = require("../../../lib/javascript/syntax");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */

// The binding of what `export default` gives, when that has no name itself.
const DEFAULT_NAME = "*default*";
// The object with the `var`s a direct `eval` added to a function, once one did.
const EVAL_VARIABLES = "%vars";

/** @type {VariableKind[]} */
const VARIABLE_KINDS = [
	"var",
	"let",
	"const",
	"class",
	"function",
	"param",
	"catch",
	"self",
	"hidden",
	"import"
];

/** @typedef {"var" | "let" | "const" | "class" | "function" | "param" | "catch" | "self" | "hidden" | "import"} VariableKind */
/** @typedef {"function" | "arrow" | "method" | "getter" | "setter" | "constructor" | "derived" | "fields" | "static" | "program" | "eval"} FunctionKind */
/** @typedef {"function" | "body" | "block" | "switch" | "with" | "class" | "heritage" | "program"} ScopeKind */

/**
 * A binding of the program, or one the language keeps: `this`, `new.target`,
 * a class's private names.
 */
class Variable {
	/**
	 * @param {string} name its name
	 * @param {VariableKind} kind how it is declared
	 * @param {Scope} scope the scope it is in
	 * @param {number} ready the offset past which its own scope's code finds it initialized, `-1` for everywhere
	 */
	constructor(name, kind, scope, ready) {
		/** @type {string} */
		this.name = name;
		/** @type {VariableKind} */
		this.kind = kind;
		/** @type {Scope} */
		this.scope = scope;
		/** @type {number} */
		this.ready = ready;
		// The offset past which a closure written finds it initialized once it runs.
		/** @type {number} */
		this.kept = ready;
		// What it is initialized with, `0` when that is not known.
		/** @type {number} */
		this.init = 0;
		// Whether it is always `undefined`, as `%fields` of a class without any.
		/** @type {boolean} */
		this.isEmpty = false;
		// Whether the code of a direct `eval` may name it.
		/** @type {boolean} */
		this.isOpen = false;
		// Whether anything but its declaration may give it a value.
		/** @type {boolean} */
		this.isAssigned = false;
		// Whether a closure keeps it, so that it lives in the heap.
		/** @type {boolean} */
		this.captured = false;
		// Whether it starts as the hole, as some read must check.
		/** @type {boolean} */
		this.checked = false;
		// Its place in its scope's cell when captured, else its local.
		/** @type {number} */
		this.place = -1;
		// Whether other modules see it, so that it lives among the program's statics.
		/** @type {boolean} */
		this.isShared = false;
		// Its place there, for an import that of the variable it stands for.
		/** @type {number} */
		this.slot = -1;
		// For an import of a namespace, the place of the module it is of.
		/** @type {number} */
		this.namespaceOf = -1;
		// For an import, whether what it stands for may be uninitialized.
		/** @type {boolean} */
		this.isLate = false;
		// For an import of a namespace that evaluated code reads, that namespace.
		/** @type {unknown} */
		this.value = undefined;
	}

	/**
	 * @returns {boolean} whether an assignment to it throws
	 */
	get isConstant() {
		return (
			this.kind === "const" || this.kind === "self" || this.kind === "import"
		);
	}

	/**
	 * @returns {boolean} whether its scope binds it before it is initialized
	 */
	get isLexical() {
		return (
			this.kind === "let" || this.kind === "const" || this.kind === "class"
		);
	}
}

/**
 * A scope: the bindings of a function, a block or a class.
 */
class Scope {
	/**
	 * @param {ScopeKind} kind what opened it
	 * @param {Scope | null} parent the scope around it
	 * @param {FunctionInfo} owner the function it is in
	 */
	constructor(kind, parent, owner) {
		/** @type {ScopeKind} */
		this.kind = kind;
		/** @type {Scope | null} */
		this.parent = parent;
		/** @type {FunctionInfo} */
		this.owner = owner;
		/** @type {Map<string, Variable>} */
		this.variables = new Map();
		// How many of them closures keep: with any, the scope is a cell at run time.
		/** @type {number} */
		this.captures = 0;
		// The local of its function holding that cell.
		/** @type {number} */
		this.local = -1;
	}

	/**
	 * @param {string} name a name
	 * @param {VariableKind} kind how it is declared
	 * @param {number=} ready the offset past which it is initialized
	 * @returns {Variable} its binding, the one there already when it has one
	 */
	declare(name, kind, ready = -1) {
		const known = this.variables.get(name);
		if (known !== undefined) {
			if (kind === "function" && known.kind === "var") known.kind = kind;
			known.isAssigned = true;
			return known;
		}
		const variable = new Variable(name, kind, this, ready);
		this.variables.set(name, variable);
		return variable;
	}
}

/**
 * A function of the program: one written, a class's field initializers, its
 * static ones, or a whole file.
 */
class FunctionInfo {
	/**
	 * @param {number} node its node, `0` when it has none of its own
	 * @param {FunctionKind} kind what it is
	 * @param {FunctionInfo | null} parent the function around it
	 * @param {boolean} strict whether it is in strict mode
	 */
	constructor(node, kind, parent, strict) {
		/** @type {number} */
		this.node = node;
		// Where it is written.
		/** @type {number} */
		this.start = 0;
		/** @type {FunctionKind} */
		this.kind = kind;
		/** @type {FunctionInfo | null} */
		this.parent = parent;
		/** @type {boolean} */
		this.strict = strict;
		/** @type {boolean} */
		this.isGenerator = false;
		/** @type {boolean} */
		this.isAsync = false;
		// Whether every parameter is a plain name.
		/** @type {boolean} */
		this.isSimple = true;
		// The parameters its `arguments` are one with, by place: none unless it can tell.
		/** @type {(Variable | undefined)[]} */
		this.mapped = [];
		/** @type {Scope} */
		this.scope = new Scope(
			kind === "program" ? "program" : "function",
			null,
			this
		);
		// Where its `var`s go: a scope of their own when a parameter has an expression.
		/** @type {Scope} */
		this.body = this.scope;
		// Whether a direct `eval` in it may name what it has.
		/** @type {boolean} */
		this.hasEval = false;
		// Whether it is one around evaluated code, compiled before that.
		/** @type {boolean} */
		this.isOuter = false;
	}

	/**
	 * @returns {FunctionInfo} the function whose `this` and `arguments` it sees
	 */
	get receiver() {
		/** @type {FunctionInfo} */
		let info = this;
		while (
			(info.kind === "arrow" || info.kind === "eval") &&
			info.parent !== null
		) {
			info = info.parent;
		}
		return info;
	}
}

// Where a name the source does not write is.
const NOWHERE = -1;

/**
 * One name in the source, and what it means.
 * @typedef {object} Reference
 * @property {string} name the name
 * @property {number} start where it is, `NOWHERE` when the source does not write it
 * @property {Scope} scope the scope it is in
 * @property {Variable | null} variable its binding, `null` for a global
 * @property {boolean} checked whether it may be read before that is initialized
 * @property {boolean} isInitial whether it is where a declaration initializes it
 * @property {Variable[]} objects the objects of the `with`s around it, the nearest first
 */

/**
 * What `analyze` found.
 * @typedef {object} Analysis
 * @property {FunctionInfo} program the file as a function
 * @property {Map<number, FunctionInfo>} functions each function by its node
 * @property {Map<number, FunctionInfo>} fields a class's field initializers, by its body's node
 * @property {Map<number, FunctionInfo>} statics a class's static ones, by its body's node
 * @property {Map<number, Scope>} scopes each block's scope, by its node
 * @property {Map<number, Reference>} references each name, by its node
 * @property {Set<number>} bound the nodes of the functions only a variable of the file is given
 * @property {(name: string, scope: Scope) => Reference} hidden a reference to a binding the language keeps
 * @property {Map<number, EvalSite>} evals each direct `eval`, by its node
 * @property {Map<string, "var" | "function">} outerNames what evaluated code outside strict mode declares around it
 */

/**
 * A direct `eval` in the source.
 * @typedef {object} EvalSite
 * @property {Scope} scope the scope it is in
 * @property {boolean} strict whether it is in strict mode
 */

/**
 * The scopes around evaluated code.
 * @typedef {object} OuterScopes
 * @property {Scope} scope the one the code is in
 * @property {boolean} strict whether that is in strict mode
 * @property {Scope | null} varScope the one its `var`s go to, `null` for the global object
 * @property {boolean} isInParameters whether the code is among that function's parameters
 * @property {number} place the place of the file they are in, which its `import()`s start from
 */

/**
 * How a file's own names are bound: `commonjs` as a function's, `script` as
 * the global ones, `module` as a module's, `eval` as evaluated code's.
 * @typedef {"commonjs" | "script" | "module" | "eval"} Goal
 */

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node a statement
 * @returns {boolean} whether it is `"use strict"`
 */
const isUseStrict = (site, node) =>
	site.type(node) === NodeType.ExpressionStatement &&
	site.textOf(Part.directive, node) === "use strict";

/**
 * @param {Pick<SyntaxTree, "field" | "fieldCount">} site the tree
 * @param {number} field a list's field
 * @param {number} node a node
 * @returns {number[]} what the list holds, `0` for a hole
 */
const listOf = (site, field, node) => {
	const count = site.fieldCount(field, node);
	/** @type {number[]} */
	const items = [];
	for (let i = 0; i < count; i++) items.push(site.field(i, field, node));
	return items;
};

/**
 * @param {Pick<SyntaxTree, "field" | "fieldCount">} site the tree
 * @param {number} field a field
 * @param {number} node a node
 * @returns {number} what the field holds, `0` for nothing
 */
const fieldOf = (site, field, node) => site.field(0, field, node);

/**
 * @param {SyntaxTree} site the tree
 * @param {number} body a function's body or a program
 * @returns {boolean} whether its directives ask for strict mode
 */
const asksStrict = (site, body) => {
	if (
		site.type(body) !== NodeType.BlockStatement &&
		site.type(body) !== NodeType.Program
	) {
		return false;
	}
	for (const statement of listOf(site, Field.body, body)) {
		if (
			site.type(statement) !== NodeType.ExpressionStatement ||
			site.textOf(Part.directive, statement) === null
		) {
			return false;
		}
		if (isUseStrict(site, statement)) return true;
	}
	return false;
};

/**
 * Names a pattern binds, each by its node.
 * @param {SyntaxTree} site the tree
 * @param {number} pattern a binding pattern, `0` for a hole
 * @param {number[]} into where the names' nodes go
 * @returns {number[]} them
 */
const namesOf = (site, pattern, into = []) => {
	if (pattern === 0) return into;
	switch (site.type(pattern)) {
		case NodeType.Identifier:
			into.push(pattern);
			break;
		case NodeType.ArrayPattern:
			for (const item of listOf(site, Field.elements, pattern)) {
				namesOf(site, item, into);
			}
			break;
		case NodeType.ObjectPattern:
			for (const item of listOf(site, Field.properties, pattern)) {
				namesOf(
					site,
					site.type(item) === NodeType.Property
						? fieldOf(site, Field.value, item)
						: item,
					into
				);
			}
			break;
		case NodeType.AssignmentPattern:
			namesOf(site, fieldOf(site, Field.left, pattern), into);
			break;
		case NodeType.RestElement:
			namesOf(site, fieldOf(site, Field.argument, pattern), into);
			break;
	}
	return into;
};

/**
 * What an assignment's left side writes: names and members.
 * @param {SyntaxTree} site the tree
 * @param {number} target a pattern, a name, a member or a declaration
 * @param {Set<number>} into where their nodes go
 * @returns {void}
 */
const targetsOf = (site, target, into) => {
	if (target === 0) return;
	switch (site.type(target)) {
		case NodeType.VariableDeclaration:
			for (const item of listOf(site, Field.declarations, target)) {
				targetsOf(site, fieldOf(site, Field.id, item), into);
			}
			break;
		case NodeType.ArrayPattern:
			for (const item of listOf(site, Field.elements, target)) {
				targetsOf(site, item, into);
			}
			break;
		case NodeType.ObjectPattern:
			for (const item of listOf(site, Field.properties, target)) {
				targetsOf(
					site,
					site.type(item) === NodeType.Property
						? fieldOf(site, Field.value, item)
						: item,
					into
				);
			}
			break;
		case NodeType.AssignmentPattern:
			targetsOf(site, fieldOf(site, Field.left, target), into);
			break;
		case NodeType.RestElement:
			targetsOf(site, fieldOf(site, Field.argument, target), into);
			break;
		case NodeType.ParenthesizedExpression:
			targetsOf(site, fieldOf(site, Field.expression, target), into);
			break;
		default:
			into.add(target);
	}
};

/**
 * Finds which parameters the code can tell from copies in `arguments`: one of
 * them is written, or something else than a read of an element is done with it.
 * @param {SyntaxTree} site the tree
 * @param {FunctionInfo} info a function outside strict mode that reads `arguments`
 * @returns {(Variable | undefined)[]} the parameters by place, none when it cannot tell
 */
const mappedParameters = (site, info) => {
	const { node, scope } = info;
	const names = listOf(site, Field.params, node).map((param) =>
		site.name(param)
	);
	/** @type {Set<number>} */
	const targets = new Set();
	/** @type {Set<number>} */
	const called = new Set();
	/** @type {number[]} */
	const members = [];
	/** @type {number[]} */
	const identifiers = [];
	let isRead = false;
	site.findNode(fieldOf(site, Field.body, node), (inner) => {
		switch (site.type(inner)) {
			case NodeType.Identifier:
				if (site.name(inner) === "arguments") identifiers.push(inner);
				else if (names.includes(site.name(inner))) isRead = true;
				break;
			case NodeType.MemberExpression:
				members.push(inner);
				break;
			case NodeType.AssignmentExpression:
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement:
				targetsOf(site, fieldOf(site, Field.left, inner), targets);
				break;
			case NodeType.UpdateExpression:
				targetsOf(site, fieldOf(site, Field.argument, inner), targets);
				break;
			case NodeType.UnaryExpression:
				if (site.textOf(Part.operator, inner) === "delete") {
					targetsOf(site, fieldOf(site, Field.argument, inner), targets);
				}
				break;
			// The object of a method called is what `this` is there.
			case NodeType.CallExpression:
				called.add(fieldOf(site, Field.callee, inner));
				break;
			case NodeType.TaggedTemplateExpression:
				called.add(fieldOf(site, Field.tag, inner));
				break;
			case NodeType.VariableDeclarator:
				if (fieldOf(site, Field.init, inner) !== 0) {
					targetsOf(site, fieldOf(site, Field.id, inner), targets);
				}
				break;
			case NodeType.FunctionDeclaration:
				targetsOf(site, fieldOf(site, Field.id, inner), targets);
				break;
		}
	});
	const isWritten = [...targets].some(
		(target) =>
			site.type(target) === NodeType.Identifier &&
			names.includes(site.name(target))
	);
	/** @type {Set<number>} */
	const read = new Set();
	for (const member of members) {
		if (targets.has(member) || called.has(member)) continue;
		read.add(fieldOf(site, Field.object, member));
	}
	const isShared = identifiers.some((name) => !read.has(name));
	if (!info.hasEval && !isWritten && !(isRead && isShared)) return [];
	return names.map((name, i) => {
		// Of two of one name, the last is the variable.
		if (names.lastIndexOf(name) !== i) return undefined;
		const variable = /** @type {Variable} */ (scope.variables.get(name));
		variable.captured = true;
		return variable;
	});
};

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node what `export default` gives
 * @returns {boolean} whether it binds no name of its own: an expression, or a function or class without one
 */
const isNameless = (site, node) => {
	const type = site.type(node);
	return (
		(type !== NodeType.FunctionDeclaration &&
			type !== NodeType.ClassDeclaration) ||
		fieldOf(site, Field.id, node) === 0
	);
};

/**
 * @param {Scope} scope a scope
 * @returns {Scope} the one its `var`s go to
 */
const bodyOf = (scope) => {
	/** @type {Scope} */
	let body = scope;
	while (
		body.kind !== "body" &&
		body.kind !== "function" &&
		body.kind !== "program"
	) {
		body = /** @type {Scope} */ (body.parent);
	}
	return body;
};

/**
 * `EvalDeclarationInstantiation`'s first step: a `var` may not go past a name
 * that a scope in between declares.
 * @param {string} name the `var`'s name
 * @param {OuterScopes | null} outer the scopes around evaluated code
 * @returns {boolean} whether one does
 */
const clashesAround = (name, outer) => {
	if (outer === null) return false;
	/** @type {Scope | null} */
	let at = outer.scope;
	while (at !== null && at !== outer.varScope) {
		const known = at.variables.get(name);
		if (known !== undefined && known.kind !== "catch") return true;
		at = at.parent;
	}
	if (at === null) return false;
	const known = at.variables.get(name);
	return known !== undefined && (known.isLexical || outer.isInParameters);
};

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node an expression or a class
 * @returns {boolean} whether evaluating it calls none of the functions it makes
 */
const isInert = (site, node) => {
	switch (site.type(node)) {
		case NodeType.Literal:
		case NodeType.Identifier:
		case NodeType.FunctionExpression:
		case NodeType.ArrowFunctionExpression:
			return true;
		case NodeType.ArrayExpression:
			return listOf(site, Field.elements, node).every(
				(item) => item === 0 || isInert(site, item)
			);
		case NodeType.ObjectExpression:
			return listOf(site, Field.properties, node).every(
				(item) =>
					site.type(item) === NodeType.Property &&
					!site.flag(Flag.computed, item) &&
					isInert(site, fieldOf(site, Field.value, item))
			);
		case NodeType.ClassDeclaration:
		case NodeType.ClassExpression: {
			const parent = fieldOf(site, Field.superClass, node);
			return (
				(parent === 0 || site.type(parent) === NodeType.Identifier) &&
				listOf(site, Field.body, fieldOf(site, Field.body, node)).every(
					(element) =>
						site.type(element) !== NodeType.StaticBlock &&
						!site.flag(Flag.computed, element) &&
						!(
							site.flag(Flag.static, element) &&
							site.type(element) === NodeType.PropertyDefinition
						)
				)
			);
		}
	}
	return false;
};

/**
 * @param {SyntaxTree} site the tree of the program
 * @param {number} root the program's node
 * @param {{ goal: Goal, parameters: string[], shared?: Set<string>, outer?: OuterScopes | null }} options its goal, the names a `commonjs` file's function takes, those a module exports, and what is around code of a direct `eval`
 * @returns {Analysis} its scopes
 */
const analyze = (
	site,
	root,
	{ goal, parameters, shared = new Set(), outer = null }
) => {
	const program = new FunctionInfo(
		root,
		outer === null ? "program" : "eval",
		outer === null ? null : outer.scope.owner,
		goal === "module" ||
			asksStrict(site, root) ||
			(outer !== null && outer.strict)
	);
	program.scope.kind = "program";
	program.scope.parent = outer === null ? null : outer.scope;
	// Outside strict mode, what evaluated code declares goes around it.
	const isOpen = goal === "eval" && !program.strict;
	/** @type {Map<string, "var" | "function">} */
	const outerNames = new Map();
	/** @type {Map<number, EvalSite>} */
	const evals = new Map();
	/** @type {Map<number, FunctionInfo>} */
	const functions = new Map([[root, program]]);
	/** @type {Map<number, FunctionInfo>} */
	const fields = new Map();
	/** @type {Map<number, FunctionInfo>} */
	const statics = new Map();
	/** @type {Map<number, Scope>} */
	const scopes = new Map();
	/** @type {Map<number, Reference>} */
	const references = new Map();
	/** @type {Reference[]} */
	const all = [];
	// The names something is assigned to.
	/** @type {Set<number>} */
	const written = new Set();

	/**
	 * @param {string} name a name
	 * @param {number} start where it is
	 * @param {Scope} scope the scope it is in
	 * @returns {Reference} what it means, bound once every scope is known
	 */
	const refer = (name, start, scope) => {
		/** @type {Reference} */
		const reference = {
			name,
			start,
			scope,
			variable: null,
			checked: false,
			isInitial: false,
			objects: []
		};
		all.push(reference);
		return reference;
	};

	/**
	 * Keeps a binding of the language in the scope of the function that has it.
	 * @param {string} name `this`, `new.target` or `callee`
	 * @param {Scope} scope the scope it is read in
	 * @returns {void}
	 */
	const referHidden = (name, scope) => {
		scope.owner.receiver.scope.declare(name, "hidden");
		refer(name, NOWHERE, scope);
	};

	/**
	 * @param {number} pattern a binding pattern
	 * @param {VariableKind} kind how its names are declared
	 * @param {Scope} scope where
	 * @param {number} ready the offset past which they are initialized
	 * @returns {void}
	 */
	const declarePattern = (pattern, kind, scope, ready) => {
		for (const name of namesOf(site, pattern)) {
			const text = site.name(name);
			if (isOpen && kind === "var" && scope === program.scope) {
				if (!outerNames.has(text)) outerNames.set(text, "var");
			} else {
				scope.declare(text, kind, ready);
			}
		}
	};

	/**
	 * Declares what a list of statements binds in the scope around it, before
	 * any of them is walked: functions and lexical names.
	 * @param {number[]} statements the statements
	 * @param {Scope} scope the scope
	 * @param {boolean} isTop whether they are a function's own, where a function is a `var`
	 * @returns {void}
	 */
	const declareStatements = (statements, scope, isTop) => {
		for (let statement of statements) {
			if (statement === 0) continue;
			const isDefault =
				site.type(statement) === NodeType.ExportDefaultDeclaration;
			if (
				isDefault ||
				site.type(statement) === NodeType.ExportNamedDeclaration
			) {
				statement = fieldOf(site, Field.declaration, statement);
				if (statement === 0) continue;
			}
			if (isDefault && isNameless(site, statement)) {
				scope.declare(
					DEFAULT_NAME,
					site.type(statement) === NodeType.FunctionDeclaration
						? "function"
						: "class",
					site.end(statement)
				);
				continue;
			}
			while (site.type(statement) === NodeType.LabeledStatement) {
				statement = fieldOf(site, Field.body, statement);
			}
			const type = site.type(statement);
			if (type === NodeType.VariableDeclaration) {
				const kind = site.textOf(Part.kind, statement);
				if (kind === "var") continue;
				for (const declarator of listOf(site, Field.declarations, statement)) {
					const id = fieldOf(site, Field.id, declarator);
					declarePattern(
						id,
						kind === "let" ? "let" : "const",
						scope,
						site.end(declarator)
					);
					const init = fieldOf(site, Field.init, declarator);
					if (init !== 0 && site.type(id) === NodeType.Identifier) {
						const variable = /** @type {Variable} */ (
							scope.variables.get(site.name(id))
						);
						variable.init = init;
						if (isInert(site, init)) variable.kept = site.start(init);
					}
				}
			} else if (type === NodeType.ClassDeclaration) {
				const id = fieldOf(site, Field.id, statement);
				if (id !== 0) {
					const variable = scope.declare(
						site.name(id),
						"class",
						site.end(statement)
					);
					variable.init = statement;
					if (isInert(site, statement)) variable.kept = site.start(statement);
				}
			} else if (type === NodeType.FunctionDeclaration) {
				const id = fieldOf(site, Field.id, statement);
				if (id === 0) continue;
				const name = site.name(id);
				if (isTop) {
					if (isOpen && scope === program.scope) {
						outerNames.set(name, "function");
					} else {
						scope.declare(name, "function").init = statement;
					}
					continue;
				}
				scope.declare(name, "function").init = statement;
				// Annex B: outside strict mode a block's function is a `var` too,
				// unless that would clash with a name in between.
				if (
					!scope.owner.strict &&
					!site.flag(Flag.generator, statement) &&
					!site.flag(Flag.async, statement)
				) {
					hoisted.push({ name, scope });
				}
			}
		}
	};

	/** @type {{ name: string, scope: Scope }[]} */
	const hoisted = [];

	/**
	 * @param {number} node a function's node
	 * @param {FunctionKind} kind what it is
	 * @param {Scope} scope the scope it is in
	 * @returns {void}
	 */
	const walkFunction = (node, kind, scope) => {
		const body = fieldOf(site, Field.body, node);
		const info = new FunctionInfo(
			node,
			kind,
			scope.owner,
			scope.owner.strict || asksStrict(site, body)
		);
		info.start = site.start(node);
		info.isGenerator = site.flag(Flag.generator, node);
		info.isAsync = site.flag(Flag.async, node);
		functions.set(node, info);
		info.scope.parent = scope;
		const id = fieldOf(site, Field.id, node);
		if (id !== 0 && site.type(node) === NodeType.FunctionExpression) {
			// Its own name, in a scope around it.
			const self = new Scope("block", scope, scope.owner);
			self.declare(site.name(id), "self").init = node;
			scopes.set(id, self);
			info.scope.parent = self;
		}
		const params = listOf(site, Field.params, node);
		info.isSimple = params.every(
			(param) => site.type(param) === NodeType.Identifier
		);
		const hasExpression = params.some((param) =>
			site.findNode(param, (inner) =>
				site.type(inner) === NodeType.AssignmentPattern ||
				site.flag(Flag.computed, inner)
					? true
					: undefined
			)
		);
		for (const param of params) {
			const ready = hasExpression ? site.end(param) : -1;
			declarePattern(param, "param", info.scope, ready);
		}
		for (const param of params) walkPattern(param, info.scope);
		if (hasExpression) info.body = new Scope("body", info.scope, info);
		if (site.type(body) === NodeType.BlockStatement) {
			const statements = listOf(site, Field.body, body);
			declareStatements(statements, info.body, true);
			for (const statement of statements) walk(statement, info.body);
		} else {
			walk(body, info.body);
		}
	};

	/**
	 * @param {number} node a class
	 * @param {Scope} outer the scope it is in
	 * @returns {void}
	 */
	const walkClass = (node, outer) => {
		const scope = new Scope("class", outer, outer.owner);
		scopes.set(node, scope);
		const wasStrict = outer.owner.strict;
		outer.owner.strict = true;
		const id = fieldOf(site, Field.id, node);
		if (id !== 0) {
			const variable = scope.declare(site.name(id), "const", site.end(node));
			variable.init = node;
			if (isInert(site, node)) variable.kept = site.start(node);
		}
		const superClass = fieldOf(site, Field.superClass, node);
		if (superClass !== 0) {
			walk(superClass, new Scope("heritage", scope, scope.owner));
		}
		const body = fieldOf(site, Field.body, node);
		const elements = listOf(site, Field.body, body);
		for (const element of elements) {
			const key = fieldOf(site, Field.key, element);
			if (key !== 0 && site.type(key) === NodeType.PrivateIdentifier) {
				scope.declare(`#${site.name(key)}`, "hidden");
			}
		}
		// The function its constructor runs to set a new object's fields.
		scope.declare("%fields", "hidden").isEmpty = elements.every((element) => {
			const type = site.type(element);
			return (
				site.flag(Flag.static, element) ||
				type === NodeType.StaticBlock ||
				(type === NodeType.MethodDefinition &&
					site.type(fieldOf(site, Field.key, element)) !==
						NodeType.PrivateIdentifier)
			);
		});
		const instance = new FunctionInfo(0, "fields", outer.owner, true);
		instance.scope.parent = scope;
		instance.start = site.start(node);
		fields.set(body, instance);
		// A constructor reads it, one the class leaves out too.
		refer("%fields", NOWHERE, instance.scope);
		const own = new FunctionInfo(0, "static", outer.owner, true);
		own.scope.parent = scope;
		own.start = site.start(node);
		statics.set(body, own);
		for (const element of elements) {
			const type = site.type(element);
			const isStatic = site.flag(Flag.static, element);
			if (type === NodeType.StaticBlock) {
				const block = new Scope("body", own.scope, own);
				scopes.set(element, block);
				own.body = block;
				const statements = listOf(site, Field.body, element);
				declareStatements(statements, block, true);
				for (const statement of statements) walk(statement, block);
				continue;
			}
			const key = fieldOf(site, Field.key, element);
			if (site.flag(Flag.computed, element)) {
				walk(key, scope);
				// A field's computed name is read once, with the class.
				if (type === NodeType.PropertyDefinition) {
					scope.declare(`key ${element}`, "hidden");
					refer(
						`key ${element}`,
						NOWHERE,
						isStatic ? own.scope : instance.scope
					);
				}
			} else if (site.type(key) === NodeType.PrivateIdentifier) {
				refer(
					`#${site.name(key)}`,
					NOWHERE,
					isStatic ? own.scope : instance.scope
				);
			}
			const value = fieldOf(site, Field.value, element);
			// A private method is made once, and given to each new object.
			if (
				type === NodeType.MethodDefinition &&
				site.type(key) === NodeType.PrivateIdentifier &&
				!isStatic
			) {
				scope.declare(`method ${element}`, "hidden");
				refer(`method ${element}`, NOWHERE, instance.scope);
				referHidden("this", instance.scope);
			}
			if (type === NodeType.PropertyDefinition) {
				referHidden("this", isStatic ? own.scope : instance.scope);
				if (value !== 0) walk(value, isStatic ? own.scope : instance.scope);
				continue;
			}
			const kind = site.textOf(Part.kind, element);
			walkFunction(
				value,
				kind === "get"
					? "getter"
					: kind === "set"
						? "setter"
						: kind === "constructor"
							? superClass === 0
								? "constructor"
								: "derived"
							: "method",
				scope
			);
			if (kind === "constructor") {
				const info = /** @type {FunctionInfo} */ (functions.get(value));
				refer("%fields", NOWHERE, info.scope);
				referHidden("this", info.scope);
			}
		}
		outer.owner.strict = wasStrict;
	};

	/**
	 * @param {number} pattern a pattern, whose names are bound or assigned
	 * @param {Scope} scope the scope it is in
	 * @returns {void}
	 */
	const walkPattern = (pattern, scope) => {
		if (pattern !== 0) walk(pattern, scope);
	};

	/**
	 * @param {number} node a node
	 * @param {Scope} scope the scope it is in
	 * @returns {void}
	 */
	const walk = (node, scope) => {
		if (node === 0) return;
		const type = site.type(node);
		switch (type) {
			case NodeType.Identifier: {
				const name = site.name(node);
				if (name === "arguments") {
					const { receiver } = scope.owner;
					if (
						receiver.isOuter &&
						(receiver.kind === "fields" || receiver.kind === "static")
					) {
						throw new SyntaxError(
							"'arguments' is not allowed in class field initializer or static initialization block"
						);
					}
					if (
						!receiver.isOuter &&
						(receiver.kind !== "program" || goal === "commonjs")
					) {
						readsArguments.add(receiver);
					}
				}
				references.set(node, refer(name, site.start(node), scope));
				return;
			}
			case NodeType.PrivateIdentifier:
				references.set(node, refer(`#${site.name(node)}`, NOWHERE, scope));
				return;
			case NodeType.ThisExpression:
				referHidden("this", scope);
				return;
			case NodeType.MetaProperty:
				if (site.name(fieldOf(site, Field.meta, node)) === "new") {
					referHidden("new.target", scope);
				}
				return;
			case NodeType.Super:
				referHidden("%callee", scope);
				referHidden("this", scope);
				return;
			case NodeType.BinaryExpression:
			case NodeType.LogicalExpression:
			case NodeType.CallExpression:
			case NodeType.MemberExpression:
				walkChain(node, scope);
				return;
			case NodeType.Property: {
				if (site.flag(Flag.computed, node)) {
					walk(fieldOf(site, Field.key, node), scope);
				}
				const value = fieldOf(site, Field.value, node);
				const kind = site.textOf(Part.kind, node);
				if (kind === "get" || kind === "set") {
					walkFunction(value, kind === "get" ? "getter" : "setter", scope);
				} else if (site.flag(Flag.method, node)) {
					walkFunction(value, "method", scope);
				} else {
					walk(value, scope);
				}
				return;
			}
			case NodeType.FunctionDeclaration: {
				const id = fieldOf(site, Field.id, node);
				if (id !== 0) {
					const own = refer(site.name(id), site.start(id), scope);
					own.isInitial = true;
					references.set(id, own);
				}
				walkFunction(node, "function", scope);
				return;
			}
			case NodeType.FunctionExpression:
				walkFunction(node, "function", scope);
				return;
			case NodeType.ArrowFunctionExpression:
				walkFunction(node, "arrow", scope);
				return;
			case NodeType.ClassDeclaration:
			case NodeType.ClassExpression: {
				const id = fieldOf(site, Field.id, node);
				if (id !== 0 && type === NodeType.ClassDeclaration) {
					references.set(id, refer(site.name(id), site.end(node), scope));
				}
				walkClass(node, scope);
				return;
			}
			case NodeType.VariableDeclaration: {
				const kind = site.textOf(Part.kind, node);
				for (const declarator of listOf(site, Field.declarations, node)) {
					const id = fieldOf(site, Field.id, declarator);
					if (kind === "var") {
						declarePattern(id, "var", bodyOf(scope), -1);
						targetsOf(site, id, written);
					}
					walkPattern(id, scope);
					for (const name of namesOf(site, id)) {
						/** @type {Reference} */ (references.get(name)).isInitial = true;
					}
					walk(fieldOf(site, Field.init, declarator), scope);
				}
				return;
			}
			case NodeType.BlockStatement: {
				const block = new Scope("block", scope, scope.owner);
				scopes.set(node, block);
				const statements = listOf(site, Field.body, node);
				declareStatements(statements, block, false);
				for (const statement of statements) walk(statement, block);
				return;
			}
			case NodeType.SwitchStatement: {
				walk(fieldOf(site, Field.discriminant, node), scope);
				const block = new Scope("switch", scope, scope.owner);
				scopes.set(node, block);
				const cases = listOf(site, Field.cases, node);
				for (const item of cases) {
					declareStatements(listOf(site, Field.consequent, item), block, false);
				}
				for (const item of cases) {
					walk(fieldOf(site, Field.test, item), block);
					for (const statement of listOf(site, Field.consequent, item)) {
						walk(statement, block);
					}
				}
				return;
			}
			case NodeType.ForStatement: {
				const loop = new Scope("block", scope, scope.owner);
				scopes.set(node, loop);
				const init = fieldOf(site, Field.init, node);
				if (init !== 0) declareStatements([init], loop, false);
				walk(init, loop);
				walk(fieldOf(site, Field.test, node), loop);
				walk(fieldOf(site, Field.update, node), loop);
				walkBody(fieldOf(site, Field.body, node), loop);
				return;
			}
			case NodeType.AssignmentExpression:
				targetsOf(site, fieldOf(site, Field.left, node), written);
				break;
			case NodeType.UpdateExpression:
				targetsOf(site, fieldOf(site, Field.argument, node), written);
				break;
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement: {
				const left = fieldOf(site, Field.left, node);
				if (site.type(left) !== NodeType.VariableDeclaration) {
					targetsOf(site, left, written);
				}
				const loop = new Scope("block", scope, scope.owner);
				scopes.set(node, loop);
				const right = fieldOf(site, Field.right, node);
				const isLexical =
					site.type(left) === NodeType.VariableDeclaration &&
					site.textOf(Part.kind, left) !== "var";
				if (isLexical) {
					declareStatements([left], loop, false);
					// The iterated value sees the names, not yet initialized.
					const before = new Scope("block", scope, scope.owner);
					scopes.set(left, before);
					declareStatements([left], before, false);
					for (const variable of before.variables.values()) {
						variable.ready = site.end(node);
						variable.kept = Infinity;
					}
					for (const variable of loop.variables.values()) {
						variable.ready = site.end(left);
						variable.kept = variable.ready;
					}
					walk(right, before);
				} else {
					walk(right, scope);
				}
				walk(left, loop);
				walkBody(fieldOf(site, Field.body, node), loop);
				return;
			}
			case NodeType.CatchClause: {
				const param = fieldOf(site, Field.param, node);
				const clause = new Scope("block", scope, scope.owner);
				scopes.set(node, clause);
				if (param !== 0) {
					// Annex B lets a `var` go past a parameter that is one name.
					declarePattern(
						param,
						site.type(param) === NodeType.Identifier ? "catch" : "let",
						clause,
						site.end(param)
					);
					walkPattern(param, clause);
				}
				walk(fieldOf(site, Field.body, node), clause);
				return;
			}
			case NodeType.WithStatement: {
				walk(fieldOf(site, Field.object, node), scope);
				const inner = new Scope("with", scope, scope.owner);
				inner.declare("%object", "hidden");
				scopes.set(node, inner);
				walkBody(fieldOf(site, Field.body, node), inner);
				return;
			}
			case NodeType.IfStatement: {
				let link = node;
				while (link !== 0 && site.type(link) === type) {
					walk(fieldOf(site, Field.test, link), scope);
					walkBody(fieldOf(site, Field.consequent, link), scope);
					link = fieldOf(site, Field.alternate, link);
				}
				walkBody(link, scope);
				return;
			}
			case NodeType.ConditionalExpression: {
				let link = node;
				while (site.type(link) === type) {
					walk(fieldOf(site, Field.test, link), scope);
					walk(fieldOf(site, Field.consequent, link), scope);
					link = fieldOf(site, Field.alternate, link);
				}
				walk(link, scope);
				return;
			}
			case NodeType.LabeledStatement:
				walkBody(fieldOf(site, Field.body, node), scope);
				return;
			case NodeType.BreakStatement:
			case NodeType.ContinueStatement:
				return;
			case NodeType.ReturnStatement:
				// The function evaluated code is parsed in may allow one.
				if (goal === "eval" && scope.owner === program) {
					throw new SyntaxError("Illegal return statement");
				}
				break;
			case NodeType.ImportDeclaration:
				for (const item of listOf(site, Field.specifiers, node)) {
					const local = fieldOf(site, Field.local, item);
					scope.declare(site.name(local), "import");
				}
				return;
			case NodeType.ExportNamedDeclaration:
				walk(fieldOf(site, Field.declaration, node), scope);
				if (fieldOf(site, Field.source, node) === 0) {
					for (const item of listOf(site, Field.specifiers, node)) {
						walk(fieldOf(site, Field.local, item), scope);
					}
				}
				return;
			case NodeType.ExportAllDeclaration:
				return;
		}
		/** @type {number[]} */
		const children = [];
		site.pushChildren(node, children);
		for (const child of children) walk(child, scope);
	};

	/**
	 * Walks operators, calls and members down their first operands without a
	 * call for each one, as a chain of them may have thousands.
	 * @param {number} node an expression
	 * @param {Scope} scope the scope it is in
	 * @returns {void}
	 */
	const walkChain = (node, scope) => {
		/** @type {number[]} */
		const rest = [];
		let first = node;
		for (;;) {
			const type = site.type(first);
			if (
				type === NodeType.BinaryExpression ||
				type === NodeType.LogicalExpression
			) {
				rest.push(fieldOf(site, Field.right, first));
				first = fieldOf(site, Field.left, first);
			} else if (type === NodeType.MemberExpression) {
				const property = fieldOf(site, Field.property, first);
				if (
					site.flag(Flag.computed, first) ||
					site.type(property) === NodeType.PrivateIdentifier
				) {
					rest.push(property);
				}
				first = fieldOf(site, Field.object, first);
			} else if (type === NodeType.CallExpression) {
				const callee = fieldOf(site, Field.callee, first);
				if (site.type(callee) === NodeType.Super) {
					referHidden("new.target", scope);
					// Its class's fields, read as `super()` returns.
					refer("%fields", NOWHERE, scope);
				} else if (isDirectEval(site, first)) {
					keepScopes(first, scope);
				}
				const given = listOf(site, Field.arguments, first);
				for (let i = given.length - 1; i >= 0; i--) rest.push(given[i]);
				first = callee;
			} else {
				break;
			}
		}
		walk(first, scope);
		for (let i = rest.length - 1; i >= 0; i--) walk(rest[i], scope);
	};

	/**
	 * A statement that may be a function outside a block, which Annex B allows.
	 * @param {number} node a statement, `0` for none
	 * @param {Scope} scope the scope it is in
	 * @returns {void}
	 */
	const walkBody = (node, scope) => {
		if (node === 0) return;
		// Not one the scope around it declared already, which a label may be before.
		if (
			site.type(node) === NodeType.FunctionDeclaration &&
			(scope.variables.get(site.name(fieldOf(site, Field.id, node))) || {})
				.init !== node
		) {
			const block = new Scope("block", scope, scope.owner);
			scopes.set(node, block);
			declareStatements([node], block, false);
			walk(node, block);
			return;
		}
		walk(node, scope);
	};

	/** @type {Set<FunctionInfo>} */
	const readsArguments = new Set();

	/**
	 * Has the functions around a direct `eval` keep all that its code may name.
	 * @param {number} node the call
	 * @param {Scope} scope the scope it is in
	 * @returns {void}
	 */
	const keepScopes = (node, scope) => {
		const { strict, receiver } = scope.owner;
		evals.set(node, { scope, strict });
		for (const name of ["this", "new.target", "%callee"]) {
			referHidden(name, scope);
		}
		refer("%fields", NOWHERE, scope);
		if (
			!receiver.isOuter &&
			receiver.kind !== "fields" &&
			receiver.kind !== "static" &&
			(receiver.kind !== "program" || goal === "commonjs")
		) {
			readsArguments.add(receiver);
		}
		/** @type {FunctionInfo | null} */
		let info = scope.owner;
		while (info !== null) {
			info.hasEval = true;
			info = info.parent;
		}
		const body = bodyOf(scope);
		if (!strict && (body.kind !== "program" || goal === "commonjs")) {
			body.declare(EVAL_VARIABLES, "hidden");
		}
	};

	for (const name of parameters) program.scope.declare(name, "param");
	const statements = listOf(site, Field.body, root);
	declareStatements(statements, program.scope, true);
	for (const statement of statements) walk(statement, program.scope);

	for (const name of outerNames.keys()) {
		if (clashesAround(name, outer)) {
			throw new SyntaxError(`Identifier '${name}' has already been declared`);
		}
	}
	for (const { name, scope } of hoisted) {
		const body = bodyOf(scope);
		let above = /** @type {Scope} */ (scope.parent);
		let clashes = false;
		while (above !== body) {
			const known = above.variables.get(name);
			// A `catch (name)` of one name is the exception Annex B makes.
			if (known !== undefined && known.kind !== "catch") clashes = true;
			above = /** @type {Scope} */ (above.parent);
		}
		const known = body.variables.get(name);
		const isOutside = isOpen && body === program.scope;
		if (isOutside && clashesAround(name, outer)) clashes = true;
		const isParam =
			body.owner.scope.variables.has(name) &&
			/** @type {Variable} */ (body.owner.scope.variables.get(name)).kind ===
				"param";
		// Beside the parameters, a function has its `arguments`.
		const isArguments =
			name === "arguments" &&
			body.owner.kind !== "arrow" &&
			body.owner !== program &&
			(known === undefined || known.kind !== "function");
		if (
			clashes ||
			isParam ||
			isArguments ||
			(known !== undefined && known.isLexical)
		) {
			continue;
		}
		if (!isOutside) {
			body.declare(name, "var");
		} else if (!outerNames.has(name)) {
			outerNames.set(name, "var");
		}
		const own = /** @type {Variable} */ (scope.variables.get(name));
		copies.add(own);
	}
	for (const receiver of readsArguments) {
		// A parameter, a function or a lexical name takes its place.
		const known = receiver.scope.variables.get("arguments");
		if (known === undefined || known.kind === "var") {
			if (known !== undefined) receiver.scope.variables.delete("arguments");
			receiver.scope.declare("arguments", "hidden");
		}
	}
	for (const receiver of readsArguments) {
		if (
			receiver.isSimple &&
			!receiver.strict &&
			receiver.kind !== "program" &&
			/** @type {Variable} */ (receiver.scope.variables.get("arguments"))
				.kind === "hidden"
		) {
			receiver.mapped = mappedParameters(site, receiver);
		}
	}
	for (const reference of all) bind(reference, goal);
	for (const node of written) {
		const reference = references.get(node);
		if (reference !== undefined && reference.variable !== null) {
			reference.variable.isAssigned = true;
		}
	}
	for (const { scope } of evals.values()) {
		/** @type {Scope | null} */
		let at = scope;
		while (at !== null && !at.owner.isOuter) {
			for (const variable of at.variables.values()) {
				variable.isOpen = true;
				if (variable.kind !== "const") variable.isAssigned = true;
			}
			at = at.parent;
		}
	}
	checkReferences(site, all, shared);
	for (const variable of program.scope.variables.values()) {
		if (variable.kind === "import" || shared.has(variable.name)) {
			variable.isShared = true;
			variable.captured = false;
		}
	}
	/** @type {Set<number>} */
	const bound = new Set();
	for (const { variable } of all) {
		if (
			variable !== null &&
			variable.kind !== "self" &&
			variable.init !== 0 &&
			!variable.isOpen &&
			!variable.isShared
		) {
			bound.add(variable.init);
		}
	}
	/** @type {Set<Scope>} */
	const kept = new Set();
	for (const { scope } of evals.values()) {
		/** @type {Scope | null} */
		let at = scope;
		while (at !== null && !at.owner.isOuter && !kept.has(at)) {
			kept.add(at);
			const isGlobal = at.kind === "program" && goal === "script";
			for (const variable of at.variables.values()) {
				if (variable.isShared || (isGlobal && variable.kind !== "hidden")) {
					continue;
				}
				variable.captured = true;
				if (variable.isLexical || variable.ready !== -1) {
					variable.checked = true;
				}
			}
			at = at.parent;
		}
	}
	/** @type {Set<Scope>} */
	const placed = new Set();
	const placeIn = (/** @type {Scope} */ scope) => {
		if (placed.has(scope) || scope.owner.isOuter) return;
		placed.add(scope);
		for (const variable of scope.variables.values()) {
			if (variable.captured) variable.place = scope.captures++;
		}
	};
	for (const scope of kept) placeIn(scope);
	for (const { variable, objects } of all) {
		if (variable !== null) placeIn(variable.scope);
		for (const object of objects) placeIn(object.scope);
	}
	return {
		program,
		functions,
		fields,
		statics,
		scopes,
		references,
		bound,
		evals,
		outerNames,
		hidden: (name, scope) => {
			/** @type {Reference} */
			const reference = {
				name,
				start: NOWHERE,
				scope,
				variable: null,
				checked: false,
				isInitial: false,
				objects: []
			};
			bind(reference, goal);
			const { variable } = reference;
			if (variable !== null && variable.captured && variable.place === -1) {
				throw new Error(`\`${name}\` is kept by a closure no scope knew of`);
			}
			return reference;
		}
	};
};

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node a call
 * @returns {boolean} whether it calls `eval` by that name, so that its code sees the scopes around
 */
const isDirectEval = (site, node) => {
	let callee = fieldOf(site, Field.callee, node);
	while (site.type(callee) === NodeType.ParenthesizedExpression) {
		callee = fieldOf(site, Field.expression, callee);
	}
	return (
		site.type(callee) === NodeType.Identifier &&
		site.name(callee) === "eval" &&
		!site.flag(Flag.optional, node)
	);
};

/**
 * Writes down the scopes around a direct `eval`, for `readScopes` as its code
 * is lowered.
 * @param {EvalSite} site the call
 * @param {(variable: Variable) => number} slotOf where a variable modules share is, `-1` for any other, `-2` for a namespace
 * @param {number} place the place of the file it is in
 * @returns {string} a line for the call, then one for each scope, the nearest first
 */
const writeScopes = ({ scope, strict }, slotOf, place) => {
	const body = bodyOf(scope);
	const { owner } = body;
	const isInParameters = body === owner.scope && owner.body !== owner.scope;
	/** @type {string[]} */
	const lines = [];
	/** @type {FunctionInfo | null} */
	let info = null;
	let varScope = -1;
	/** @type {Scope | null} */
	let at = scope;
	while (at !== null) {
		const isFirst = at.owner !== info;
		info = at.owner;
		if (varScope === -1 && at.variables.has(EVAL_VARIABLES)) {
			varScope = lines.length;
		}
		let line = `${at.kind} ${isFirst ? info.kind : "-"} ${info.strict ? 1 : 0} ${at.captures > 0 ? 1 : 0}`;
		for (const variable of at.variables.values()) {
			const slot = slotOf(variable);
			// What a class keeps for its own elements has a name with a space.
			if (variable.name.includes(" ") || (!variable.captured && slot === -1)) {
				continue;
			}
			line += `\t${variable.name} ${VARIABLE_KINDS.indexOf(variable.kind)} ${variable.place} ${slot} ${variable.isLate || variable.checked ? 1 : 0}`;
		}
		lines.push(line);
		at = at.parent;
	}
	return [
		`${strict ? 1 : 0} ${varScope} ${isInParameters ? 1 : 0} ${place}`,
		...lines
	].join("\n");
};

/**
 * @param {string} text what `writeScopes` wrote
 * @param {number} base what the places of shared variables start from
 * @returns {OuterScopes} the scopes
 */
const readScopes = (text, base) => {
	const [head, ...lines] = text.split("\n");
	const [strict, varScope, isInParameters, place] = head.split(" ").map(Number);
	/** @type {Scope[]} */
	const scopes = [];
	/** @type {FunctionInfo | null} */
	let info = null;
	for (let i = 0; i < lines.length; i++) {
		const [first, ...names] = lines[i].split("\t");
		const [kind, functionKind, isStrict, hasCell] = first.split(" ", 4);
		if (functionKind !== "-") {
			/** @type {FunctionInfo} */
			const around = new FunctionInfo(
				0,
				/** @type {FunctionKind} */ (functionKind),
				null,
				isStrict === "1"
			);
			around.isOuter = true;
			if (info !== null) info.parent = around;
			info = around;
		}
		const scope = new Scope(
			/** @type {ScopeKind} */ (kind),
			null,
			/** @type {FunctionInfo} */ (info)
		);
		scope.captures = Number(hasCell);
		// The last one of a function is the one it starts with.
		scope.owner.scope = scope;
		for (const name of names) {
			const [own, variableKind, place, slot, isLate] = name.split(" ", 5);
			const variable = scope.declare(own, VARIABLE_KINDS[Number(variableKind)]);
			variable.captured = Number(slot) === -1;
			variable.place = Number(place);
			variable.isLate = isLate === "1";
			variable.checked = variable.isLate;
			if (Number(slot) >= 0) variable.slot = base + Number(slot);
		}
		if (i > 0) scopes[i - 1].parent = scope;
		scopes.push(scope);
	}
	return {
		scope: scopes[0],
		strict: strict === 1,
		varScope: varScope === -1 ? null : scopes[varScope],
		isInParameters: isInParameters === 1,
		place
	};
};

/**
 * Finds which reads and writes of lexical names may come before the name is
 * initialized. A closure written after that cannot run before it, nor a
 * function declared in the same scope that nothing mentions before it.
 * @param {SyntaxTree} site the tree
 * @param {Reference[]} all every name, bound
 * @param {Set<string>} shared the names a module exports
 * @returns {void}
 */
const checkReferences = (site, all, shared) => {
	/** @type {Map<Variable, Reference[]>} */
	const uses = new Map();
	for (const reference of all) {
		const { variable } = reference;
		if (variable === null || variable.kind !== "function") continue;
		const known = uses.get(variable);
		if (known === undefined) uses.set(variable, [reference]);
		else known.push(reference);
	}
	/** @type {Map<Variable, number>} */
	const firsts = new Map();

	/**
	 * @param {FunctionInfo} from the function some code is in
	 * @param {Scope} at a scope of a function around that one
	 * @returns {number | Variable} the offset before which that code cannot run, as one of the scope's, or the function declared in it that holds the code
	 */
	const holderOf = (from, at) => {
		let info = from;
		while (info.parent !== null && info.parent !== at.owner) {
			info = info.parent;
		}
		if (
			info.node === 0 ||
			info.scope.parent !== at ||
			site.type(info.node) !== NodeType.FunctionDeclaration
		) {
			return info.start;
		}
		const id = fieldOf(site, Field.id, info.node);
		const variable = id === 0 ? undefined : at.variables.get(site.name(id));
		return variable === undefined ||
			variable.isOpen ||
			(at.kind === "program" && shared.has(variable.name))
			? 0
			: variable;
	};

	/**
	 * @param {Variable} declared a function declared in a scope
	 * @returns {number} the offset before which nothing can call it
	 */
	const firstUse = (declared) => {
		const known = firsts.get(declared);
		if (known !== undefined) return known;
		let first = Infinity;
		// It, and those of the scope that mention it.
		const callers = new Set([declared]);
		for (const variable of callers) {
			for (const { scope, start, isInitial } of uses.get(variable) || []) {
				if (isInitial) continue;
				const holder =
					scope.owner === variable.scope.owner
						? start
						: holderOf(scope.owner, variable.scope);
				if (typeof holder === "number") first = Math.min(first, holder);
				else callers.add(holder);
			}
		}
		firsts.set(declared, first);
		return first;
	};

	for (const reference of all) {
		const { variable, scope, start, isInitial } = reference;
		if (variable === null || !variable.isLexical || isInitial) continue;
		const { scope: at, ready, kept } = variable;
		// Evaluated code was told of those around it.
		if (at.owner.isOuter) continue;
		if (at.kind === "switch" || (variable.isOpen && at.owner !== scope.owner)) {
			reference.checked = true;
		} else if (at.owner === scope.owner) {
			reference.checked = start < ready;
		} else {
			const holder = holderOf(scope.owner, at);
			reference.checked =
				(typeof holder === "number" ? holder : firstUse(holder)) < kept;
		}
		if (reference.checked) variable.checked = true;
	}
};

/** @type {WeakSet<Variable>} */
const copies = new WeakSet();

/**
 * @param {Variable} variable a block's function
 * @returns {boolean} whether Annex B copies it to a `var` where it is declared
 */
const isCopied = (variable) => copies.has(variable);

/**
 * Finds what a name means.
 * @param {Reference} reference the name
 * @param {Goal} goal how the file's own names are bound
 * @returns {void}
 */
const bind = (reference, goal) => {
	const { name, scope, start } = reference;
	const isHidden = name === "this" || name === "%callee" || name === "%fields";
	/** @type {Scope | null} */
	let at = scope;
	while (at !== null) {
		// What a class extends sees its name, but none of its private ones.
		if (at.kind === "heritage" && name.startsWith("#")) {
			at = /** @type {Scope} */ (at.parent);
		} else if (at.kind === "with" && start !== NOWHERE) {
			const object = /** @type {Variable} */ (at.variables.get("%object"));
			if (object.scope.owner !== scope.owner) object.captured = true;
			reference.objects.push(object);
		} else {
			const variable = at.variables.get(name);
			// A script's own names are the global object's, or shared with other scripts.
			if (
				variable !== undefined &&
				(!(at.kind === "program" && goal === "script") || isHidden)
			) {
				reference.variable = variable;
				if (at.owner !== scope.owner) variable.captured = true;
				// An expression among the parameters may read one before its turn.
				if (
					variable.kind === "param" &&
					start !== NOWHERE &&
					start < variable.ready
				) {
					reference.checked = true;
					variable.checked = true;
				}
				if (
					variable.kind === "import" ||
					(at.owner.isOuter && variable.checked)
				) {
					reference.checked = true;
				}
				return;
			}
			const added = at.variables.get(EVAL_VARIABLES);
			if (added !== undefined && start !== NOWHERE) {
				if (at.owner !== scope.owner) added.captured = true;
				reference.objects.push(added);
			}
		}
		at = at.parent;
	}
	if (name.startsWith("#") && goal === "eval") {
		throw new SyntaxError(
			`Private field '${name}' must be declared in an enclosing class`
		);
	}
};

module.exports.DEFAULT_NAME = DEFAULT_NAME;
module.exports.EVAL_VARIABLES = EVAL_VARIABLES;
module.exports.FunctionInfo = FunctionInfo;
module.exports.Scope = Scope;
module.exports.Variable = Variable;
module.exports.analyze = analyze;
module.exports.asksStrict = asksStrict;
module.exports.fieldOf = fieldOf;
module.exports.isCopied = isCopied;
module.exports.isNameless = isNameless;
module.exports.listOf = listOf;
module.exports.namesOf = namesOf;
module.exports.readScopes = readScopes;
module.exports.targetsOf = targetsOf;
module.exports.writeScopes = writeScopes;
