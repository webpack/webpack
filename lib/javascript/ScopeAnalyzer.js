/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Haijie Xie @hai-x
*/

"use strict";

const { Field, Flag, NODE_FIELDS, NodeType, Part } = require("./data");
const {
	A,
	STATEMENT_TYPES_WITHOUT_BINDINGS,
	ScopeLog
} = require("./syntax-parser");

// cspell:ignore defun, fnames, funarg

/**
 * @typedef {"global" | "module" | "function" | "function-expression-name" | "block" | "switch" | "catch" | "with" | "for" | "class" | "class-field-initializer" | "class-static-block"} ScopeType
 */

/**
 * Each node type's name, by its number.
 * @type {string[]}
 */
const TYPE_NAMES = [];
for (const name of Object.keys(NODE_FIELDS)) {
	TYPE_NAMES[NodeType[/** @type {keyof typeof NodeType} */ (name)]] = name;
}

/**
 * One occurrence of a name in the source, which a rename rewrites in place.
 * @experimental the `{ path: true }` tap option and `webpack.javascript.syntax.scopes.ScopeIdentifier`; unstable API
 */
class ScopeIdentifier {
	/**
	 * @param {string} name the name, escapes resolved
	 * @param {number} start where it starts in the source
	 * @param {number} end where it ends
	 */
	constructor(name, start, end) {
		/** @type {string} */
		this.name = name;
		/** @type {number} */
		this.start = start;
		/** @type {number} */
		this.end = end;
	}

	/**
	 * Where it sits in the source, as the ESTree identifier it replaces held it.
	 * @deprecated read `start` and `end`
	 * @returns {[number, number]} its start and end
	 */
	get range() {
		// TODO in the next major release: remove, `start` and `end` replace it
		return [this.start, this.end];
	}
}

/**
 * A lexical scope. One shape for every kind, so the property loads in the
 * resolution loop stay monomorphic.
 * @experimental exposed as `webpack.javascript.syntax.scopes.Scope`; unstable API
 */
class Scope {
	/**
	 * @param {ScopeType} type what opened this scope
	 * @param {string} blockType the type of the node that opened it
	 * @param {number} blockStart where that node starts
	 * @param {Scope | null} upper the enclosing scope
	 * @param {boolean} isVarScope whether `var` and function declarations hoist to here
	 * @param {boolean} recordEveryReference whether every binding collects its references, not only the ones webpack reads
	 */
	constructor(
		type,
		blockType,
		blockStart,
		upper,
		isVarScope,
		recordEveryReference
	) {
		/** @type {ScopeType} */
		this.type = type;
		/** @type {string} the type of the node that opened this scope */
		this.blockType = blockType;
		/** @type {number} where that node starts */
		this.blockStart = blockStart;
		/** @type {Scope | null} */
		this.upper = upper;
		/** @type {Scope[]} */
		this.childScopes = NO_CHILD_SCOPES;
		/** @type {Variable[]} */
		this.variables = NO_VARIABLE_LIST;
		/** @type {Map<string, Variable> | undefined} the index, once this scope outgrows a scan */
		this._index = undefined;
		/** @type {Scope} the nearest enclosing scope `var` hoists to */
		this.variableScope = isVarScope
			? this
			: /** @type {Scope} */ (upper).variableScope;
		/**
		 * For a function scope with parameters, the offset where its body
		 * starts; `-1` for every other scope. Separates the two regions that
		 * share this scope, so a reference in the parameter list can be kept
		 * from resolving to a binding declared in the body - see
		 * `isHiddenBodyBinding`.
		 * @type {number}
		 */
		this.paramBoundary = -1;
		// TypeScript 7 reports a read of a same-class parameter in a constructor
		// as used before assigned; reads through a local alias pass.
		const parent = upper;
		/**
		 * Whether this scope's bindings collect their references - only the
		 * module scope, its direct children and catch scopes whose `var`s hoist
		 * to it are ever asked. See `_resolve`.
		 * @type {boolean}
		 */
		this._recorded =
			recordEveryReference ||
			type === "module" ||
			(parent !== null && parent.type === "module") ||
			(type === "catch" && this.variableScope.type === "module");
		if (parent !== null) {
			if (parent.childScopes === NO_CHILD_SCOPES) parent.childScopes = [this];
			else parent.childScopes.push(this);
		}
	}

	/**
	 * @param {string} name name to look up
	 * @returns {Variable | undefined} the binding this scope declares under that name
	 */
	getBinding(name) {
		const index = this._index;
		if (index !== undefined) return index.get(name);
		const variables = this.variables;
		for (let i = 0; i < variables.length; i++) {
			const variable = variables[i];
			if (variable.name === name) return variable;
		}
		return undefined;
	}
}

/**
 * A binding: one name declared in one scope.
 * @experimental exposed as `webpack.javascript.syntax.scopes.Variable`; unstable API
 */
class Variable {
	/**
	 * @param {string} name the declared name
	 * @param {Scope} scope the declaring scope
	 */
	constructor(name, scope) {
		/** @type {string} */
		this.name = name;
		/** @type {ScopeIdentifier[]} declaring occurrences */
		this.identifiers = NO_IDENTIFIERS;
		/** @type {Reference[]} occurrences that resolved here, at any depth */
		this.references = NO_REFERENCES;
		/** @type {Scope} */
		this.scope = scope;
	}
}

/**
 * One identifier occurrence that refers to a binding.
 * @experimental exposed as `webpack.javascript.syntax.scopes.Reference`; unstable API
 */
class Reference {
	/**
	 * @param {ScopeIdentifier} identifier the occurrence
	 * @param {Scope} from the scope the identifier was seen in
	 */
	constructor(identifier, from) {
		/** @type {ScopeIdentifier} */
		this.identifier = identifier;
		/** @type {Scope} */
		this.from = from;
		/** @type {Variable | undefined} set during resolution, absent when free */
		this.resolved = undefined;
	}
}

/**
 * Stand-ins for the collections of a scope that declares nothing and encloses
 * nothing - over half of them are one or both. Each is replaced by a real
 * collection when the scope first needs it. None of them is ever mutated.
 * @type {Variable[]}
 */
const NO_VARIABLE_LIST = [];
/** @type {Scope[]} */
const NO_CHILD_SCOPES = [];
/** @type {Reference[]} */
const NO_REFERENCES = [];
/** @type {ScopeIdentifier[]} */
const NO_IDENTIFIERS = [];

/**
 * Above this many bindings a scope indexes them in a `Map`; below it, scanning
 * the list is as fast and costs no second structure. ~96% of the scopes that
 * bind anything stay below.
 */
const INDEX_THRESHOLD = 8;

/**
 * Adds a binding to a scope, seeding its list on the first one and building an
 * index once the scope has outgrown a scan.
 * @param {Scope} scope the scope that just declared a name
 * @param {Variable} variable the binding it declared
 * @returns {void}
 */
const addBinding = (scope, variable) => {
	const variables = scope.variables;
	if (variables === NO_VARIABLE_LIST) {
		scope.variables = [variable];
		return;
	}
	variables.push(variable);
	const index = scope._index;
	if (index !== undefined) {
		index.set(variable.name, variable);
		return;
	}
	if (variables.length <= INDEX_THRESHOLD) return;
	/** @type {Map<string, Variable>} */
	const built = new Map();
	for (let i = 0; i < variables.length; i++) {
		built.set(variables[i].name, variables[i]);
	}
	scope._index = built;
};

/**
 * Whether a binding found in a function scope is invisible to a reference,
 * because the reference sits in the parameter list and the binding is declared
 * in the body.
 *
 * Parameters and body share one scope here, but the language gives them two:
 * a function with parameters evaluates them first, and only then creates the
 * environment its body declarations live in. So a parameter default reads the
 * enclosing scope, never the body.
 *
 * A name declared in *both* places is not hidden - that is what keeps the `x`
 * in `function f(x) { var x = 1; return x }` resolving to the parameter.
 * @param {Variable} variable a binding found in a function scope with parameters
 * @param {number} start where the identifier being resolved starts
 * @param {number} boundary source offset where that function's body starts
 * @returns {boolean} true when resolution must skip this binding and climb
 * @example
 * ```js
 * const x = 1;
 * function f(a = x) { const x = 2; }
 * // the default reads the outer `x`; the body's `x` does not exist yet
 * ```
 */
const isHiddenBodyBinding = (variable, start, boundary) => {
	// a reference in the body sees everything the scope holds
	if (start >= boundary) return false;
	const identifiers = variable.identifiers;
	for (let i = 0; i < identifiers.length; i++) {
		// declared in the parameter list too, so the parameters do see it
		if (identifiers[i].start < boundary) return false;
	}
	return true;
};

/** A name read in an expression. */
const SCOPE_READ = 1;
/** A read the parser takes back. */
const SCOPE_UNREAD = 2;
/** A declaration the parser states itself, over the one a check makes. */
const SCOPE_DECLARE_OWN = 4;
/** Reads a pattern target makes once more, one per default around it. */
const SCOPE_EXTRA_READS = 5;

// where a declared name binds, as the parse logs it
const BINDS_HERE = 1;
const BINDS_VAR = 2;
const BINDS_HERE_AND_ABOVE = 3;

/**
 * Statement types that provably declare nothing in the block that holds them -
 * `var` hoists past it, and the rest bind nowhere. Anything else, a syntax
 * this list has not heard of included, is assumed to declare.
 * @type {Set<number>}
 */
const STATEMENTS_WITHOUT_BINDINGS = new Set(
	Array.from(
		STATEMENT_TYPES_WITHOUT_BINDINGS,
		(name) => NodeType[/** @type {keyof typeof NodeType} */ (name)]
	)
);

/** How a pattern's names bind: declared by it, or read and written. */
const PATTERN_DEFINE = 0;
// declared and then written by an initializer
const PATTERN_DEFINE_INIT = 1;
const PATTERN_REFERENCE = 2;

/**
 * @param {number} node a node, `0` for none
 * @returns {number} the node past any parentheses around it
 */
const unparenthesized = (node) => {
	while (node !== 0 && A.type(node) === NodeType.ParenthesizedExpression) {
		node = A.field(0, Field.expression, node);
	}
	return node;
};

/**
 * @param {number} field the `Field`
 * @param {number} node a node
 * @param {number=} i the item's index, for a list
 * @returns {number} the node the field holds, past parentheses, `0` for none
 */
const childOf = (field, node, i = 0) =>
	unparenthesized(A.field(i, field, node));

/**
 * Whether a statement list needs a scope of its own to hold what it declares.
 * @param {number} owner the node holding the list
 * @param {number} field the `Field` holding the statements
 * @returns {boolean} true when a scope has to be opened for it
 */
const needsScope = (owner, field) => {
	const count = A.fieldCount(field, owner);
	for (let i = 0; i < count; i++) {
		const statement = A.field(i, field, owner);
		if (statement === 0) continue;
		const type = A.type(statement);
		if (type === NodeType.VariableDeclaration) {
			if (A.textOf(Part.kind, statement) !== "var") return true;
		} else if (type === NodeType.SwitchCase) {
			if (needsScope(statement, Field.consequent)) return true;
		} else if (!STATEMENTS_WITHOUT_BINDINGS.has(type)) {
			return true;
		}
	}
	return false;
};

/**
 * Logs the names and scopes of a tree no parse logged, as a parse with
 * `scopes` would have: a tree another parser's ESTree was written into, or
 * one a plugin built. It walks the tree once through `A`.
 */
class ScopeLogWriter {
	/**
	 * @param {ScopeLog} log the log it fills
	 */
	constructor(log) {
		/** @type {ScopeLog} */
		this.log = log;
	}

	/**
	 * @param {number} node an identifier
	 * @param {number} reads how many reads it makes
	 * @returns {void}
	 */
	_read(node, reads) {
		const start = A.start(node);
		this.log.add(SCOPE_READ, start, A.end(node), A.name(node), 0, 1);
		if (reads > 1) {
			this.log.add(SCOPE_EXTRA_READS, start, start, "", 0, reads - 1);
		}
	}

	/**
	 * @param {number} node an identifier, `0` for none
	 * @param {number} binds where it binds, a `BINDS_*`
	 * @param {number} reads how many reads it makes
	 * @returns {void}
	 */
	_declare(node, binds, reads) {
		if (node === 0 || A.type(node) !== NodeType.Identifier) return;
		this.log.add(
			SCOPE_DECLARE_OWN,
			A.start(node),
			A.end(node),
			A.name(node),
			binds,
			reads
		);
	}

	/**
	 * @param {string} type what opens it
	 * @param {number} block the node opening it
	 * @param {number} from where the names it holds start
	 * @param {number} flags `1` where `var` hoists to it, `2` where it binds `arguments` too
	 * @param {number} paramBoundary where a function's body starts, `-1` without parameters
	 * @returns {void}
	 */
	_scope(type, block, from, flags, paramBoundary) {
		this.log.scope(
			type,
			TYPE_NAMES[A.type(block)],
			A.start(block),
			from,
			A.end(block),
			flags,
			paramBoundary
		);
	}

	/**
	 * @param {number} node a property whose value is its key's name
	 * @returns {void}
	 */
	_shorthand(node) {
		let value = childOf(Field.value, node);
		if (A.type(value) === NodeType.AssignmentPattern) {
			value = childOf(Field.left, value);
		}
		this.log.shorthand(A.start(value));
	}

	/**
	 * Logs a pattern's names, then walks what it evaluates.
	 * @param {number} node the pattern, `0` for none
	 * @param {number} mode a `PATTERN_*`
	 * @param {number} binds where its names bind, for a declaring mode
	 * @param {number} defaults how many defaults it sits under
	 * @returns {void}
	 */
	_pattern(node, mode, binds, defaults) {
		if (node === 0) return;
		switch (A.type(node)) {
			case NodeType.Identifier:
				if (mode === PATTERN_REFERENCE) {
					this._read(node, defaults + 1);
				} else {
					this._declare(
						node,
						binds,
						mode === PATTERN_DEFINE_INIT ? defaults + 1 : defaults
					);
				}
				return;
			case NodeType.ObjectPattern:
			case NodeType.ObjectExpression:
				this._patternList(node, Field.properties, mode, binds, defaults);
				return;
			case NodeType.ArrayPattern:
			case NodeType.ArrayExpression:
				this._patternList(node, Field.elements, mode, binds, defaults);
				return;
			case NodeType.Property:
				if (A.flag(Flag.shorthand, node)) this._shorthand(node);
				if (A.flag(Flag.computed, node)) this._visit(childOf(Field.key, node));
				this._pattern(childOf(Field.value, node), mode, binds, defaults);
				return;
			case NodeType.AssignmentPattern:
			case NodeType.AssignmentExpression:
				this._pattern(childOf(Field.left, node), mode, binds, defaults + 1);
				this._visit(childOf(Field.right, node));
				return;
			case NodeType.RestElement:
			case NodeType.SpreadElement:
				this._pattern(childOf(Field.argument, node), mode, binds, defaults);
				return;
			default:
				this._visit(node);
		}
	}

	/**
	 * @param {number} owner the pattern holding the list
	 * @param {number} field the `Field` holding it
	 * @param {number} mode a `PATTERN_*`
	 * @param {number} binds where its names bind
	 * @param {number} defaults how many defaults it sits under
	 * @returns {void}
	 */
	_patternList(owner, field, mode, binds, defaults) {
		const count = A.fieldCount(field, owner);
		for (let i = 0; i < count; i++) {
			this._pattern(childOf(field, owner, i), mode, binds, defaults);
		}
	}

	/**
	 * @param {number} owner the node holding the list
	 * @param {number} field the `Field` holding it
	 * @returns {void}
	 */
	_visitList(owner, field) {
		const count = A.fieldCount(field, owner);
		for (let i = 0; i < count; i++) {
			const child = childOf(field, owner, i);
			if (child !== 0) this._visit(child);
		}
	}

	/**
	 * @param {number} owner the node holding the child
	 * @param {number} field the `Field` holding it
	 * @returns {void}
	 */
	_visitChild(owner, field) {
		const child = childOf(field, owner);
		if (child !== 0) this._visit(child);
	}

	/**
	 * @param {number} node a function
	 * @param {number} type its type
	 * @returns {void}
	 */
	_function(node, type) {
		const id = childOf(Field.id, node);
		const start = A.start(node);
		if (type !== NodeType.ArrowFunctionExpression) {
			this._declare(id, BINDS_HERE, 0);
		}
		const body = childOf(Field.body, node);
		const params = A.fieldCount(Field.params, node);
		for (let i = 0; i < params; i++) {
			this._pattern(
				childOf(Field.params, node, i),
				PATTERN_DEFINE,
				BINDS_HERE,
				0
			);
		}
		// the body block is the function's scope, so it opens none of its own
		if (A.type(body) === NodeType.BlockStatement) {
			this._visitList(body, Field.body);
		} else {
			this._visit(body);
		}
		this._scope(
			"function",
			node,
			id !== 0 ? A.end(id) : start,
			type === NodeType.ArrowFunctionExpression ? 1 : 3,
			params !== 0 ? A.start(body) : -1
		);
		if (id !== 0 && type === NodeType.FunctionExpression) {
			this._scope("function-expression-name", node, start, 0, -1);
		}
	}

	/**
	 * @param {number} node a class
	 * @param {number} type its type
	 * @returns {void}
	 */
	_class(node, type) {
		const id = childOf(Field.id, node);
		this._declare(
			id,
			type === NodeType.ClassDeclaration ? BINDS_HERE_AND_ABOVE : BINDS_HERE,
			0
		);
		this._visitChild(node, Field.superClass);
		this._visitChild(node, Field.body);
		this._scope("class", node, A.start(node), 0, -1);
	}

	/**
	 * @param {number} node a `for...in` or `for...of`
	 * @returns {void}
	 */
	_forIn(node) {
		const left = childOf(Field.left, node);
		if (A.type(left) === NodeType.VariableDeclaration) {
			const kind = A.textOf(Part.kind, left);
			const declarator = childOf(Field.declarations, left);
			const id = childOf(Field.id, declarator);
			// the loop writes the declared name each round, so it reads once more
			this._pattern(
				id,
				PATTERN_DEFINE_INIT,
				kind === "var" ? BINDS_VAR : BINDS_HERE,
				0
			);
			// a sloppy `for (var a = b in c)` initializer reads `b`
			this._visitChild(declarator, Field.init);
		} else {
			this._pattern(left, PATTERN_REFERENCE, 0, 0);
		}
		this._visitChild(node, Field.right);
		this._visitChild(node, Field.body);
		if (
			A.type(left) === NodeType.VariableDeclaration &&
			A.textOf(Part.kind, left) !== "var"
		) {
			this._scope("for", node, A.start(node), 0, -1);
		}
	}

	/**
	 * @param {number} node a node
	 * @returns {void}
	 */
	_visit(node) {
		const type = A.type(node);
		switch (type) {
			case NodeType.Identifier:
				this._read(node, 1);
				return;
			case NodeType.Literal:
			case NodeType.ThisExpression:
			case NodeType.BreakStatement:
			case NodeType.ContinueStatement:
			case NodeType.MetaProperty:
			case NodeType.PrivateIdentifier:
			case NodeType.Super:
			case NodeType.EmptyStatement:
			case NodeType.DebuggerStatement:
			case NodeType.ExportAllDeclaration:
			case NodeType.TemplateElement:
				return;
			case NodeType.MemberExpression:
				this._visitChild(node, Field.object);
				// `a.b` reads `a`; `b` is a property name, not a binding
				if (A.flag(Flag.computed, node)) this._visitChild(node, Field.property);
				return;
			case NodeType.Property:
				if (A.flag(Flag.shorthand, node)) this._shorthand(node);
				if (A.flag(Flag.computed, node)) this._visitChild(node, Field.key);
				this._visitChild(node, Field.value);
				return;
			case NodeType.MethodDefinition:
				if (A.flag(Flag.computed, node)) this._visitChild(node, Field.key);
				this._visitChild(node, Field.value);
				return;
			case NodeType.PropertyDefinition: {
				if (A.flag(Flag.computed, node)) this._visitChild(node, Field.key);
				const value = childOf(Field.value, node);
				if (value !== 0) {
					// each field initializer runs in its own scope
					this._visit(value);
					this._scope("class-field-initializer", value, A.start(value), 1, -1);
				}
				return;
			}
			case NodeType.StaticBlock:
				this._visitList(node, Field.body);
				this._scope("class-static-block", node, A.start(node), 1, -1);
				return;
			case NodeType.BlockStatement:
				this._visitList(node, Field.body);
				if (needsScope(node, Field.body)) {
					this._scope("block", node, A.start(node), 0, -1);
				}
				return;
			case NodeType.SwitchStatement: {
				const discriminant = childOf(Field.discriminant, node);
				this._visit(discriminant);
				this._visitList(node, Field.cases);
				if (needsScope(node, Field.cases)) {
					this._scope("switch", node, A.end(discriminant), 0, -1);
				}
				return;
			}
			case NodeType.ForStatement: {
				const init = childOf(Field.init, node);
				if (init !== 0) this._visit(init);
				this._visitChild(node, Field.test);
				this._visitChild(node, Field.update);
				this._visitChild(node, Field.body);
				if (
					init !== 0 &&
					A.type(init) === NodeType.VariableDeclaration &&
					A.textOf(Part.kind, init) !== "var"
				) {
					this._scope("for", node, A.start(node), 0, -1);
				}
				return;
			}
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement:
				this._forIn(node);
				return;
			case NodeType.VariableDeclaration: {
				// `var` hoists to the nearest function-like scope, everything
				// else binds right here
				const binds =
					A.textOf(Part.kind, node) === "var" ? BINDS_VAR : BINDS_HERE;
				const count = A.fieldCount(Field.declarations, node);
				for (let i = 0; i < count; i++) {
					const declarator = A.field(i, Field.declarations, node);
					const init = childOf(Field.init, declarator);
					this._pattern(
						childOf(Field.id, declarator),
						init !== 0 ? PATTERN_DEFINE_INIT : PATTERN_DEFINE,
						binds,
						0
					);
					if (init !== 0) this._visit(init);
				}
				return;
			}
			case NodeType.AssignmentExpression: {
				const left = childOf(Field.left, node);
				const leftType = A.type(left);
				if (
					A.textOf(Part.operator, node) === "=" &&
					(leftType === NodeType.ObjectPattern ||
						leftType === NodeType.ArrayPattern)
				) {
					this._pattern(left, PATTERN_REFERENCE, 0, 0);
				} else {
					// `x += 1` reads and writes the same binding
					this._visit(left);
				}
				this._visitChild(node, Field.right);
				return;
			}
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				this._function(node, type);
				return;
			case NodeType.ClassDeclaration:
			case NodeType.ClassExpression:
				this._class(node, type);
				return;
			case NodeType.CatchClause: {
				this._pattern(
					childOf(Field.param, node),
					PATTERN_DEFINE,
					BINDS_HERE,
					0
				);
				this._visitChild(node, Field.body);
				this._scope("catch", node, A.start(node), 0, -1);
				return;
			}
			case NodeType.WithStatement: {
				this._visitChild(node, Field.object);
				const body = childOf(Field.body, node);
				this._visit(body);
				this._scope("with", node, A.start(body), 0, -1);
				return;
			}
			case NodeType.ImportDeclaration: {
				// every specifier introduces a local binding; the source is a
				// literal and attributes hold no references
				const count = A.fieldCount(Field.specifiers, node);
				for (let i = 0; i < count; i++) {
					const specifier = A.field(i, Field.specifiers, node);
					this._declare(childOf(Field.local, specifier), BINDS_HERE, 0);
				}
				return;
			}
			case NodeType.ExportNamedDeclaration: {
				if (A.field(0, Field.source, node) !== 0) return;
				const declaration = childOf(Field.declaration, node);
				if (declaration !== 0) {
					this._visit(declaration);
					return;
				}
				const count = A.fieldCount(Field.specifiers, node);
				for (let i = 0; i < count; i++) {
					// `export { x }` reads `x`; the exported name is not a binding
					const local = childOf(
						Field.local,
						A.field(i, Field.specifiers, node)
					);
					if (A.type(local) === NodeType.Identifier) this._read(local, 1);
				}
				return;
			}
			case NodeType.LabeledStatement:
				// labels share the identifier node type but are not bindings
				this._visitChild(node, Field.body);
				return;
			default: {
				const children = A.children(node);
				for (let i = 0; i < children.length; i++) {
					const child = unparenthesized(children[i]);
					if (child !== 0) this._visit(child);
				}
			}
		}
	}
}

/**
 * Puts a parse's events in source order: most arrive in it, so each is
 * appended, and one logged late, as a class's name after its body, is put
 * after the ones starting where it does by a binary search and one native move.
 * @param {number[]} starts where each event's name starts
 * @param {number} count how many events there are
 * @returns {Int32Array} the events in source order
 */
const sortEvents = (starts, count) => {
	const order = new Int32Array(count);
	let last = -1;
	for (let i = 0; i < count; i++) {
		const start = starts[i];
		if (start >= last) {
			order[i] = i;
			last = start;
			continue;
		}
		let low = 0;
		let high = i;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (starts[order[middle]] <= start) low = middle + 1;
			else high = middle;
		}
		order.copyWithin(low + 1, low, i);
		order[low] = i;
	}
	return order;
};

/**
 * Puts a parse's scopes in source order, a scope before the ones inside it.
 * A parse logs a scope as it ends, so of two over the same interval the one
 * logged later holds the other.
 * @param {number[]} scopeStarts where each scope's names start
 * @param {number[]} scopeEnds where they end
 * @param {number} count how many scopes there are
 * @returns {Int32Array} the scopes in that order
 */
const sortScopes = (scopeStarts, scopeEnds, count) => {
	/** @type {number[]} */
	const order = [];
	for (let i = 0; i < count; i++) order.push(i);
	order.sort(
		(a, b) =>
			scopeStarts[a] - scopeStarts[b] || scopeEnds[b] - scopeEnds[a] || b - a
	);
	return Int32Array.from(order);
};

/**
 * Makes the `Scope` of one a parse logged, inside the one around it.
 * @param {ScopeLog} log the parse's log
 * @param {number} index the scope's index in it
 * @param {Scope} upper the scope around it
 * @param {boolean} recordEveryReference whether every binding collects its references
 * @returns {Scope} the scope
 */
const openScope = (log, index, upper, recordEveryReference) => {
	const flags = log.scopeFlags[index];
	const scope = new Scope(
		/** @type {ScopeType} */ (log.scopeTypes[index]),
		log.blockTypes[index],
		log.blockStarts[index],
		upper,
		(flags & 1) !== 0,
		recordEveryReference
	);
	scope.paramBoundary = log.paramBoundaries[index];
	if ((flags & 2) !== 0) {
		// every non-arrow function has an implicit `arguments`
		addBinding(scope, new Variable("arguments", scope));
	}
	return scope;
};

/**
 * Declares a name in a scope, reusing the binding when it already exists
 * (`var x; var x;`, a function and its hoisted declaration, and so on).
 * @param {Scope} scope scope to declare in
 * @param {ScopeIdentifier} occurrence the declaring occurrence
 * @returns {void}
 */
const define = (scope, occurrence) => {
	const name = occurrence.name;
	let variable = scope.getBinding(name);
	if (variable === undefined) {
		variable = new Variable(name, scope);
		addBinding(scope, variable);
	}
	if (variable.identifiers === NO_IDENTIFIERS) {
		variable.identifiers = [occurrence];
	} else {
		variable.identifiers.push(occurrence);
	}
};

/**
 * Stacks a scope's bindings on their names, as the sweep enters it.
 * @param {Map<string, Variable[]>} visible the bindings of the open scopes, by name
 * @param {Scope} scope the scope entered
 * @returns {void}
 */
const enterScope = (visible, scope) => {
	const variables = scope.variables;
	for (let i = 0; i < variables.length; i++) {
		const variable = variables[i];
		const bindings = visible.get(variable.name);
		if (bindings === undefined) visible.set(variable.name, [variable]);
		else bindings.push(variable);
	}
};

/**
 * Takes a scope's bindings off their names, as the sweep leaves it.
 * @param {Map<string, Variable[]>} visible the bindings of the open scopes, by name
 * @param {Scope} scope the scope left
 * @returns {void}
 */
const leaveScope = (visible, scope) => {
	const variables = scope.variables;
	for (let i = 0; i < variables.length; i++) {
		/** @type {Variable[]} */ (visible.get(variables[i].name)).pop();
	}
};

/**
 * @typedef {object} FoldedNames
 * @property {Int32Array} firsts each name's first event, in source order
 * @property {Int32Array} nameStarts where each name starts
 * @property {Uint8Array} whereBinds where each binds, `0` for a name it only reads
 * @property {Uint8Array} readCounts how many reads each makes
 * @property {number} total how many names there are
 */

/**
 * Folds a parse's events at each start into one name: a declaration over the
 * reads its expression parse logged first, a take-back over a read.
 * @param {ScopeLog} log the parse's log
 * @returns {FoldedNames} the names, in source order
 */
const foldNameEvents = (log) => {
	const { infos, starts, count } = log;
	const order = sortEvents(starts, count);
	/** @type {Int32Array} each name's first event, in source order */
	const firsts = new Int32Array(count);
	/** @type {Int32Array} where each name starts */
	const nameStarts = new Int32Array(count);
	/** @type {Uint8Array} where each binds, `0` for a name it only reads */
	const whereBinds = new Uint8Array(count);
	/** @type {Uint8Array} how many reads each makes */
	const readCounts = new Uint8Array(count);
	let total = 0;
	for (let i = 0; i < count;) {
		const first = order[i];
		const start = starts[first];
		let declared = 0;
		let own = false;
		let declaredReads = 0;
		let read = 0;
		let extra = 0;
		let unread = false;
		let event = first;
		do {
			const info = infos[event];
			const kind = info & 7;
			if (kind === SCOPE_READ) {
				read = 1;
			} else if (kind === SCOPE_UNREAD) {
				unread = true;
			} else if (kind === SCOPE_EXTRA_READS) {
				extra += info >> 5;
			} else if (kind === SCOPE_DECLARE_OWN || !own) {
				own = kind === SCOPE_DECLARE_OWN;
				declared = (info >> 3) & 3;
				declaredReads = info >> 5;
			}
			i++;
		} while (i < count && starts[(event = order[i])] === start);
		const made = declared !== 0 ? declaredReads : unread ? 0 : read + extra;
		if (declared === 0 && made === 0) continue;
		firsts[total] = first;
		nameStarts[total] = start;
		whereBinds[total] = declared;
		readCounts[total++] = made;
	}
	return { firsts, nameStarts, whereBinds, readCounts, total };
};

/**
 * Where a sweep through the logged scopes in source order is: the scopes
 * holding its position, and the next scope to open.
 */
class ScopeSweep {
	/**
	 * @param {ScopeLog} log the parse's log
	 * @param {Int32Array} order the logged scopes in source order
	 * @param {Scope[]} made each logged scope's `Scope`, by its index in the log
	 * @param {Scope} moduleScope the module body scope
	 */
	constructor(log, order, made, moduleScope) {
		/** @type {ScopeLog} */
		this.log = log;
		/** @type {Int32Array} */
		this.order = order;
		/** @type {Scope[]} */
		this.made = made;
		/** @type {Scope} */
		this.moduleScope = moduleScope;
		/** @type {number[]} the logged scopes holding the position, innermost last */
		this.open = [];
		/** @type {number} the next scope of `order` to open */
		this.next = 0;
		/** @type {number} where that scope starts */
		this.nextFrom = order.length > 0 ? log.scopeStarts[order[0]] : Infinity;
		/** @type {number} where the innermost open scope ends */
		this.to = Infinity;
		/** @type {Scope} the innermost open scope */
		this.scope = moduleScope;
	}

	/**
	 * @returns {Scope} the innermost open scope
	 */
	innermost() {
		const { open } = this;
		return open.length > 0
			? this.made[open[open.length - 1]]
			: this.moduleScope;
	}
}

/**
 * Moves the declaring sweep to a name's start, making each scope it enters
 * inside the one around it; `Infinity` makes the scopes after every name.
 * @param {ScopeSweep} sweep the sweep
 * @param {number} start where the name starts
 * @param {boolean} recordEveryReference whether every binding collects its references
 * @returns {void}
 */
const declaringSweepTo = (sweep, start, recordEveryReference) => {
	const { log, order, made, open } = sweep;
	const { scopeStarts, scopeEnds } = log;
	const count = order.length;
	// scopes open in source order, so each is made inside the one around it
	while (sweep.next < count && start >= sweep.nextFrom) {
		const index = order[sweep.next++];
		sweep.nextFrom =
			sweep.next < count ? scopeStarts[order[sweep.next]] : Infinity;
		const end = scopeEnds[index];
		while (open.length > 0 && scopeEnds[open[open.length - 1]] < end) {
			open.pop();
		}
		made[index] = openScope(
			log,
			index,
			sweep.innermost(),
			recordEveryReference
		);
		open.push(index);
	}
	if (start === Infinity) return;
	while (open.length > 0 && scopeEnds[open[open.length - 1]] <= start) {
		open.pop();
	}
	sweep.scope = sweep.innermost();
	sweep.to = open.length > 0 ? scopeEnds[open[open.length - 1]] : Infinity;
};

/**
 * Declares one name where it binds, as a `var` an inner block declares
 * lands among its function's own.
 * @param {Scope} scope the innermost scope holding it
 * @param {number} where where it binds
 * @param {ScopeIdentifier} occurrence the declaring occurrence
 * @returns {void}
 */
const declareOccurrence = (scope, where, occurrence) => {
	if (where === BINDS_VAR) {
		define(scope.variableScope, occurrence);
	} else if (where === BINDS_HERE_AND_ABOVE) {
		define(/** @type {Scope} */ (scope.upper), occurrence);
		define(scope, occurrence);
	} else {
		define(scope, occurrence);
	}
};

/**
 * Moves the resolving sweep to a read's start: entering a scope stacks its
 * bindings on their names, leaving one takes them off.
 * @param {ScopeSweep} sweep the sweep
 * @param {Map<string, Variable[]>} visible the bindings of the open scopes, by name, innermost last
 * @param {number} start where the read starts
 * @returns {void}
 */
const resolvingSweepTo = (sweep, visible, start) => {
	const { log, order, made, open } = sweep;
	const { scopeStarts, scopeEnds } = log;
	const count = order.length;
	while (start >= sweep.nextFrom) {
		const index = order[sweep.next++];
		sweep.nextFrom =
			sweep.next < count ? scopeStarts[order[sweep.next]] : Infinity;
		const end = scopeEnds[index];
		while (open.length > 0 && scopeEnds[open[open.length - 1]] < end) {
			leaveScope(visible, made[/** @type {number} */ (open.pop())]);
		}
		enterScope(visible, made[index]);
		open.push(index);
	}
	while (open.length > 0 && scopeEnds[open[open.length - 1]] <= start) {
		leaveScope(visible, made[/** @type {number} */ (open.pop())]);
	}
	sweep.to = open.length > 0 ? scopeEnds[open[open.length - 1]] : Infinity;
};

/**
 * The binding a read at `start` resolves to, the innermost on its name's
 * stack a function's parameters can see.
 * @param {Variable[] | undefined} bindings the bindings of the open scopes on the name, innermost last
 * @param {number} start where the read starts
 * @returns {Variable | undefined} the binding, or undefined for a free name
 */
const resolveBinding = (bindings, start) => {
	if (bindings === undefined) return undefined;
	for (let j = bindings.length - 1; j >= 0; j--) {
		const binding = bindings[j];
		const boundary = binding.scope.paramBoundary;
		// `-1` is every scope but a function scope with parameters, so the
		// common case is one integer compare and no call
		if (boundary === -1 || !isHiddenBodyBinding(binding, start, boundary)) {
			return binding;
		}
	}
	return undefined;
};

/**
 * Records a name's reads: each as a reference of its binding, or a free one.
 * @param {ScopeIdentifier} occurrence the read occurrence
 * @param {Scope} from the scope it is read in
 * @param {Variable | undefined} variable its binding, or undefined
 * @param {number} readCount how many reads it makes
 * @param {Reference[]} unresolved the free references, added to
 * @returns {void}
 */
const recordReads = (occurrence, from, variable, readCount, unresolved) => {
	for (let read = 0; read < readCount; read++) {
		const reference = new Reference(occurrence, from);
		if (variable === undefined) {
			unresolved.push(reference);
			continue;
		}
		reference.resolved = variable;
		if (variable.references === NO_REFERENCES) {
			variable.references = [reference];
		} else {
			variable.references.push(reference);
		}
	}
};

/**
 * @typedef {object} ScopeAnalysis
 * @property {Scope} globalScope the outermost scope
 * @property {Scope} moduleScope the module body scope, where top-level declarations live
 * @property {Reference[]} unresolvedReferences every identifier that resolved to no binding - the module's free names
 * @property {Set<number>} shorthandIdentifierStarts where each shorthand property's identifier starts, so a rename can write `name: newName` without the tree
 */

/**
 * Analyses a program of the tree `A` reads as a strict ES module, from the log
 * a parse with `scopes` kept, else by a walk. Only the module scope, its direct
 * children and catch scopes whose `var`s hoist to it collect references;
 * `recordEveryReference` widens that.
 * @param {number} program the program to analyse
 * @param {boolean=} recordEveryReference whether every binding collects its references
 * @returns {ScopeAnalysis} the scope tree and the module's free references
 * @experimental exposed as `webpack.javascript.syntax.scopes.analyzeScope`; unstable API
 */
const analyzeScope = (program, recordEveryReference = false) => {
	const tree = A._tree;
	let log = tree._scopeLog;
	tree._scopeLog = null;
	if (log === null) {
		if (tree._typescript) {
			throw new Error(
				'javascript syntax: analyzeScope() reads no scopes of a full TypeScript tree; parse with `typescript: "strip"`'
			);
		}
		// a tree no parse with `scopes` wrote logs its names by a walk
		log = new ScopeLog();
		new ScopeLogWriter(log)._visitList(program, Field.body);
	}
	return analyzeScopeLog(log, tree._starts[program], recordEveryReference);
};

/**
 * Logs the scopes of a program of the tree `A` reads that no parse logged, as
 * a parse with `scopes` would have: a tree another parser's ESTree was written into.
 * @param {number} program the program to log
 * @param {ScopeLog} log the log it fills, emptied first
 * @returns {void}
 */
const logScopes = (program, log) => {
	log.reset();
	new ScopeLogWriter(log)._visitList(program, Field.body);
};

/**
 * Analyses a program from its scope log alone, without its tree: a log a
 * worker thread's parse wrote serves as well as this thread's.
 * @param {ScopeLog} log the log the parse wrote
 * @param {number} programStart where the program starts
 * @param {boolean=} recordEveryReference whether every binding collects its references
 * @returns {ScopeAnalysis} the scope tree and the module's free references
 */
const analyzeScopeLog = (log, programStart, recordEveryReference = false) => {
	const globalScope = new Scope(
		"global",
		"Program",
		programStart,
		null,
		true,
		recordEveryReference
	);
	const moduleScope = new Scope(
		"module",
		"Program",
		programStart,
		globalScope,
		true,
		recordEveryReference
	);

	const { names, ends } = log;
	const { firsts, nameStarts, whereBinds, readCounts, total } =
		foldNameEvents(log);

	// declare every name first, in source order, as a `var` an inner block
	// declares lands among its function's own
	const scopeOrder = sortScopes(log.scopeStarts, log.scopeEnds, log.scopeCount);
	/** @type {Scope[]} each logged scope's `Scope`, by its index in the log */
	const made = [];
	/** @type {ScopeIdentifier[]} each declaring occurrence */
	const occurrences = [];
	/** @type {Int32Array} where each name's occurrence is in `occurrences`, from 1 */
	const occurrenceOf = new Int32Array(total);
	let sweep = new ScopeSweep(log, scopeOrder, made, moduleScope);
	for (let i = 0; i < total; i++) {
		const where = whereBinds[i];
		if (where === 0) continue;
		const start = nameStarts[i];
		if (start >= sweep.to || start >= sweep.nextFrom) {
			declaringSweepTo(sweep, start, recordEveryReference);
		}
		const first = firsts[i];
		const occurrence = new ScopeIdentifier(names[first], start, ends[first]);
		occurrenceOf[i] = occurrences.push(occurrence);
		declareOccurrence(sweep.scope, where, occurrence);
	}
	// the scopes after the last declaration
	declaringSweepTo(sweep, Infinity, recordEveryReference);

	// then resolve every read in source order: entering a scope stacks its
	// bindings on their names, so a read finds the innermost on its name's stack
	/** @type {Map<string, Variable[]>} the bindings of the open scopes, by name, innermost last */
	const visible = new Map();
	enterScope(visible, moduleScope);
	/** @type {Reference[]} */
	const unresolved = [];
	sweep = new ScopeSweep(log, scopeOrder, made, moduleScope);
	for (let i = 0; i < total; i++) {
		const readCount = readCounts[i];
		if (readCount === 0) continue;
		const start = nameStarts[i];
		if (start >= sweep.to || start >= sweep.nextFrom) {
			resolvingSweepTo(sweep, visible, start);
		}
		const slot = occurrenceOf[i];
		const first = firsts[i];
		const name = slot !== 0 ? occurrences[slot - 1].name : names[first];
		const variable = resolveBinding(visible.get(name), start);
		// most reads resolve into a scope nothing reads back, so the
		// `Reference` and its occurrence are made only where one is kept
		if (variable !== undefined && !variable.scope._recorded) continue;
		recordReads(
			slot !== 0
				? occurrences[slot - 1]
				: new ScopeIdentifier(name, start, ends[first]),
			sweep.innermost(),
			variable,
			readCount,
			unresolved
		);
	}

	/** @type {Set<number>} */
	const shorthandStarts = new Set();
	const { shorthands, shorthandCount } = log;
	for (let i = 0; i < shorthandCount; i++) shorthandStarts.add(shorthands[i]);
	return {
		globalScope,
		moduleScope,
		unresolvedReferences: unresolved,
		shorthandIdentifierStarts: shorthandStarts
	};
};

/** @typedef {{ name: string, definition: TreeDefinition }} NamedIdentifier a name as the mangler reads it: as written, and its definition */

// How a minifier definition's name was declared, one code per kind of
// the printer's declaring symbol; a global is a name nothing declares.
const DECLARES_VAR = 1;
const DECLARES_FUNARG = 2;
const DECLARES_LET = 3;
const DECLARES_CONST = 4;
const DECLARES_USING = 5;
const DECLARES_CATCH = 6;
const DECLARES_IMPORT = 7;

// What a name one long saves taking the name spelled beside it: a key's `:`
// and the name, or an import's or export's ` as ` and the name.
const SHORTHAND_SAVING = 2;
const AS_SAVING = 5;
// `spelledNames` collecting the names a key spells too, not only a module's.
const SPELLED_KEYS = 2;
// Pattern keys only, beyond the names imports and exports spell.
const SPELLED_PATTERN_KEYS = 3;
// A name the mangler may hand out as it is spelled: one ASCII identifier, so it
// prints bare and costs a byte a character.
const SPELLABLE_NAME = /^[A-Za-z_$][\w$]*$/;
// Names no binding may take in strict code, a module's, beyond the keywords.
const NAMES_NO_BINDING_TAKES = new Set([
	"arguments",
	"await",
	"enum",
	"eval",
	"implements",
	"interface",
	"let",
	"package",
	"private",
	"protected",
	"public",
	"static",
	"yield"
]);
// A legacy octal escape or `\8` or `\9`, which strict code rejects.
const OCTAL_ESCAPE = /(?:^|[^\\])(?:\\\\)*\\(?:0\d|[1-9])/;
const DECLARES_DEFUN = 8;
const DECLARES_LAMBDA = 9;
const DECLARES_CLASS = 10;
const DECLARES_DEF_CLASS = 11;
const DECLARES_GLOBAL = 12;

// What the minifier's analysis records of a name read, replayed once all is
// declared.
const REFERENCE_CALLED = 1;
const REFERENCE_EXPORTED = 1 << 1;
const REFERENCE_FROM_MODULE = 1 << 2;
const REFERENCE_CATCH = 1 << 3;
// The name is written: assigned, updated or a loop's or pattern's target.
const REFERENCE_WRITTEN = 1 << 4;
// The name is a shorthand property's value, which spells its key too.
const REFERENCE_SHORTHAND = 1 << 5;
// The name is what a call calls, not a `new` or a tag.
const REFERENCE_CALLEE = 1 << 6;
// The name is what a call passing nothing calls.
const REFERENCE_CALLED_BARE = 1 << 7;
// The name is what a tagged template calls.
const REFERENCE_TAG = 1 << 8;
// The name is what a call passing nothing or only names calls, the call a
// statement.
const REFERENCE_CALLED_ALONE = 1 << 9;
// The name is written past a statement always leaving its list, never run.
const REFERENCE_UNREACHED = 1 << 10;
// The original identifier calls normally outside a standalone call statement.
const REFERENCE_ORDINARY_CALLEE = 1 << 11;
// A direct heritage read in an empty class held by an ordinary static field.
const REFERENCE_STATIC_HERITAGE = 1 << 12;
// An ordinary callee whose call is a standalone statement.
const REFERENCE_ORDINARY_STATEMENT = 1 << 13;
// A function can pass its own name as an argument at its sole invocation.
const REFERENCE_ARGUMENT = 1 << 14;

// The statements after which nothing in their list runs.
const LEAVES_LIST = new Uint8Array(256);
for (const type of [
	NodeType.ReturnStatement,
	NodeType.ThrowStatement,
	NodeType.BreakStatement,
	NodeType.ContinueStatement
]) {
	LEAVES_LIST[type] = 1;
}

// How an `export` naming a definition keeps its name.
const EXPORT_KEEP_NAME = 1;
const EXPORT_WANT_MANGLE = 2;

// Past this many definitions a scope's `enclosed` is also held as a set, so
// adding one stops scanning the list: a bundle's toplevel reaches thousands.
const ENCLOSED_INDEX_THRESHOLD = 16;
// How many functions may move one into the next: each level is walked again by
// what it holds and recursed into by the printer, while real code nests under 10.
const MAX_MOVED_DEPTH = 32;
// What a helper's value may do before a read of a parameter: run code, read
// what code may change, throw; and whether the read may not run at all.
const RUNS_CODE = 1;
const READS_STATE = 2;
const MAY_THROW = 4;
const RUNS_MAYBE = 8;
// How an argument may move to its parameter's read in a helper's value.
const ARGUMENT_FIXED = 0;
const ARGUMENT_PURE = 1;
const ARGUMENT_THROWS = 2;
const ARGUMENT_RUNS = 3;
// The characters a call costs beside its arguments, `f()`, and how many more
// an inlined helper's copies may print than its declarator: alike copies
// compress well, and gzip measured smaller up to 30, larger from 45.
const HELPER_CALL_SIZE = 4;
// How a name holds an object made there: plain, or with getters that may run.
const MADE_PLAIN = 1;
const MADE_ACCESSORS = 2;
// The initializers making an object, never `null` or `undefined`.
/** @type {Set<number>} */
const MADE_OBJECT_TYPES = new Set([
	NodeType.NewExpression,
	NodeType.ObjectExpression,
	NodeType.ArrayExpression,
	NodeType.FunctionExpression,
	NodeType.ArrowFunctionExpression,
	NodeType.ClassExpression
]);
const HELPER_SLACK = 30;
/** @type {WeakMap<MinifierVariable[], Set<MinifierVariable>>} */
const enclosedIndexes = new WeakMap();

/**
 * Adds a definition to a scope's `enclosed` unless it is there. The list is
 * the record, since a cloned scope copies it; the set only answers membership.
 * @param {MinifierScope} scope a scope
 * @param {MinifierVariable} definition a definition it reaches
 * @returns {void}
 */
const encloseUnique = (scope, definition) => {
	const { enclosed } = scope;
	if (enclosed.length < ENCLOSED_INDEX_THRESHOLD) {
		if (!enclosed.includes(definition)) enclosed.push(definition);
		return;
	}
	let index = enclosedIndexes.get(enclosed);
	if (index === undefined || index.size !== enclosed.length) {
		index = new Set(enclosed);
		enclosedIndexes.set(enclosed, index);
	}
	if (index.has(definition)) return;
	index.add(definition);
	enclosed.push(definition);
};

/**
 * @param {number} node a literal
 * @returns {number} about how many characters it prints, however its source spells it
 */
const literalSize = (node) => {
	const value = A.value(node);
	return typeof value === "string"
		? value.length + 2
		: typeof value === "number"
			? String(value).length
			: A.end(node) - A.start(node);
};

/**
 * A scope as the minifier reads it: the printer's, which opens one for every block
 * and loop, besides what it names in.
 */
class MinifierScope extends Scope {
	/**
	 * @param {ScopeType} type what opened this scope
	 * @param {number} node the node opening it
	 * @param {MinifierScope | null} upper the enclosing scope
	 * @param {boolean} isVarScope whether `var` and function declarations hoist to here
	 */
	constructor(type, node, upper, isVarScope) {
		super(type, "", -1, upper, isVarScope, false);
		/** @type {number} */
		this.node = node;
		/** @type {MinifierVariable[]} the definitions it or a scope inside it reads, in the order first read */
		this.enclosed = [];
		/** @type {number} how many names it has handed out, less one */
		this.cname = -1;
		/** @type {boolean} whether a direct `eval` can reach its names */
		this.usesEval = false;
		/** @type {boolean} whether a `with` can reach its names */
		this.usesWith = false;
		/** @type {Set<string> | null} the names a `with` body inside spells, null where unknown */
		this.withNames = null;
		/** @type {Set<string> | null} its names that keep a block's function of the same name, which nothing renames, from hoisting */
		this.hoistBlockers = null;
		/** @type {MinifierVariable | null} a function expression's own name */
		this.functionName = null;
		/** @type {number} the first name its parameter list reads, as the analysis counts them, or -1 */
		this.parameterStart = -1;
		/** @type {number} the name after the last its parameter list reads, or -1 */
		this.parameterEnd = -1;
		/** @type {boolean} whether its code is strict */
		this.strict = false;
		/** @type {boolean} whether it is a plain function's, called once where it is written and named nowhere */
		this.inPlace = false;
	}

	/**
	 * `pinned`.
	 * @returns {boolean} whether `eval` or `with` can reach its names, or one keeps a block's function from hoisting
	 */
	isPinned() {
		return this.usesEval || this.usesWith || this.hoistBlockers !== null;
	}

	/**
	 * @param {string} name a name it declares
	 * @returns {boolean} whether `eval`, or a `with` body spelling the name, can reach it, where the bodies' names are collected, or it keeps a block's function from hoisting
	 */
	pinsName(name) {
		return (
			this.usesEval ||
			(this.hoistBlockers !== null && this.hoistBlockers.has(name)) ||
			(this.usesWith && (this.withNames === null || this.withNames.has(name)))
		);
	}
}

/**
 * One name declared in one scope, or a global: `SymbolDef`, less
 * what only the printer's compressor reads.
 */
class MinifierVariable extends Variable {
	/**
	 * @param {string} name the declared name
	 * @param {MinifierScope} scope the declaring scope, the toplevel for a global
	 * @param {number} kind how it was first declared, as a `DECLARES_*` code
	 */
	constructor(name, scope, kind) {
		super(name, scope);
		/** @type {number} how it was first declared, as a `DECLARES_*` code */
		this.kind = kind;
		/** @type {number} every way it was declared, one bit per `DECLARES_*` code */
		this.declarations = 1 << kind;
		/** @type {boolean} whether the toplevel declares it */
		this.global = false;
		/** @type {boolean} whether nothing declares it */
		this.undeclared = false;
		/** @type {number} how an `export` naming it keeps its name, as `EXPORT_*` */
		this.export = 0;
		/** @type {string | null} the name mangling gives it */
		this.mangledName = null;
		/** @type {number} how many names read or write it, which the mangler gives the short names by */
		this.referenceCount = 0;
		/** @type {boolean} whether another function or static block references the binding */
		this.referencedInClosure = false;
		/** @type {number} facts the compressor records for this binding during its single print */
		this.compressionFlags = 0;
		/** @type {boolean} whether a name writes it, which a `SyntaxTree`'s analysis alone records */
		this.written = false;
		/** @type {number} how many names and declarations after the first write it */
		this.writes = 0;
		/** @type {number} how many names write it where that never runs, which neither count as writes */
		this.unreachedWrites = 0;
		/** @type {boolean} whether a name in a function other than its own writes it, so a call may change it */
		this.writtenInClosure = false;
		/** @type {boolean} whether one identifier was given different definitions during this analysis */
		this.hasAmbiguousIdentifier = false;
	}
}

/**
 * Whether a definition is a variable rather than a label or another definition.
 * @param {MinifierVariable | MinifierLabel | NamedDefinition | null | undefined} value a definition
 * @returns {value is MinifierVariable} true when the value is a variable
 */
const isMinifierVariable = (value) =>
	// Asked of each name many times over, which `instanceof` is slow for.
	value !== null &&
	value !== undefined &&
	/** @type {MinifierVariable} */ (value).kind !== undefined;

/**
 * Records changed definitions on both variables.
 * @param {TreeDefinition[]} definitions the current analysis's definition slots
 * @param {number} node the identifier whose winner is recorded
 * @param {TreeDefinition} definition the normal winner
 * @returns {void}
 */
const setTreeDefinition = (definitions, node, definition) => {
	const previous = definitions[node];
	if (
		previous !== null &&
		previous !== undefined &&
		definition !== null &&
		definition !== undefined &&
		previous !== definition
	) {
		if (isMinifierVariable(previous)) previous.hasAmbiguousIdentifier = true;
		if (isMinifierVariable(definition)) {
			definition.hasAmbiguousIdentifier = true;
		}
	}
	definitions[node] = definition;
};

/** A label: a statement's, its `break`s and `continue`s naming it too. */
class MinifierLabel {
	/**
	 * @param {string} name the name
	 * @param {MinifierLabel | null} parent the label of the nearest labeled statement around, across functions
	 */
	constructor(name, parent) {
		/** @type {string} */
		this.name = name;
		/** @type {string | null} the name mangling gives it */
		this.mangledName = null;
		/** @type {MinifierLabel | null} */
		this.parent = parent;
		/** @type {number} where the mangler's label names stood when it named this one */
		this.counter = -1;
	}
}

// How long a function read once only now others went may be to move to that
// read: a longer one leaves code like it, and measured larger once gzipped.
const MAX_FREED_MOVE = 650;
// How many nodes a function called on each turn of a loop may hold to move
// there: a longer one shifts the names after it, which deflate codes in more.
const MAX_LOOP_MOVE = 70;
// The longest string such a function may hold.
const MAX_MOVED_STRING = 100;

/**
 * A declarator set to an object literal.
 * @typedef {object} ObjectBinding
 * @property {number} declarator the declarator
 * @property {number} declaration the declaration listing it
 * @property {number} object the literal
 * @property {boolean} inBody whether it is a `var` a function's body sets
 * @property {number} start where the statements listing it start
 * @property {number} end where they end
 */

/** @typedef {{ nodes: number[], scopes: MinifierScope[] }} NameCaptures names, and the scope reading each */
/** @typedef {{ property: number, value: number, members: number[] }} SplitProperty */
/** @typedef {{ binding: ObjectBinding, properties: Map<string, SplitProperty>, reads: number }} SplitObject */
/** @typedef {{ read: number, key: number, flags: number, called: boolean }} SplitMember */

/**
 * The options the minifier's analysis reads, its mangle options among them.
 * @typedef {object} MinifierScopeOptions
 * @property {boolean=} takesOut whether the analysis may take out of the tree what nothing reads, as no visitor edits it later
 * @property {boolean=} dropsUnread whether a function or value nothing reads goes before names are counted, `unused`
 * @property {((start: number) => boolean)=} marksPure whether a comment before a position marks the call there pure
 * @property {boolean=} splitsObjects whether an object literal only its variable holds may become a variable by property
 * @property {number[] | null=} declarators where to record declarators for compression, negated for a `for-in` or `for-of` binding
 * @property {boolean=} module whether the program is a module, so strict
 * @property {boolean=} ie8 whether catch parameters belong to their function
 * @property {boolean=} safari10 whether a loop's scope reads its parent's names, and catch parameters belong to their function
 * @property {boolean | RegExp=} keepFnames which function names survive, collecting the declarators naming one
 * @property {boolean | RegExp=} keepClassnames which class names survive, collecting the declarators naming one under `classDeclarators`
 * @property {boolean=} classDeclarators whether, under `keepClassnames`, the names declarators give anonymous classes are kept as `keepFnames` keeps a function's
 * @property {boolean=} parameterScopes whether names are scoped as the spec scopes them where the printer does not: a parameter list's or a catch parameter's reads skip what the body declares, and a block's async or generator function stays in the block
 * @property {boolean=} withNames whether a scope a `with` reaches keeps only the names its body spells, mangling the rest
 * @property {number=} spelledNames which names to collect that the mangler may give the name beside them to write less: 1 for an import's or export's, 2 also for object and pattern keys, 3 also for pattern keys alone
 * @property {boolean=} substitutesAliases whether each read of a `let`, `const` or body's `var` set to a name nothing writes reads that name instead, as the one pass prints it
 * @property {boolean=} movesFunctions under `substitutesAliases`, false to leave each function read once where it is declared, as `inline` turned off does
 * @property {((name: string) => boolean)=} renamesFunction whether a function declared in a block takes another name than it spells, absent where nothing is renamed
 * @property {((binding: MinifierVariable) => boolean)=} renamesLocals whether a local can take another name when moving a function across a shadow
 * @property {boolean=} movesSelfFunctions whether unmangled self-reading declarations and private retained frames may move to an ordinary call
 * @property {boolean | ((definition: MinifierVariable) => boolean)=} movesToplevel whether a top-level function moves too, where the compressor drops top-level names, or the test of which ones do, under `topRetain`
 * @property {boolean=} keepsFunctionNames whether the compressor keeps function names, `keep_fnames`, so a function a declarator names moves only where that name shows nowhere
 * @property {boolean=} dropsStatements whether a call nothing reads may print as the statements its function runs, `side_effects`, so one moves into a loop
 * @property {boolean=} dropsUnusedFunctions whether unread ordinary function declarations can stop pinning scopes through their eval calls
 * @property {boolean=} liveCaptures whether to retain only private captured references for late name assignment
 * @property {((from: number, to: number) => boolean)=} marksAcyclic whether the source between two offsets holds webpack's `#__ACYCLIC_MODULE__` mark, whose module's getters run only once its function returns
 * @property {boolean=} inlinesHelpers under `substitutesAliases`, whether a `let` or `const` function returning one expression, read only by calls, prints that expression at each call, editing the tree
 * @property {boolean=} readsGettersPurely whether reading a property runs no code, `pure_getters`
 * @property {boolean=} convertsPurely whether converting a value to a property key runs no code, `pure_conversions`
 * @property {boolean=} trustsGetters whether even a getter the code shows runs no code, `pure_getters: true`
 */

/**
 * How a helper's value prints at each call of it.
 * @typedef {object} HelperPlan
 * @property {number} declarator the declarator setting it
 * @property {number} value the one expression its function returns
 * @property {number} listEnd where the statements listing the declarator end
 * @property {TreeDefinition[]} params each parameter's definition
 * @property {number[]} reads how often the value reads each parameter
 * @property {number[]} order each read of a parameter in the order the value runs them: its index, then the bits of what may run before it
 * @property {number[]} names the other names the value reads
 * @property {number[]} paramReads the reads of its parameters
 * @property {number[]} typeofParams the indexes of the parameters read as the operand of `typeof`
 * @property {number[]} calleeParams the indexes of the parameters called as the callee of a call
 * @property {number[]} calls the indexes of the references calling it
 * @property {number} size about how many characters the value prints, but its parameters
 */

/**
 * @typedef {object} MinifierScopeAnalysis
 * @property {MinifierScope} toplevel the program's scope, its `childScopes` in the order the mangler walks them
 * @property {MinifierLabel[]} labels every label, in the same order
 * @property {Map<string, MinifierVariable>} globals the names nothing declares, in the order first read
 * @property {Set<MinifierScope>} blockDefunScopes the function scopes holding a function declared in a block
 * @property {NamedIdentifier[] | null} functionDeclarators under `keepFnames`, the names declarators give anonymous functions, in the order the mangler asks `keepFnames` of them
 * @property {NamedIdentifier[] | null} classDeclarators under `classDeclarators` and `keepClassnames`, the names declarators give anonymous classes
 * @property {NamedIdentifier[]} catchParameters unless `ie8` or `safari10` move them, the catch parameters, each named where the mangler's walk meets its scope
 * @property {boolean} namesPrivate whether the program names a private member, which renaming walks it for
 * @property {SpelledNames | null} spelledNames under `spelledNames`, the names a key or an import or export spells for a name beside it
 * @property {TreeDefinition[]} definitions each identifier's resolved definition
 * @property {Uint8Array} types each node's type, grown where `inlinesHelpers` copied nodes
 * @property {NameCaptures | null} captures each local name the source reads in a scope other than its own
 * @property {Set<number> | null} goneReads the names read only in what nothing reads, dropped but still in the tree
 * @property {{ nodes: number[], scopes: MinifierScope[] } | null} capturedReferences original private captures, absent where structural edges or movement need the original enclosure sets
 * @property {Map<MinifierVariable, MinifierVariable | null> | null} classHeritageNames by a private class's self binding, the nested class name at its direct static heritage read, null where anonymous; no map where none
 * @property {(number[] | null)=} aliases under `substitutesAliases`, the declarators whose name no read reads any more
 * @property {(number[] | null)=} movedFunctions under `substitutesAliases`, each declarator of a function read once and that read, in pairs: the read prints the function
 * @property {(number[] | null)=} deadFunctionReads under `substitutesAliases`, the other read of a function moved where a name nothing reads is set to it, which prints `void 0`
 * @property {(number[] | null)=} selfMovedFunctions the accepted moved function nodes retaining invocation frames and any live self binding
 */

/**
 * Where a name stands beside one spelled for it: a property's key, which the
 * name as its value lets print alone, or an import's or export's other name.
 * @typedef {object} SpelledNames
 * @property {NamedIdentifier[]} identifiers each name, its `definition` read once the analysis resolves
 * @property {string[]} spellings the name spelled beside each
 * @property {number[]} savings the characters each saves, its own name one long, where it takes the name spelled
 * @property {boolean[]=} explicitObjects whether each hint has separate ordinary object key/value source tokens
 */

/**
 * @param {MinifierScope} scope the scope declaring it
 * @param {MinifierVariable} variable a definition
 * @param {number} read the read's place in the analysis's count
 * @returns {boolean} whether the read sits in the scope's parameter list and the definition in its body, which the list cannot see
 */
const isHiddenFromParameters = (scope, variable, read) =>
	read < scope.parameterEnd &&
	read >= scope.parameterStart &&
	variable.kind !== DECLARES_FUNARG &&
	variable.kind !== DECLARES_LAMBDA &&
	variable.kind !== DECLARES_CATCH &&
	// The list sees the function's name its body declares again.
	scope.functionName !== variable;

/**
 * @param {MinifierScope} from the scope a name is read in
 * @param {string} name the name
 * @param {number=} read the read's place in the analysis's count, under `parameterScopes`
 * @returns {MinifierVariable | undefined} what it resolves to from there
 */
const findMinifierVariable = (from, name, read = -1) => {
	for (let scope = /** @type {Scope | null} */ (from); scope !== null;) {
		// `getBinding`, inlined: the interpreter pays a call per scope climbed
		const index = scope._index;
		/** @type {MinifierVariable | undefined} */
		let variable;
		if (index !== undefined) {
			variable = /** @type {MinifierVariable | undefined} */ (index.get(name));
		} else {
			const variables = scope.variables;
			for (let i = 0; i < variables.length; i++) {
				if (variables[i].name === name) {
					variable = /** @type {MinifierVariable} */ (variables[i]);
					break;
				}
			}
		}
		if (
			variable !== undefined &&
			!isHiddenFromParameters(
				/** @type {MinifierScope} */ (scope),
				variable,
				read
			)
		) {
			return variable;
		}
		scope = scope.upper;
	}
	return undefined;
};

// By `NodeType`, 1 for what lists statements, which run in their order.
/** @type {Uint8Array | undefined} */
let listsStatements;

/** @typedef {(this: MinifierTreeScopeAnalyzer, node: number) => void} TreeVisitor */

/** @type {number[]} */
const NO_FIELDS = [];
/** @type {(TreeVisitor | null | undefined)[] | undefined} by node type, what the tree's walk reads one with, `null` for one it reads nothing of */
let visitors;
/** @type {number[][] | undefined} by node type, the fields `_visitFields` visits */
let visitedFields;

/**
 * @param {Map<MinifierVariable, MinifierVariable>} targets by alias, the name it is set to
 * @param {MinifierVariable} alias a name
 * @returns {MinifierVariable | undefined} the name at the end of its chain, undefined where it is no alias
 */
const chainEnd = (targets, alias) => {
	let target = targets.get(alias);
	if (target === undefined) return;
	for (
		let next = targets.get(target);
		next !== undefined;
		next = targets.get(next)
	) {
		target = next;
	}
	return target;
};

/**
 * @param {number[]} loops each loop's start and end, in pairs
 * @param {number} from where a declaration starts
 * @param {number} start where a read after it starts
 * @param {number} end where that read ends
 * @returns {boolean} whether a loop holds the read but not the declaration
 */
const entersLoop = (loops, from, start, end) => {
	for (let i = 0; i < loops.length; i += 2) {
		if (loops[i] >= from && loops[i] <= start && loops[i + 1] >= end) {
			return true;
		}
	}
	return false;
};

/**
 * Finds the ranges holding a range, of ranges a tree's nodes span: any two
 * nested or apart, so those holding one position are one chain.
 * @param {ArrayLike<number>} starts where each range starts
 * @param {ArrayLike<number>} ends where each range ends
 * @returns {(start: number, end: number) => number[]} the indexes of the ranges holding a range, innermost first
 */
const rangesHolding = (starts, ends) => {
	const count = starts.length;
	/** @type {number[]} */
	const order = [];
	for (let i = 0; i < count; i++) order.push(i);
	order.sort((a, b) => starts[a] - starts[b] || ends[b] - ends[a]);
	// By place in the order, the place of the innermost range holding it.
	const parents = new Int32Array(count);
	/** @type {number[]} */
	const open = [];
	for (let k = 0; k < count; k++) {
		const range = order[k];
		while (
			open.length !== 0 &&
			ends[order[open[open.length - 1]]] < ends[range]
		) {
			open.pop();
		}
		parents[k] = open.length === 0 ? -1 : open[open.length - 1];
		open.push(k);
	}
	return (start, end) => {
		/** @type {number[]} */
		const holding = [];
		let low = 0;
		let high = count;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (starts[order[middle]] <= start) low = middle + 1;
			else high = middle;
		}
		for (let k = low - 1; k !== -1; k = parents[k]) {
			if (end <= ends[order[k]]) holding.push(order[k]);
		}
		return holding;
	};
};

/**
 * @param {number[]} nodes the names read
 * @returns {number[]} their indexes, ordered by where each starts
 */
const referencesByStart = (nodes) =>
	nodes
		.map((node, i) => i)
		.sort((a, b) => A.start(nodes[a]) - A.start(nodes[b]));

/**
 * @param {number[]} byStart the indexes of the names read, ordered by start
 * @param {number[]} nodes the names read
 * @param {number} start a position
 * @returns {number} where in the order the first name starting there or after is
 */
const firstFrom = (byStart, nodes, start) => {
	let low = 0;
	let high = byStart.length;
	while (low < high) {
		const middle = (low + high) >>> 1;
		if (A.start(nodes[byStart[middle]]) < start) low = middle + 1;
		else high = middle;
	}
	return low;
};

/**
 * @param {MinifierScope} outer a scope
 * @param {MinifierScope} inner another
 * @returns {boolean} whether the first is the second or holds it
 */
const encloses = (outer, inner) => {
	for (let scope = /** @type {Scope | null} */ (inner); scope !== null;) {
		if (scope === outer) return true;
		scope = scope.upper;
	}
	return false;
};

/**
 * @param {MinifierVariable} variable a definition a function reads
 * @param {number} start where the function starts
 * @param {number} end where the function ends
 * @returns {boolean} whether it is declared outside the function, also in a block between the function and its name's scope
 */
const declaredOutside = (variable, start, end) => {
	const { node } = /** @type {MinifierScope} */ (variable.scope);
	return A.start(node) < start || A.end(node) > end;
};

/**
 * @param {MinifierScope} from the scope a read is in
 * @param {MinifierVariable} variable a definition in a scope holding it
 * @param {((binding: MinifierVariable) => boolean)=} renames whether a local binding can take a different name
 * @returns {boolean} whether a scope between declares the definition's name, which a catch parameter then takes the mangled name of
 */
const shadowedFrom = (from, variable, renames) => {
	for (
		let scope = /** @type {Scope | null} */ (from);
		scope !== null && scope !== variable.scope;
		scope = scope.upper
	) {
		const binding = scope.getBinding(variable.name);
		if (binding === undefined) continue;
		// The mangler reserves the outer name in each scope the move crosses.
		if (
			!renames ||
			!isMinifierVariable(binding) ||
			!renames(binding) ||
			!renames(variable)
		) {
			return true;
		}
	}
	return false;
};

/**
 * The private names a class declares.
 * @param {number} node a class
 * @returns {string[]} the names
 */
const privateNamesDeclaredIn = (node) => {
	/** @type {string[]} */
	const names = [];
	const body = A.field(0, Field.body, node);
	const count = A.fieldCount(Field.body, body);
	for (let i = 0; i < count; i++) {
		const member = A.field(i, Field.body, body);
		const type = A.type(member);
		const key = A.field(0, Field.key, member);
		if (
			(type === NodeType.PropertyDefinition ||
				type === NodeType.MethodDefinition) &&
			A.type(key) === NodeType.PrivateIdentifier
		) {
			names.push(A.name(key));
		}
	}
	return names;
};

/**
 * @param {MinifierScope} from the scope a function would move to
 * @param {MinifierScope} to the scope around it that it moves from
 * @returns {boolean} whether a class between declares a private name one around it does, which the function may read
 */
const shadowsPrivateName = (from, to) => {
	for (let inner = /** @type {Scope | null} */ (from); inner !== null;) {
		if (inner === to) return false;
		if (inner.type === "class") {
			const declared = privateNamesDeclaredIn(
				/** @type {MinifierScope} */ (inner).node
			);
			for (let outer = inner.upper; outer !== null; outer = outer.upper) {
				if (
					declared.length !== 0 &&
					outer.type === "class" &&
					privateNamesDeclaredIn(
						/** @type {MinifierScope} */ (outer).node
					).some((name) => declared.includes(name))
				) {
					return true;
				}
			}
		}
		inner = inner.upper;
	}
	return false;
};

/**
 * `mark_enclosed`: each scope from one out to a definition's reads it.
 * @param {MinifierScope} from the scope reading it
 * @param {MinifierVariable} variable the definition
 * @returns {void}
 */
const encloseVariable = (from, variable) => {
	for (let scope = /** @type {Scope | null} */ (from); scope !== null;) {
		encloseUnique(/** @type {MinifierScope} */ (scope), variable);
		if (scope === variable.scope) break;
		scope = scope.upper;
	}
};

/**
 * Marks each scope from one out as reached by a `with`, which keeps the names
 * its body spells as written; a scope reached already keeps what it knew.
 * @param {MinifierScope} from the scope the `with` is in
 * @param {boolean} collects whether the names are collected, else all are kept
 * @returns {void}
 */
const reachByWith = (from, collects) => {
	for (
		let scope = /** @type {MinifierScope | null} */ (from);
		scope !== null;
	) {
		if (!scope.usesWith) {
			scope.usesWith = true;
			scope.withNames = collects ? new Set() : null;
		}
		scope = /** @type {MinifierScope | null} */ (scope.upper);
	}
};

/**
 * Adds the names a `with` body spells to each scope from one out.
 * @param {MinifierScope} from the scope the `with` is in
 * @param {Set<string>} names the names its body spells
 * @returns {void}
 */
const keepWithNames = (from, names) => {
	for (
		let scope = /** @type {MinifierScope | null} */ (from);
		scope !== null;
	) {
		const kept = scope.withNames;
		if (kept !== null) for (const name of names) kept.add(name);
		scope = /** @type {MinifierScope | null} */ (scope.upper);
	}
};

/**
 * What a function starts with, as few hold a label; none is ever put in it.
 * @type {Map<string, MinifierLabel>}
 */
const NO_LABELS = new Map();

/** @import { SyntaxTree } from "./syntax-parser.js" */
/** @import { NamedDefinition, ParsedTree, TreeNames, TreeTokens } from "./syntax-printer.js" */

/** @typedef {MinifierVariable | MinifierLabel | null} TreeDefinition */

/**
 * The scopes the minifier's analysis reads off a `SyntaxTree`: each name's
 * definition is held by its node's number.
 * @typedef {MinifierScopeAnalysis & { definitions: TreeDefinition[] }} MinifierTreeScopeAnalysis
 */

/**
 * `MinifierScopeAnalyzer` over a `SyntaxTree` of the source the printer's tree
 * was read from: the same walk, pushing the same nodes, so the same scopes,
 * definitions and orders. Under `ie8` or `safari10` catch parameters move to
 * their function in the walk's order, not the order the printer walks a call in.
 */
class MinifierTreeScopeAnalyzer {
	/**
	 * @param {number} program the program, in the tree `A` reads
	 * @param {Uint8Array} types each node's type, as the printer's tree types it
	 * @param {MinifierScopeOptions} options the mangle options
	 * @param {(node: number, message: string) => never} raise throws the parse error a misplaced import or export is
	 */
	constructor(program, types, options, raise) {
		/** @type {Uint8Array} */
		this.types = types;
		/** @type {(node: number, message: string) => never} */
		this.raise = raise;
		/** @type {number[] | null} */
		this.declarators = options.declarators || null;
		/** @type {boolean} */
		this.parameterScopes = Boolean(options.parameterScopes);
		/** @type {MinifierScope[]} */
		this.parameterRanges = [];
		/** @type {MinifierScope} */
		this.toplevel = new MinifierScope("global", program, null, true);
		/** @type {MinifierScope} */
		this.scope = this.toplevel;
		/** @type {MinifierLabel[]} */
		this.labels = [];
		/** @type {Map<string, MinifierVariable>} */
		this.globals = new Map();
		/** @type {Set<MinifierScope>} */
		this.blockDefunScopes = new Set();
		/** @type {(MinifierScope | MinifierVariable | number)[]} each function a function's body or the program declares: the scope, the binding it joined and its name, in threes */
		this.bodyFunctions = [];
		/** @type {number[] | null} */
		this.functionDeclarators = options.keepFnames ? [] : null;
		/** @type {number[] | null} */
		this.classDeclarators =
			options.classDeclarators && options.keepClassnames ? [] : null;
		/** @type {number[] | null} the `let`, `const` and body's `var` declarators set to a name */
		this.aliasDeclarators = options.substitutesAliases ? [] : null;
		/** @type {Set<TreeDefinition> | null} each import's `* as ns`, set before the module runs and never to another object, as a named import may be */
		this.namespaces = options.substitutesAliases ? new Set() : null;
		/** @type {Map<MinifierVariable, number> | null} where each `let` and `const` declarator ends, which an alias of it must follow */
		this.lexicalEnds = options.substitutesAliases ? new Map() : null;
		/** @type {number[] | null} each declarator and assignment, a statement of a function's body, setting a name */
		this.bodySets =
			options.takesOut &&
			options.substitutesAliases &&
			this.declarators !== null
				? []
				: null;
		/** @type {Set<MinifierVariable> | null} each `var` and `let` its first declarator leaves unset */
		this.bareVariables = this.bodySets === null ? null : new Set();
		/** @type {ObjectBinding[] | null} each declarator set to an object literal, run once each time its scope is entered */
		this.objectBindings =
			options.splitsObjects &&
			options.takesOut &&
			options.substitutesAliases &&
			!options.keepFnames &&
			!options.keepClassnames
				? []
				: null;
		/** @type {number[] | null} each declarator set to a function, and the start and end of the statements listing it */
		this.functionBindings = options.substitutesAliases ? [] : null;
		/** @type {Set<number> | null} those of them a sloppy block declares, whose `var` Annex B sets only as the block runs */
		this.blockFunctionBindings = options.substitutesAliases ? new Set() : null;
		/** @type {number[] | null} the reads of a moved function whose value sets only a name nothing reads, which print `void 0` */
		this.deadFunctionReads = options.substitutesAliases ? [] : null;
		/** @type {boolean} */
		this.movesFunctions = Boolean(options.movesFunctions);
		/** @type {boolean} */
		this.movesSelfFunctions = Boolean(options.movesSelfFunctions);
		this.renamesLocals = options.renamesLocals;
		this.renamesFunction = options.renamesFunction;
		/** @type {number[] | null} accepted moved function nodes retaining frames, made on first use */
		this.selfMovedFunctions = null;
		/** @type {MinifierScopeOptions["marksAcyclic"]} */
		this.marksAcyclic = options.marksAcyclic;
		/** @type {Set<TreeDefinition> | null} the names some read of went with what `_dropUnread` took out */
		this.freedNames = null;
		/** @type {boolean} whether the program is a module, whose top-level names no other code reads */
		this.module = Boolean(options.module);
		/** @type {boolean} */
		this.readsGettersPurely = Boolean(options.readsGettersPurely);
		/** @type {((start: number) => boolean) | undefined} */
		this.marksPure = options.marksPure;
		/** @type {boolean} */
		this.convertsPurely = Boolean(options.convertsPurely);
		/** @type {MinifierScope[] | null} the scopes calling `eval`, where `dropsUnusedFunctions` pins only what one may read */
		this.evalScopes = null;
		/** @type {Map<MinifierVariable, number[]> | undefined} by definition, the indexes of the names reading it, made on first use */
		this.referencesByDefinition = undefined;
		/** @type {Set<MinifierScope> | null} the scopes reading `arguments`, which may write a parameter, made by `_inlineHelpers` */
		this.argumentsReaders = null;
		/** @type {Map<MinifierVariable, number> | null} by name set to an object made there, `MADE_PLAIN` or `MADE_ACCESSORS`, made on first use */
		this.madeObjects = null;
		/** @type {boolean} */
		this.trustsGetters = Boolean(options.trustsGetters);
		/** @type {Map<number, number> | null} by function, where the first statement of its body that may call a function of it starts, made on first use */
		this._quietEnds = null;
		/** @type {Map<MinifierVariable, MinifierVariable | null> | null} direct static heritage roles, created on the first resolved candidate */
		this.classHeritageNames = null;
		/** @type {Map<TreeDefinition, number[]> | null} by definition, each read of it that is all a `var` or plain assignment sets and the name set, in pairs in reference order, made on first use */
		this._valueReads = null;
		/** @type {Map<TreeDefinition, number> | null} how many references write each name a plain read sets, made with `_valueReads` */
		this._setterWrites = null;
		/** @type {number[] | null} each loop's start and end, in pairs */
		this.loopRanges = options.substitutesAliases ? [] : null;
		/** @type {Map<MinifierVariable, number> | null} by name read once, the index of that read, made on first use */
		this._onlyReads = null;
		/** @type {number[] | null} where each `this` and `arguments` read starts, in order once the walk is done */
		this.thisStarts = options.substitutesAliases ? [] : null;
		/** @type {Map<number, number> | null} by callee name, each call statement passing only names */
		this.namesPassed = options.substitutesAliases ? new Map() : null;
		/** @type {boolean | ((definition: MinifierVariable) => boolean)} whether a top-level function moves to its one read too, or the test of which ones do */
		this.movesToplevel =
			typeof options.movesToplevel === "function"
				? options.movesToplevel
				: Boolean(options.movesToplevel);
		/** @type {boolean} whether the name a declarator gives an anonymous function stays */
		this.keepsFunctionNames = Boolean(options.keepsFunctionNames);
		/** @type {boolean} whether a call nothing reads may print as the statements it runs */
		this.dropsStatements = Boolean(options.dropsStatements);
		/** @type {boolean} */
		this.dropsUnusedFunctions = Boolean(options.dropsUnusedFunctions);
		/** @type {number[]} */
		this.referenceNodes = [];
		/** @type {MinifierScope[]} */
		this.referenceScopes = [];
		/** @type {boolean} */
		this.recordsCaptures = options.liveCaptures === true;
		/** @type {boolean} whether a structural enclosure requires the original sets */
		/** @type {NameCaptures | null} each local name read in a scope other than its own */
		this.captures = null;
		/** @type {Set<number> | null} the reads in what `_dropUnread` drops, which the tree still holds */
		this.goneReads = null;
		this.capturesConservative = false;
		/** @type {{ nodes: number[], scopes: MinifierScope[] } | null} */
		this.capturedReferences = null;
		/** @type {number[]} */
		this.referenceFlags = [];
		/** @type {number[]} */
		this.catchParameters = [];
		/** @type {Map<MinifierScope, Map<string, MinifierVariable>> | null} by block, the functions it declares past a catch parameter of their name, which reads in it name */
		this.blockFunctions = null;
		/** @type {{ block: MinifierScope, blocker: MinifierScope, name: string }[] | null} the functions a declaration around keeps in their block, printed by that name */
		this.keptInBlock = null;
		/** @type {boolean} */
		this.legacyCatch = Boolean(options.ie8 || options.safari10);
		/** @type {boolean} */
		this.safari10 = Boolean(options.safari10);
		/** @type {number[]} under `ie8` or `safari10`, the catch parameters in the walk's order */
		this.catchNames = [];
		/** @type {MinifierScope[]} the scope of each */
		this.catchScopes = [];
		/** @type {Map<MinifierVariable, { nodes: number[], scopes: MinifierScope[] }> | null} under `ie8` or `safari10`, the names resolved to each catch parameter, and the scope reading each */
		this.catchReads = this.legacyCatch ? new Map() : null;
		/** @type {MinifierScope[]} under `safari10`, the scopes of `for` loops */
		this.forScopes = [];
		/** @type {boolean} */
		this.namesPrivate = false;
		/** @type {number[]} the nodes the printer's walk has pushed, 0 for an arrow's implicit `return` */
		this.stack = [];
		/** @type {boolean} */
		this.strict = Boolean(options.module);
		this.toplevel.strict = this.strict;
		/** @type {Map<string, MinifierLabel>} */
		this.labelsInScope = NO_LABELS;
		/** @type {MinifierLabel | null} */
		this.currentLabel = null;
		/** @type {number} the pattern the walk is inside, 0 for none */
		this.inDestructuring = 0;
		/** @type {Set<string> | null} the names the `with` body visited spells, while one is */
		this.namesInWith = null;
		/** @type {boolean} whether the names a `with` body spells are collected, to mangle the rest */
		this.collectsWithNames = Boolean(options.withNames);
		/** @type {boolean} whether the name visited is an assignment's or a loop's target */
		this.assigning = false;
		/** @type {boolean} whether the statement visited follows one always leaving a list holding it, in the function visited */
		this.unreached = false;
		// Filled in place: `Array.from` takes four times as long on a large tree.
		/** @type {TreeDefinition[]} */
		this.definitions = /** @type {TreeDefinition[]} */ (
			// eslint-disable-next-line unicorn/no-new-array
			new Array(A._tree._nodeCount + 1)
		).fill(null);
		/** @type {number[] | null} each name with one spelled beside it */
		this.spelledIdentifiers = options.spelledNames ? [] : null;
		/** @type {string[]} the name spelled beside each */
		this.spellings = [];
		/** @type {number[]} the characters each pair saves */
		this.spelledSavings = [];
		/** @type {boolean[] | null} hints with separate object key/value tokens */
		this.explicitObjectSpellings = null;
		/** @type {Map<number, boolean> | null} whether an object has only one setter */
		this.soleSetterObjects = null;
		/** @type {number} which keys may spell a name, besides module names */
		this.spelledKeys = options.spelledNames || 0;
	}

	/**
	 * Collects a name and one spelled beside it, under `spelledNames`.
	 * @param {number} identifier the name, 0 for none
	 * @param {number} spelled what spells the other, 0 for none
	 * @param {number} saving the characters it saves taking that name
	 * @param {boolean=} explicitObject whether separate ordinary object tokens spell the pair
	 * @returns {void}
	 */
	_spell(identifier, spelled, saving, explicitObject = false) {
		const identifiers = this.spelledIdentifiers;
		const { types } = this;
		if (
			identifiers === null ||
			identifier === 0 ||
			spelled === 0 ||
			types[identifier] !== NodeType.Identifier
		) {
			return;
		}
		/** @type {ReturnType<SyntaxTree["value"]>} */
		let spelling;
		if (types[spelled] === NodeType.Identifier) {
			spelling = A.name(spelled);
		} else if (types[spelled] === NodeType.Literal) {
			spelling = A.value(spelled);
		}
		if (
			typeof spelling !== "string" ||
			!SPELLABLE_NAME.test(spelling) ||
			NAMES_NO_BINDING_TAKES.has(spelling) ||
			// A shorthand `__proto__` is an own property; `__proto__:` sets the prototype.
			spelling === "__proto__"
		) {
			return;
		}
		if (explicitObject) {
			if (this.explicitObjectSpellings === null) {
				this.explicitObjectSpellings = [];
			}
			this.explicitObjectSpellings[identifiers.length] = true;
		}
		identifiers.push(identifier);
		this.spellings.push(spelling);
		this.spelledSavings.push(saving);
	}

	/**
	 * Collects a property's value or setter formal named as its key could be.
	 * @param {number} property a property of an object or a pattern
	 * @param {boolean=} pattern whether an ObjectPattern owns the property
	 * @returns {void}
	 */
	_spellProperty(property, pattern = false) {
		if (
			(this.spelledKeys !== SPELLED_KEYS &&
				(!pattern || this.spelledKeys !== SPELLED_PATTERN_KEYS)) ||
			A.flag(Flag.computed, property)
		) {
			return;
		}
		const value = A.field(0, Field.value, property);
		if (A.textOf(Part.kind, property) === "set") {
			const key = A.field(0, Field.key, property);
			const parameter = A.field(0, Field.params, value);
			if (
				this.types[value] === NodeType.FunctionExpression &&
				A.fieldCount(Field.params, value) === 1 &&
				this.types[parameter] === NodeType.Identifier &&
				this.types[key] === NodeType.Identifier &&
				A.name(key).length === 1
			) {
				const object = this.stack[this.stack.length - 2];
				if (this.types[object] !== NodeType.ObjectExpression) return;
				let sole =
					this.soleSetterObjects === null
						? undefined
						: this.soleSetterObjects.get(object);
				if (sole === undefined) {
					sole = true;
					for (let i = 0; i < A.fieldCount(Field.properties, object); i++) {
						const sibling = A.field(i, Field.properties, object);
						if (
							sibling !== property &&
							A.textOf(Part.kind, sibling) === "set"
						) {
							sole = false;
							break;
						}
					}
					if (this.soleSetterObjects === null) {
						this.soleSetterObjects = new Map();
					}
					this.soleSetterObjects.set(object, sole);
				}
				// Several setters can repeat the allocator's formal name instead.
				if (sole) this._spell(parameter, key, 0);
			}
			return;
		}
		const key = A.field(0, Field.key, property);
		this._spell(
			this.types[value] === NodeType.AssignmentPattern
				? A.field(0, Field.left, value)
				: value,
			key,
			SHORTHAND_SAVING,
			!pattern &&
				this.types[this.stack[this.stack.length - 2]] ===
					NodeType.ObjectExpression &&
				A.textOf(Part.kind, property) === "init" &&
				!A.flag(Flag.method, property) &&
				!A.flag(Flag.shorthand, property) &&
				this.types[value] === NodeType.Identifier &&
				(A.start(key) !== A.start(value) || A.end(key) !== A.end(value))
		);
	}

	/**
	 * @returns {SpelledNames | null} the names collected under `spelledNames`, resolved
	 */
	_spelledNames() {
		const identifiers = this.spelledIdentifiers;
		if (identifiers === null) return null;
		return {
			identifiers: this._asNames(identifiers),
			spellings: this.spellings,
			savings: this.spelledSavings,
			explicitObjects: this.explicitObjectSpellings || undefined
		};
	}

	/**
	 * @returns {boolean} whether the node visited sits in a branch or loop body a literal test never runs, as `if (false) eval(x)`, where no `eval` it calls runs
	 */
	_inDeadBranch() {
		const { stack } = this;
		for (let i = stack.length - 1; i > 0; i--) {
			const holder = stack[i - 1];
			const child = stack[i];
			const type = this.types[holder];
			if (
				type !== NodeType.IfStatement &&
				type !== NodeType.WhileStatement &&
				type !== NodeType.ForStatement
			) {
				continue;
			}
			const test = this._child(Field.test, holder);
			if (test === 0 || test === child || A.type(test) !== NodeType.Literal) {
				continue;
			}
			const value = A.value(test);
			// A regular expression the engine cannot compile holds no value here,
			// though it is truthy: only a primitive's truth is known.
			if (typeof value === "object" && value !== null) continue;
			if (value === null && A.textOf(Part.raw, test) !== "null") continue;
			const truthy = Boolean(value);
			if (
				type === NodeType.IfStatement
					? child ===
						this._child(truthy ? Field.alternate : Field.consequent, holder)
					: !truthy && child === this._child(Field.body, holder)
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * @param {number} holder what the walk's stack holds a statement under
	 * @returns {number} the node listing the statement: a `catch`'s body for the `catch`, whose statements the walk visits in its own scope
	 */
	_listOf(holder) {
		return this.types[holder] === NodeType.CatchClause
			? A.field(0, Field.body, holder)
			: holder;
	}

	/**
	 * @param {number} field the `Field`
	 * @param {number} node a node
	 * @param {number=} i the item's index, for a list
	 * @returns {number} the node the field holds, past parentheses, 0 for none
	 */
	_child(field, node, i = 0) {
		let child = A.field(i, field, node);
		while (child !== 0 && A.type(child) === NodeType.ParenthesizedExpression) {
			child = A.field(0, Field.expression, child);
		}
		return child;
	}

	/**
	 * @param {number} field the `Field`, a list
	 * @param {number} node a node
	 * @returns {void}
	 */
	_visitList(field, node) {
		const count = A.fieldCount(field, node);
		const outerUnreached = this.unreached;
		for (let i = 0; i < count; i++) {
			const child = this._child(field, node, i);
			if (child === 0) continue;
			this._visit(child);
			if (LEAVES_LIST[this.types[child]] === 1) this.unreached = true;
		}
		this.unreached = outerUnreached;
	}

	/**
	 * @param {number} body a loop's body
	 * @returns {boolean} whether it is a `break` naming no label, alone or in a block
	 */
	_breaksAtOnce(body) {
		if (
			this.types[body] === NodeType.BlockStatement &&
			A.fieldCount(Field.body, body) === 1
		) {
			body = this._child(Field.body, body);
		}
		return (
			this.types[body] === NodeType.BreakStatement &&
			A.field(0, Field.label, body) === 0
		);
	}

	/**
	 * @param {number} field the `Field`
	 * @param {number} node a node
	 * @param {boolean} unreached whether the child never runs
	 * @returns {void}
	 */
	_visitUnreached(field, node, unreached) {
		const outerUnreached = this.unreached;
		if (unreached) this.unreached = true;
		this._visitChild(field, node);
		this.unreached = outerUnreached;
	}

	/**
	 * A `switch` on a literal enters the case matching it, or else the
	 * `default`: the cases before never run, nor the tests after a match.
	 * @param {number} node the `switch`
	 * @returns {void}
	 */
	_visitCases(node) {
		const count = A.fieldCount(Field.cases, node);
		const value = this._literalValue(this._child(Field.discriminant, node));
		let start = value === undefined ? 0 : -1;
		let matched = false;
		let fallback = count;
		for (let i = 0; i < count && start === -1; i++) {
			const test = this._child(Field.test, this._child(Field.cases, node, i));
			if (test === 0) {
				fallback = i;
				continue;
			}
			const tested = this._literalValue(test);
			if (tested === undefined) {
				start = 0;
			} else if (tested === value) {
				start = i;
				matched = true;
			}
		}
		if (start === -1) start = fallback;
		const { stack } = this;
		for (let i = 0; i < count; i++) {
			const item = this._child(Field.cases, node, i);
			stack.push(item);
			this._visitUnreached(Field.test, item, matched && i > start);
			const outerUnreached = this.unreached;
			if (i < start) this.unreached = true;
			this._visitList(Field.consequent, item);
			this.unreached = outerUnreached;
			stack.pop();
		}
	}

	/**
	 * @param {number} node an expression
	 * @returns {string | number | boolean | null | undefined} the value of a string, number, boolean or `null` literal, undefined for any other
	 */
	_literalValue(node) {
		if (
			this.types[node] !== NodeType.Literal ||
			A.type(node) !== NodeType.Literal
		) {
			return undefined;
		}
		if (A.textOf(Part.raw, node) === "null") return null;
		const value = A.value(node);
		return typeof value === "boolean" ||
			typeof value === "number" ||
			typeof value === "string"
			? value
			: undefined;
	}

	/**
	 * @param {number} node an expression
	 * @returns {number} 1 where it is a literal or `!` of one that is truthy, 0 where falsy or `void` of a literal, -1 where unknown
	 */
	_literalTruth(node) {
		switch (this.types[node]) {
			case NodeType.Literal: {
				if (A.type(node) !== NodeType.Literal) return -1;
				const value = A.value(node);
				if (A.textOf(Part.raw, node) === "null") return 0;
				return typeof value === "boolean" ||
					typeof value === "number" ||
					typeof value === "string"
					? value
						? 1
						: 0
					: -1;
			}
			case NodeType.UnaryExpression: {
				const operator = A.textOf(Part.operator, node);
				const argument = this._child(Field.argument, node);
				const truth = this._literalTruth(argument);
				if (truth === -1) return -1;
				if (operator === "void") return 0;
				return operator === "!" ? 1 - truth : -1;
			}
			default:
				return -1;
		}
	}

	/**
	 * @param {number} field the `Field`
	 * @param {number} node a node
	 * @returns {void}
	 */
	_visitChild(field, node) {
		const child = this._child(field, node);
		if (child !== 0) this._visit(child);
	}

	/**
	 * @param {number} node a node
	 * @returns {string} the name it is, a quoted module name's among them
	 */
	_nameOf(node) {
		return A.type(node) === NodeType.Literal
			? String(A.value(node))
			: A.name(node);
	}

	/**
	 * @param {ScopeType} type what opens it
	 * @param {number} node the node opening it
	 * @param {boolean} isVarScope whether `var` hoists to here
	 * @returns {MinifierScope} the scope, now current
	 */
	_open(type, node, isVarScope) {
		const scope = new MinifierScope(type, node, this.scope, isVarScope);
		scope.strict = this.strict;
		this.scope = scope;
		return scope;
	}

	/**
	 * @param {ScopeType} type what opens it
	 * @param {number} node a block's node
	 * @returns {MinifierScope} the scope it leaves
	 */
	_enterBlock(type, node) {
		const outer = this.scope;
		const scope = this._open(type, node, false);
		scope.usesWith = outer.usesWith;
		scope.withNames = outer.withNames;
		return outer;
	}

	/**
	 * Visits a `with` body, collecting the names it reads, writes and declares.
	 * @param {number} node the `with` statement
	 * @returns {void}
	 */
	_visitWithBody(node) {
		const from = this.scope;
		reachByWith(from, this.collectsWithNames);
		if (!this.collectsWithNames) {
			this._visitChild(Field.body, node);
			return;
		}
		const outer = this.namesInWith;
		/** @type {Set<string>} */
		const names = new Set();
		this.namesInWith = names;
		const { referenceNodes } = this;
		const first = referenceNodes.length;
		this._visitChild(Field.body, node);
		for (let i = first; i < referenceNodes.length; i++) {
			names.add(A.name(referenceNodes[i]));
		}
		this.namesInWith = outer;
		if (outer !== null) for (const name of names) outer.add(name);
		keepWithNames(from, names);
	}

	/**
	 * `def_variable`.
	 * @param {MinifierScope} target the scope declaring it
	 * @param {number} identifier the name declaring it, 0 for none written
	 * @param {string} name the name
	 * @param {number} kind how it is declared
	 * @returns {MinifierVariable} its definition, made or joined
	 */
	_defineVariable(target, identifier, name, kind) {
		if (this.namesInWith !== null) this.namesInWith.add(name);
		let variable = /** @type {MinifierVariable | undefined} */ (
			target.getBinding(name)
		);
		if (
			variable !== undefined &&
			((variable.declarations === 1 << DECLARES_LAMBDA &&
				(kind === DECLARES_FUNARG || this._takesNames(target.node))) ||
				// A function declaration named `arguments` replaces the object
				// its function makes, where no parameter of that name set it.
				(kind === DECLARES_DEFUN &&
					name === "arguments" &&
					variable.declarations === 1 << DECLARES_FUNARG &&
					!variable.written &&
					// A default or pattern reads the object in its own scope.
					this._takesNames(target.node)))
		) {
			// A function's body declaring its own name hides the function there,
			// so the name holds only what the new declaration sets.
			variable.kind = kind;
			variable.declarations = 1 << kind;
		} else if (variable !== undefined) {
			variable.declarations |= 1 << kind;
			// A second declaration may set it again.
			variable.written = true;
			variable.writes++;
		} else {
			variable = new MinifierVariable(name, target, kind);
			variable.global = target.upper === null;
			addBinding(target, variable);
		}
		if (identifier !== 0) {
			setTreeDefinition(this.definitions, identifier, variable);
		}
		return variable;
	}

	/**
	 * @param {number} fn a function
	 * @returns {boolean} whether its parameters are names alone, whose list then reads no name
	 */
	_takesNames(fn) {
		const count = A.fieldCount(Field.params, fn);
		for (let i = 0; i < count; i++) {
			let param = A.field(i, Field.params, fn);
			if (this.types[param] === NodeType.RestElement) {
				param = A.field(0, Field.argument, param);
			}
			if (this.types[param] !== NodeType.Identifier) return false;
		}
		return true;
	}

	/**
	 * @param {MinifierScope} from the scope reading it
	 * @param {MinifierVariable} variable what it reads
	 * @returns {void}
	 */
	_referenceVariable(from, variable) {
		variable.referenceCount++;
		if (from.variableScope !== variable.scope.variableScope) {
			variable.referencedInClosure = true;
		}
		encloseVariable(from, variable);
	}

	/**
	 * `mark_export`, counting levels on the walk's stack.
	 * @param {MinifierVariable} variable a definition just made
	 * @param {number} level where its declaration's statement is
	 * @returns {void}
	 */
	_markExport(variable, level) {
		const { stack } = this;
		if (this.inDestructuring !== 0) {
			let i = 0;
			do {
				level++;
			} while (stack[stack.length - 1 - i++] !== this.inDestructuring);
		}
		const node = stack[stack.length - 1 - level];
		const type = node === undefined ? 0 : this.types[node];
		// A declaration repeating an exported name without `export` keeps it
		// exported, as the module still exports that binding.
		if (
			type !== NodeType.ExportNamedDeclaration &&
			type !== NodeType.ExportDefaultDeclaration &&
			type !== NodeType.ExportAllDeclaration
		) {
			return;
		}
		variable.export =
			type === NodeType.ExportDefaultDeclaration && !this._exportsValue(node)
				? EXPORT_WANT_MANGLE
				: EXPORT_KEEP_NAME;
	}

	/**
	 * @param {number} node an `export default`
	 * @returns {boolean} whether the printer holds what it exports as a value, not a named declaration
	 */
	_exportsValue(node) {
		const declaration = A.field(0, Field.declaration, node);
		const type = A.type(declaration);
		return (
			(type !== NodeType.FunctionDeclaration &&
				type !== NodeType.ClassDeclaration) ||
			A.field(0, Field.id, declaration) === 0
		);
	}

	/**
	 * @param {number} node an import or export
	 * @param {string} type terser's name for it
	 * @returns {void}
	 */
	_checkModuleStatement(node, type) {
		if (this.scope !== this.toplevel) {
			this.raise(node, `"${type}" statement may only appear at the top level`);
		}
	}

	/**
	 * @param {number} node a name read, or a re-exported string
	 * @param {number} flags what else is known of it, as `REFERENCE_*` bits
	 * @returns {void}
	 */
	_addReference(node, flags) {
		this.referenceNodes.push(node);
		this.referenceScopes.push(this.scope);
		this.referenceFlags.push(
			this.unreached && flags & REFERENCE_WRITTEN
				? flags | REFERENCE_UNREACHED
				: flags
		);
	}

	/**
	 * A name a declaration or a pattern binds, or reads where `kind` is 0.
	 * @param {number} node the name or pattern
	 * @param {number} kind how it declares, as a `DECLARES_*` code, or 0
	 * @returns {void}
	 */
	_visitBinding(node, kind) {
		const { stack } = this;
		switch (this.types[node]) {
			case NodeType.Identifier:
				if (kind === 0) {
					this.assigning = true;
					this._visit(node);
					this.assigning = false;
				} else {
					this._declare(node, kind);
				}
				return;
			case NodeType.ObjectPattern:
				this._visitPattern(node, Field.properties, kind);
				return;
			case NodeType.ArrayPattern:
				this._visitPattern(node, Field.elements, kind);
				return;
			case NodeType.AssignmentPattern: {
				stack.push(node);
				const left = this._child(Field.left, node);
				const right = this._child(Field.right, node);
				if (
					this.functionDeclarators !== null ||
					this.classDeclarators !== null
				) {
					this._noteInferredName(left, right);
				}
				this._visitBinding(left, kind);
				this._visit(right);
				stack.pop();
				return;
			}
			case NodeType.RestElement:
				stack.push(node);
				this._visitBinding(this._child(Field.argument, node), kind);
				stack.pop();
				return;
			default:
				this._visit(node);
		}
	}

	/**
	 * @param {number} pattern an object or array pattern
	 * @param {number} field its properties or elements
	 * @param {number} kind how it declares, as a `DECLARES_*` code, or 0
	 * @returns {void}
	 */
	_visitPattern(pattern, field, kind) {
		const { stack } = this;
		const outer = this.inDestructuring;
		this.inDestructuring = pattern;
		stack.push(pattern);
		const count = A.fieldCount(field, pattern);
		for (let i = 0; i < count; i++) {
			const element = this._child(field, pattern, i);
			if (element === 0) continue;
			if (this.types[element] !== NodeType.Property) {
				this._visitBinding(element, kind);
				continue;
			}
			stack.push(element);
			if (A.flag(Flag.computed, element)) {
				this._visitChild(Field.key, element);
			}
			this._visitBinding(this._child(Field.value, element), kind);
			this._spellProperty(
				element,
				this.types[pattern] === NodeType.ObjectPattern
			);
			stack.pop();
		}
		stack.pop();
		this.inDestructuring = outer;
	}

	/**
	 * A `var`, parameter, `let`, `const`, `using`, catch parameter or import.
	 * @param {number} identifier the name declared
	 * @param {number} kind how, as a `DECLARES_*` code
	 * @returns {void}
	 */
	_declare(identifier, kind) {
		const name = A.name(identifier);
		const { scope } = this;
		if (kind === DECLARES_IMPORT) {
			this._defineVariable(scope, identifier, name, kind);
			return;
		}
		const blockDeclaration =
			kind === DECLARES_LET ||
			kind === DECLARES_CONST ||
			kind === DECLARES_USING ||
			kind === DECLARES_CATCH;
		const defun = /** @type {MinifierScope} */ (scope.variableScope);
		// A redeclaration the printer refuses here the tree's parser refused first.
		const variable = this._defineVariable(
			blockDeclaration ? scope : defun,
			identifier,
			name,
			kind
		);
		if (kind !== DECLARES_FUNARG) this._markExport(variable, 2);
		if (
			this.lexicalEnds !== null &&
			(kind === DECLARES_LET || kind === DECLARES_CONST)
		) {
			this.lexicalEnds.set(variable, this._declaredEnd());
		}
		if (defun !== scope) {
			this.capturesConservative = true;
			encloseVariable(scope, variable);
			const found = /** @type {MinifierVariable} */ (
				findMinifierVariable(scope, name)
			);
			if (found !== variable) {
				setTreeDefinition(this.definitions, identifier, found);
				this._referenceVariable(scope, found);
				this._recordCatchRead(identifier, scope, found);
			}
		}
		if (kind === DECLARES_CATCH) {
			this._addReference(identifier, REFERENCE_CATCH);
			if (this.catchReads !== null) {
				if (!this.catchReads.has(variable)) {
					this.catchReads.set(variable, { nodes: [], scopes: [] });
				}
				this.catchNames.push(identifier);
				this.catchScopes.push(scope);
			} else {
				this.catchParameters.push(identifier);
			}
		}
	}

	/**
	 * @returns {number} where the `let` or `const` being declared is set: the end of the declarator around it
	 */
	_declaredEnd() {
		const { stack } = this;
		let i = stack.length - 1;
		while (i > 0 && this.types[stack[i]] !== NodeType.VariableDeclarator) i--;
		return A.end(stack[i]);
	}

	/**
	 * Under `ie8` or `safari10`, records a name resolved to a catch parameter,
	 * which `_moveCatchParameters` moves to the function's definition.
	 * @param {number} node the name
	 * @param {MinifierScope} from the scope reading it
	 * @param {MinifierVariable} variable what it resolved to
	 * @returns {void}
	 */
	_recordCatchRead(node, from, variable) {
		if (this.catchReads === null) return;
		const reads = this.catchReads.get(variable);
		if (reads === undefined) return;
		reads.nodes.push(node);
		reads.scopes.push(from);
	}

	/**
	 * @param {number} node a binding pattern, 0 for an array's hole
	 * @param {string} name a name
	 * @returns {boolean} whether the pattern binds the name
	 */
	_bindsName(node, name) {
		if (node === 0) return false;
		switch (this.types[node]) {
			case NodeType.ObjectPattern:
				return this._someChild(Field.properties, node, (property) =>
					this._bindsName(
						this.types[property] === NodeType.Property
							? this._child(Field.value, property)
							: property,
						name
					)
				);
			case NodeType.ArrayPattern:
				return this._someChild(Field.elements, node, (element) =>
					this._bindsName(element, name)
				);
			case NodeType.AssignmentPattern:
				return this._bindsName(this._child(Field.left, node), name);
			case NodeType.RestElement:
				return this._bindsName(this._child(Field.argument, node), name);
			default:
				return A.name(node) === name;
		}
	}

	/**
	 * @param {number} field the `Field`, a list
	 * @param {number} node a node
	 * @param {(child: number) => boolean} test what a child is asked
	 * @returns {boolean} whether it holds for a child, holes 0
	 */
	_someChild(field, node, test) {
		const count = A.fieldCount(field, node);
		for (let i = 0; i < count; i++) {
			if (test(this._child(field, node, i))) return true;
		}
		return false;
	}

	/**
	 * @param {number} node a statement, or a loop's head, 0 for none
	 * @param {string} name a name
	 * @returns {boolean} whether it declares the name with `let`, `const`, `using` or a class
	 */
	_declaresLexically(node, name) {
		if (node === 0) return false;
		const type = this.types[node];
		if (type === NodeType.VariableDeclaration) {
			return (
				A.textOf(Part.kind, node) !== "var" &&
				this._someChild(Field.declarations, node, (declarator) =>
					this._bindsName(A.field(0, Field.id, declarator), name)
				)
			);
		}
		return (
			type === NodeType.ClassDeclaration &&
			A.name(A.field(0, Field.id, node)) === name
		);
	}

	/**
	 * @param {number} owner a node listing statements
	 * @param {number} field the `Field` listing them
	 * @param {string} name a name
	 * @returns {boolean} whether one of them declares it lexically
	 */
	_listDeclaresLexically(owner, field, name) {
		const count = A.fieldCount(field, owner);
		for (let i = 0; i < count; i++) {
			if (this._declaresLexically(A.field(i, field, owner), name)) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Pins what keeps a function in its block, once every read is known: one
	 * nothing reads goes, and hoists nothing.
	 * @param {{ block: MinifierScope, blocker: MinifierScope, name: string }[]} kept the functions kept in their block
	 * @returns {void}
	 */
	_pinHoistBlockers(kept) {
		for (const { block, blocker, name } of kept) {
			const variable = /** @type {MinifierVariable} */ (block.getBinding(name));
			if (this.dropsUnusedFunctions && variable.referenceCount === 0) continue;
			if (blocker.hoistBlockers === null) blocker.hoistBlockers = new Set();
			blocker.hoistBlockers.add(name);
		}
	}

	/**
	 * @param {number} node a node opening a scope of a function
	 * @param {string} name a name
	 * @returns {boolean} whether it declares the name lexically, or by a `catch` pattern
	 */
	_blockDeclares(node, name) {
		switch (this.types[node]) {
			case NodeType.BlockStatement:
				return this._listDeclaresLexically(node, Field.body, name);
			case NodeType.SwitchStatement: {
				const count = A.fieldCount(Field.cases, node);
				for (let i = 0; i < count; i++) {
					const branch = A.field(i, Field.cases, node);
					if (this._listDeclaresLexically(branch, Field.consequent, name)) {
						return true;
					}
				}
				return false;
			}
			case NodeType.ForStatement:
				return this._declaresLexically(this._child(Field.init, node), name);
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement:
				return this._declaresLexically(this._child(Field.left, node), name);
			case NodeType.CatchClause: {
				const param = A.field(0, Field.param, node);
				return (
					(param !== 0 &&
						this.types[param] !== NodeType.Identifier &&
						this._bindsName(param, name)) ||
					this._listDeclaresLexically(
						A.field(0, Field.body, node),
						Field.body,
						name
					)
				);
			}
			default:
				return false;
		}
	}

	/**
	 * Annex B's test for a sloppy block's function: a `var` of its name would be
	 * an early error, which keeps the function in its block.
	 * @param {MinifierScope} scope the scope the function is declared in
	 * @param {string} name the function's name
	 * @returns {boolean} true for `f` in `{ let f; { function f() {} } }`
	 */
	_keepsInBlock(scope, name) {
		const block = scope;
		while (scope !== scope.variableScope) {
			if (this._blockDeclares(scope.node, name)) {
				// Dropped, it would let a function printed by its name hoist.
				if (this.renamesFunction === undefined || !this.renamesFunction(name)) {
					if (this.keptInBlock === null) this.keptInBlock = [];
					this.keptInBlock.push({ block, blocker: scope, name });
				}
				return true;
			}
			scope = /** @type {MinifierScope} */ (scope.upper);
		}
		const { node } = scope;
		if (this.types[node] === NodeType.Program) {
			return this._listDeclaresLexically(node, Field.body, name);
		}
		// A function holding a statement has a block for its body.
		return (
			this._someChild(Field.params, node, (param) =>
				this._bindsName(param, name)
			) ||
			this._listDeclaresLexically(
				this._child(Field.body, node),
				Field.body,
				name
			)
		);
	}

	/**
	 * @param {number} node a function
	 * @returns {void}
	 */
	_visitFunction(node) {
		const { stack } = this;
		const outerStrict = this.strict;
		const outer = this.scope;
		const outerLabels = this.labelsInScope;
		const type = this.types[node];
		const parentType = this.types[stack[stack.length - 1]];
		const inBlock =
			type === NodeType.FunctionDeclaration &&
			parentType !== NodeType.Program &&
			parentType !== NodeType.FunctionDeclaration &&
			parentType !== NodeType.FunctionExpression &&
			parentType !== NodeType.ArrowFunctionExpression &&
			parentType !== NodeType.StaticBlock;
		if (inBlock) {
			this.blockDefunScopes.add(
				/** @type {MinifierScope} */ (outer.variableScope)
			);
		}
		stack.push(node);
		const outerUnreached = this.unreached;
		this.unreached = false;
		const firstReference = this.referenceNodes.length;
		const lambda = this._open("function", node, true);
		// `(function(){...})()`, whose body runs once as it is reached.
		lambda.inPlace =
			type !== NodeType.FunctionDeclaration &&
			A.field(0, Field.id, node) === 0 &&
			!A.flag(Flag.async, node) &&
			!A.flag(Flag.generator, node) &&
			parentType === NodeType.CallExpression &&
			this._child(Field.callee, stack[stack.length - 2]) === node;
		if (type !== NodeType.ArrowFunctionExpression) {
			this._defineVariable(lambda, 0, "arguments", DECLARES_FUNARG);
		}
		this.labelsInScope = NO_LABELS;
		const id = A.field(0, Field.id, node);
		if (id === 0) {
			// An arrow or a method has no name of its own.
		} else if (type === NodeType.FunctionDeclaration) {
			const name = A.name(id);
			const variable = this._defineVariable(
				// Annex B hoists a sloppy block's plain function only.
				this.strict ||
					(this.parameterScopes &&
						(A.flag(Flag.async, node) ||
							A.flag(Flag.generator, node) ||
							(inBlock && this._keepsInBlock(outer, name))))
					? outer
					: /** @type {MinifierScope} */ (outer.variableScope),
				id,
				name,
				DECLARES_DEFUN
			);
			this._markExport(variable, 1);
			if (inBlock && findMinifierVariable(outer, name) !== variable) {
				if (this.blockFunctions === null) this.blockFunctions = new Map();
				const declared = this.blockFunctions.get(outer);
				if (declared === undefined) {
					this.blockFunctions.set(outer, new Map([[name, variable]]));
				} else {
					declared.set(name, variable);
				}
			}
			if (
				!inBlock &&
				parentType !== NodeType.StaticBlock &&
				variable.scope === outer &&
				name !== "arguments"
			) {
				this.bodyFunctions.push(outer, variable, id);
			}
		} else {
			this._defineVariable(lambda, id, A.name(id), DECLARES_LAMBDA);
			lambda.functionName = /** @type {MinifierVariable} */ (
				this.definitions[id]
			);
		}
		const params = A.fieldCount(Field.params, node);
		const ranged = this.parameterScopes && params !== 0;
		if (ranged) {
			lambda.parameterStart = this.referenceNodes.length;
			this.parameterRanges.push(lambda);
		}
		for (let i = 0; i < params; i++) {
			this._visitBinding(this._child(Field.params, node, i), DECLARES_FUNARG);
		}
		if (ranged) lambda.parameterEnd = this.referenceNodes.length;
		const body = this._child(Field.body, node);
		if (this.types[body] === NodeType.BlockStatement) {
			this._visitList(Field.body, body);
		} else {
			// the printer's arrow returns its expression from a statement of its own.
			stack.push(0);
			this._visit(body);
			stack.pop();
		}
		const { bodyFunctions } = this;
		if (
			bodyFunctions.length !== 0 &&
			bodyFunctions[bodyFunctions.length - 3] === lambda
		) {
			this._splitBodyFunctions(lambda, firstReference);
		}
		this.unreached = outerUnreached;
		this.scope = outer;
		this.labelsInScope = outerLabels;
		this.strict = outerStrict;
		stack.pop();
	}

	/**
	 * @param {number} fn a function, its parameters and body visited
	 * @param {number} firstReference the first name they read, as the analysis counts them
	 * @returns {boolean} whether its parameters are names alone and nothing in it reads `arguments` or `eval`, which read a value passed
	 */
	_hidesPassedValues(fn, firstReference) {
		const count = A.fieldCount(Field.params, fn);
		for (let i = 0; i < count; i++) {
			if (this.types[A.field(i, Field.params, fn)] !== NodeType.Identifier) {
				return false;
			}
		}
		const { referenceNodes } = this;
		for (let i = firstReference; i < referenceNodes.length; i++) {
			const name = this._nameOf(referenceNodes[i]);
			if (name === "arguments" || name === "eval") return false;
		}
		return true;
	}

	/**
	 * Gives the functions a body declares over a plain parameter a binding of
	 * their own, set before the body runs: only `arguments` and `eval` read
	 * the value passed, which keep the one binding. Of those a list declares
	 * twice, the last alone sets the name, each earlier one binding its own.
	 * @param {MinifierScope} scope the function's scope, its body visited, or the program's
	 * @param {number} firstReference the first name its parameters or body read, as the analysis counts them, -1 for the program
	 * @returns {void}
	 */
	_splitBodyFunctions(scope, firstReference) {
		const { bodyFunctions } = this;
		let first = bodyFunctions.length;
		while (first !== 0 && bodyFunctions[first - 3] === scope) first -= 3;
		const entries = bodyFunctions.splice(first);
		/** @type {boolean | undefined} read once a function takes a parameter's name */
		let splitsParams;
		// Each name's declarations, in the order the body lists them.
		/** @type {Map<MinifierVariable, number[]>} */
		const grouped = new Map();
		for (let i = 1; i < entries.length; i += 3) {
			const declared = /** @type {MinifierVariable} */ (entries[i]);
			const id = /** @type {number} */ (entries[i + 1]);
			const ids = grouped.get(declared);
			if (ids === undefined) grouped.set(declared, [id]);
			else ids.push(id);
		}
		for (const [declared, ids] of grouped) {
			let variable = declared;
			const declarations = variable.declarations & ~(1 << DECLARES_FUNARG);
			const overParam = declarations !== variable.declarations;
			// Declared otherwise too, or twice a parameter, it keeps one binding.
			if (
				declarations !== 1 << DECLARES_DEFUN ||
				variable.writes !== (overParam ? ids.length : ids.length - 1)
			) {
				continue;
			}
			if (overParam) {
				if (splitsParams === undefined) {
					splitsParams =
						firstReference !== -1 &&
						this._hidesPassedValues(scope.node, firstReference);
				}
				if (!splitsParams) continue;
			}
			const variables = /** @type {MinifierVariable[]} */ (scope.variables);
			if (overParam) {
				const param = variable;
				variable = new MinifierVariable(param.name, scope, DECLARES_DEFUN);
				param.declarations = 1 << DECLARES_FUNARG;
				param.written = false;
				param.writes = 0;
				// Found first, the function's binding takes every read of the name.
				variables[variables.indexOf(param)] = variable;
				variables.push(param);
				if (scope._index !== undefined) scope._index.set(param.name, variable);
			}
			variable.written = false;
			variable.writes = 0;
			setTreeDefinition(this.definitions, ids[ids.length - 1], variable);
			for (let j = 0; j < ids.length - 1; j++) {
				const gone = new MinifierVariable(variable.name, scope, DECLARES_DEFUN);
				gone.global = variable.global;
				setTreeDefinition(this.definitions, ids[j], gone);
				variables.push(gone);
			}
		}
	}

	/**
	 * @param {number} node a class
	 * @returns {void}
	 */
	_visitClass(node) {
		const outerStrict = this.strict;
		const outer = this.scope;
		const outerLabels = this.labelsInScope;
		this.stack.push(node);
		this.strict = true;
		const outerUnreached = this.unreached;
		this.unreached = false;
		const classScope = this._open("class", node, true);
		this.labelsInScope = NO_LABELS;
		const id = A.field(0, Field.id, node);
		if (id !== 0) {
			const name = A.name(id);
			this._markExport(
				this.types[node] === NodeType.ClassDeclaration
					? this._defineVariable(outer, id, name, DECLARES_DEF_CLASS)
					: this._defineVariable(classScope, id, name, DECLARES_CLASS),
				1
			);
		}
		const heritage = this._child(Field.superClass, node);
		this._visitChild(Field.superClass, node);
		const property = this.stack[this.stack.length - 2];
		const key =
			this.types[property] === NodeType.PropertyDefinition
				? A.field(0, Field.key, property)
				: 0;
		const reference = this.referenceFlags.length - 1;
		if (
			this.types[node] === NodeType.ClassExpression &&
			this.types[heritage] === NodeType.Identifier &&
			A.type(heritage) === NodeType.Identifier &&
			this.referenceNodes[reference] === heritage &&
			this.types[property] === NodeType.PropertyDefinition &&
			A.flag(Flag.static, property) &&
			!A.flag(Flag.computed, property) &&
			this.types[key] === NodeType.Identifier &&
			A.name(key) !== "name" &&
			A.name(key) !== "prototype" &&
			this._child(Field.value, property) === node &&
			A.fieldCount(Field.body, this._child(Field.body, node)) === 0
		) {
			this.referenceFlags[reference] |= REFERENCE_STATIC_HERITAGE;
		}
		this._visitList(Field.body, A.field(0, Field.body, node));
		this.unreached = outerUnreached;
		this.scope = outer;
		this.labelsInScope = outerLabels;
		this.strict = outerStrict;
		this.stack.pop();
	}

	/**
	 * @param {number[]} stack the nodes being visited, a declaration last
	 * @returns {boolean} whether the declaration is a statement of a function's body or of the program
	 */
	_declaresInBody(stack) {
		// A function's body is visited as its list, so the function holds it.
		const type = this.types[stack[stack.length - 2]];
		return (
			type === NodeType.Program ||
			type === NodeType.FunctionDeclaration ||
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression
		);
	}

	/**
	 * Notes each name a statement of a function's body assigns, in `bodySets`.
	 * @param {number} expression what the statement runs
	 * @returns {void}
	 */
	_noteBodySets(expression) {
		if (this.types[expression] === NodeType.SequenceExpression) {
			const count = A.fieldCount(Field.expressions, expression);
			for (let i = 0; i < count; i++) {
				this._noteBodySets(this._child(Field.expressions, expression, i));
			}
		} else if (
			this.types[expression] === NodeType.AssignmentExpression &&
			A.textOf(Part.operator, expression) === "=" &&
			this.types[this._child(Field.left, expression)] === NodeType.Identifier
		) {
			/** @type {number[]} */ (this.bodySets).push(expression);
		}
	}

	/**
	 * Records an identifier that gives an anonymous function or class its name.
	 * @param {number} id the name source
	 * @param {number} value the value being named
	 * @returns {void}
	 */
	_noteInferredName(id, value) {
		const { functionDeclarators, classDeclarators, types } = this;
		if (
			types[id] !== NodeType.Identifier ||
			value === 0 ||
			A.field(0, Field.id, value) !== 0
		) {
			return;
		}
		const type = types[value];
		if (
			functionDeclarators !== null &&
			(type === NodeType.FunctionExpression ||
				type === NodeType.ArrowFunctionExpression)
		) {
			functionDeclarators.push(id);
		} else if (classDeclarators !== null && type === NodeType.ClassExpression) {
			classDeclarators.push(id);
		}
	}

	/**
	 * @param {number} node a `var`, `let`, `const` or `using`
	 * @returns {void}
	 */
	_visitDeclaration(node) {
		const { stack, functionDeclarators, classDeclarators } = this;
		const text = A.textOf(Part.kind, node);
		const kind =
			text === "var"
				? DECLARES_VAR
				: text === "let"
					? DECLARES_LET
					: text === "const"
						? DECLARES_CONST
						: DECLARES_USING;
		stack.push(node);
		const list = this._listOf(stack[stack.length - 2]);
		const statementLists = /** @type {Uint8Array} */ (listsStatements);
		const type = this.types[list];
		const loop =
			(type === NodeType.ForInStatement || type === NodeType.ForOfStatement) &&
			this._child(Field.left, list) === node;
		const count = A.fieldCount(Field.declarations, node);
		for (let i = 0; i < count; i++) {
			const declarator = A.field(i, Field.declarations, node);
			if (this.declarators !== null) {
				this.declarators.push(loop ? -declarator : declarator);
			}
			const id = A.field(0, Field.id, declarator);
			const init = this._child(Field.init, declarator);
			if (functionDeclarators !== null || classDeclarators !== null) {
				this._noteInferredName(id, init);
			}
			const inBody =
				this.aliasDeclarators !== null &&
				kind === DECLARES_VAR &&
				this._declaresInBody(stack);
			if (
				inBody &&
				this.bodySets !== null &&
				init !== 0 &&
				!this.unreached &&
				this.types[id] === NodeType.Identifier
			) {
				this.bodySets.push(declarator);
			}
			if (
				this.objectBindings !== null &&
				init !== 0 &&
				this.types[init] === NodeType.ObjectExpression &&
				this.types[id] === NodeType.Identifier &&
				!this.unreached &&
				(inBody ||
					((kind === DECLARES_LET || kind === DECLARES_CONST) &&
						statementLists[this.types[list]] === 1))
			) {
				this.objectBindings.push({
					declarator,
					declaration: node,
					object: init,
					inBody,
					start: A.start(list),
					end: A.end(list)
				});
			}
			if (
				this.aliasDeclarators !== null &&
				(kind === DECLARES_LET ||
					kind === DECLARES_CONST ||
					// A `var` a function's body sets, run before what follows it there.
					inBody) &&
				this.types[id] === NodeType.Identifier &&
				init !== 0 &&
				this.types[init] === NodeType.Identifier
			) {
				this.aliasDeclarators.push(declarator);
			} else if (
				this.functionBindings !== null &&
				kind !== DECLARES_USING &&
				(statementLists[this.types[list]] === 1 ||
					(this.movesSelfFunctions &&
						kind === DECLARES_VAR &&
						this.types[init] === NodeType.FunctionExpression &&
						this.scope.variableScope !== this.toplevel &&
						this.types[list] === NodeType.ForStatement &&
						this._child(Field.init, list) === node)) &&
				this.types[id] === NodeType.Identifier &&
				init !== 0 &&
				(this.types[init] === NodeType.FunctionExpression ||
					this.types[init] === NodeType.ArrowFunctionExpression)
			) {
				this.functionBindings.push(declarator, A.start(list), A.end(list));
			}
			stack.push(declarator);
			this._visitBinding(id, kind);
			if (init !== 0) {
				this._visit(init);
			} else if (
				this.bareVariables !== null &&
				!loop &&
				this.types[id] === NodeType.Identifier
			) {
				this.bareVariables.add(
					/** @type {MinifierVariable} */ (this.definitions[id])
				);
			}
			stack.pop();
		}
		stack.pop();
	}

	/**
	 * A loop's children, its scope entered.
	 * @param {number} node the loop
	 * @returns {void}
	 */
	_visitLoop(node) {
		switch (this.types[node]) {
			case NodeType.ForStatement: {
				this._visitChild(Field.init, node);
				const test = this._child(Field.test, node);
				this._visitChild(Field.test, node);
				// A test known false runs neither body nor update, a body
				// leaving at once no update, `dead_code`.
				const never = test !== 0 && this._literalTruth(test) === 0;
				this._visitUnreached(
					Field.update,
					node,
					never || this._breaksAtOnce(this._child(Field.body, node))
				);
				this._visitUnreached(Field.body, node, never);
				return;
			}
			case NodeType.WhileStatement:
				this._visitChild(Field.test, node);
				break;
			case NodeType.DoWhileStatement:
				this._visitChild(Field.body, node);
				this._visitChild(Field.test, node);
				return;
			default:
				this._visitBinding(this._child(Field.left, node), 0);
				this._visitChild(Field.right, node);
		}
		this._visitChild(Field.body, node);
	}

	/**
	 * A name read, with what the walk's stack tells of the read.
	 * @param {number} node an identifier
	 * @returns {void}
	 */
	_visitName(node) {
		const { stack } = this;
		// A number too large for a double, which the printer holds as an atom.
		if (A.type(node) !== NodeType.Identifier) return;
		const parent = stack[stack.length - 1];
		const parentType = this.types[parent];
		if (this.thisStarts !== null && A.name(node) === "arguments") {
			this.thisStarts.push(A.start(node));
		}
		let selfReference = 0;
		// Ordinary calls still matter when the mangler disables self moves.
		if (
			(this.movesFunctions || this.movesSelfFunctions) &&
			parentType === NodeType.CallExpression
		) {
			if (this._child(Field.callee, parent) !== node) {
				if (this.movesSelfFunctions) selfReference = REFERENCE_ARGUMENT;
			} else if (!A.flag(Flag.optional, parent)) {
				selfReference =
					this.types[stack[stack.length - 2]] === NodeType.ExpressionStatement
						? REFERENCE_ORDINARY_STATEMENT
						: REFERENCE_ORDINARY_CALLEE;
			}
		}
		this._addReference(
			node,
			selfReference |
				(A.name(node) === "eval" &&
				(parentType === NodeType.CallExpression ||
					parentType === NodeType.NewExpression) &&
				!this._inDeadBranch()
					? REFERENCE_CALLED
					: this.assigning ||
						  parentType === NodeType.UpdateExpression ||
						  (parentType === NodeType.AssignmentExpression &&
								this._child(Field.left, parent) === node)
						? REFERENCE_WRITTEN
						: parentType === NodeType.Property && A.flag(Flag.shorthand, parent)
							? REFERENCE_SHORTHAND
							: parentType === NodeType.CallExpression &&
								  this._child(Field.callee, parent) === node
								? A.fieldCount(Field.arguments, parent) === 0
									? this.types[stack[stack.length - 2]] ===
										NodeType.ExpressionStatement
										? REFERENCE_CALLEE |
											REFERENCE_CALLED_BARE |
											REFERENCE_CALLED_ALONE
										: REFERENCE_CALLEE | REFERENCE_CALLED_BARE
									: this.types[stack[stack.length - 2]] ===
												NodeType.ExpressionStatement &&
										  this._passesOnlyNames(node, parent)
										? REFERENCE_CALLEE | REFERENCE_CALLED_ALONE
										: REFERENCE_CALLEE
								: parentType === NodeType.TaggedTemplateExpression &&
									  this._child(Field.tag, parent) === node
									? REFERENCE_TAG
									: 0)
		);
	}

	/**
	 * @param {number} node a member expression
	 * @returns {void}
	 */
	_visitMember(node) {
		const { stack } = this;
		stack.push(node);
		this._visitChild(Field.object, node);
		const property = this._child(Field.property, node);
		if (A.flag(Flag.computed, node)) {
			this._visit(property);
		} else if (A.type(property) === NodeType.PrivateIdentifier) {
			this.namesPrivate = true;
		}
		stack.pop();
	}

	/**
	 * @param {number} node a `this`
	 * @returns {void}
	 */
	_visitThis(node) {
		if (this.thisStarts !== null) this.thisStarts.push(A.start(node));
	}

	/**
	 * @param {number} node an expression statement or a directive
	 * @returns {void}
	 */
	_visitExpressionStatement(node) {
		const { stack } = this;
		const directive = A.textOf(Part.directive, node);
		if (directive !== null) {
			if (directive === "use strict") {
				this.strict = true;
				this.scope.strict = true;
			}
			return;
		}
		stack.push(node);
		if (
			this.bodySets !== null &&
			!this.unreached &&
			this._declaresInBody(stack)
		) {
			this._noteBodySets(this._child(Field.expression, node));
		}
		this._visitChild(Field.expression, node);
		stack.pop();
	}

	/**
	 * @param {number} node a logical expression
	 * @returns {void}
	 */
	_visitLogical(node) {
		const { stack } = this;
		stack.push(node);
		const left = this._child(Field.left, node);
		this._visit(left);
		const operator = A.textOf(Part.operator, node);
		const truth = operator === "??" ? -1 : this._literalTruth(left);
		this._visitUnreached(
			Field.right,
			node,
			truth === (operator === "&&" ? 0 : 1)
		);
		stack.pop();
	}

	/**
	 * @param {number} node an assignment
	 * @returns {void}
	 */
	_visitAssignment(node) {
		const { stack } = this;
		if (this.functionDeclarators !== null || this.classDeclarators !== null) {
			const operator = A.textOf(Part.operator, node);
			if (operator === "&&=" || operator === "||=" || operator === "??=") {
				this._noteInferredName(
					this._child(Field.left, node),
					this._child(Field.right, node)
				);
			}
		}
		stack.push(node);
		this._visitChild(Field.left, node);
		this._visitChild(Field.right, node);
		stack.pop();
	}

	/**
	 * @param {number} node a block
	 * @returns {void}
	 */
	_visitBlock(node) {
		const { stack } = this;
		stack.push(node);
		const outer = this._enterBlock("block", node);
		this._visitList(Field.body, node);
		this.scope = outer;
		stack.pop();
	}

	/**
	 * Notes a declared function `_moveFunctions` may move, then visits it.
	 * @param {number} node a function
	 * @returns {void}
	 */
	_visitFunctionValue(node) {
		const { stack } = this;
		const type = this.types[node];
		const parent = stack[stack.length - 1];
		// A catch clause lists its body's statements.
		const list =
			this.types[parent] === NodeType.CatchClause
				? A.field(0, Field.body, parent)
				: parent;
		if (
			type === NodeType.FunctionDeclaration &&
			this.functionBindings !== null &&
			/** @type {Uint8Array} */ (listsStatements)[this.types[list]] === 1 &&
			this.types[list] !== NodeType.SwitchCase &&
			this.types[list] !== NodeType.StaticBlock
		) {
			if (this.types[list] !== NodeType.BlockStatement || this.strict) {
				// Hoisted, it is made as its function or the program starts.
				this.functionBindings.push(node, A.start(list), A.start(list));
			} else if (!A.flag(Flag.async, node) && !A.flag(Flag.generator, node)) {
				// Annex B's: only a read in its block reads it as made there.
				this.functionBindings.push(node, A.start(list), A.end(list));
				/** @type {Set<number>} */ (this.blockFunctionBindings).add(node);
			}
		}
		this._visitFunction(node);
	}

	/**
	 * A loop, in the scope it opens.
	 * @param {number} node a loop
	 * @returns {void}
	 */
	_visitLoopScope(node) {
		const { stack } = this;
		const type = this.types[node];
		if (this.loopRanges !== null) this._noteLoop(type, node);
		stack.push(node);
		const outer = this._enterBlock(
			type === NodeType.WhileStatement || type === NodeType.DoWhileStatement
				? "block"
				: "for",
			node
		);
		if (
			this.safari10 &&
			type !== NodeType.WhileStatement &&
			type !== NodeType.DoWhileStatement
		) {
			this.forScopes.push(this.scope);
		}
		this._visitLoop(node);
		this.scope = outer;
		stack.pop();
	}

	/**
	 * @param {number} node a `switch`
	 * @returns {void}
	 */
	_visitSwitch(node) {
		const { stack } = this;
		stack.push(node);
		const outer = this._enterBlock("switch", node);
		// The switched expression belongs to the scope around the switch.
		const block = this.scope;
		this.scope = outer;
		this._visitChild(Field.discriminant, node);
		this.scope = block;
		this._visitCases(node);
		this.scope = outer;
		stack.pop();
	}

	/**
	 * @param {number} node a `catch`
	 * @returns {void}
	 */
	_visitCatch(node) {
		const { stack } = this;
		stack.push(node);
		const outer = this._enterBlock("catch", node);
		const catchScope = this.scope;
		const param = A.field(0, Field.param, node);
		const ranged = this.parameterScopes && param !== 0;
		if (ranged) {
			catchScope.parameterStart = this.referenceNodes.length;
			this.parameterRanges.push(catchScope);
		}
		if (param !== 0) this._visitBinding(param, DECLARES_CATCH);
		if (ranged) catchScope.parameterEnd = this.referenceNodes.length;
		this._visitList(Field.body, A.field(0, Field.body, node));
		this.scope = outer;
		stack.pop();
	}

	/**
	 * @param {number} node a class's static block
	 * @returns {void}
	 */
	_visitStaticBlock(node) {
		const { stack } = this;
		const outer = this.scope;
		const outerLabels = this.labelsInScope;
		stack.push(node);
		this._open("class-static-block", node, true);
		this.labelsInScope = NO_LABELS;
		this._visitList(Field.body, node);
		this.scope = outer;
		this.labelsInScope = outerLabels;
		stack.pop();
	}

	/**
	 * @param {number} node a labeled statement
	 * @returns {void}
	 */
	_visitLabeled(node) {
		const { stack } = this;
		// The tree's parser refuses a label defined twice or undefined.
		const labelName = A.field(0, Field.label, node);
		const name = A.name(labelName);
		const label = new MinifierLabel(name, this.currentLabel);
		this.labels.push(label);
		setTreeDefinition(this.definitions, labelName, label);
		if (this.labelsInScope === NO_LABELS) this.labelsInScope = new Map();
		this.labelsInScope.set(name, label);
		stack.push(node);
		this.currentLabel = label;
		this._visitChild(Field.body, node);
		this.currentLabel = label.parent;
		stack.pop();
		this.labelsInScope.delete(name);
	}

	/**
	 * @param {number} node a `break` or `continue`
	 * @returns {void}
	 */
	_visitJump(node) {
		const labelName = A.field(0, Field.label, node);
		if (labelName === 0) return;
		setTreeDefinition(
			this.definitions,
			labelName,
			/** @type {MinifierLabel} */ (this.labelsInScope.get(A.name(labelName)))
		);
	}

	/**
	 * @param {number} node a `with`
	 * @returns {void}
	 */
	_visitWith(node) {
		const { stack } = this;
		stack.push(node);
		this._visitChild(Field.object, node);
		this._visitWithBody(node);
		stack.pop();
	}

	/**
	 * @param {number} node an object's property or a class's member
	 * @returns {void}
	 */
	_visitProperty(node) {
		const { stack } = this;
		if (A.type(A.field(0, Field.key, node)) === NodeType.PrivateIdentifier) {
			this.namesPrivate = true;
		}
		stack.push(node);
		if (A.flag(Flag.computed, node)) this._visitChild(Field.key, node);
		this._visitChild(Field.value, node);
		if (
			this.types[node] === NodeType.Property &&
			((A.textOf(Part.kind, node) === "init" && !A.flag(Flag.method, node)) ||
				A.textOf(Part.kind, node) === "set")
		) {
			this._spellProperty(node);
		}
		stack.pop();
	}

	/**
	 * @param {number} node an `if` or a conditional
	 * @returns {void}
	 */
	_visitChoice(node) {
		const { stack } = this;
		stack.push(node);
		const test = this._child(Field.test, node);
		this._visit(test);
		const truth = this._literalTruth(test);
		this._visitUnreached(Field.consequent, node, truth === 0);
		this._visitUnreached(Field.alternate, node, truth === 1);
		stack.pop();
	}

	/**
	 * @param {number} node a private name read, as in `#name in object`
	 * @returns {void}
	 */
	_visitPrivateName(node) {
		this.namesPrivate = true;
	}

	/**
	 * @param {number} node an `import` statement
	 * @returns {void}
	 */
	_visitImport(node) {
		const { stack } = this;
		this._checkModuleStatement(node, "Import");
		stack.push(node);
		const count = A.fieldCount(Field.specifiers, node);
		for (let i = 0; i < count; i++) {
			const specifier = A.field(i, Field.specifiers, node);
			const local = A.field(0, Field.local, specifier);
			// the printer holds a default import's name with no node around it.
			if (this.types[specifier] === NodeType.ImportDefaultSpecifier) {
				this._declare(local, DECLARES_IMPORT);
				continue;
			}
			stack.push(specifier);
			this._declare(local, DECLARES_IMPORT);
			if (this.types[specifier] === NodeType.ImportSpecifier) {
				this._spell(local, A.field(0, Field.imported, specifier), AS_SAVING);
			} else if (this.namespaces !== null) {
				this.namespaces.add(this.definitions[local]);
			}
			stack.pop();
		}
		stack.pop();
	}

	/**
	 * @param {number} node an `export` of names or of a declaration
	 * @returns {void}
	 */
	_visitExportNamed(node) {
		const { stack } = this;
		this._checkModuleStatement(node, "Export");
		stack.push(node);
		this._visitChild(Field.declaration, node);
		const flags =
			A.field(0, Field.source, node) !== 0
				? REFERENCE_EXPORTED | REFERENCE_FROM_MODULE
				: REFERENCE_EXPORTED;
		const count = A.fieldCount(Field.specifiers, node);
		for (let i = 0; i < count; i++) {
			const specifier = A.field(i, Field.specifiers, node);
			stack.push(specifier);
			const local = A.field(0, Field.local, specifier);
			this._addReference(local, flags);
			if ((flags & REFERENCE_FROM_MODULE) === 0) {
				this._spell(local, A.field(0, Field.exported, specifier), AS_SAVING);
			}
			stack.pop();
		}
		stack.pop();
	}

	/**
	 * @param {number} node an `export default`
	 * @returns {void}
	 */
	_visitExportDefault(node) {
		const { stack } = this;
		this._checkModuleStatement(node, "Export");
		stack.push(node);
		this._visitChild(Field.declaration, node);
		stack.pop();
	}

	/**
	 * @param {number} node an `export *`
	 * @returns {void}
	 */
	_visitExportAll(node) {
		// `*` reads a global no name in the output depends on.
		this._checkModuleStatement(node, "Export");
	}

	/**
	 * @param {number} node a pattern an assignment or a loop writes
	 * @returns {void}
	 */
	_visitAssigned(node) {
		this._visitBinding(node, 0);
	}

	/**
	 * Visits what a node of no scope, name or branch of its own holds.
	 * @param {number} node node to visit
	 * @returns {void}
	 */
	_visitFields(node) {
		const { stack } = this;
		const fields = /** @type {number[][]} */ (visitedFields)[this.types[node]];
		stack.push(node);
		for (let i = 0; i < fields.length; i++) this._visitList(fields[i], node);
		stack.pop();
	}

	/**
	 * Reads one node as `MinifierScopeAnalyzer#_visitPrint` reads the printer's.
	 * @param {number} node node to visit
	 * @returns {void}
	 */
	_visit(node) {
		const visitor = /** @type {TreeVisitor[]} */ (visitors)[this.types[node]];
		if (visitor === undefined) this._refuse(node);
		else if (visitor !== null) visitor.call(this, node);
	}

	/**
	 * @param {number} node a node no visitor reads
	 * @returns {never} always throws
	 */
	_refuse(node) {
		throw new Error(
			`The minifier's scope analysis cannot read a node of type ${this.types[node]}`
		);
	}

	/**
	 * @param {MinifierScope} from the scope reading a name
	 * @param {string} name the name
	 * @returns {MinifierVariable | undefined} the function a block around the read declares, hidden outside it by a catch parameter
	 */
	_blockFunction(from, name) {
		if (this.blockFunctions === null) return undefined;
		for (
			let scope = /** @type {MinifierScope | null} */ (from);
			scope !== null;
			scope = /** @type {MinifierScope | null} */ (scope.upper)
		) {
			const declared = this.blockFunctions.get(scope);
			const variable = declared && declared.get(name);
			if (variable !== undefined) return variable;
			if (scope.getBinding(name) !== undefined) return undefined;
		}
		return undefined;
	}

	/**
	 * @param {MinifierScope} from a scope calling `eval`
	 * @returns {void}
	 */
	_noteEval(from) {
		if (this.dropsUnusedFunctions) {
			if (this.evalScopes === null) this.evalScopes = [];
			this.evalScopes.push(from);
		} else {
			for (
				let outer = /** @type {MinifierScope | null} */ (from);
				outer !== null && !outer.usesEval;
				outer = /** @type {MinifierScope | null} */ (outer.upper)
			) {
				outer.usesEval = true;
			}
		}
	}

	/**
	 * Notes the class a class nested in it extends.
	 * @param {MinifierScope} from the nested class's scope
	 * @param {MinifierVariable} variable what it extends
	 * @returns {void}
	 */
	_noteHeritage(from, variable) {
		if (variable.kind === DECLARES_CLASS && variable.scope === from.upper) {
			if (this.classHeritageNames === null) {
				this.classHeritageNames = new Map();
			}
			const id = this._child(Field.id, from.node);
			this.classHeritageNames.set(
				variable,
				id === 0 ? null : /** @type {MinifierVariable} */ (this.definitions[id])
			);
		}
	}

	/**
	 * @param {number} i a reference's index
	 * @returns {void}
	 */
	_resolveReference(i) {
		const { globals } = this;
		const node = this.referenceNodes[i];
		const from = this.referenceScopes[i];
		const flags = this.referenceFlags[i];
		if (flags & REFERENCE_CATCH) {
			const redefinition = /** @type {MinifierVariable | undefined} */ (
				from.variableScope.getBinding(A.name(node))
			);
			if (redefinition !== undefined) {
				this.capturesConservative = true;
				encloseVariable(from, redefinition);
			}
			return;
		}
		const name = this._nameOf(node);
		if (flags & REFERENCE_CALLED) this._noteEval(from);
		let variable =
			flags & REFERENCE_FROM_MODULE
				? undefined
				: this._blockFunction(from, name) ||
					findMinifierVariable(from, name, i);
		if (variable === undefined) {
			variable = globals.get(name);
			if (variable === undefined) {
				variable = new MinifierVariable(name, this.toplevel, DECLARES_GLOBAL);
				variable.undeclared = true;
				variable.global = true;
				globals.set(name, variable);
			}
			if (flags & REFERENCE_EXPORTED) variable.export = EXPORT_KEEP_NAME;
		}
		if (A.type(node) === NodeType.Identifier) {
			// A write that never runs sets nothing, `dead_code`.
			if (flags & REFERENCE_UNREACHED) {
				variable.unreachedWrites++;
			} else if (flags & REFERENCE_WRITTEN) {
				variable.written = true;
				variable.writes++;
				if (from.variableScope !== variable.scope.variableScope) {
					variable.writtenInClosure = true;
				}
			}
			setTreeDefinition(this.definitions, node, variable);
			if ((flags & REFERENCE_STATIC_HERITAGE) !== 0) {
				this._noteHeritage(from, variable);
			}
			this._referenceVariable(from, variable);
			if (this.recordsCaptures && !variable.global && from !== variable.scope) {
				if (this.captures === null) this.captures = { nodes: [], scopes: [] };
				const { captures } = this;
				captures.nodes.push(node);
				captures.scopes.push(from);
				if (!this.capturesConservative) this.capturedReferences = captures;
			}
			this._recordCatchRead(node, from, variable);
		} else {
			// A re-exported string reads a global, which keeps no references.
			this.capturesConservative = true;
			encloseVariable(from, variable);
		}
	}

	/**
	 * Resolves each name read, finds `eval`, and encloses what a catch
	 * parameter redefines.
	 * @returns {void}
	 */
	_resolve() {
		const { length } = this.referenceNodes;
		for (let i = 0; i < length; i++) this._resolveReference(i);
		const { evalScopes } = this;
		if (evalScopes !== null) {
			this._pinLiveEvalSources(evalScopes);
		}
		if (this.keptInBlock !== null) this._pinHoistBlockers(this.keptInBlock);
		const { parameterRanges } = this;
		for (let i = 0; i < parameterRanges.length; i++) {
			parameterRanges[i].parameterStart = -1;
			parameterRanges[i].parameterEnd = -1;
		}
		if (this.catchReads !== null) this._moveCatchParameters();
		// the printer's pass 4, up to the function: a block around the loop that the
		// one pass prints without braces leaves the loop in the scope outside.
		const { forScopes } = this;
		for (let i = 0; i < forScopes.length; i++) {
			const forScope = forScopes[i];
			let outer = /** @type {MinifierScope} */ (forScope.upper);
			for (;;) {
				const { variables } = outer;
				for (let j = 0; j < variables.length; j++) {
					encloseUnique(
						forScope,
						/** @type {MinifierVariable} */ (variables[j])
					);
				}
				if (outer === forScope.variableScope) break;
				outer = /** @type {MinifierScope} */ (outer.upper);
			}
		}
	}

	/**
	 * Pins live eval sources and declarations another live eval can reach.
	 * @param {MinifierScope[]} evalScopes the scopes calling eval
	 * @returns {void}
	 */
	_pinLiveEvalSources(evalScopes) {
		/** @type {Map<MinifierScope, MinifierVariable | null>} */
		const owners = new Map();
		/** @type {Map<MinifierScope, Map<string, number>>} */
		const declarations = new Map();
		/**
		 * @param {MinifierScope} scope a scope possibly opened by an unread declaration
		 * @returns {MinifierVariable | null} its removable ordinary function binding
		 */
		const unusedFunction = (scope) => {
			const fn = scope.node;
			if (
				this.types[fn] !== NodeType.FunctionDeclaration ||
				A.flag(Flag.async, fn) ||
				A.flag(Flag.generator, fn)
			) {
				return null;
			}
			const id = this._child(Field.id, fn);
			const definition = this.definitions[id];
			if (
				!isMinifierVariable(definition) ||
				definition.referenceCount !== 0 ||
				definition.written ||
				definition.export !== 0 ||
				definition.declarations !== 1 << DECLARES_DEFUN ||
				(definition.global && this.movesToplevel !== true)
			) {
				return null;
			}
			const declared = /** @type {MinifierScope} */ (definition.scope);
			if (
				declared.usesWith ||
				declared.getBinding(definition.name) !== definition
			) {
				return null;
			}
			const holder = declared.node;
			const type = this.types[holder];
			if (
				type !== NodeType.Program &&
				type !== NodeType.FunctionDeclaration &&
				type !== NodeType.FunctionExpression &&
				type !== NodeType.ArrowFunctionExpression
			) {
				return null;
			}
			let names = declarations.get(declared);
			if (names === undefined) {
				names = new Map();
				declarations.set(declared, names);
				const body =
					type === NodeType.Program ? holder : this._child(Field.body, holder);
				for (let i = A.fieldCount(Field.body, body) - 1; i >= 0; i--) {
					const statement = A.field(i, Field.body, body);
					if (this.types[statement] !== NodeType.FunctionDeclaration) continue;
					const name = A.name(this._child(Field.id, statement));
					names.set(name, names.has(name) ? 0 : statement);
				}
			}
			return names.get(definition.name) === fn ? definition : null;
		};
		/**
		 * @param {MinifierScope} from an eval source
		 * @returns {MinifierVariable | null} the nearest removable function enclosing it
		 */
		const ownerOf = (from) => {
			/** @type {MinifierScope[]} */
			const seen = [];
			/** @type {MinifierVariable | null} */
			let owner = null;
			for (
				let scope = /** @type {MinifierScope | null} */ (from);
				scope !== null;
				scope = /** @type {MinifierScope | null} */ (scope.upper)
			) {
				const known = owners.get(scope);
				if (known !== undefined) {
					owner = known;
					break;
				}
				seen.push(scope);
				owner = unusedFunction(scope);
				if (owner !== null) break;
			}
			for (const scope of seen) owners.set(scope, owner);
			return owner;
		};
		/** @type {Map<MinifierScope, MinifierScope[]>} */
		const waiting = new Map();
		/** @type {MinifierScope[]} */
		const live = [];
		for (const from of evalScopes) {
			const owner = ownerOf(from);
			if (owner === null) {
				live.push(from);
			} else {
				const declared = /** @type {MinifierScope} */ (owner.scope);
				const pending = waiting.get(declared);
				if (pending === undefined) waiting.set(declared, [from]);
				else pending.push(from);
			}
		}
		for (let i = 0; i < live.length; i++) {
			for (
				let scope = /** @type {MinifierScope | null} */ (live[i]);
				scope !== null && !scope.usesEval;
				scope = /** @type {MinifierScope | null} */ (scope.upper)
			) {
				scope.usesEval = true;
				const pending = waiting.get(scope);
				if (pending !== undefined) {
					for (const from of pending) live.push(from);
					waiting.delete(scope);
				}
			}
		}
	}

	/**
	 * the printer's pass 3 under `ie8` or `safari10`: each catch parameter, and every
	 * name resolved to it, is its function's definition of the name, which the
	 * parameter writes, so the mangler names the two alike.
	 * @returns {void}
	 */
	_moveCatchParameters() {
		const { catchNames, catchScopes, definitions, globals } = this;
		const catchReads =
			/** @type {Map<MinifierVariable, { nodes: number[], scopes: MinifierScope[] }>} */ (
				this.catchReads
			);
		for (let i = 0; i < catchNames.length; i++) {
			const identifier = catchNames[i];
			const name = A.name(identifier);
			const defunScope = /** @type {MinifierScope} */ (
				catchScopes[i].variableScope
			);
			const variable =
				findMinifierVariable(defunScope, name) ||
				globals.get(name) ||
				this._defineVariable(defunScope, 0, name, DECLARES_CATCH);
			// The parameter declares it too, so no value it is set to is known.
			variable.declarations |= 1 << DECLARES_CATCH;
			variable.written = true;
			variable.writes++;
			const reads = catchReads.get(
				/** @type {MinifierVariable} */ (definitions[identifier])
			);
			if (reads !== undefined) {
				const { nodes, scopes } = reads;
				for (let j = 0; j < nodes.length; j++) {
					setTreeDefinition(definitions, nodes[j], variable);
					this._referenceVariable(scopes[j], variable);
				}
			}
			setTreeDefinition(definitions, identifier, variable);
			this._referenceVariable(catchScopes[i], variable);
		}
	}

	/**
	 * @param {MinifierVariable} alias a name set to another
	 * @param {MinifierVariable} target the other
	 * @param {Set<MinifierScope>} readArguments the scopes reading `arguments`
	 * @param {Map<MinifierVariable, number>} assignedOnce the names one assignment of a body sets
	 * @returns {boolean} whether both keep one value, so a read of the first may read the second
	 */
	_mayAlias(alias, target, readArguments, assignedOnce) {
		const isNamespace =
			target.kind === DECLARES_IMPORT &&
			/** @type {Set<TreeDefinition>} */ (this.namespaces).has(target);
		return (
			alias !== target &&
			(!alias.written || assignedOnce.has(alias)) &&
			// Mangled alone, a `var` alias read more often, or for a longer name,
			// keeps its declarator, which the names read instead give back.
			(alias.kind !== DECLARES_VAR ||
				this.declarators !== null ||
				(alias.referenceCount <= 1 &&
					target.kind !== DECLARES_VAR &&
					target.name.length <= alias.name.length)) &&
			// What an `export` names is toplevel, so never an alias here.
			!alias.global &&
			alias.export === 0 &&
			alias.declarations === 1 << alias.kind &&
			!(/** @type {MinifierScope} */ (alias.scope).isPinned()) &&
			(!target.written || assignedOnce.has(target)) &&
			(!target.global || isNamespace) &&
			!target.undeclared &&
			target.declarations === 1 << target.kind &&
			!NAMES_NO_BINDING_TAKES.has(target.name) &&
			(isNamespace ||
				target.kind === DECLARES_LET ||
				target.kind === DECLARES_CONST ||
				target.kind === DECLARES_VAR ||
				(target.kind === DECLARES_FUNARG &&
					!readArguments.has(/** @type {MinifierScope} */ (target.scope)))) &&
			!(/** @type {MinifierScope} */ (target.scope).isPinned()) &&
			encloses(
				/** @type {MinifierScope} */ (target.scope),
				/** @type {MinifierScope} */ (alias.scope)
			)
		);
	}

	/**
	 * Drops each alias a read of which may run before its declarator.
	 * @param {Map<MinifierVariable, MinifierVariable>} targets by alias, the name it is set to
	 * @param {Map<MinifierVariable, number>} assignedOnce by name one assignment of a body sets, that assignment's target
	 * @returns {void}
	 */
	_dropEarlyAliases(targets, assignedOnce) {
		const { referenceNodes, referenceScopes, definitions } = this;
		const setEnds = /** @type {Map<MinifierVariable, number>} */ (
			this.lexicalEnds
		);
		for (let i = 0; i < referenceNodes.length; i++) {
			const alias = /** @type {MinifierVariable} */ (
				definitions[referenceNodes[i]]
			);
			if (
				!targets.has(alias) ||
				referenceNodes[i] === assignedOnce.get(alias)
			) {
				continue;
			}
			const end = setEnds.get(alias);
			if (
				end !== undefined &&
				(referenceScopes[i].variableScope ===
				/** @type {MinifierScope} */ (alias.scope).variableScope
					? A.start(referenceNodes[i]) < end
					: !this._calledAfter(referenceScopes[i], alias, end))
			) {
				targets.delete(alias);
			}
		}
	}

	/**
	 * @param {number} value what a declarator nothing reads is set to, past parentheses, or an item of it
	 * @returns {boolean} whether evaluating it runs nothing and can't throw
	 */
	_runsNothing(value) {
		switch (this.types[value]) {
			case NodeType.Literal:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				return true;
			case NodeType.Identifier: {
				const definition = this.definitions[value];
				return (
					isMinifierVariable(definition) &&
					(definition.kind === DECLARES_VAR ||
						definition.kind === DECLARES_DEFUN ||
						// Another parameter's default may read it before it is set.
						(definition.kind === DECLARES_FUNARG &&
							A.start(value) >=
								A.start(
									this._child(
										Field.body,
										/** @type {MinifierScope} */ (definition.scope).node
									)
								)))
				);
			}
			case NodeType.ArrayExpression: {
				const count = A.fieldCount(Field.elements, value);
				for (let i = 0; i < count; i++) {
					const element = this._child(Field.elements, value, i);
					if (element !== 0 && !this._runsNothing(element)) return false;
				}
				return true;
			}
			case NodeType.CallExpression: {
				if (this.marksPure === undefined || !this.marksPure(A.start(value))) {
					return false;
				}
				const count = A.fieldCount(Field.arguments, value);
				for (let i = 0; i < count; i++) {
					if (!this._runsNothing(this._child(Field.arguments, value, i))) {
						return false;
					}
				}
				return true;
			}
			default:
				return false;
		}
	}

	/**
	 * Takes out each function declaration and declarator's value nothing reads
	 * and running nothing, so what only it read counts as unread, and a function
	 * read once besides moves to that read, `unused`.
	 * @returns {void}
	 */
	_dropUnread() {
		const { definitions, referenceNodes, referenceScopes, referenceFlags } =
			this;
		const { movesToplevel } = this;
		const blocks = /** @type {Set<number>} */ (this.blockFunctionBindings);
		/**
		 * @param {number} node a function declaration or declarator
		 * @returns {MinifierVariable | null} its name's binding where nothing but a read could need it
		 */
		const droppable = (node) => {
			const variable = definitions[A.field(0, Field.id, node)];
			return isMinifierVariable(variable) &&
				// A `using` one is also handed to its disposer.
				variable.kind !== DECLARES_USING &&
				!variable.written &&
				variable.export === 0 &&
				variable.unreachedWrites === 0 &&
				variable.declarations === 1 << variable.kind &&
				// A script's `this` reads its top-level names too.
				(!variable.global ||
					(this.module &&
						(typeof movesToplevel === "function"
							? movesToplevel(variable)
							: movesToplevel))) &&
				!(/** @type {MinifierScope} */ (variable.scope).isPinned())
				? variable
				: null;
		};
		const bindings = /** @type {number[]} */ (this.functionBindings);
		const declarators = /** @type {number[]} */ (this.declarators);
		/** @type {number[]} */
		const pending = [];
		/** @type {Map<MinifierVariable, number>} */
		const nodes = new Map();
		/**
		 * @param {number} node a function declaration or declarator
		 * @returns {void}
		 */
		const note = (node) => {
			const variable = droppable(node);
			if (variable === null) return;
			nodes.set(variable, node);
			if (variable.referenceCount === 0) pending.push(node);
		};
		for (let i = 0; i < bindings.length; i += 3) {
			if (
				this.types[bindings[i]] === NodeType.FunctionDeclaration &&
				!blocks.has(bindings[i])
			) {
				note(bindings[i]);
			}
		}
		for (const declarator of declarators) {
			if (
				declarator > 0 &&
				this._child(Field.init, declarator) !== 0 &&
				this.types[A.field(0, Field.id, declarator)] === NodeType.Identifier
			) {
				note(declarator);
			}
		}
		if (pending.length === 0) return;
		const byStart = referencesByStart(referenceNodes);
		if (this.freedNames === null) this.freedNames = new Set();
		const freed = this.freedNames;
		if (this.goneReads === null) this.goneReads = new Set();
		const gone = this.goneReads;
		/** @type {Set<MinifierVariable>} the functions that went */
		const undeclared = new Set();
		/** @type {[number, number][]} */
		const ranges = [];
		while (pending.length !== 0) {
			const node = /** @type {number} */ (pending.pop());
			const declares = this.types[node] === NodeType.VariableDeclarator;
			const root = declares ? this._child(Field.init, node) : node;
			if (declares && (root === 0 || !this._runsNothing(root))) continue;
			const start = A.start(root);
			const end = A.end(root);
			for (
				let i = firstFrom(byStart, referenceNodes, start);
				i < byStart.length && A.start(referenceNodes[byStart[i]]) < end;
				i++
			) {
				const read = referenceNodes[byStart[i]];
				if (gone.has(read)) continue;
				gone.add(read);
				const variable = definitions[read];
				if (!isMinifierVariable(variable)) continue;
				freed.add(variable);
				const flags = referenceFlags[byStart[i]];
				if (flags & REFERENCE_UNREACHED) {
					variable.unreachedWrites--;
				} else if (flags & REFERENCE_WRITTEN && --variable.writes === 0) {
					variable.written = false;
					variable.writtenInClosure = false;
				}
				if (--variable.referenceCount === 0) {
					const next = nodes.get(variable);
					if (next !== undefined) pending.push(next);
				}
			}
			ranges.push([start, end]);
			if (declares) {
				A._tree.set(node, "init", 0);
				continue;
			}
			undeclared.add(
				/** @type {MinifierVariable} */ (
					definitions[A.field(0, Field.id, node)]
				)
			);
			A._tree.setType(node, NodeType.EmptyStatement);
			this.types[node] = NodeType.EmptyStatement;
		}
		if (ranges.length === 0) return;
		// Left in its scope, a function that went would still take a short name.
		for (const scope of new Set(
			[...undeclared].map(
				(variable) => /** @type {MinifierScope} */ (variable.scope)
			)
		)) {
			scope.variables = /** @type {MinifierVariable[]} */ (
				scope.variables
			).filter((variable) => !undeclared.has(variable));
			scope._index = undefined;
		}
		ranges.sort((a, b) => a[0] - b[0]);
		/** @type {[number, number][]} */
		const merged = [];
		for (const range of ranges) {
			const last = merged[merged.length - 1];
			if (last !== undefined && range[0] < last[1]) {
				if (range[1] > last[1]) last[1] = range[1];
			} else {
				merged.push(range);
			}
		}
		/**
		 * @param {number} node a node
		 * @returns {boolean} whether it stands in what went
		 */
		const isGone = (node) => {
			const at = A.start(node);
			let low = 0;
			let high = merged.length;
			while (low < high) {
				const middle = (low + high) >>> 1;
				if (merged[middle][1] <= at) low = middle + 1;
				else high = middle;
			}
			return low < merged.length && merged[low][0] <= at;
		};
		let kept = 0;
		for (let i = 0; i < referenceNodes.length; i++) {
			if (gone.has(referenceNodes[i])) continue;
			referenceNodes[kept] = referenceNodes[i];
			referenceScopes[kept] = referenceScopes[i];
			referenceFlags[kept++] = referenceFlags[i];
		}
		referenceNodes.length = kept;
		referenceScopes.length = kept;
		referenceFlags.length = kept;
		kept = 0;
		for (let i = 0; i < bindings.length; i += 3) {
			const node = bindings[i];
			if (
				this.types[node] === NodeType.EmptyStatement ||
				isGone(node) ||
				(this.types[node] === NodeType.VariableDeclarator &&
					A.field(0, Field.init, node) === 0)
			) {
				continue;
			}
			bindings[kept++] = node;
			bindings[kept++] = bindings[i + 1];
			bindings[kept++] = bindings[i + 2];
		}
		bindings.length = kept;
		/**
		 * @param {number} node a declarator or assignment
		 * @returns {boolean} whether it stays and sets a name
		 */
		const sets = (node) =>
			!isGone(node) &&
			(this.types[node] !== NodeType.VariableDeclarator ||
				A.field(0, Field.init, node) !== 0);
		this.bodySets = /** @type {number[]} */ (this.bodySets).filter(sets);
		this.aliasDeclarators = /** @type {number[]} */ (
			this.aliasDeclarators
		).filter(sets);
		if (this.objectBindings !== null) {
			this.objectBindings = this.objectBindings.filter(({ declarator }) =>
				sets(declarator)
			);
		}
		kept = 0;
		for (const declarator of declarators) {
			if (!isGone(Math.abs(declarator))) declarators[kept++] = declarator;
		}
		declarators.length = kept;
	}

	/**
	 * @param {number} value what an object literal's property is set to, past parentheses
	 * @returns {boolean} whether evaluating it calls nothing, so no function the literal holds runs meanwhile
	 */
	_callsNothing(value) {
		switch (this.types[value]) {
			case NodeType.Literal:
			case NodeType.Identifier:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				return true;
			case NodeType.UnaryExpression: {
				const argument = this._child(Field.argument, value);
				return this.types[argument] === NodeType.Literal;
			}
			default:
				return false;
		}
	}

	/**
	 * @param {number} fn a function
	 * @returns {boolean} whether it could tell the object it is called on, or its own name
	 */
	_readsReceiver(fn) {
		const arrow = this.types[fn] === NodeType.ArrowFunctionExpression;
		return Boolean(
			A.findNode(fn, (node) => {
				switch (this.types[node]) {
					case NodeType.ThisExpression:
					case NodeType.Super:
						return arrow ? undefined : true;
					case NodeType.MemberExpression:
						// `arguments.length` is a number, so it tells nothing.
						return A.name(A.field(0, Field.object, node)) === "arguments" &&
							!A.flag(Flag.computed, node) &&
							A.name(A.field(0, Field.property, node)) === "length"
							? false
							: undefined;
					case NodeType.Identifier: {
						const name = A.name(node);
						// `arguments` holds the function, which a method can't construct.
						return (
							name === "eval" || (name === "arguments" && !arrow) || undefined
						);
					}
					case NodeType.FunctionExpression:
					case NodeType.FunctionDeclaration:
						return node === fn ? undefined : false;
					default:
						return undefined;
				}
			})
		);
	}

	/**
	 * The properties of an object literal, each a variable could hold instead.
	 * @param {number} object an object literal
	 * @returns {Map<string, SplitProperty> | null} each by name, null where one is computed, an accessor, a spread or repeated
	 */
	_splitProperties(object) {
		const count = A.fieldCount(Field.properties, object);
		if (count === 0) return null;
		/** @type {Map<string, SplitProperty>} */
		const properties = new Map();
		for (let i = 0; i < count; i++) {
			const property = A.field(i, Field.properties, object);
			if (
				this.types[property] !== NodeType.Property ||
				A.flag(Flag.computed, property) ||
				A.textOf(Part.kind, property) !== "init"
			) {
				return null;
			}
			const key = A.field(0, Field.key, property);
			if (A.type(key) !== NodeType.Identifier) return null;
			const name = A.name(key);
			if (name === "__proto__" || properties.has(name)) return null;
			properties.set(name, {
				property,
				value: this._child(Field.value, property),
				members: []
			});
		}
		return properties;
	}

	/**
	 * Splits each object literal only its variable holds, and only
	 * `variable.key` reads, into a variable by property, `hoist_props`: a
	 * property nothing reads then goes, and a function read once moves.
	 * @returns {void}
	 */
	_splitObjects() {
		const { definitions, referenceNodes, referenceScopes, referenceFlags } =
			this;
		/** @type {Map<TreeDefinition, SplitObject>} */
		const objects = new Map();
		for (const binding of /** @type {ObjectBinding[]} */ (
			this.objectBindings
		)) {
			const definition = definitions[A.field(0, Field.id, binding.declarator)];
			if (
				!isMinifierVariable(definition) ||
				definition.global ||
				definition.written ||
				definition.export !== 0 ||
				definition.unreachedWrites !== 0 ||
				definition.referenceCount === 0 ||
				definition.declarations !== 1 << definition.kind ||
				/** @type {MinifierScope} */ (definition.scope).isPinned()
			) {
				continue;
			}
			const properties = this._splitProperties(binding.object);
			if (properties !== null) {
				objects.set(definition, { binding, properties, reads: 0 });
			}
		}
		if (objects.size === 0) return;
		const tree = A._tree;
		const made = tree._nodeCount;
		// What went still stands in the tree, no longer listed.
		/** @type {Set<number>} */
		const listedReads = new Set();
		for (const node of referenceNodes) {
			if (objects.has(definitions[node])) listedReads.add(node);
		}
		/** @type {Map<number, SplitMember>} */
		const members = new Map();
		for (let node = 1; node <= made; node++) {
			if (this.types[node] !== NodeType.MemberExpression) continue;
			const read = this._child(Field.object, node);
			const object = objects.get(definitions[read]);
			if (
				object === undefined ||
				!listedReads.has(read) ||
				A.flag(Flag.computed, node) ||
				A.flag(Flag.optional, node)
			) {
				continue;
			}
			const key = A.field(0, Field.property, node);
			const property =
				A.type(key) === NodeType.Identifier
					? object.properties.get(A.name(key))
					: undefined;
			if (property === undefined) continue;
			object.reads++;
			property.members.push(node);
			members.set(node, { read, key, flags: 0, called: false });
		}
		for (const [definition, { reads }] of objects) {
			// Any other use could tell the object from its properties.
			if (
				reads !== /** @type {MinifierVariable} */ (definition).referenceCount
			) {
				objects.delete(definition);
			}
		}
		if (objects.size === 0) return;
		/**
		 * @param {number} node what an operator writes or a tag calls, 0 for none
		 * @returns {void}
		 */
		const keep = (node) => {
			if (this.types[node] === NodeType.ChainExpression) {
				node = this._child(Field.expression, node);
			}
			const member = members.get(node);
			if (member !== undefined) objects.delete(definitions[member.read]);
		};
		/** @type {Set<number>} */
		const statements = new Set();
		/** @type {number[]} */
		const calls = [];
		/** @type {number[]} the declarators set to a property */
		const aliases = [];
		for (let node = 1; node <= made; node++) {
			switch (this.types[node]) {
				case NodeType.ExpressionStatement:
					statements.add(this._child(Field.expression, node));
					break;
				case NodeType.CallExpression:
					if (members.has(this._child(Field.callee, node))) calls.push(node);
					break;
				case NodeType.NewExpression:
					keep(this._child(Field.callee, node));
					break;
				case NodeType.AssignmentExpression:
				case NodeType.AssignmentPattern:
				case NodeType.ForInStatement:
				case NodeType.ForOfStatement:
					keep(this._child(Field.left, node));
					break;
				case NodeType.UpdateExpression:
				case NodeType.RestElement:
					keep(this._child(Field.argument, node));
					break;
				case NodeType.UnaryExpression:
					if (A.textOf(Part.operator, node) === "delete") {
						keep(this._child(Field.argument, node));
					}
					break;
				case NodeType.TaggedTemplateExpression:
					keep(this._child(Field.tag, node));
					break;
				case NodeType.VariableDeclarator:
					if (members.has(this._child(Field.init, node))) aliases.push(node);
					break;
				case NodeType.ArrayPattern:
					for (let i = 0; i < A.fieldCount(Field.elements, node); i++) {
						keep(this._child(Field.elements, node, i));
					}
					break;
				case NodeType.ObjectPattern:
					for (let i = 0; i < A.fieldCount(Field.properties, node); i++) {
						keep(
							this._child(Field.value, this._child(Field.properties, node, i))
						);
					}
					break;
			}
		}
		for (const call of calls) {
			const callee = this._child(Field.callee, call);
			const member = /** @type {SplitMember} */ (members.get(callee));
			const alone = statements.has(call);
			member.called = true;
			member.flags = REFERENCE_CALLEE;
			if (A.fieldCount(Field.arguments, call) === 0) {
				member.flags |= REFERENCE_CALLED_BARE;
				if (alone) member.flags |= REFERENCE_CALLED_ALONE;
			} else if (alone && this._passesOnlyNames(callee, call)) {
				member.flags |= REFERENCE_CALLED_ALONE;
			}
			if (this.movesSelfFunctions && !A.flag(Flag.optional, call)) {
				member.flags |= alone
					? REFERENCE_ORDINARY_STATEMENT
					: REFERENCE_ORDINARY_CALLEE;
			}
		}
		const readsOf = this._indexReferences();
		this.referencesByDefinition = readsOf;
		/** @type {Map<TreeDefinition, number>} */
		const functions = new Map();
		const bindings = /** @type {number[]} */ (this.functionBindings);
		for (let i = 0; i < bindings.length; i += 3) {
			const definition = definitions[A.field(0, Field.id, bindings[i])];
			if (
				!isMinifierVariable(definition) ||
				definition.written ||
				definition.declarations !== 1 << definition.kind
			) {
				continue;
			}
			functions.set(
				definition,
				this.types[bindings[i]] === NodeType.FunctionDeclaration
					? bindings[i]
					: this._child(Field.init, bindings[i])
			);
		}
		for (const [definition, object] of objects) {
			if (
				!this._splitsUnseen(
					/** @type {MinifierVariable} */ (definition),
					object,
					members,
					functions,
					readsOf
				)
			) {
				objects.delete(definition);
			}
		}
		if (objects.size === 0) return;
		/** @type {Set<string>} */
		const taken = new Set();
		for (let node = 1; node <= made; node++) {
			if (A.type(node) === NodeType.Identifier) taken.add(A.name(node));
		}
		/** @type {Map<number, { member: number, flags: number }>} by read of an object, the read of a variable it becomes */
		const moved = new Map();
		/** @type {Map<number, Map<number, number[]>>} */
		const declarations = new Map();
		/** @type {Map<number, number[]>} */
		const declaratorsFor = new Map();
		const listed = this.declarators;
		for (const [definition, { binding, properties }] of objects) {
			const variable = /** @type {MinifierVariable} */ (definition);
			const scope = /** @type {MinifierScope} */ (variable.scope);
			/** @type {number[]} */
			const split = [];
			for (const [key, { property, value, members: reads }] of properties) {
				let name = `${variable.name}_${key}`;
				while (taken.has(name)) name += "_";
				taken.add(name);
				const start = A.start(property);
				const end = A.end(property);
				const id = tree.add(NodeType.Identifier, start, start + key.length);
				tree.set(id, "name", name);
				const declarator = tree.add(NodeType.VariableDeclarator, start, end);
				tree.set(declarator, "id", id);
				tree.set(declarator, "init", value);
				split.push(declarator);
				while (definitions.length <= declarator) definitions.push(null);
				const made = this._defineVariable(scope, id, name, variable.kind);
				for (const node of reads) {
					const member = /** @type {SplitMember} */ (members.get(node));
					tree.set(member.key, "name", name);
					tree.adopt(node, member.key);
					this.types[node] = NodeType.Identifier;
					setTreeDefinition(definitions, node, made);
					moved.set(member.read, { member: node, flags: member.flags });
				}
				const ends = /** @type {Map<MinifierVariable, number>} */ (
					this.lexicalEnds
				);
				if (variable.kind !== DECLARES_VAR) ends.set(made, end);
				if (binding.inBody) {
					/** @type {number[]} */ (this.bodySets).push(declarator);
				}
				switch (this.types[value]) {
					case NodeType.Identifier:
						/** @type {number[]} */ (this.aliasDeclarators).push(declarator);
						break;
					case NodeType.FunctionExpression:
					case NodeType.ArrowFunctionExpression:
						bindings.push(declarator, binding.start, binding.end);
						break;
				}
			}
			declaratorsFor.set(binding.declarator, split);
			const variables = /** @type {MinifierVariable[]} */ (scope.variables);
			variables.splice(variables.indexOf(variable), 1);
			if (scope._index !== undefined) scope._index.delete(variable.name);
			let changed = declarations.get(binding.declaration);
			if (changed === undefined) {
				declarations.set(binding.declaration, (changed = new Map()));
			}
			changed.set(binding.declarator, split);
		}
		for (const [declaration, changed] of declarations) {
			/** @type {number[]} */
			const kept = [];
			const count = A.fieldCount(Field.declarations, declaration);
			for (let i = 0; i < count; i++) {
				const declarator = A.field(i, Field.declarations, declaration);
				kept.push(...(changed.get(declarator) || [declarator]));
			}
			tree.set(declaration, "declarations", kept);
		}
		if (listed !== null) {
			/** @type {number[]} */
			const kept = [];
			for (const declarator of listed) {
				kept.push(...(declaratorsFor.get(declarator) || [declarator]));
			}
			listed.length = 0;
			for (const declarator of kept) listed.push(declarator);
		}
		for (let i = 0; i < referenceNodes.length; i++) {
			const read = moved.get(referenceNodes[i]);
			if (read === undefined) continue;
			referenceNodes[i] = read.member;
			referenceFlags[i] = read.flags;
			this._referenceVariable(
				referenceScopes[i],
				/** @type {MinifierVariable} */ (definitions[read.member])
			);
		}
		// A name set to a property is an alias of the variable that one became.
		const inBody = new Set(this.bodySets);
		for (const declarator of aliases) {
			const alias = definitions[A.field(0, Field.id, declarator)];
			if (
				isMinifierVariable(alias) &&
				this.types[this._child(Field.init, declarator)] ===
					NodeType.Identifier &&
				(alias.kind === DECLARES_LET ||
					alias.kind === DECLARES_CONST ||
					(alias.kind === DECLARES_VAR && inBody.has(declarator)))
			) {
				/** @type {number[]} */ (this.aliasDeclarators).push(declarator);
			}
		}
		if (this.captures !== null) {
			const { nodes } = this.captures;
			for (let i = 0; i < nodes.length; i++) {
				const read = moved.get(nodes[i]);
				if (read !== undefined) nodes[i] = read.member;
			}
		}
		this._growTypes(made);
	}

	/**
	 * Takes the types of the nodes made since a count.
	 * @param {number} made how many nodes there were
	 * @returns {void}
	 */
	_growTypes(made) {
		const tree = A._tree;
		const count = tree._nodeCount;
		if (this.types.length <= count) {
			const grown = new Uint8Array(count + 1 + (count >> 3));
			grown.set(this.types);
			this.types = grown;
		}
		for (let node = made + 1; node <= count; node++) {
			this.types[node] = tree._types[node];
		}
	}

	/**
	 * @param {MinifierVariable} definition a variable set to an object literal
	 * @param {SplitObject} object the literal
	 * @param {Map<number, SplitMember>} members the reads of properties, by node
	 * @param {Map<TreeDefinition, number>} functions by name set once to a function, that function
	 * @param {Map<MinifierVariable, number[]>} readsOf by name, the indexes of what reads it
	 * @returns {boolean} whether no read runs before the literal is made, no function called reads its receiver, and none handed on had its name from its key
	 */
	_splitsUnseen(
		definition,
		{ binding, properties },
		members,
		functions,
		readsOf
	) {
		const { referenceNodes, referenceScopes } = this;
		const start = A.start(binding.object);
		const end = A.end(binding.declarator);
		const home = /** @type {MinifierScope} */ (definition.scope).variableScope;
		let quiet = true;
		for (const { value, members: reads } of properties.values()) {
			if (!this._callsNothing(value)) quiet = false;
			const type = this.types[value];
			for (const node of reads) {
				if (!(/** @type {SplitMember} */ (members.get(node)).called)) {
					// An anonymous function or class takes its name from the key.
					if (
						(type === NodeType.FunctionExpression ||
							type === NodeType.ArrowFunctionExpression ||
							type === NodeType.ClassExpression) &&
						A.field(0, Field.id, value) === 0
					) {
						return false;
					}
					continue;
				}
				const fn =
					type === NodeType.Identifier
						? functions.get(this.definitions[value])
						: value;
				if (
					fn === undefined ||
					(this.types[fn] !== NodeType.FunctionExpression &&
						this.types[fn] !== NodeType.ArrowFunctionExpression &&
						this.types[fn] !== NodeType.FunctionDeclaration) ||
					this._readsReceiver(fn)
				) {
					return false;
				}
			}
		}
		const reads = /** @type {number[]} */ (readsOf.get(definition));
		for (const i of reads) {
			const at = A.start(referenceNodes[i]);
			const scope = referenceScopes[i];
			if (scope.variableScope === home) {
				if (at < end) return false;
			} else if (at >= start && at < end) {
				if (!quiet) return false;
			} else if (!this._calledAfter(scope, definition, end)) {
				return false;
			}
		}
		return true;
	}

	/**
	 * Points each read of a `let`, `const` or body's `var` set to a name nothing writes at
	 * that name, `reduce_vars`: the mangler then keeps the scopes
	 * between from naming anything else so, and the alias goes unread.
	 * @returns {number[]} the declarators whose name no read reads any more
	 */
	_substituteAliases() {
		const { referenceNodes, referenceScopes, referenceFlags, definitions } =
			this;
		/** @type {Map<MinifierVariable, MinifierVariable>} */
		const targets = new Map();
		/** @type {number[]} */
		const declarators = [];
		const setEnds = /** @type {Map<MinifierVariable, number>} */ (
			this.lexicalEnds
		);
		/** @type {number[]} */
		const candidates = /** @type {number[]} */ (this.aliasDeclarators);
		// By name a body's one assignment sets, that assignment's target.
		/** @type {Map<MinifierVariable, number>} */
		const assignedOnce = new Map();
		for (const set of this.bodySets || []) {
			const declares = this.types[set] === NodeType.VariableDeclarator;
			const id = declares
				? A.field(0, Field.id, set)
				: this._child(Field.left, set);
			const variable = definitions[id];
			if (!isMinifierVariable(variable)) continue;
			if (!declares) {
				const declaredEnd = setEnds.get(variable);
				if (
					// Set above its `let`, it throws.
					(declaredEnd !== undefined && A.start(set) < declaredEnd) ||
					variable.writes !== 1 ||
					variable.writtenInClosure ||
					variable.unreachedWrites !== 0 ||
					!(
						/** @type {Set<MinifierVariable>} */ (this.bareVariables).has(
							variable
						)
					)
				) {
					continue;
				}
				assignedOnce.set(variable, id);
				if (this.types[this._child(Field.right, set)] === NodeType.Identifier) {
					candidates.push(set);
				}
			} else if (variable.written) {
				continue;
			}
			setEnds.set(variable, A.end(set));
		}
		const readArguments = this._readsArguments();
		for (const declarator of candidates) {
			const declares = this.types[declarator] === NodeType.VariableDeclarator;
			const alias =
				definitions[
					declares
						? A.field(0, Field.id, declarator)
						: this._child(Field.left, declarator)
				];
			const target =
				definitions[
					this._child(declares ? Field.init : Field.right, declarator)
				];
			if (
				isMinifierVariable(alias) &&
				isMinifierVariable(target) &&
				this._mayAlias(alias, target, readArguments, assignedOnce) &&
				this._setBefore(target, alias, declarator)
			) {
				targets.set(alias, target);
				if (declares) {
					declarators.push(declarator);
					// Mangled alone, no `bodySets` tells where a `var` is set.
					if (alias.kind === DECLARES_VAR) {
						setEnds.set(alias, A.end(declarator));
					}
				}
			}
		}
		this.referencesByDefinition = undefined;
		// A `var` reads `undefined` before its declarator; a lexical read throws.
		// Each alias read must follow initialization, also in nested functions.
		if (targets.size !== 0) this._dropEarlyAliases(targets, assignedOnce);
		// No cycle, `const a = b, b = a`, is left: `_setBefore` wants each target
		// set before its alias, and only a `let` or `const` is both.
		if (targets.size === 0) return [];
		// A read where a scope between declares the target's name stays the
		// alias's; dropping one alias moves the end of chains through it.
		for (let dropped = true; dropped && targets.size !== 0;) {
			dropped = false;
			for (let i = 0; i < referenceNodes.length; i++) {
				if (referenceFlags[i] & REFERENCE_CATCH) continue;
				const alias = /** @type {MinifierVariable} */ (
					definitions[referenceNodes[i]]
				);
				if (referenceNodes[i] === assignedOnce.get(alias)) continue;
				const target = chainEnd(targets, alias);
				if (target !== undefined && shadowedFrom(referenceScopes[i], target)) {
					targets.delete(alias);
					dropped = true;
				}
			}
		}
		for (let i = 0; i < referenceNodes.length; i++) {
			const node = referenceNodes[i];
			if (referenceFlags[i] & REFERENCE_CATCH) continue;
			const alias = /** @type {MinifierVariable} */ (definitions[node]);
			const target = chainEnd(targets, alias);
			if (target === undefined || node === assignedOnce.get(alias)) continue;
			setTreeDefinition(definitions, node, target);
			alias.referenceCount--;
			// A write that never runs now writes the target, printing as its name.
			if (referenceFlags[i] & REFERENCE_UNREACHED) {
				alias.unreachedWrites--;
				target.unreachedWrites++;
			}
			this._referenceVariable(referenceScopes[i], target);
		}
		this._dropAliasWrites(candidates, targets);
		this.referencesByDefinition = undefined;
		return declarators.filter((declarator) =>
			targets.has(
				/** @type {MinifierVariable} */ (
					definitions[A.field(0, Field.id, declarator)]
				)
			)
		);
	}

	/**
	 * Makes each assignment setting an alias nothing reads any more the name it
	 * read, which then goes as a statement running nothing.
	 * @param {number[]} candidates the declarators and assignments setting an alias
	 * @param {Map<MinifierVariable, MinifierVariable>} targets each alias whose reads read another name now
	 * @returns {void}
	 */
	_dropAliasWrites(candidates, targets) {
		const { definitions, referenceNodes, referenceScopes, referenceFlags } =
			this;
		/** @type {Map<number, number>} by name read or written there, what stands for it, 0 for nothing */
		const replaced = new Map();
		for (const set of candidates) {
			if (this.types[set] !== NodeType.AssignmentExpression) continue;
			const left = this._child(Field.left, set);
			const alias = /** @type {MinifierVariable} */ (definitions[left]);
			if (!targets.has(alias)) continue;
			const right = this._child(Field.right, set);
			A._tree.adopt(set, right);
			this.types[set] = NodeType.Identifier;
			setTreeDefinition(definitions, set, definitions[right]);
			replaced.set(left, 0);
			replaced.set(right, set);
			alias.referenceCount--;
			alias.writes = 0;
			alias.written = false;
		}
		if (replaced.size === 0) return;
		let kept = 0;
		for (let i = 0; i < referenceNodes.length; i++) {
			const other = replaced.get(referenceNodes[i]);
			if (other === 0) continue;
			referenceNodes[kept] = other === undefined ? referenceNodes[i] : other;
			referenceScopes[kept] = referenceScopes[i];
			referenceFlags[kept++] = referenceFlags[i];
		}
		referenceNodes.length = kept;
		referenceScopes.length = kept;
		referenceFlags.length = kept;
	}

	/**
	 * A `var` read in a nested function is set by then where that function,
	 * the outermost between, is an expression made after the declarator.
	 * @param {MinifierScope} scope the scope of a read in a nested function
	 * @param {MinifierVariable} definition the `var` it reads
	 * @param {number} declarator the declarator setting it
	 * @param {number} init the function it is set to
	 * @returns {boolean} whether the read runs only after the declarator ran, the function's body one statement its call may print as
	 */
	_madeAfter(scope, definition, declarator, init) {
		// WHY: a longer body moved stays a function, made at each call there,
		// and the names after it shift, which deflate codes in more.
		const body = this._child(Field.body, init);
		if (
			A.fieldCount(Field.body, body) !== 1 &&
			(this.types[body] !== NodeType.Literal ||
				A.flag(Flag.async, init) ||
				A.fieldCount(Field.params, init) !== 0 ||
				typeof A.value(body) !== "number")
		) {
			return false;
		}
		// Its own name reads the function made at that call, a new one each time.
		if (this._readsOwnName(init)) return false;
		return this._nestedMadeAfter(scope, definition, A.end(declarator));
	}

	/**
	 * @param {number} init a function a declarator sets, or a declared function
	 * @returns {boolean} whether it is a function expression reading its own name, which names the function made where it is evaluated; Babel's `var a = function a() {}` reads none
	 */
	_readsOwnName(init) {
		if (this.types[init] !== NodeType.FunctionExpression) return false;
		const id = A.field(0, Field.id, init);
		if (id === 0) return false;
		const own = this.definitions[id];
		return !isMinifierVariable(own) || own.referenceCount !== 0;
	}

	/**
	 * @param {MinifierVariable} definition a name
	 * @returns {number[] | undefined} the indexes of the names reading it
	 */
	_referencesOf(definition) {
		if (this.referencesByDefinition === undefined) {
			this.referencesByDefinition = this._indexReferences();
		}
		return this.referencesByDefinition.get(definition);
	}

	/**
	 * @returns {Map<MinifierVariable, number[]>} by definition, the indexes of the names reading it
	 */
	_indexReferences() {
		const { referenceNodes, definitions } = this;
		/** @type {Map<MinifierVariable, number[]>} */
		const byDefinition = new Map();
		for (let i = 0; i < referenceNodes.length; i++) {
			const read = definitions[referenceNodes[i]];
			if (!isMinifierVariable(read)) continue;
			const list = byDefinition.get(read);
			if (list === undefined) byDefinition.set(read, [i]);
			else list.push(i);
		}
		return byDefinition;
	}

	/**
	 * @param {MinifierScope} scope the scope of a read in a nested function
	 * @param {MinifierVariable} definition the `let` or `const` it reads
	 * @param {number} end where the declarator setting it ends
	 * @returns {boolean} whether the outermost function between runs only after that: an expression made after it, or a declaration only called after it in the scope declaring both
	 */
	_calledAfter(scope, definition, end) {
		if (this._nestedMadeAfter(scope, definition, end)) return true;
		const home = /** @type {MinifierScope} */ (definition.scope).variableScope;
		let outer = /** @type {MinifierScope} */ (scope.variableScope);
		while (outer.upper !== null && outer.upper.variableScope !== home) {
			outer = /** @type {MinifierScope} */ (outer.upper.variableScope);
		}
		// A `switch` may enter at a later case, past the declarator setting it.
		if (
			outer.upper === null ||
			this.types[outer.node] !== NodeType.FunctionDeclaration ||
			/** @type {MinifierScope} */ (definition.scope).type === "switch"
		) {
			return false;
		}
		const fn = this.definitions[A.field(0, Field.id, outer.node)];
		if (!isMinifierVariable(fn) || fn.written || fn.export !== 0) return false;
		const { referenceNodes, referenceScopes } = this;
		const references = this._referencesOf(fn);
		if (references === undefined) return true;
		for (const i of references) {
			if (
				A.start(referenceNodes[i]) < end ||
				referenceScopes[i].variableScope !== home
			) {
				return false;
			}
		}
		return true;
	}

	/**
	 * A function a `let` or `const` of webpack's acyclic module sets runs in a
	 * nested function only once it is set where nothing before it calls one.
	 * @param {MinifierVariable} definition the `let` or `const`
	 * @param {number} declarator the declarator setting it
	 * @returns {boolean} whether its module function's body runs no function of its own before the declarator ends
	 */
	_setBeforeCalls(definition, declarator) {
		const scope = /** @type {MinifierScope} */ (definition.scope);
		const fn = scope.node;
		if (
			this.marksAcyclic === undefined ||
			scope.variableScope !== scope ||
			fn === null ||
			(this.types[fn] !== NodeType.FunctionExpression &&
				this.types[fn] !== NodeType.ArrowFunctionExpression &&
				this.types[fn] !== NodeType.FunctionDeclaration)
		) {
			return false;
		}
		if (this._quietEnds === null) this._quietEnds = new Map();
		let end = this._quietEnds.get(fn);
		if (end === undefined) {
			end = this._quietEnd(fn, scope);
			this._quietEnds.set(fn, end);
		}
		return A.end(declarator) <= end;
	}

	/**
	 * @param {number} fn a module function
	 * @param {MinifierScope} scope its scope
	 * @returns {number} where the first statement or declarator of its body that may call a function of the body starts, -1 unless webpack marks it acyclic
	 */
	_quietEnd(fn, scope) {
		const body = this._child(Field.body, fn);
		if (
			this.types[body] !== NodeType.BlockStatement ||
			A.fieldCount(Field.params, fn) < 3
		) {
			return -1;
		}
		const count = A.fieldCount(Field.body, body);
		let first = 0;
		while (
			first < count &&
			A.textOf(Part.directive, A.field(first, Field.body, body)) !== null
		) {
			first++;
		}
		if (
			first === count ||
			!(
				/** @type {(from: number, to: number) => boolean} */ (
					this.marksAcyclic
				)(A.start(body) + 1, A.start(A.field(first, Field.body, body)))
			)
		) {
			return -1;
		}
		// The names whose value may run a function of the body once read: the
		// module and exports objects, which getters go on, and each function,
		// class or object getters go on that the body sets.
		/** @type {Set<TreeDefinition>} */
		const held = new Set([
			this.definitions[A.field(0, Field.params, fn)],
			this.definitions[A.field(1, Field.params, fn)]
		]);
		// Objects the body makes with a literal and never sets again, whose
		// properties a getter goes on without running code, unlike a `Proxy`.
		/** @type {Set<TreeDefinition>} */
		const plain = new Set();
		for (let i = first; i < count; i++) {
			const statement = A.field(i, Field.body, body);
			if (this.types[statement] !== NodeType.VariableDeclaration) continue;
			const declarators = A.fieldCount(Field.declarations, statement);
			for (let j = 0; j < declarators; j++) {
				const declarator = A.field(j, Field.declarations, statement);
				const id = this._child(Field.id, declarator);
				const definition = this.definitions[id];
				if (
					this.types[id] === NodeType.Identifier &&
					this.types[this._child(Field.init, declarator)] ===
						NodeType.ObjectExpression &&
					isMinifierVariable(definition) &&
					definition.writes === 0
				) {
					plain.add(definition);
				}
			}
		}
		for (let i = first; i < count; i++) {
			const statement = A.field(i, Field.body, body);
			const type = this.types[statement];
			if (type === NodeType.ClassDeclaration) {
				held.add(this.definitions[this._child(Field.id, statement)]);
			} else if (type === NodeType.VariableDeclaration) {
				const declarators = A.fieldCount(Field.declarations, statement);
				for (let j = 0; j < declarators; j++) {
					const declarator = A.field(j, Field.declarations, statement);
					const init = this._child(Field.init, declarator);
					if (
						this.types[init] === NodeType.FunctionExpression ||
						this.types[init] === NodeType.ArrowFunctionExpression ||
						this.types[init] === NodeType.ClassExpression
					) {
						held.add(this.definitions[this._child(Field.id, declarator)]);
					}
				}
			} else {
				const target = this._getterTarget(statement, fn, plain);
				if (target !== 0) held.add(this.definitions[target]);
			}
		}
		for (let i = first; i < count; i++) {
			const statement = A.field(i, Field.body, body);
			const type = this.types[statement];
			if (type === NodeType.FunctionDeclaration) continue;
			if (type === NodeType.VariableDeclaration) {
				const declarators = A.fieldCount(Field.declarations, statement);
				for (let j = 0; j < declarators; j++) {
					const declarator = A.field(j, Field.declarations, statement);
					const init = this._child(Field.init, declarator);
					const named =
						this.types[this._child(Field.id, declarator)] ===
						NodeType.Identifier;
					// Made, not run: only a read of its name may call it.
					if (
						!(
							named &&
							(this.types[init] === NodeType.FunctionExpression ||
								this.types[init] === NodeType.ArrowFunctionExpression)
						) &&
						this._reachesBody(named ? init : declarator, scope, held)
					) {
						return A.start(declarator);
					}
				}
			} else if (
				this._getterTarget(statement, fn, plain) === 0 &&
				this._reachesBody(statement, scope, held)
			) {
				return A.start(statement);
			}
		}
		return A.end(body);
	}

	/**
	 * @param {number} statement a statement of a module function's body
	 * @param {number} fn the function
	 * @param {Set<TreeDefinition>} plain the objects of its body made with a literal and never set again
	 * @returns {number} the object where it is webpack's `P.r(object)` or `P.d(object, getters)`, `P` the function's third parameter, which only puts properties on the object, else 0
	 */
	_getterTarget(statement, fn, plain) {
		if (this.types[statement] !== NodeType.ExpressionStatement) return 0;
		const call = this._child(Field.expression, statement);
		if (this.types[call] !== NodeType.CallExpression) return 0;
		const callee = this._child(Field.callee, call);
		if (
			this.types[callee] !== NodeType.MemberExpression ||
			A.flag(Flag.computed, callee) ||
			A.flag(Flag.optional, callee)
		) {
			return 0;
		}
		const object = this._child(Field.object, callee);
		const name = A.name(this._child(Field.property, callee));
		const count = A.fieldCount(Field.arguments, call);
		const target = count === 0 ? 0 : A.field(0, Field.arguments, call);
		if (
			this.types[object] !== NodeType.Identifier ||
			this.definitions[object] !==
				this.definitions[A.field(2, Field.params, fn)] ||
			this.types[target] !== NodeType.Identifier
		) {
			return 0;
		}
		const definition = this.definitions[target];
		// The exports parameter, or an object literal the body itself sets.
		if (
			definition !== this.definitions[A.field(1, Field.params, fn)] &&
			!plain.has(definition)
		) {
			return 0;
		}
		if (name === "r") return count === 1 ? target : 0;
		if (name !== "d" || count !== 2) return 0;
		const getters = A.field(1, Field.arguments, call);
		// The array lists each key, then a getter or 0 and a value read now.
		if (this.types[getters] === NodeType.ArrayExpression) {
			const elements = A.fieldCount(Field.elements, getters);
			for (let i = 0; i < elements; i++) {
				const type = this.types[A.field(i, Field.elements, getters)];
				if (
					type !== NodeType.Literal &&
					type !== NodeType.Identifier &&
					type !== NodeType.ArrowFunctionExpression &&
					type !== NodeType.FunctionExpression
				) {
					return 0;
				}
			}
			return target;
		}
		if (this.types[getters] !== NodeType.ObjectExpression) return 0;
		const properties = A.fieldCount(Field.properties, getters);
		for (let i = 0; i < properties; i++) {
			const property = A.field(i, Field.properties, getters);
			const value = this._child(Field.value, property);
			if (
				this.types[property] !== NodeType.Property ||
				A.textOf(Part.kind, property) !== "init" ||
				A.flag(Flag.computed, property) ||
				(this.types[value] !== NodeType.ArrowFunctionExpression &&
					this.types[value] !== NodeType.FunctionExpression)
			) {
				return 0;
			}
		}
		return target;
	}

	/**
	 * @param {number} node a node of a module function's body
	 * @param {MinifierScope} scope the function's scope
	 * @param {Set<TreeDefinition>} held the names a read of which may reach a function of the body
	 * @returns {boolean} whether running it may run a function of the body: it reads a declared function, a name in `held`, `eval`, or the module function's `this` or `arguments`
	 */
	_reachesBody(node, scope, held) {
		// Each node to walk, then its bits: 1 where a function of its own binds
		// `this` and `arguments` there, 2 where a `return` leaves a nested function.
		const stack = [node, 0];
		while (stack.length !== 0) {
			let own = /** @type {number} */ (stack.pop());
			const at = /** @type {number} */ (stack.pop());
			if (at === 0) continue;
			switch (this.types[at]) {
				case NodeType.WithStatement:
					return true;
				// The body may leave before the declarator sets the binding.
				case NodeType.ReturnStatement:
					if ((own & 2) === 0) return true;
					break;
				case NodeType.ThisExpression:
					if ((own & 1) === 0) return true;
					continue;
				case NodeType.FunctionExpression:
				case NodeType.FunctionDeclaration:
					own = 3;
					break;
				case NodeType.ArrowFunctionExpression:
					own |= 2;
					break;
				// Only a class the body names, with nothing static to run, waits
				// for a later read of that name; others may run code now.
				case NodeType.ClassExpression:
				case NodeType.ClassDeclaration: {
					if (at !== node || this._child(Field.superClass, at) !== 0) {
						return true;
					}
					const members = this._child(Field.body, at);
					const memberCount = A.fieldCount(Field.body, members);
					for (let i = 0; i < memberCount; i++) {
						const member = A.field(i, Field.body, members);
						if (
							this.types[member] === NodeType.StaticBlock ||
							(this.types[member] === NodeType.PropertyDefinition &&
								A.flag(Flag.static, member))
						) {
							return true;
						}
						if (A.flag(Flag.computed, member)) {
							stack.push(this._child(Field.key, member), own);
						}
					}
					continue;
				}
				// A method runs only once called; its computed key runs as it is made.
				case NodeType.MethodDefinition:
					if (A.flag(Flag.computed, at)) {
						stack.push(this._child(Field.key, at), own);
					}
					continue;
				case NodeType.Identifier: {
					const name = A.name(at);
					if (name === "eval" || (name === "arguments" && (own & 1) === 0)) {
						return true;
					}
					const definition = this.definitions[at];
					if (
						isMinifierVariable(definition) &&
						(held.has(definition) ||
							(definition.kind === DECLARES_DEFUN &&
								/** @type {MinifierScope} */ (definition.scope)
									.variableScope === scope))
					) {
						return true;
					}
					continue;
				}
			}
			const children = A.children(at);
			for (let i = 0; i < children.length; i++) {
				if (children[i] !== 0) stack.push(children[i], own);
			}
		}
		return false;
	}

	/**
	 * Whether a `let` or `const` an alias reads is set before the alias's
	 * declarator runs, which would otherwise throw where the read moved need not.
	 * @param {MinifierVariable} target the name the alias is set to
	 * @param {MinifierVariable} alias the alias
	 * @param {number} declarator the alias's declarator
	 * @returns {boolean} whether the target is set first
	 */
	_setBefore(target, alias, declarator) {
		// An import `_mayAlias` takes is a namespace.
		if (target.kind === DECLARES_FUNARG || target.kind === DECLARES_IMPORT) {
			return true;
		}
		const end = /** @type {Map<MinifierVariable, number>} */ (
			this.lexicalEnds
		).get(target);
		// A `switch` may enter at a later case, past the declarator setting it.
		if (
			end === undefined ||
			A.start(declarator) < end ||
			/** @type {MinifierScope} */ (target.scope).type === "switch"
		) {
			return false;
		}
		const scope = /** @type {MinifierScope} */ (alias.scope);
		return (
			scope.variableScope ===
				/** @type {MinifierScope} */ (target.scope).variableScope ||
			this._nestedMadeAfter(scope, target, end)
		);
	}

	/**
	 * @param {MinifierScope} scope the scope of a read in a nested function
	 * @param {MinifierVariable} definition the `var` it reads
	 * @param {number} end where the declarator setting it ends
	 * @returns {boolean} whether the outermost function or class between is an expression or class made after that declarator
	 */
	_nestedMadeAfter(scope, definition, end) {
		const home = /** @type {MinifierScope} */ (definition.scope).variableScope;
		let outer = /** @type {MinifierScope} */ (scope.variableScope);
		while (outer.upper !== null && outer.upper.variableScope !== home) {
			outer = /** @type {MinifierScope} */ (outer.upper.variableScope);
		}
		const type = this.types[outer.node];
		// A class runs its code once it is made, never hoisted.
		return (
			outer.upper !== null &&
			(type === NodeType.FunctionExpression ||
				type === NodeType.ArrowFunctionExpression ||
				type === NodeType.ClassExpression ||
				type === NodeType.ClassDeclaration) &&
			A.start(outer.node) >= end
		);
	}

	/**
	 * Notes a call whose arguments are all names, for `_movesIntoLoop`.
	 * @param {number} callee the name the call calls
	 * @param {number} call a call
	 * @returns {boolean} whether each argument it passes is a name other than `arguments` or `eval`
	 */
	_passesOnlyNames(callee, call) {
		if (this.namesPassed === null) return false;
		const count = A.fieldCount(Field.arguments, call);
		for (let i = 0; i < count; i++) {
			const argument = A.field(i, Field.arguments, call);
			if (
				this.types[argument] !== NodeType.Identifier ||
				A.name(argument) === "arguments" ||
				A.name(argument) === "eval"
			) {
				return false;
			}
		}
		this.namesPassed.set(callee, call);
		return true;
	}

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether it holds a function or class, whose names could shadow what a call passes
	 */
	_holdsScope(node) {
		return A.findNode(node, (at) => {
			switch (this.types[at]) {
				case NodeType.FunctionExpression:
				case NodeType.FunctionDeclaration:
				case NodeType.ArrowFunctionExpression:
				case NodeType.ClassExpression:
				case NodeType.ClassDeclaration:
					return true;
				default:
			}
		});
	}

	/**
	 * @param {number} node a node
	 * @param {number} call a call passing only names
	 * @returns {boolean} whether it names what a name passed names with another binding, or names `eval`, which may declare one; a `with` pins the scope instead
	 */
	_shadowsPassed(node, call) {
		const type = this.types[node];
		if (type === NodeType.Identifier) {
			const name = A.name(node);
			if (name === "eval") return true;
			const count = A.fieldCount(Field.arguments, call);
			for (let i = 0; i < count; i++) {
				const argument = A.field(i, Field.arguments, call);
				if (
					A.name(argument) === name &&
					this.definitions[node] !== this.definitions[argument]
				) {
					return true;
				}
			}
			return false;
		}
		const children = A.children(node);
		for (let i = 0; i < children.length; i++) {
			if (children[i] !== 0 && this._shadowsPassed(children[i], call)) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Whether a call statement prints as its function's body in a loop: each
	 * parameter, never written, prints as the name passed, which nothing the
	 * body runs writes: only its own function does, `for (i in o) f(i)`.
	 * @param {number} read the name the call calls
	 * @param {number} fn the function it calls
	 * @returns {boolean} whether it passes nothing to a function taking nothing, or as many fixed declared names as the function's parameters, none written by another function or the parameters written
	 */
	_movesIntoLoop(read, fn) {
		const call = /** @type {Map<number, number>} */ (this.namesPassed).get(
			read
		);
		if (call === undefined) return A.fieldCount(Field.params, fn) === 0;
		const count = A.fieldCount(Field.arguments, call);
		const body = this._child(Field.body, fn);
		if (
			count !== A.fieldCount(Field.params, fn) ||
			(this._holdsScope(body) && this._shadowsPassed(body, call))
		) {
			return false;
		}
		for (let i = 0; i < count; i++) {
			const argument = this.definitions[A.field(i, Field.arguments, call)];
			const param = this.definitions[A.field(i, Field.params, fn)];
			if (
				!isMinifierVariable(argument) ||
				argument.undeclared ||
				argument.global ||
				argument.writtenInClosure ||
				// A catch parameter or a declaration again writes it unseen.
				(argument.written && argument.declarations !== 1 << argument.kind) ||
				// Another module may write an import while the body runs.
				argument.kind === DECLARES_IMPORT ||
				!isMinifierVariable(param) ||
				param.written
			) {
				return false;
			}
		}
		return true;
	}

	/**
	 * @param {number} fn a function
	 * @param {boolean=} returns whether its body must be one `return` of a value or an arrow's expression
	 * @param {boolean=} takesNames whether it may take parameters that are plain names
	 * @returns {boolean} whether it takes no parameters, or only plain names where allowed, nor reads its own `this` or `arguments`, its body such where asked
	 */
	_returnsOnly(fn, returns = true, takesNames = false) {
		const params = A.fieldCount(Field.params, fn);
		if (params !== 0 && !takesNames) return false;
		for (let i = 0; i < params; i++) {
			if (this.types[A.field(i, Field.params, fn)] !== NodeType.Identifier) {
				return false;
			}
		}
		// Its own `this` or `arguments` keeps the call a call.
		if (this.types[fn] !== NodeType.ArrowFunctionExpression) {
			const thisStarts = /** @type {number[]} */ (this.thisStarts);
			const start = A.start(fn);
			let low = 0;
			let high = thisStarts.length;
			while (low < high) {
				const middle = (low + high) >>> 1;
				if (thisStarts[middle] < start) low = middle + 1;
				else high = middle;
			}
			if (low < thisStarts.length && thisStarts[low] < A.end(fn)) return false;
		}
		const body = this._child(Field.body, fn);
		if (!returns || this.types[body] !== NodeType.BlockStatement) return true;
		if (A.fieldCount(Field.body, body) !== 1) return false;
		const statement = A.field(0, Field.body, body);
		return (
			this.types[statement] === NodeType.ReturnStatement &&
			A.field(0, Field.argument, statement) !== 0
		);
	}

	/**
	 * @param {number} fn a function
	 * @param {MinifierVariable} definition its one-use private binding
	 * @param {number} flags the flags of its callee read
	 * @returns {boolean} whether its ordinary call retains a plain parameter frame and only creates the function returned
	 */
	_returnsClosureOnly(fn, definition, flags) {
		if (
			!this.movesSelfFunctions ||
			definition.global ||
			definition.referenceCount !== 1 ||
			(flags & REFERENCE_ORDINARY_CALLEE) === 0 ||
			A.flag(Flag.async, fn) ||
			A.flag(Flag.generator, fn)
		) {
			return false;
		}
		const body = this._child(Field.body, fn);
		if (
			this.types[body] === NodeType.BlockStatement &&
			A.fieldCount(Field.body, body) !== 1
		) {
			return false;
		}
		const value =
			this.types[body] === NodeType.BlockStatement
				? this._child(Field.argument, A.field(0, Field.body, body))
				: body;
		return (
			(this.types[value] === NodeType.FunctionExpression ||
				this.types[value] === NodeType.ArrowFunctionExpression) &&
			this._returnsOnly(fn, true, true)
		);
	}

	/**
	 * @param {number} fn a function
	 * @param {MinifierVariable} definition its one-use private binding
	 * @param {number} flags the flags of its callee read
	 * @param {MinifierScope} scope the scope holding the call
	 * @returns {boolean} whether a loop may call the moved expression with its frame retained
	 */
	_retainsLoopFrame(fn, definition, flags, scope) {
		if (
			this.keepsFunctionNames ||
			(this.types[fn] === NodeType.FunctionExpression &&
				!this.movesSelfFunctions) ||
			(this.types[fn] !== NodeType.FunctionExpression &&
				!(
					this.types[fn] === NodeType.FunctionDeclaration &&
					definition.kind === DECLARES_DEFUN &&
					/** @type {MinifierScope} */ (definition.scope).strict &&
					scope.strict &&
					// A distant caller can lose the declaration's gzip dictionary.
					scope.variableScope ===
						/** @type {MinifierScope} */ (definition.scope).variableScope
				)) ||
			definition.global ||
			definition.referenceCount !== 1 ||
			(flags & (REFERENCE_ORDINARY_CALLEE | REFERENCE_ORDINARY_STATEMENT)) ===
				0 ||
			A.flag(Flag.async, fn) ||
			A.flag(Flag.generator, fn) ||
			this._readsOwnName(fn)
		) {
			return false;
		}
		for (let i = 0; i < A.fieldCount(Field.params, fn); i++) {
			if (this.types[A.field(i, Field.params, fn)] !== NodeType.Identifier) {
				return false;
			}
		}
		const body = this._child(Field.body, fn);
		const local = this._child(Field.body, body);
		const exit = A.field(1, Field.body, body);
		if (
			A.fieldCount(Field.params, fn) === 1 &&
			A.fieldCount(Field.body, body) === 2 &&
			this.types[local] === NodeType.VariableDeclaration &&
			A.textOf(Part.kind, local) === "var" &&
			A.fieldCount(Field.declarations, local) === 1 &&
			this.types[exit] === NodeType.ReturnStatement &&
			this.types[this._child(Field.argument, exit)] ===
				NodeType.LogicalExpression
		) {
			// Leave local predicates for the printer's frame-elision proof.
			return false;
		}
		// Enter its body: nested ordinary functions own their receivers and arguments.
		return this._readsOuterThis(body) === 0;
	}

	/**
	 * Whether a node runs alike in strict and sloppy code, so a function holding
	 * it may move across a "use strict" boundary; `eval` and `with` pin it.
	 * @param {number} node a node
	 * @param {boolean=} root whether it is the moved function itself
	 * @returns {boolean} whether it reads no `this` or `arguments`, writes only declared names but a function expression's own, names nothing strict code reserves, deletes nothing and nests no function declaration, duplicate parameter or octal escape in a directive
	 */
	_runsAlikeStrict(node, root = false) {
		switch (this.types[node]) {
			case NodeType.ThisExpression:
				return false;
			case NodeType.Identifier:
				// Strict code reserves these names: a binding or read fails to parse.
				return (
					A.name(node) !== "arguments" &&
					(this.definitions[node] === null ||
						!NAMES_NO_BINDING_TAKES.has(A.name(node)))
				);
			case NodeType.ExpressionStatement: {
				// The printer keeps a directive as written, escapes and all.
				const directive = A.textOf(Part.directive, node);
				if (directive !== null && OCTAL_ESCAPE.test(directive)) return false;
				break;
			}
			case NodeType.UnaryExpression:
				if (A.textOf(Part.operator, node) === "delete") return false;
				break;
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement:
			case NodeType.AssignmentExpression:
			case NodeType.UpdateExpression: {
				const target = unparenthesized(
					this._child(
						this.types[node] === NodeType.UpdateExpression
							? Field.argument
							: Field.left,
						node
					)
				);
				if (
					this.types[node] !== NodeType.AssignmentExpression &&
					this.types[node] !== NodeType.UpdateExpression &&
					this.types[target] === NodeType.VariableDeclaration
				) {
					break;
				}
				const definition = /** @type {MinifierVariable | undefined} */ (
					this.definitions[target]
				);
				// Strict code throws on a write to a global, a read-only member or
				// a function expression's own name, which sloppy code ignores.
				if (
					this.types[target] !== NodeType.Identifier ||
					definition === undefined ||
					definition.undeclared ||
					definition.kind === DECLARES_LAMBDA
				) {
					return false;
				}
				break;
			}
			case NodeType.FunctionDeclaration:
				// Annex B hoists one nested in a block of sloppy code only.
				if (!root) return false;
			// falls through
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression: {
				/** @type {Set<string>} */
				const names = new Set();
				for (let i = 0; i < A.fieldCount(Field.params, node); i++) {
					const param = A.field(i, Field.params, node);
					if (this.types[param] !== NodeType.Identifier) continue;
					if (names.has(A.name(param))) return false;
					names.add(A.name(param));
				}
				break;
			}
		}
		const children = A.children(node);
		for (let i = 0; i < children.length; i++) {
			if (children[i] !== 0 && !this._runsAlikeStrict(children[i])) {
				return false;
			}
		}
		return true;
	}

	/**
	 * @param {number} fn a function
	 * @param {Map<MinifierVariable, number>} reads each function read once, by its one read
	 * @param {number[]} byStart the indexes of the names read, ordered by start
	 * @returns {boolean} whether it takes only plain names as parameters nor reads its own `this`, `arguments` or a function read once, its body one expression statement that may open a statement, which a call alone prints as
	 */
	_runsOnly(fn, reads, byStart) {
		const body = this._child(Field.body, fn);
		if (
			this.types[body] !== NodeType.BlockStatement ||
			A.fieldCount(Field.body, body) !== 1
		) {
			return false;
		}
		const statement = A.field(0, Field.body, body);
		if (
			A.flag(Flag.async, fn) ||
			A.flag(Flag.generator, fn) ||
			this.types[statement] !== NodeType.ExpressionStatement ||
			A.textOf(Part.directive, statement) !== null ||
			!this._returnsOnly(fn, false, true)
		) {
			return false;
		}
		if (!this._madeOnceIn(fn, reads, byStart)) return false;
		for (let node = this._child(Field.expression, statement); ;) {
			switch (this.types[node]) {
				case NodeType.CallExpression:
					node = this._child(Field.callee, node);
					break;
				case NodeType.MemberExpression:
					node = this._child(Field.object, node);
					break;
				case NodeType.AssignmentExpression:
				case NodeType.BinaryExpression:
				case NodeType.LogicalExpression:
					node = this._child(Field.left, node);
					break;
				case NodeType.Identifier:
					return A.name(node) !== "let";
				case NodeType.ThisExpression:
				case NodeType.Literal:
				case NodeType.UnaryExpression:
				case NodeType.NewExpression:
				case NodeType.ArrayExpression:
				case NodeType.TemplateLiteral:
					return true;
				default:
					// Whatever else may open as a function, class or block.
					return false;
			}
		}
	}

	/**
	 * @param {number} fn a function
	 * @param {Map<MinifierVariable, number>} reads each function read once, by its one read
	 * @param {number[]} byStart the indexes of the names read, ordered by start
	 * @returns {boolean} whether it reads no function read once, which would move into it, nor its own name, which tells it apart: either would be made at each turn of a loop it moves into
	 */
	_madeOnceIn(fn, reads, byStart) {
		const { referenceNodes, definitions } = this;
		const start = A.start(fn);
		const end = A.end(fn);
		const id = A.field(0, Field.id, fn);
		const name = id === 0 ? undefined : A.name(id);
		for (
			let j = firstFrom(byStart, referenceNodes, start);
			j < byStart.length && A.start(referenceNodes[byStart[j]]) < end;
			j++
		) {
			const node = referenceNodes[byStart[j]];
			if (A.end(node) > end) continue;
			if (
				reads.get(/** @type {MinifierVariable} */ (definitions[node])) === node
			) {
				return false;
			}
			if (
				name !== undefined &&
				A.start(node) > start &&
				this._nameOf(node) === name
			) {
				return false;
			}
		}
		return true;
	}

	/**
	 * @param {number} fn a function
	 * @param {Map<MinifierVariable, number>} reads each function read once, by its one read
	 * @param {number[]} byStart the indexes of the names read, ordered by start
	 * @returns {boolean} whether it takes no parameters nor reads its own `this`, `arguments` or a function read once, its body expression statements then a `return` of a value, which a call prints as one sequence
	 */
	_returnsAfterRuns(fn, reads, byStart) {
		const body = this._child(Field.body, fn);
		if (
			this.types[body] !== NodeType.BlockStatement ||
			A.flag(Flag.async, fn) ||
			A.flag(Flag.generator, fn) ||
			!this._returnsOnly(fn, false)
		) {
			return false;
		}
		const count = A.fieldCount(Field.body, body);
		const last = count === 0 ? 0 : A.field(count - 1, Field.body, body);
		if (
			this.types[last] !== NodeType.ReturnStatement ||
			A.field(0, Field.argument, last) === 0
		) {
			return false;
		}
		for (let i = 0; i < count - 1; i++) {
			const statement = A.field(i, Field.body, body);
			if (
				this.types[statement] !== NodeType.ExpressionStatement ||
				A.textOf(Part.directive, statement) !== null
			) {
				return false;
			}
		}
		return this._madeOnceIn(fn, reads, byStart);
	}

	/**
	 * @param {number} init the function a declarator sets
	 * @param {MinifierScope} scope the scope of its read, in a nested function
	 * @param {MinifierVariable} definition the name it sets
	 * @returns {boolean} whether it is an arrow reading `this` or its kin, a function between that read and it binding them anew, or naming `await` or `yield`
	 */
	_takesOtherThis(init, scope, definition) {
		const reads = this._readsOuterThis(init);
		if (reads !== 1) return reads === 2;
		const outer = /** @type {MinifierScope} */ (definition.scope).variableScope;
		for (
			let inner = /** @type {MinifierScope} */ (scope.variableScope);
			inner !== outer;
			inner = /** @type {MinifierScope} */ (
				/** @type {MinifierScope} */ (inner.upper).variableScope
			)
		) {
			if (this.types[inner.node] !== NodeType.ArrowFunctionExpression) {
				return true;
			}
		}
		return false;
	}

	/**
	 * An arrow takes `this`, `arguments`, `super` and `new.target` from where
	 * it is made; a name `await` or `yield` stays a name only out of an async
	 * function or generator.
	 * @param {number} node a function or a node in an arrow
	 * @returns {number} for an arrow, 2 where it names `await` or `yield`, else 1 where it may read `this` or its kin, nested arrows too; 0 otherwise
	 */
	_readsOuterThis(node) {
		let reads = 0;
		A.findNode(node, (at) => {
			switch (this.types[at]) {
				case NodeType.FunctionExpression:
				case NodeType.FunctionDeclaration:
					return false;
				case NodeType.ThisExpression:
				case NodeType.Super:
				case NodeType.MetaProperty:
					reads = 1;
					return false;
				case NodeType.Identifier: {
					const name = A.name(at);
					if (name === "await" || name === "yield") {
						reads = 2;
						return true;
					}
					if (name === "arguments") reads = 1;
					return false;
				}
				default:
			}
		});
		return reads;
	}

	/**
	 * @param {number} fn a function
	 * @param {number[]} byStart the references' indexes by where each starts
	 * @returns {boolean} whether it reads its own `arguments`
	 */
	_readsOwnArguments(fn, byStart) {
		const { referenceNodes, definitions } = this;
		const end = A.end(fn);
		for (
			let j = firstFrom(byStart, referenceNodes, A.start(fn));
			j < byStart.length && A.start(referenceNodes[byStart[j]]) < end;
			j++
		) {
			const read = definitions[referenceNodes[byStart[j]]];
			if (
				isMinifierVariable(read) &&
				read.kind === DECLARES_FUNARG &&
				/** @type {MinifierScope} */ (read.scope).node === fn &&
				A.name(referenceNodes[byStart[j]]) === "arguments"
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Notes the parts of a loop that may run again: all of it but the
	 * expression a `for...in` or `for...of` reads, or a `for` loop's init.
	 * @param {number} type the loop's type
	 * @param {number} node the loop
	 * @returns {void}
	 */
	_noteLoop(type, node) {
		const ranges = /** @type {number[]} */ (this.loopRanges);
		if (type === NodeType.ForInStatement || type === NodeType.ForOfStatement) {
			ranges.push(
				A.start(node),
				A.end(A.field(0, Field.left, node)),
				A.start(A.field(0, Field.body, node)),
				A.end(node)
			);
			return;
		}
		// `do{}while(0)` runs its body once, a `continue` leaving at the test.
		if (type === NodeType.DoWhileStatement) {
			const test = A.field(0, Field.test, node);
			// A regular expression the engine cannot compile holds no value.
			if (
				A.type(test) === NodeType.Literal &&
				!A.value(test) &&
				(A.value(test) !== null || A.textOf(Part.raw, test) === "null")
			) {
				return;
			}
		}
		const init =
			type === NodeType.ForStatement ? A.field(0, Field.init, node) : 0;
		ranges.push(init === 0 ? A.start(node) : A.end(init), A.end(node));
	}

	/**
	 * @param {MinifierScope} scope the scope of a read
	 * @param {MinifierVariable} definition the name it reads, of a function further out
	 * @param {() => number[]} byStart the references by start, made on first use
	 * @param {number} after where the name's value is set, which a call of a function between them must follow
	 * @returns {boolean} whether each function between them runs once, `inPlace` or as `_calledOnce` has it, and reads no `arguments` of its own, which `arguments.callee` calls again
	 */
	_readOnceIn(scope, definition, byStart, after) {
		return this._runsOnceIn(
			scope,
			/** @type {MinifierScope} */ (
				/** @type {MinifierScope} */ (definition.scope).variableScope
			),
			byStart,
			after,
			new Set()
		);
	}

	/**
	 * @param {MinifierScope} scope a scope
	 * @param {MinifierScope} outer a function's scope holding it
	 * @param {() => number[]} byStart the references by start, made on first use
	 * @param {number} after where a call of a function between them must start from
	 * @param {Set<number>} walking the functions whose call the walk is checking, which a cycle of calls reaches again
	 * @returns {boolean} whether each function between them runs once, `inPlace` or as `_calledOnce` has it, and reads no `arguments` of its own
	 */
	_runsOnceIn(scope, outer, byStart, after, walking) {
		for (
			let inner = /** @type {MinifierScope} */ (scope.variableScope);
			inner !== outer;
			inner = /** @type {MinifierScope} */ (
				/** @type {MinifierScope} */ (inner.upper).variableScope
			)
		) {
			if (
				!inner.inPlace &&
				!this._calledOnce(inner, outer, byStart, after, walking)
			) {
				return false;
			}
			if (
				this.types[inner.node] !== NodeType.ArrowFunctionExpression &&
				this._readsOwnArguments(inner.node, byStart())
			) {
				return false;
			}
		}
		return true;
	}

	/**
	 * A function declared once and called once, out of any loop of the function
	 * holding the call, itself run once up to `outer`, runs once.
	 * @param {MinifierScope} inner a function's scope
	 * @param {MinifierScope} outer a function's scope holding it
	 * @param {() => number[]} byStart the references by start, made on first use
	 * @param {number} after where the call must start from, past the value it reads being set
	 * @param {Set<number>} walking the functions whose call the walk is checking, which a cycle of calls reaches again
	 * @returns {boolean} whether its function runs at most once
	 */
	_calledOnce(inner, outer, byStart, after, walking) {
		const node = inner.node;
		if (
			this.types[node] !== NodeType.FunctionDeclaration ||
			walking.has(node)
		) {
			return false;
		}
		const definition = this.definitions[this._child(Field.id, node)];
		if (
			!isMinifierVariable(definition) ||
			definition.referenceCount !== 1 ||
			definition.written ||
			// A global one, which other code may call, runs once only where it moves.
			(definition.global &&
				!(typeof this.movesToplevel === "function"
					? this.movesToplevel(definition)
					: this.movesToplevel)) ||
			definition.export !== 0 ||
			definition.declarations !== 1 << definition.kind ||
			/** @type {MinifierScope} */ (definition.scope).isPinned()
		) {
			return false;
		}
		let reads = this._onlyReads;
		if (reads === null) {
			reads = new Map();
			const { referenceNodes, definitions } = this;
			for (let i = 0; i < referenceNodes.length; i++) {
				const read = definitions[referenceNodes[i]];
				if (isMinifierVariable(read) && read.referenceCount === 1) {
					reads.set(read, i);
				}
			}
			this._onlyReads = reads;
		}
		const found = reads.get(definition);
		const index = found === undefined ? -1 : found;
		if (
			index === -1 ||
			(this.referenceFlags[index] & REFERENCE_CALLEE) === 0 ||
			(this.referenceFlags[index] & REFERENCE_EXPORTED) !== 0
		) {
			return false;
		}
		const call = this.referenceNodes[index];
		// A hoisted function called before the value is set reads it unset.
		if (A.start(call) < after) return false;
		const scope = this.referenceScopes[index];
		const holder = /** @type {MinifierScope} */ (scope.variableScope).node;
		walking.add(node);
		return (
			!entersLoop(
				/** @type {number[]} */ (this.loopRanges),
				holder === null ? 0 : A.start(holder),
				A.start(call),
				A.end(call)
			) && this._runsOnceIn(scope, outer, byStart, after, walking)
		);
	}

	/**
	 * @returns {Map<number, number>} by name a declarator or a statement's assignment sets another name to, that other name
	 */
	_valueTargets() {
		/** @type {Map<number, number>} */
		const valueTargets = new Map();
		const { types } = this;
		for (let node = 0; node < types.length; node++) {
			const type = types[node];
			let value = 0;
			let target = 0;
			if (type === NodeType.VariableDeclarator) {
				value = this._child(Field.init, node);
				target = this._child(Field.id, node);
			} else if (type === NodeType.ExpressionStatement) {
				// Only a statement's own assignment sets a value nothing reads.
				const assignment = this._child(Field.expression, node);
				if (
					types[assignment] === NodeType.AssignmentExpression &&
					A.textOf(Part.operator, assignment) === "="
				) {
					value = this._child(Field.right, assignment);
					target = this._child(Field.left, assignment);
				}
			}
			if (
				value !== 0 &&
				types[value] === NodeType.Identifier &&
				types[target] === NodeType.Identifier
			) {
				valueTargets.set(value, target);
			}
		}
		return valueTargets;
	}

	/**
	 * Groups the names set to another name, and counts the writes of each set.
	 * @returns {Map<TreeDefinition, number[]>} by definition, each such read of it and the name it sets, in pairs
	 */
	_collectValueReads() {
		const valueTargets = this._valueTargets();
		// Grouped by definition, so each call reads its own few rather than
		// every reference: a bundle has tens of thousands.
		/** @type {Map<TreeDefinition, number[]>} */
		const valueReads = new Map();
		// `writes` counts each declaration after the first too, no reference.
		/** @type {Map<TreeDefinition, number>} */
		const setters = new Map();
		for (const target of valueTargets.values()) {
			setters.set(this.definitions[target], 0);
		}
		this._setterWrites = setters;
		const { referenceNodes, referenceFlags } = this;
		for (let i = 0; i < referenceNodes.length; i++) {
			const node = referenceNodes[i];
			if (
				(referenceFlags[i] & (REFERENCE_WRITTEN | REFERENCE_UNREACHED)) ===
				REFERENCE_WRITTEN
			) {
				const written = setters.get(this.definitions[node]);
				if (written !== undefined) {
					setters.set(this.definitions[node], written + 1);
				}
			}
			const target = valueTargets.get(node);
			if (target === undefined) continue;
			const read = this.definitions[node];
			const pairs = valueReads.get(read);
			if (pairs === undefined) valueReads.set(read, [node, target]);
			else pairs.push(node, target);
		}
		return valueReads;
	}

	/**
	 * @param {MinifierVariable} definition a name read twice
	 * @param {number} declarator what declares it
	 * @returns {number} the read after its declarator that is all a `var` or a statement's plain assignment sets to a name nothing reads, no `using` disposing it, in no scope `eval` or `with` pins, 0 for none or two
	 */
	_deadReadOf(definition, declarator) {
		if (this._valueReads === null) this._valueReads = this._collectValueReads();
		let dead = 0;
		const pairs = this._valueReads.get(definition);
		if (pairs === undefined) return dead;
		// Read before a lexical declarator, the name throws in its dead zone.
		const from =
			this.types[declarator] === NodeType.FunctionDeclaration
				? 0
				: A.end(declarator);
		for (let i = 0; i < pairs.length; i += 2) {
			const node = pairs[i];
			if (A.start(node) < from) return 0;
			const set = this.definitions[pairs[i + 1]];
			if (
				!isMinifierVariable(set) ||
				set === definition ||
				set.kind === DECLARES_USING ||
				set.global ||
				set.undeclared ||
				set.export !== 0 ||
				set.kind === DECLARES_FUNARG ||
				set.referenceCount !==
					/** @type {Map<TreeDefinition, number>} */ (this._setterWrites).get(
						set
					) ||
				/** @type {MinifierScope} */ (set.scope).isPinned()
			) {
				continue;
			}
			if (dead !== 0) return 0;
			dead = node;
		}
		return dead;
	}

	/**
	 * @param {MinifierVariable} definition a `let` or `const`
	 * @param {MinifierScope} scope where a read of it is
	 * @param {number} at where the read runs from
	 * @returns {boolean} whether the function reading it set it before, out of a `switch` that may skip it
	 */
	_setBy(definition, scope, at) {
		const end = /** @type {Map<MinifierVariable, number>} */ (
			this.lexicalEnds
		).get(definition);
		const home = /** @type {MinifierScope} */ (definition.scope);
		return (
			end !== undefined &&
			end <= at &&
			home.type !== "switch" &&
			scope.variableScope === home.variableScope
		);
	}

	/**
	 * @param {MinifierVariable} definition a name read
	 * @param {MinifierScope} scope where the read is
	 * @param {number} at where it runs from
	 * @returns {number} what reading it may do, as `READS_STATE` and `MAY_THROW` bits
	 */
	_readCost(definition, scope, at) {
		if (definition.undeclared) return READS_STATE | MAY_THROW;
		const cost = definition.written ? READS_STATE : 0;
		switch (definition.kind) {
			case DECLARES_FUNARG:
				// Through `arguments`, code may write a parameter.
				return /** @type {Set<MinifierScope>} */ (this.argumentsReaders).has(
					/** @type {MinifierScope} */ (definition.scope)
				)
					? cost | READS_STATE
					: cost;
			case DECLARES_VAR:
			case DECLARES_CATCH:
			case DECLARES_DEFUN:
			case DECLARES_LAMBDA:
				return cost;
			case DECLARES_LET:
			case DECLARES_CONST:
				return this._setBy(definition, scope, at) ? cost : cost | MAY_THROW;
		}
		return cost | READS_STATE | MAY_THROW;
	}

	/**
	 * @param {number} node a member expression
	 * @returns {boolean} whether its computed key may run code converting to a property key, `pure_conversions` turned off
	 */
	_convertsKey(node) {
		if (this.convertsPurely || !A.flag(Flag.computed, node)) return false;
		const property = A.field(0, Field.property, node);
		// A regular expression converts through `RegExp.prototype.toString`.
		return (
			this.types[property] !== NodeType.Literal ||
			typeof A.value(property) === "object"
		);
	}

	/**
	 * @param {number} node an object a property is read of
	 * @returns {number} `MADE_PLAIN` where it names a `let` or `const` never written but by a `new`, an object or array literal, a function or a class, so never `null` or `undefined`; `MADE_ACCESSORS` where it names an object literal with a getter or setter, or a class, whose reads may run code; else `0`
	 */
	_madeObjectOf(node) {
		if (this.types[node] !== NodeType.Identifier) return 0;
		let made = this.madeObjects;
		if (made === null) {
			made = this.madeObjects = new Map();
			const count = A._tree._nodeCount;
			for (let holder = 1; holder <= count; holder++) {
				const type = this.types[holder];
				// A class's own name, a named expression's included, reads statics.
				if (
					type === NodeType.ClassDeclaration ||
					type === NodeType.ClassExpression
				) {
					const id = A.field(0, Field.id, holder);
					const definition = id === 0 ? null : this.definitions[id];
					if (isMinifierVariable(definition)) {
						made.set(definition, MADE_ACCESSORS);
					}
					continue;
				}
				if (type !== NodeType.VariableDeclarator) continue;
				const definition = this.definitions[A.field(0, Field.id, holder)];
				const init = this._child(Field.init, holder);
				if (!isMinifierVariable(definition) || init === 0) continue;
				if (
					this.types[init] === NodeType.ClassExpression ||
					(this.types[init] === NodeType.ObjectExpression &&
						this._holdsAccessor(init))
				) {
					made.set(definition, MADE_ACCESSORS);
				} else if (
					(definition.kind === DECLARES_LET ||
						definition.kind === DECLARES_CONST) &&
					!definition.written &&
					definition.declarations === 1 << definition.kind &&
					MADE_OBJECT_TYPES.has(this.types[init]) &&
					!made.has(definition)
				) {
					made.set(definition, MADE_PLAIN);
				}
			}
		}
		const definition = this.definitions[node];
		return (isMinifierVariable(definition) && made.get(definition)) || 0;
	}

	/**
	 * @param {number} object an object literal
	 * @returns {boolean} whether it defines a getter or setter, spreads, or sets a prototype that may hold one
	 */
	_holdsAccessor(object) {
		const count = A.fieldCount(Field.properties, object);
		for (let i = 0; i < count; i++) {
			const property = A.field(i, Field.properties, object);
			if (this.types[property] !== NodeType.Property) return true;
			const kind = A.textOf(Part.kind, property);
			const key = A.field(0, Field.key, property);
			if (
				kind === "get" ||
				kind === "set" ||
				(!A.flag(Flag.computed, property) &&
					!A.flag(Flag.shorthand, property) &&
					!A.flag(Flag.method, property) &&
					(this.types[key] === NodeType.Identifier
						? A.name(key) === "__proto__"
						: this.types[key] === NodeType.Literal &&
							A.value(key) === "__proto__"))
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Reads a helper's value in the order it runs, noting what runs before each
	 * read of a parameter.
	 * @param {HelperPlan} plan the helper
	 * @param {number} node a node of its value
	 * @param {number} state the bits of what ran before it
	 * @param {MinifierScope} scope the scope declaring the helper
	 * @param {number} at where its declarator starts
	 * @returns {number} the bits once it ran, -1 where it may not print at a call: it binds, writes, makes a function or reads `this` or its kin
	 */
	_visitHelperValue(plan, node, state, scope, at) {
		// Past this, two calls of no arguments print more than the slack allows.
		if (plan.size > 16 + 4 * plan.params.length + HELPER_SLACK) return -1;
		const type = this.types[node];
		switch (type) {
			case NodeType.Identifier: {
				const definition = this.definitions[node];
				const index = plan.params.indexOf(definition);
				if (index !== -1) {
					plan.reads[index]++;
					plan.order.push(index, state);
					plan.paramReads.push(node);
					return state;
				}
				const name = A.name(node);
				if (
					!isMinifierVariable(definition) ||
					name === "arguments" ||
					name === "eval" ||
					name === "await" ||
					name === "yield"
				) {
					return -1;
				}
				plan.names.push(node);
				plan.size += definition.undeclared ? name.length : 2;
				return state | this._readCost(definition, scope, at);
			}
			case NodeType.Literal:
				plan.size += literalSize(node);
				return state;
			case NodeType.ParenthesizedExpression:
				return this._visitHelperValue(
					plan,
					A.field(0, Field.expression, node),
					state,
					scope,
					at
				);
			case NodeType.MemberExpression: {
				const property = A.field(0, Field.property, node);
				const computed = A.flag(Flag.computed, node);
				if (
					A.flag(Flag.optional, node) ||
					(!computed && this.types[property] !== NodeType.Identifier)
				) {
					return -1;
				}
				let next = this._visitHelperValue(
					plan,
					A.field(0, Field.object, node),
					state,
					scope,
					at
				);
				if (computed) {
					plan.size += 2;
					if (next !== -1) {
						next = this._visitHelperValue(plan, property, next, scope, at);
					}
				} else {
					plan.size += A.name(property).length + 1;
				}
				// A property of an object made there reads no throw, but a getter
				// it shows may run code where `pure_getters` is not `true`.
				const made = this._madeObjectOf(A.field(0, Field.object, node));
				return next === -1
					? -1
					: next |
							READS_STATE |
							(this.readsGettersPurely &&
							!this._convertsKey(node) &&
							(made !== MADE_ACCESSORS || this.trustsGetters)
								? made === MADE_PLAIN
									? 0
									: MAY_THROW
								: RUNS_CODE | MAY_THROW);
			}
			case NodeType.CallExpression:
			case NodeType.NewExpression: {
				if (A.flag(Flag.optional, node)) return -1;
				const callee = A.field(0, Field.callee, node);
				if (type === NodeType.CallExpression) {
					const index = plan.params.indexOf(
						this.definitions[unparenthesized(callee)]
					);
					if (index !== -1) plan.calleeParams.push(index);
				}
				let next = this._visitHelperValue(plan, callee, state, scope, at);
				const count = A.fieldCount(Field.arguments, node);
				plan.size += count + (type === NodeType.NewExpression ? 5 : 1);
				for (let i = 0; i < count && next !== -1; i++) {
					next = this._visitHelperValue(
						plan,
						A.field(i, Field.arguments, node),
						next,
						scope,
						at
					);
				}
				return next === -1 ? -1 : next | RUNS_CODE | READS_STATE | MAY_THROW;
			}
			case NodeType.BinaryExpression:
			case NodeType.LogicalExpression: {
				const operator = A.textOf(Part.operator, node);
				plan.size += /** @type {string} */ (operator).length;
				const left = this._visitHelperValue(
					plan,
					A.field(0, Field.left, node),
					state,
					scope,
					at
				);
				if (left === -1) return -1;
				if (type === NodeType.LogicalExpression) {
					const right = this._visitHelperValue(
						plan,
						A.field(0, Field.right, node),
						left | RUNS_MAYBE,
						scope,
						at
					);
					return right === -1
						? -1
						: (right & ~RUNS_MAYBE) | (left & RUNS_MAYBE);
				}
				const right = this._visitHelperValue(
					plan,
					A.field(0, Field.right, node),
					left,
					scope,
					at
				);
				// Only a strict comparison converts nothing, which may run code.
				return right === -1
					? -1
					: operator === "===" || operator === "!=="
						? right
						: right | RUNS_CODE | READS_STATE | MAY_THROW;
			}
			case NodeType.ConditionalExpression: {
				plan.size += 2;
				const test = this._visitHelperValue(
					plan,
					A.field(0, Field.test, node),
					state,
					scope,
					at
				);
				if (test === -1) return -1;
				const consequent = this._visitHelperValue(
					plan,
					A.field(0, Field.consequent, node),
					test | RUNS_MAYBE,
					scope,
					at
				);
				const alternate =
					consequent === -1
						? -1
						: this._visitHelperValue(
								plan,
								A.field(0, Field.alternate, node),
								test | RUNS_MAYBE,
								scope,
								at
							);
				return alternate === -1
					? -1
					: ((consequent | alternate) & ~RUNS_MAYBE) | (test & RUNS_MAYBE);
			}
			case NodeType.UnaryExpression: {
				const operator = /** @type {string} */ (A.textOf(Part.operator, node));
				if (operator === "delete") return -1;
				plan.size += operator.length;
				const argument = A.field(0, Field.argument, node);
				if (operator === "typeof") {
					const index = plan.params.indexOf(
						this.definitions[unparenthesized(argument)]
					);
					if (index !== -1) plan.typeofParams.push(index);
				}
				const next = this._visitHelperValue(plan, argument, state, scope, at);
				return next === -1 ||
					operator === "!" ||
					operator === "void" ||
					operator === "typeof"
					? next
					: next | RUNS_CODE | READS_STATE | MAY_THROW;
			}
			case NodeType.TemplateLiteral: {
				let next = state;
				const count = A.fieldCount(Field.expressions, node);
				plan.size += 2 + count * 3;
				for (let i = 0; i <= count; i++) {
					plan.size += String(A.value(A.field(i, Field.quasis, node))).length;
				}
				for (let i = 0; i < count && next !== -1; i++) {
					const expression = A.field(i, Field.expressions, node);
					next = this._visitHelperValue(plan, expression, next, scope, at);
					// Each value converts to a string, which may run code.
					if (next !== -1) next |= RUNS_CODE | READS_STATE | MAY_THROW;
				}
				return next;
			}
			case NodeType.ArrayExpression:
			case NodeType.SequenceExpression: {
				const field =
					type === NodeType.ArrayExpression
						? Field.elements
						: Field.expressions;
				const count = A.fieldCount(field, node);
				plan.size += count + 1;
				let next = state;
				for (let i = 0; i < count && next !== -1; i++) {
					const element = A.field(i, field, node);
					if (element !== 0) {
						next = this._visitHelperValue(plan, element, next, scope, at);
					}
				}
				return next;
			}
		}
		return -1;
	}

	/**
	 * @param {MinifierVariable} definition a `let` or `const`
	 * @param {number} declarator the declarator setting it to a function
	 * @param {number} listEnd where the statements listing the declarator end
	 * @returns {HelperPlan | null} how its value prints at each call, null where it may not: the function is async, a generator or named, takes a parameter but a name, or returns other than one expression `_visitHelperValue` takes
	 */
	_helperPlan(definition, declarator, listEnd) {
		const init = this._child(Field.init, declarator);
		if (
			A.flag(Flag.async, init) ||
			A.flag(Flag.generator, init) ||
			(this.types[init] === NodeType.FunctionExpression &&
				A.field(0, Field.id, init) !== 0)
		) {
			return null;
		}
		let value = this._child(Field.body, init);
		if (this.types[value] === NodeType.BlockStatement) {
			if (A.fieldCount(Field.body, value) !== 1) return null;
			const statement = A.field(0, Field.body, value);
			if (this.types[statement] !== NodeType.ReturnStatement) return null;
			value = this._child(Field.argument, statement);
			if (value === 0) return null;
		}
		/** @type {HelperPlan} */
		const plan = {
			declarator,
			value,
			listEnd,
			params: [],
			reads: [],
			order: [],
			names: [],
			paramReads: [],
			typeofParams: [],
			calleeParams: [],
			calls: [],
			size: 0
		};
		const count = A.fieldCount(Field.params, init);
		for (let i = 0; i < count; i++) {
			const param = A.field(i, Field.params, init);
			// A duplicate parameter binds the last argument passed to it.
			if (
				this.types[param] !== NodeType.Identifier ||
				plan.params.includes(this.definitions[param])
			) {
				return null;
			}
			plan.params.push(this.definitions[param]);
			plan.reads.push(0);
		}
		// Its value is a parameter, which the call would print as.
		if (plan.params.includes(this.definitions[value])) return null;
		return this._visitHelperValue(
			plan,
			value,
			0,
			/** @type {MinifierScope} */ (definition.scope),
			A.start(declarator)
		) === -1
			? null
			: plan;
	}

	/**
	 * @param {number} node an argument
	 * @param {MinifierScope} scope where its call is
	 * @param {number} at where its call starts
	 * @returns {number} how it may move to its parameter's read: `ARGUMENT_FIXED` for a value no code changes, read anywhere, any number of times; `ARGUMENT_PURE` for one that runs no code; `ARGUMENT_THROWS` for one that runs no code but may throw; else `ARGUMENT_RUNS`
	 */
	_argumentKind(node, scope, at) {
		switch (this.types[node]) {
			case NodeType.Literal: {
				// Each read of a regular expression makes another object.
				const value = A.value(node);
				return typeof value === "object" && value !== null
					? ARGUMENT_PURE
					: ARGUMENT_FIXED;
			}
			case NodeType.Identifier: {
				const definition = this.definitions[node];
				if (!isMinifierVariable(definition)) return ARGUMENT_RUNS;
				const cost = this._readCost(definition, scope, at);
				return cost === 0
					? ARGUMENT_FIXED
					: (cost & MAY_THROW) !== 0
						? ARGUMENT_THROWS
						: ARGUMENT_PURE;
			}
			case NodeType.ThisExpression:
				return ARGUMENT_PURE;
			case NodeType.ParenthesizedExpression:
				return this._argumentKind(
					A.field(0, Field.expression, node),
					scope,
					at
				);
			case NodeType.MemberExpression: {
				if (
					A.flag(Flag.optional, node) ||
					!this.readsGettersPurely ||
					this._convertsKey(node) ||
					(!this.trustsGetters &&
						this._madeObjectOf(A.field(0, Field.object, node)) ===
							MADE_ACCESSORS)
				) {
					return ARGUMENT_RUNS;
				}
				const object = this._argumentKind(
					A.field(0, Field.object, node),
					scope,
					at
				);
				const property = A.flag(Flag.computed, node)
					? this._argumentKind(A.field(0, Field.property, node), scope, at)
					: ARGUMENT_FIXED;
				// Reading a property of `null` or `undefined` throws.
				return object === ARGUMENT_RUNS || property === ARGUMENT_RUNS
					? ARGUMENT_RUNS
					: ARGUMENT_THROWS;
			}
		}
		return ARGUMENT_RUNS;
	}

	/**
	 * Each argument runs once, before the value: one moved to its parameter's
	 * read must run as it would there, in order, and one dropped or copied run nothing.
	 * @param {HelperPlan} plan a helper
	 * @param {number} call a call of it
	 * @param {MinifierScope} scope where the call is
	 * @returns {number} how many characters its value prints beyond the call, `Infinity` where its arguments may not move to its parameters
	 */
	_inlinedGrowth(plan, call, scope) {
		const count = plan.params.length;
		if (A.fieldCount(Field.arguments, call) !== count) return Infinity;
		/** @type {number[]} */
		const kinds = [];
		let growth = plan.size - HELPER_CALL_SIZE - Math.max(count - 1, 0);
		for (let i = 0; i < count; i++) {
			const argument = A.field(i, Field.arguments, call);
			if (this.types[argument] === NodeType.SpreadElement) return Infinity;
			const kind = this._argumentKind(argument, scope, A.start(call));
			const bare = unparenthesized(argument);
			const definition = this.definitions[bare];
			// Read by `typeof`, an undeclared name would no longer throw.
			if (
				plan.typeofParams.includes(i) &&
				this.types[bare] === NodeType.Identifier &&
				isMinifierVariable(definition) &&
				definition.undeclared
			) {
				return Infinity;
			}
			// Called through a parameter, a property is called as no method and
			// `eval` evaluates in the global scope.
			if (
				plan.calleeParams.includes(i) &&
				(this.types[bare] === NodeType.MemberExpression ||
					this.types[bare] === NodeType.ChainExpression ||
					(this.types[bare] === NodeType.Identifier && A.name(bare) === "eval"))
			) {
				return Infinity;
			}
			if (kind !== ARGUMENT_FIXED && plan.reads[i] !== 1) return Infinity;
			growth +=
				(plan.reads[i] - 1) *
				(this.types[argument] === NodeType.Identifier
					? 2
					: literalSize(argument));
			kinds.push(kind);
		}
		let last = -1;
		const { order } = plan;
		for (let i = 0; i < order.length; i += 2) {
			const index = order[i];
			const kind = kinds[index];
			if (kind === ARGUMENT_FIXED) continue;
			if (
				index < last ||
				(order[i + 1] &
					(RUNS_CODE |
						RUNS_MAYBE |
						(kind === ARGUMENT_PURE
							? 0
							: kind === ARGUMENT_THROWS
								? MAY_THROW
								: READS_STATE | MAY_THROW))) !==
					0
			) {
				return Infinity;
			}
			last = index;
		}
		return growth;
	}

	/**
	 * @param {MinifierScope} scope where a helper is called
	 * @param {MinifierScope} home the scope declaring it
	 * @returns {boolean} whether `eval` or `with` may bind a name between, which its value would read there
	 */
	_reachedByEval(scope, home) {
		for (
			let at = /** @type {MinifierScope | null} */ (scope);
			at !== null && at !== home;
			at = /** @type {MinifierScope | null} */ (at.upper)
		) {
			if (at.usesEval || at.usesWith) return true;
		}
		return false;
	}

	/**
	 * @returns {Set<MinifierScope>} the scopes reading `arguments`, which may write a parameter
	 */
	_readsArguments() {
		const { referenceNodes, referenceScopes } = this;
		/** @type {Set<MinifierScope>} */
		const argumentsReaders = new Set();
		for (let i = 0; i < referenceNodes.length; i++) {
			if (A.name(referenceNodes[i]) !== "arguments") continue;
			for (
				let scope = /** @type {MinifierScope | null} */ (referenceScopes[i]);
				scope !== null;
				scope = /** @type {MinifierScope | null} */ (scope.upper)
			) {
				argumentsReaders.add(scope);
			}
		}
		return argumentsReaders;
	}

	/**
	 * @returns {Map<TreeDefinition, HelperPlan>} by helper, how its value prints at each call, one reading another helper left out
	 */
	_helperPlans() {
		const bindings = /** @type {number[]} */ (this.functionBindings);
		const { definitions } = this;
		/** @type {Map<TreeDefinition, HelperPlan>} */
		const plans = new Map();
		for (let i = 0; i < bindings.length; i += 3) {
			const declarator = bindings[i];
			if (this.types[declarator] !== NodeType.VariableDeclarator) continue;
			const definition = definitions[A.field(0, Field.id, declarator)];
			if (
				!isMinifierVariable(definition) ||
				(definition.kind !== DECLARES_LET &&
					definition.kind !== DECLARES_CONST) ||
				definition.referenceCount < 2 ||
				definition.written ||
				(definition.global &&
					!(typeof this.movesToplevel === "function"
						? this.movesToplevel(definition)
						: this.movesToplevel)) ||
				definition.export !== 0 ||
				definition.declarations !== 1 << definition.kind ||
				/** @type {MinifierScope} */ (definition.scope).isPinned()
			) {
				continue;
			}
			const plan = this._helperPlan(definition, declarator, bindings[i + 2]);
			if (plan !== null) plans.set(definition, plan);
		}
		// A helper whose value reads a helper prints where that one is read.
		for (const [definition, plan] of plans) {
			for (const name of plan.names) {
				if (plans.has(definitions[name])) {
					plans.delete(definition);
					break;
				}
			}
		}
		return plans;
	}

	/**
	 * Collects each helper's calls, dropping one read any other way.
	 * @param {Map<TreeDefinition, HelperPlan>} plans the helpers
	 * @returns {Map<number, number>} by read of a helper, the call it is the callee of
	 */
	_helperCalls(plans) {
		const { definitions, referenceNodes, referenceFlags } = this;
		const made = A._tree._nodeCount;
		/** @type {Map<number, number>} */
		const calls = new Map();
		for (let node = 1; node <= made; node++) {
			if (this.types[node] !== NodeType.CallExpression) continue;
			const callee = A.field(0, Field.callee, node);
			if (
				this.types[callee] === NodeType.Identifier &&
				!A.flag(Flag.optional, node) &&
				plans.has(definitions[callee])
			) {
				calls.set(callee, node);
			}
		}
		for (let i = 0; i < referenceNodes.length; i++) {
			const plan = plans.get(definitions[referenceNodes[i]]);
			if (plan === undefined) continue;
			if (
				!calls.has(referenceNodes[i]) ||
				(referenceFlags[i] & (REFERENCE_WRITTEN | REFERENCE_EXPORTED)) !== 0
			) {
				plans.delete(definitions[referenceNodes[i]]);
				continue;
			}
			plan.calls.push(i);
		}
		return calls;
	}

	/**
	 * @param {Map<TreeDefinition, HelperPlan>} plans the helpers
	 * @returns {Map<number, number>} by name a helper's value reads, its reference's flags
	 */
	_helperNameFlags(plans) {
		const { referenceNodes, referenceFlags } = this;
		/** @type {Map<number, number>} */
		const nameFlags = new Map();
		for (const plan of plans.values()) {
			for (const name of plan.names) nameFlags.set(name, 0);
		}
		for (let i = 0; i < referenceNodes.length; i++) {
			if (nameFlags.has(referenceNodes[i])) {
				nameFlags.set(referenceNodes[i], referenceFlags[i]);
			}
		}
		return nameFlags;
	}

	/**
	 * Drops each helper whose value may not print where one of its calls stands.
	 * @param {Map<TreeDefinition, HelperPlan>} plans the helpers
	 * @param {Map<number, number>} calls by read of a helper, its call
	 * @returns {Set<number>} the calls standing as statements
	 */
	_dropHeldHelpers(plans, calls) {
		const { definitions } = this;
		const made = A._tree._nodeCount;
		/** @type {Set<number>} */
		const statements = new Set();
		// A call whose value is called or deleted keeps its helper: a property
		// printed there would call with its object as `this`. Under `typeof`, a
		// name printed there would not throw where it is undeclared.
		for (let node = 1; node <= made && plans.size !== 0; node++) {
			const type = this.types[node];
			const operator =
				type === NodeType.UnaryExpression
					? A.textOf(Part.operator, node)
					: undefined;
			const held =
				type === NodeType.CallExpression || type === NodeType.NewExpression
					? childOf(Field.callee, node)
					: type === NodeType.TaggedTemplateExpression
						? childOf(Field.tag, node)
						: type === NodeType.ExpressionStatement
							? childOf(Field.expression, node)
							: operator === "delete" || operator === "typeof"
								? childOf(Field.argument, node)
								: 0;
			if (held === 0 || this.types[held] !== NodeType.CallExpression) continue;
			const callee = A.field(0, Field.callee, held);
			const definition = definitions[callee];
			const plan = calls.has(callee) ? plans.get(definition) : undefined;
			if (plan === undefined) continue;
			if (type === NodeType.ExpressionStatement) {
				statements.add(held);
			} else if (
				operator === "typeof"
					? this.types[plan.value] === NodeType.Identifier
					: operator === "delete" ||
						this.types[plan.value] === NodeType.MemberExpression
			) {
				plans.delete(definition);
			}
		}
		return statements;
	}

	/**
	 * Drops each helper that prints less as it is than at its calls.
	 * @param {Map<TreeDefinition, HelperPlan>} plans the helpers
	 * @param {Map<number, number>} calls by read of a helper, its call
	 * @returns {void}
	 */
	_dropLongerHelpers(plans, calls) {
		const { definitions, referenceNodes, referenceScopes } = this;
		for (const [definition, plan] of plans) {
			const variable = /** @type {MinifierVariable} */ (definition);
			const home = /** @type {MinifierScope} */ (variable.scope);
			const { declarator } = plan;
			const end = A.end(declarator);
			let growth = 0;
			for (const i of plan.calls) {
				const read = referenceNodes[i];
				const scope = referenceScopes[i];
				// Called before its declarator sets it, the call throws.
				const set =
					scope.variableScope === home.variableScope
						? A.start(read) >= end && A.end(read) <= plan.listEnd
						: this._calledAfter(scope, variable, end) ||
							this._setBeforeCalls(variable, declarator);
				const extra = set
					? this._inlinedGrowth(
							plan,
							/** @type {number} */ (calls.get(read)),
							scope
						)
					: Infinity;
				if (
					extra === Infinity ||
					// Its value takes the strictness of where it is called.
					(scope.strict !== home.strict &&
						!this._runsAlikeStrict(plan.value)) ||
					this._reachedByEval(scope, home) ||
					plan.names.some((name) =>
						shadowedFrom(
							scope,
							/** @type {MinifierVariable} */ (definitions[name]),
							this.renamesLocals
						)
					)
				) {
					growth = Infinity;
					break;
				}
				growth += extra;
			}
			const count = plan.params.length;
			// What its declarator prints, `f=(a,b)=>`, beside its value.
			const declared = plan.size + 5 + count * 2 + (count === 1 ? 0 : 1);
			if (growth > declared + HELPER_SLACK) plans.delete(definition);
		}
	}

	/**
	 * Prints each helper's value at its calls and drops its function.
	 * @param {Map<TreeDefinition, HelperPlan>} plans the helpers
	 * @param {Map<number, number>} calls by read of a helper, its call
	 * @param {Set<number>} statements the calls standing as statements
	 * @returns {number[]} the calls printed as a value
	 */
	_inlineCalls(plans, calls, statements) {
		const { definitions, referenceNodes, referenceScopes } = this;
		const tree = A._tree;
		const nameFlags = this._helperNameFlags(plans);
		/** @type {Set<number>} */
		const gone = new Set();
		/** @type {number[]} */
		const inlined = [];
		for (const [definition, plan] of plans) {
			for (const i of plan.calls) {
				const read = referenceNodes[i];
				const call = /** @type {number} */ (calls.get(read));
				gone.add(read);
				inlined.push(call);
				this._inlineCall(
					plan,
					call,
					referenceScopes[i],
					nameFlags,
					gone,
					statements.has(call)
				);
			}
			/** @type {MinifierVariable} */ (definition).referenceCount -=
				plan.calls.length;
			// Its function goes, as if never written: `let f`, which no name reads.
			for (const node of [...plan.names, ...plan.paramReads]) {
				gone.add(node);
				/** @type {MinifierVariable} */ (definitions[node]).referenceCount--;
			}
			tree.set(plan.declarator, "init", 0);
		}
		this._dropReferences(gone);
		return inlined;
	}

	/**
	 * Drops the inlined helpers from the functions `_moveFunctions` may move.
	 * @param {Map<TreeDefinition, HelperPlan>} plans the helpers inlined
	 * @returns {void}
	 */
	_dropHelperBindings(plans) {
		const bindings = /** @type {number[]} */ (this.functionBindings);
		const { definitions } = this;
		let listed = 0;
		for (let i = 0; i < bindings.length; i += 3) {
			const id = A.field(0, Field.id, bindings[i]);
			if (
				this.types[bindings[i]] === NodeType.VariableDeclarator &&
				plans.has(definitions[id])
			) {
				continue;
			}
			bindings[listed++] = bindings[i];
			bindings[listed++] = bindings[i + 1];
			bindings[listed++] = bindings[i + 2];
		}
		bindings.length = listed;
	}

	/**
	 * @param {Set<number>} gone the names no longer read
	 * @returns {void}
	 */
	_dropReferences(gone) {
		const { referenceNodes, referenceScopes, referenceFlags } = this;
		let kept = 0;
		for (let i = 0; i < referenceNodes.length; i++) {
			if (gone.has(referenceNodes[i])) continue;
			referenceNodes[kept] = referenceNodes[i];
			referenceScopes[kept] = referenceScopes[i];
			referenceFlags[kept] = referenceFlags[i];
			kept++;
		}
		referenceNodes.length = kept;
		referenceScopes.length = kept;
		referenceFlags.length = kept;
	}

	/**
	 * `inline` of a helper called more than once: a `let` or `const` set to a
	 * function returning one expression, read only by calls, prints that
	 * expression at each call where that prints less than the helper.
	 * @returns {void}
	 */
	_inlineHelpers() {
		this.argumentsReaders = this._readsArguments();
		const plans = this._helperPlans();
		if (plans.size === 0) return;
		const tree = A._tree;
		const made = tree._nodeCount;
		const calls = this._helperCalls(plans);
		const statements = this._dropHeldHelpers(plans, calls);
		this._dropLongerHelpers(plans, calls);
		if (plans.size === 0) return;
		const inlined = this._inlineCalls(plans, calls, statements);
		this._dropHelperBindings(plans);
		this.referencesByDefinition = undefined;
		// The reads copied stand in other scopes than the originals.
		this.capturesConservative = true;
		this.capturedReferences = null;
		this._growTypes(made);
		for (const call of inlined) this.types[call] = tree._types[call];
	}

	/**
	 * Makes a call of a helper its value, each parameter read the argument.
	 * @param {HelperPlan} plan the helper
	 * @param {number} call the call
	 * @param {MinifierScope} scope where the call is
	 * @param {Map<number, number>} nameFlags by name the value reads, its reference's flags
	 * @param {Set<number>} gone the names no longer read, each argument dropped added
	 * @param {boolean} statement whether the call stands as a statement
	 * @returns {void}
	 */
	_inlineCall(plan, call, scope, nameFlags, gone, statement) {
		const tree = A._tree;
		const { definitions } = this;
		const start = A.start(call);
		const end = A.end(call);
		const first = tree._nodeCount + 1;
		/** @type {Map<number, number>} by parameter read copied, its index */
		const params = new Map();
		/** @type {number[]} each name copied, then the name it copies */
		const names = [];
		/**
		 * @param {number} from a node copied
		 * @param {number} to its copy
		 * @returns {void}
		 */
		const copied = (from, to) => {
			tree._starts[to] = start;
			tree._ends[to] = end;
			while (definitions.length <= to) definitions.push(null);
			const definition = definitions[from];
			if (!isMinifierVariable(definition)) return;
			const index = plan.params.indexOf(definition);
			if (index !== -1) {
				params.set(to, index);
			} else {
				setTreeDefinition(definitions, to, definition);
				names.push(to, from);
			}
		};
		const value = tree.copy(plan.value, copied);
		const last = tree._nodeCount;
		/** @type {number[]} how often each argument stands in the value */
		const uses = plan.params.map(() => 0);
		for (let node = first; node <= last; node++) {
			const children = A.children(node);
			for (const child of children) {
				const index = params.get(child);
				if (index === undefined) continue;
				let argument = A.field(index, Field.arguments, call);
				if (uses[index]++ !== 0) {
					// Each further read of a value no code changes copies it.
					argument = tree.copy(argument, copied);
				}
				tree.replaceChild(node, child, argument);
			}
		}
		for (let i = 0; i < plan.params.length; i++) {
			const argument = A.field(i, Field.arguments, call);
			const definition = definitions[argument];
			if (uses[i] === 0 && isMinifierVariable(definition)) {
				gone.add(argument);
				definition.referenceCount--;
			}
		}
		// Called as a statement now, the value's callee is no ordinary one.
		const callee =
			statement && this.types[plan.value] === NodeType.CallExpression
				? A.field(0, Field.callee, value)
				: 0;
		tree.adopt(call, value);
		for (let i = 0; i < names.length; i += 2) {
			const name = names[i] === value ? call : names[i];
			const definition = /** @type {MinifierVariable} */ (
				definitions[names[i]]
			);
			setTreeDefinition(definitions, name, definition);
			this.referenceNodes.push(name);
			this.referenceScopes.push(scope);
			// A copied argument reads as a plain name.
			const flags = nameFlags.get(names[i + 1]) || 0;
			this.referenceFlags.push(
				name === callee ? flags & ~REFERENCE_ORDINARY_CALLEE : flags
			);
			this._referenceVariable(scope, definition);
		}
	}

	/**
	 * @param {number} fn a function read once, in a loop it is not in
	 * @param {number} flags the read's flags
	 * @param {() => number[]} sortedReferences the references by where they start
	 * @returns {boolean} whether it is short and only called there, so nothing tells it is made on each turn
	 */
	_calledEachTurn(fn, flags, sortedReferences) {
		let size = 0;
		return (
			(flags & REFERENCE_CALLEE) !== 0 &&
			!A.findNode(fn, (node) => {
				const value =
					this.types[node] === NodeType.Literal ? A.value(node) : undefined;
				// Past the reach of deflate, a long message matches none like it.
				size +=
					typeof value === "string" && value.length > MAX_MOVED_STRING
						? MAX_LOOP_MOVE
						: 1;
				return size > MAX_LOOP_MOVE ? true : undefined;
			}) &&
			!this._readsOwnArguments(fn, sortedReferences())
		);
	}

	/**
	 * Moves each function a declarator names and one read reads to that read,
	 * the printer's single use: the read is in the same function, after it in the
	 * statements listing it and in no loop it is not in, making one function.
	 * @returns {number[]} each declarator and its read, in pairs
	 */
	_moveFunctions() {
		const { referenceNodes, referenceScopes, referenceFlags, definitions } =
			this;
		/** @type {Map<MinifierVariable, number> | undefined} the one external call reading each self-reading declaration */
		let selfCallees;
		/**
		 * @param {MinifierVariable} definition a declaration's binding
		 * @param {number} declarator the declaration
		 * @returns {number} its sole external ordinary callee read, or 0
		 */
		const selfCalleeOf = (definition, declarator) => {
			const home = /** @type {MinifierScope} */ (definition.scope);
			if (
				!this.movesSelfFunctions ||
				definition.referenceCount < 2 ||
				this.types[declarator] !== NodeType.FunctionDeclaration ||
				definition.kind !== DECLARES_DEFUN ||
				definition.written ||
				home !== home.variableScope
			) {
				return 0;
			}
			const references = this._referencesOf(definition);
			if (
				references === undefined ||
				references.length !== definition.referenceCount
			) {
				return 0;
			}
			const start = A.start(declarator);
			const end = A.end(declarator);
			let self = false;
			let external = 0;
			for (const index of references) {
				const read = referenceNodes[index];
				const flags = referenceFlags[index];
				if (
					A.name(read) !== definition.name ||
					(flags &
						(REFERENCE_WRITTEN | REFERENCE_EXPORTED | REFERENCE_CATCH)) !==
						0
				) {
					return 0;
				}
				if (A.start(read) >= start && A.end(read) <= end) {
					// Its named expression keeps the same readonly self value,
					// whether this body calls it or hands it to another function.
					self = true;
				} else {
					if (
						external !== 0 ||
						(flags & REFERENCE_ORDINARY_CALLEE) === 0 ||
						referenceScopes[index].variableScope !== home
					) {
						return 0;
					}
					external = read;
				}
			}
			return self ? external : 0;
		};
		/** @type {Map<MinifierVariable, number>} */
		const candidates = new Map();
		const bindings = /** @type {number[]} */ (this.functionBindings);
		const blockBindings = /** @type {Set<number>} */ (
			this.blockFunctionBindings
		);
		/** @type {Set<TreeDefinition>} */
		const declaredInBlock = new Set();
		/** @type {Set<TreeDefinition>} */
		const declaredAgain = new Set();
		if (blockBindings.size !== 0) {
			// Annex B binds a name declared again in another block to each.
			/** @type {Set<TreeDefinition>} */
			const declared = new Set();
			for (let i = 0; i < bindings.length; i += 3) {
				const definition = definitions[A.field(0, Field.id, bindings[i])];
				if (declared.has(definition)) declaredAgain.add(definition);
				declared.add(definition);
				if (blockBindings.has(bindings[i])) declaredInBlock.add(definition);
			}
		}
		/** @type {Map<number, number>} */
		const lists = new Map();
		for (let i = 0; i < bindings.length; i += 3) {
			const declarator = bindings[i];
			const definition = definitions[A.field(0, Field.id, declarator)];
			if (declaredInBlock.has(definition) && declaredAgain.has(definition)) {
				continue;
			}
			// A declared function reads as made where its list starts.
			if (
				this.types[declarator] === NodeType.FunctionDeclaration &&
				!blockBindings.has(declarator)
			) {
				// No `Infinity`: a list of doubles boxes each node read from it.
				bindings[i + 2] = 0x7fffffff;
			}
			let selfCallee = 0;
			if (
				isMinifierVariable(definition) &&
				(definition.referenceCount === 1 ||
					(definition.referenceCount === 2 &&
						this._deadReadOf(definition, declarator) !== 0) ||
					(selfCallee = selfCalleeOf(definition, declarator)) !== 0) &&
				!definition.written &&
				(!definition.global ||
					(typeof this.movesToplevel === "function"
						? this.movesToplevel(definition)
						: this.movesToplevel)) &&
				definition.export === 0 &&
				definition.declarations === 1 << definition.kind &&
				!(/** @type {MinifierScope} */ (definition.scope).isPinned()) &&
				(this.freedNames === null ||
					!this.freedNames.has(definition) ||
					A.end(declarator) - A.start(declarator) <= MAX_FREED_MOVE)
			) {
				lists.set(declarator, i);
				candidates.set(definition, declarator);
				if (selfCallee !== 0) {
					if (selfCallees === undefined) selfCallees = new Map();
					selfCallees.set(definition, selfCallee);
				}
			}
		}
		/** @type {number[]} */
		const moved = [];
		if (candidates.size === 0) return moved;
		// Each candidate's one read, for a pair of functions reading each other.
		/** @type {Map<MinifierVariable, number>} */
		const reads = new Map();
		// Only candidate references can move. Keep their original order for
		// the checks that need the complete map of reads.
		/** @type {number[]} */
		const candidateReferences = [];
		for (let i = 0; i < referenceNodes.length; i++) {
			const node = referenceNodes[i];
			const definition = /** @type {MinifierVariable} */ (definitions[node]);
			const declarator = candidates.get(definition);
			if (declarator === undefined) continue;
			candidateReferences.push(i);
			if (
				selfCallees !== undefined && selfCallees.has(definition)
					? node === selfCallees.get(definition)
					: definition.referenceCount === 1 ||
						node !== this._deadReadOf(definition, declarator)
			) {
				reads.set(definition, node);
			}
		}
		// Per move: the function, the scope reading it and its definition.
		/** @type {number[]} */
		const movedInits = [];
		/** @type {MinifierScope[]} */
		const movedScopes = [];
		/** @type {MinifierVariable[]} */
		const movedDefinitions = [];
		/** @type {number[]} the original counts, including retained self reads */
		const movedCounts = [];
		/** @type {Set<number> | undefined} proposed moves requiring their original frames */
		let retainedFrames;
		// Each move's dead read, 0 for none: dead only once the move holds.
		/** @type {number[]} */
		const movedDeads = [];
		// Each move's read, which prints the function rather than its name.
		/** @type {Map<number, number>} */
		const movedReads = new Map();
		const loops = /** @type {number[]} */ (this.loopRanges);
		/** @type {number[] | undefined} */
		let byStart;
		/**
		 * @returns {number[]} the references by where they start, sorted on first use
		 */
		const sortedReferences = () =>
			byStart || (byStart = referencesByStart(referenceNodes));
		// By candidate, the candidate innermost holding its one read.
		/** @type {Map<MinifierVariable, MinifierVariable | null>} */
		const holders = new Map();
		const { _starts: starts, _ends: ends } = A._tree;
		// Each candidate's function, where it starts and ends, made on first use.
		/** @type {MinifierVariable[]} */
		const others = [];
		/** @type {number[]} */
		const otherStarts = [];
		/** @type {number[]} */
		const otherEnds = [];
		/** @type {((start: number, end: number) => number[]) | undefined} */
		let othersHolding;
		/**
		 * @param {MinifierVariable} definition a candidate
		 * @returns {MinifierVariable | null} the candidate whose function innermost holds its one read
		 */
		const holderOf = (definition) => {
			const known = holders.get(definition);
			if (known !== undefined) return known;
			const read = reads.get(definition);
			/** @type {MinifierVariable | null} */
			let holder = null;
			if (read !== undefined) {
				if (others.length === 0) {
					for (const [other, otherDeclarator] of candidates) {
						const otherInit =
							this.types[otherDeclarator] === NodeType.FunctionDeclaration
								? otherDeclarator
								: this._child(Field.init, otherDeclarator);
						others.push(other);
						otherStarts.push(starts[otherInit]);
						otherEnds.push(ends[otherInit]);
					}
					othersHolding = rangesHolding(otherStarts, otherEnds);
				}
				for (const j of /** @type {(start: number, end: number) => number[]} */ (
					othersHolding
				)(starts[read], ends[read])) {
					if (others[j] !== definition) {
						holder = others[j];
						break;
					}
				}
			}
			holders.set(definition, holder);
			return holder;
		};
		// By candidate, how many candidates hold its read one in the next, itself
		// counted: 0 while it is being counted, -1 where its read is in itself.
		/** @type {Map<MinifierVariable, number>} */
		const depths = new Map();
		/**
		 * @param {MinifierVariable} definition a candidate
		 * @returns {number} how deep moving each candidate holding its read puts it, or -1 where it would hold itself
		 */
		const depthOf = (definition) => {
			const known = depths.get(definition);
			if (known !== undefined) return known;
			/** @type {MinifierVariable[]} */
			const chain = [];
			/** @type {MinifierVariable | null} */
			let at = definition;
			while (at !== null && !depths.has(at)) {
				depths.set(at, 0);
				chain.push(at);
				at = holderOf(at);
			}
			let depth = at === null ? 0 : /** @type {number} */ (depths.get(at));
			if (at !== null && depth === 0) {
				// The chain came back to one it counts: those from there on hold
				// each other.
				let last;
				do {
					last = /** @type {MinifierVariable} */ (chain.pop());
					depths.set(last, -1);
				} while (last !== at);
			}
			if (depth === -1) depth = 0;
			while (chain.length !== 0) {
				depths.set(/** @type {MinifierVariable} */ (chain.pop()), ++depth);
			}
			return /** @type {number} */ (depths.get(definition));
		};
		for (let at = 0; at < candidateReferences.length; at++) {
			const i = candidateReferences[at];
			const node = referenceNodes[i];
			const definition = /** @type {MinifierVariable} */ (definitions[node]);
			const declarator = /** @type {number} */ (candidates.get(definition));
			const selfCallee =
				selfCallees === undefined ? undefined : selfCallees.get(definition);
			const dead =
				selfCallee !== undefined || definition.referenceCount === 1
					? 0
					: this._deadReadOf(definition, declarator);
			if (
				(selfCallee !== undefined && node !== selfCallee) ||
				node === dead ||
				referenceFlags[i] & (REFERENCE_EXPORTED | REFERENCE_CATCH)
			) {
				continue;
			}
			const scope = referenceScopes[i];
			const init =
				this.types[declarator] === NodeType.FunctionDeclaration
					? declarator
					: this._child(Field.init, declarator);
			// Its own name reads the function made where it is evaluated.
			const named = selfCallee !== undefined || this._readsOwnName(init);
			let retainsFrame = false;
			if (
				// Its code would take the strictness of where it is read.
				(scope.strict !==
					/** @type {MinifierScope} */ (definition.scope).strict &&
					!this._runsAlikeStrict(init, true)) ||
				(scope.variableScope !==
					/** @type {MinifierScope} */ (definition.scope).variableScope &&
					(named ||
					// Called, a function of its own `this` shows no other place.
					(referenceFlags[i] & REFERENCE_CALLEE) === 0
						? this._takesOtherThis(init, scope, definition) ||
							!this._readOnceIn(
								scope,
								definition,
								sortedReferences,
								A.end(declarator)
							)
						: this._takesOtherThis(init, scope, definition) ||
							(definition.kind === DECLARES_VAR
								? // A later turn of a loop holding it sets it again.
									entersLoop(
										loops,
										0,
										A.start(declarator),
										A.end(declarator)
									) || !this._madeAfter(scope, definition, declarator, init)
								: // A hoisted function may call it in its dead zone.
									this.types[declarator] !== NodeType.FunctionDeclaration &&
									!this._calledAfter(scope, definition, A.end(declarator)) &&
									!this._setBeforeCalls(definition, declarator)))) ||
				(this.types[declarator] === NodeType.FunctionDeclaration
					? // Hoisted, it is made before any read but its own.
						A.start(node) >= A.start(init) && A.end(node) <= A.end(init)
					: A.start(node) < A.end(init)) ||
				// Only a read the statements listing it reach runs after it.
				A.end(node) >
					bindings[/** @type {number} */ (lists.get(declarator)) + 2] ||
				(blockBindings.has(declarator) &&
					A.start(node) <
						bindings[/** @type {number} */ (lists.get(declarator)) + 1]) ||
				// A call of one returning a value prints as that value there.
				(entersLoop(
					loops,
					Math.min(
						A.start(declarator),
						bindings[/** @type {number} */ (lists.get(declarator)) + 1]
					),
					A.start(node),
					A.end(node)
				) &&
					(named ||
						(!this._calledEachTurn(init, referenceFlags[i], sortedReferences) &&
							!this._returnsClosureOnly(init, definition, referenceFlags[i]) &&
							((referenceFlags[i] & REFERENCE_CALLED_BARE) === 0 ||
								(!this._returnsOnly(init) &&
									// Or what runs before it too, printed as one sequence.
									!this._returnsAfterRuns(init, reads, sortedReferences()))) &&
							(!this.dropsStatements ||
								(referenceFlags[i] & REFERENCE_CALLED_ALONE) === 0 ||
								!this._runsOnly(init, reads, sortedReferences()) ||
								!this._movesIntoLoop(node, init)) &&
							!(retainsFrame = this._retainsLoopFrame(
								init,
								definition,
								referenceFlags[i],
								scope
							)))))
			) {
				continue;
			}
			// Moved into a function its own body reads, through any chain of
			// functions read once in each other, a dead cycle would read itself.
			const depth = depthOf(definition);
			if (depth === -1 || depth % MAX_MOVED_DEPTH === 0) continue;
			// What it reads from outside is read from the read's place now.
			if (byStart === undefined) {
				byStart = referencesByStart(referenceNodes);
			}
			const start = A.start(init);
			const end = A.end(init);
			// Sloppy `arguments.callee` would show a new function each call there.
			if (
				scope.variableScope !==
					/** @type {MinifierScope} */ (definition.scope).variableScope &&
				this._readsOwnArguments(init, byStart)
			) {
				if (
					this.types[init] !== NodeType.FunctionDeclaration ||
					definition.referenceCount !== 1 ||
					(referenceFlags[i] &
						(REFERENCE_ORDINARY_CALLEE | REFERENCE_ORDINARY_STATEMENT)) ===
						0 ||
					!(/** @type {MinifierScope} */ (definition.scope).strict) ||
					!scope.strict
				) {
					continue;
				}
				retainsFrame = true;
			}
			// The declarator names an anonymous function `.name` reads; only a
			// call or tag shows nothing of it, but through `arguments.callee`.
			if (
				this.keepsFunctionNames &&
				this.types[init] !== NodeType.FunctionDeclaration &&
				(this.types[init] === NodeType.ArrowFunctionExpression ||
					A.field(0, Field.id, init) === 0) &&
				((referenceFlags[i] & (REFERENCE_CALLEE | REFERENCE_TAG)) === 0 ||
					this._readsOwnArguments(init, byStart))
			) {
				continue;
			}
			const first = firstFrom(byStart, referenceNodes, start);
			let shadowed =
				this.namesPrivate &&
				shadowsPrivateName(
					scope,
					/** @type {MinifierScope} */ (definition.scope)
				);
			for (
				let j = first;
				j < byStart.length && A.start(referenceNodes[byStart[j]]) < end;
				j++
			) {
				if (movedReads.has(referenceNodes[byStart[j]])) continue;
				const read = definitions[referenceNodes[byStart[j]]];
				if (
					isMinifierVariable(read) &&
					declaredOutside(read, start, end) &&
					shadowedFrom(scope, read, this.renamesLocals)
				) {
					shadowed = true;
					break;
				}
			}
			if (shadowed) continue;
			for (
				let j = first;
				j < byStart.length && A.start(referenceNodes[byStart[j]]) < end;
				j++
			) {
				const read = definitions[referenceNodes[byStart[j]]];
				if (isMinifierVariable(read) && declaredOutside(read, start, end)) {
					encloseVariable(scope, read);
				}
			}
			movedCounts.push(definition.referenceCount);
			// Zero still prevents _calledOnce from mistaking recursion for one call.
			definition.referenceCount = 0;
			movedReads.set(node, moved.length);
			moved.push(declarator, node);
			movedDeads.push(dead);
			movedInits.push(init);
			movedScopes.push(scope);
			movedDefinitions.push(definition);
			if (retainsFrame) {
				if (retainedFrames === undefined) retainedFrames = new Set();
				retainedFrames.add(init);
			}
		}
		// A function moved into one that moves too prints where that one does:
		// a name declared there shadowing what it reads keeps it in place.
		if (moved.length === 0) return moved;
		const kept = new Uint8Array(moved.length >> 1);
		let hasKept = false;
		/**
		 * @param {(start: number, end: number) => number[]} holding the moves' functions holding a range
		 * @param {number} at a read
		 * @param {number} k the move reading it
		 * @param {Uint8Array | undefined} skipped by move, 1 for one kept in place
		 * @returns {number} the first other move whose function holds the read, or -1
		 */
		const firstHolder = (holding, at, k, skipped) => {
			let holder = -1;
			for (const index of holding(A.start(at), A.end(at))) {
				const m = index << 1;
				if (
					m !== k &&
					(skipped === undefined || skipped[index] === 0) &&
					(holder === -1 || m < holder)
				) {
					holder = m;
				}
			}
			return holder;
		};
		const movedHolding = rangesHolding(
			movedInits.map((init) => A.start(init)),
			movedInits.map((init) => A.end(init))
		);
		for (let changed = true; changed;) {
			changed = false;
			for (let k = 0; k < moved.length; k += 2) {
				if (kept[k >> 1] === 1) continue;
				const init = movedInits[k >> 1];
				const definition = movedDefinitions[k >> 1];
				if (
					hasKept &&
					this._readsKeptShadowed(
						init,
						movedScopes[k >> 1],
						/** @type {number[]} */ (byStart),
						movedReads,
						kept
					)
				) {
					kept[k >> 1] = 1;
					definition.referenceCount = movedCounts[k >> 1];
					changed = true;
					continue;
				}
				for (let at = moved[k + 1], steps = moved.length; steps-- > 0;) {
					const holder = firstHolder(movedHolding, at, k, kept);
					if (holder === -1) break;
					if (
						// Retained declarations must keep their strict call frames.
						(retainedFrames !== undefined &&
							retainedFrames.has(init) &&
							this.types[init] === NodeType.FunctionDeclaration &&
							/** @type {MinifierScope} */ (definition.scope).strict &&
							!movedScopes[holder >> 1].strict) ||
						// Its code takes the strictness of where that one moves.
						(movedScopes[holder >> 1].strict !==
							/** @type {MinifierScope} */ (definition.scope).strict &&
							!this._runsAlikeStrict(init, true)) ||
						// Its `this` and kin come from where that one moves, unless that
						// one holds its declarator too and so carries both.
						((A.start(movedInits[holder >> 1]) > A.start(moved[k]) ||
							A.end(moved[k]) > A.end(movedInits[holder >> 1])) &&
							this._takesOtherThis(
								init,
								movedScopes[holder >> 1],
								definition
							)) ||
						this._readsShadowed(
							init,
							movedScopes[holder >> 1],
							/** @type {number[]} */ (byStart)
						)
					) {
						hasKept = true;
						kept[k >> 1] = 1;
						definition.referenceCount = movedCounts[k >> 1];
						changed = true;
						break;
					}
					at = moved[holder + 1];
				}
			}
		}
		let count = 0;
		for (let k = 0; k < moved.length; k += 2) {
			if (kept[k >> 1] === 1) continue;
			if (
				this.capturedReferences !== null &&
				movedScopes[k >> 1] !== movedDefinitions[k >> 1].scope
			) {
				this.capturesConservative = true;
				this.capturedReferences = null;
			}
			const init = movedInits[k >> 1];
			if (
				(selfCallees !== undefined &&
					selfCallees.has(movedDefinitions[k >> 1])) ||
				(retainedFrames !== undefined &&
					retainedFrames.has(init) &&
					// A strict return without local cells can use the ordinary call proof.
					(this.types[init] !== NodeType.FunctionDeclaration ||
						!this._returnsOnly(init, true, true) ||
						this._holdsScope(this._child(Field.body, init))))
			) {
				if (this.selfMovedFunctions === null) this.selfMovedFunctions = [];
				this.selfMovedFunctions.push(init);
			}
			if (movedDeads[k >> 1] !== 0) {
				/** @type {number[]} */ (this.deadFunctionReads).push(
					movedDeads[k >> 1]
				);
			}
			moved[count] = moved[k];
			moved[count + 1] = moved[k + 1];
			movedInits[count >> 1] = movedInits[k >> 1];
			movedScopes[count >> 1] = movedScopes[k >> 1];
			movedDefinitions[count >> 1] = movedDefinitions[k >> 1];
			count += 2;
		}
		moved.length = count;
		const keptHolding = !hasKept
			? movedHolding
			: rangesHolding(
					movedInits.slice(0, count >> 1).map((init) => A.start(init)),
					movedInits.slice(0, count >> 1).map((init) => A.end(init))
				);
		// What it reads from outside is read from there as well.
		for (let k = 0; k < moved.length; k += 2) {
			const init = movedInits[k >> 1];
			const start = A.start(init);
			const end = A.end(init);
			// Bounded, as two functions may each read the other once.
			for (let at = moved[k + 1], steps = moved.length; steps-- > 0;) {
				const holder = firstHolder(keptHolding, at, k, undefined);
				if (holder === -1) break;
				for (
					let j = firstFrom(
						/** @type {number[]} */ (byStart),
						referenceNodes,
						start
					);
					j < /** @type {number[]} */ (byStart).length &&
					A.start(referenceNodes[/** @type {number[]} */ (byStart)[j]]) < end;
					j++
				) {
					const read =
						definitions[referenceNodes[/** @type {number[]} */ (byStart)[j]]];
					if (isMinifierVariable(read) && declaredOutside(read, start, end)) {
						encloseVariable(movedScopes[holder >> 1], read);
					}
				}
				at = moved[holder + 1];
			}
		}
		return moved;
	}

	/**
	 * @param {number} init a function moving to its one read
	 * @param {MinifierScope} scope the scope it would be read from
	 * @param {number[]} byStart the references, ordered by where they start
	 * @returns {boolean} whether a name declared from that scope out shadows one it reads from outside
	 */
	_readsShadowed(init, scope, byStart) {
		const { referenceNodes, definitions } = this;
		const start = A.start(init);
		const end = A.end(init);
		for (
			let j = firstFrom(byStart, referenceNodes, start);
			j < byStart.length && A.start(referenceNodes[byStart[j]]) < end;
			j++
		) {
			const read = definitions[referenceNodes[byStart[j]]];
			if (
				isMinifierVariable(read) &&
				declaredOutside(read, start, end) &&
				shadowedFrom(scope, read)
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * @param {number} init a function moved
	 * @param {MinifierScope} scope the scope of its read
	 * @param {number[]} byStart the indexes of the names read, ordered by start
	 * @param {Map<number, number>} movedReads each move's read and that move's index
	 * @param {Uint8Array} kept by move, 1 for one kept in place
	 * @returns {boolean} whether it holds the read of a function kept in place, whose name is shadowed there
	 */
	_readsKeptShadowed(init, scope, byStart, movedReads, kept) {
		const { referenceNodes, definitions } = this;
		const start = A.start(init);
		const end = A.end(init);
		for (
			let j = firstFrom(byStart, referenceNodes, start);
			j < byStart.length && A.start(referenceNodes[byStart[j]]) < end;
			j++
		) {
			const index = movedReads.get(referenceNodes[byStart[j]]);
			if (index === undefined || kept[index >> 1] === 0) continue;
			const read = definitions[referenceNodes[byStart[j]]];
			if (
				isMinifierVariable(read) &&
				declaredOutside(read, start, end) &&
				shadowedFrom(scope, read)
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * @param {number[]} identifiers names
	 * @returns {NamedIdentifier[]} each as the mangler reads it: its name and its definition
	 */
	_asNames(identifiers) {
		return identifiers.map((identifier) => ({
			name: A.name(identifier),
			definition: this.definitions[identifier]
		}));
	}
}

/**
 * Fills the tables the tree's walk reads by node type, on first use.
 * @returns {void}
 */
const fillVisitors = () => {
	const { prototype } = MinifierTreeScopeAnalyzer;
	/** @type {[number[], TreeVisitor][]} */
	const byTypes = [
		[[NodeType.Identifier], prototype._visitName],
		[[NodeType.MemberExpression], prototype._visitMember],
		[[NodeType.ThisExpression], prototype._visitThis],
		[[NodeType.ExpressionStatement], prototype._visitExpressionStatement],
		[[NodeType.LogicalExpression], prototype._visitLogical],
		[[NodeType.AssignmentExpression], prototype._visitAssignment],
		[[NodeType.BlockStatement], prototype._visitBlock],
		[[NodeType.VariableDeclaration], prototype._visitDeclaration],
		[
			[
				NodeType.FunctionDeclaration,
				NodeType.FunctionExpression,
				NodeType.ArrowFunctionExpression
			],
			prototype._visitFunctionValue
		],
		[
			[NodeType.ClassDeclaration, NodeType.ClassExpression],
			prototype._visitClass
		],
		[
			[
				NodeType.ForStatement,
				NodeType.ForInStatement,
				NodeType.ForOfStatement,
				NodeType.WhileStatement,
				NodeType.DoWhileStatement
			],
			prototype._visitLoopScope
		],
		[[NodeType.SwitchStatement], prototype._visitSwitch],
		[[NodeType.CatchClause], prototype._visitCatch],
		[[NodeType.StaticBlock], prototype._visitStaticBlock],
		[[NodeType.LabeledStatement], prototype._visitLabeled],
		[
			[NodeType.BreakStatement, NodeType.ContinueStatement],
			prototype._visitJump
		],
		[[NodeType.WithStatement], prototype._visitWith],
		[
			[
				NodeType.Property,
				NodeType.PropertyDefinition,
				NodeType.MethodDefinition
			],
			prototype._visitProperty
		],
		[
			[
				NodeType.ObjectPattern,
				NodeType.ArrayPattern,
				NodeType.AssignmentPattern,
				NodeType.RestElement
			],
			prototype._visitAssigned
		],
		[
			[NodeType.IfStatement, NodeType.ConditionalExpression],
			prototype._visitChoice
		],
		[[NodeType.PrivateIdentifier], prototype._visitPrivateName],
		[[NodeType.ImportDeclaration], prototype._visitImport],
		[[NodeType.ExportNamedDeclaration], prototype._visitExportNamed],
		[[NodeType.ExportDefaultDeclaration], prototype._visitExportDefault],
		[[NodeType.ExportAllDeclaration], prototype._visitExportAll]
	];
	/** @type {[number[], number[]][]} by types, the fields visited, a call's arguments first as the printer's walk reaches them */
	const byFields = [
		[
			[NodeType.CallExpression, NodeType.NewExpression],
			[Field.arguments, Field.callee]
		],
		[[NodeType.BinaryExpression], [Field.left, Field.right]],
		[
			[
				NodeType.ReturnStatement,
				NodeType.UnaryExpression,
				NodeType.UpdateExpression,
				NodeType.ThrowStatement,
				NodeType.AwaitExpression,
				NodeType.SpreadElement,
				NodeType.YieldExpression
			],
			[Field.argument]
		],
		[
			[NodeType.TemplateLiteral, NodeType.SequenceExpression],
			[Field.expressions]
		],
		[[NodeType.ImportExpression], [Field.source, Field.options]],
		[[NodeType.SwitchCase], [Field.test, Field.consequent]],
		[[NodeType.ArrayExpression], [Field.elements]],
		[[NodeType.ObjectExpression], [Field.properties]],
		[[NodeType.TaggedTemplateExpression], [Field.tag, Field.quasi]],
		[[NodeType.ChainExpression], [Field.expression]],
		[[NodeType.TryStatement], [Field.block, Field.handler, Field.finalizer]]
	];
	visitors = Array.from({ length: 256 }, () => undefined);
	visitedFields = Array.from({ length: 256 }, () => NO_FIELDS);
	for (const [types, visitor] of byTypes) {
		for (const type of types) visitors[type] = visitor;
	}
	for (const [types, fields] of byFields) {
		for (const type of types) {
			visitors[type] = prototype._visitFields;
			visitedFields[type] = fields;
		}
	}
	for (const type of [
		NodeType.Literal,
		NodeType.Super,
		NodeType.EmptyStatement,
		NodeType.DebuggerStatement,
		NodeType.MetaProperty
	]) {
		visitors[type] = null;
	}
};

/**
 * Analyses the tree `A` reads as `analyzeMinifierScope` does the printer's tree of
 * the same source.
 * @param {number} program its program
 * @param {Uint8Array} types each node's type, as the printer's tree types it
 * @param {MinifierScopeOptions} options the mangle options
 * @param {(node: number, message: string) => never} raise throws the parse error a misplaced import or export is
 * @returns {MinifierTreeScopeAnalysis} the scopes, and each name's definition
 */
const analyzeMinifierTree = (program, types, options, raise) => {
	if (listsStatements === undefined) {
		listsStatements = new Uint8Array(256);
		for (const type of [
			NodeType.Program,
			NodeType.BlockStatement,
			NodeType.StaticBlock,
			NodeType.SwitchCase,
			// A function's body is read without a node of its own.
			NodeType.FunctionDeclaration,
			NodeType.FunctionExpression,
			NodeType.ArrowFunctionExpression
		]) {
			listsStatements[type] = 1;
		}
	}
	if (visitors === undefined) fillVisitors();
	const analyzer = new MinifierTreeScopeAnalyzer(
		program,
		types,
		options,
		raise
	);
	analyzer.stack.push(program);
	analyzer._visitList(Field.body, program);
	analyzer.stack.pop();
	// The walk reads a call's arguments before its callee.
	if (analyzer.thisStarts !== null) analyzer.thisStarts.sort((a, b) => a - b);
	if (analyzer.bodyFunctions.length !== 0) {
		analyzer._splitBodyFunctions(
			/** @type {MinifierScope} */ (analyzer.bodyFunctions[0]),
			-1
		);
	}
	analyzer._resolve();
	const dropsUnread =
		options.dropsUnread &&
		options.takesOut &&
		analyzer.declarators !== null &&
		analyzer.functionBindings !== null &&
		analyzer.catchNames.length === 0;
	if (dropsUnread) analyzer._dropUnread();
	if (
		analyzer.objectBindings !== null &&
		analyzer.objectBindings.length !== 0 &&
		analyzer.catchNames.length === 0
	) {
		analyzer._splitObjects();
		if (dropsUnread) analyzer._dropUnread();
	}
	if (
		options.inlinesHelpers &&
		analyzer.functionBindings !== null &&
		analyzer.catchNames.length === 0
	) {
		analyzer._inlineHelpers();
	}
	const { functionDeclarators, classDeclarators } = analyzer;
	const aliases =
		analyzer.aliasDeclarators === null ? null : analyzer._substituteAliases();
	// A catch parameter moved to its function shares its name with the
	// function's own, so a function moved into the catch would read it.
	const movedFunctions =
		analyzer.functionBindings === null ||
		analyzer.catchNames.length !== 0 ||
		options.movesFunctions === false
			? null
			: analyzer._moveFunctions();
	return {
		aliases,
		movedFunctions,
		selfMovedFunctions: analyzer.selfMovedFunctions,
		deadFunctionReads:
			movedFunctions === null ? null : analyzer.deadFunctionReads,
		toplevel: analyzer.toplevel,
		labels: analyzer.labels,
		globals: analyzer.globals,
		blockDefunScopes: analyzer.blockDefunScopes,
		functionDeclarators:
			functionDeclarators === null
				? null
				: analyzer._asNames(functionDeclarators),
		classDeclarators:
			classDeclarators === null ? null : analyzer._asNames(classDeclarators),
		catchParameters: analyzer._asNames(analyzer.catchParameters),
		namesPrivate: analyzer.namesPrivate,
		spelledNames: analyzer._spelledNames(),
		classHeritageNames: analyzer.classHeritageNames,
		captures: analyzer.captures,
		goneReads: analyzer.goneReads,
		capturedReferences:
			analyzer.capturesConservative ||
			analyzer.classHeritageNames !== null ||
			(aliases !== null && aliases.length !== 0) ||
			(analyzer.selfMovedFunctions !== null &&
				analyzer.selfMovedFunctions.length !== 0)
				? null
				: analyzer.capturedReferences,
		definitions: analyzer.definitions,
		types: analyzer.types
	};
};

/**
 * @param {Int32Array} column a column by node
 * @param {number} length how many nodes it holds now
 * @returns {Int32Array} a copy that long
 */
const grownInts = (column, length) => {
	const grown = new Int32Array(length);
	grown.set(column);
	return grown;
};

/**
 * Reads the scopes of a tree parsed for `minify` into `parsed.names`, by which
 * the compressor tells its names apart, each printing as written until the
 * mangle plugin renames it.
 * @param {ParsedTree} parsed the parsed source, compressed where asked
 * @param {MinifierScopeOptions} options what the scopes are read by, beside what the compression plugin set
 * @returns {MinifierTreeScopeAnalysis} the scopes
 */
const readTreeScopes = (parsed, options) => {
	// Read for every source compressed or mangled.
	const read = /** @type {TreeTokens} */ (parsed.read);
	const made = parsed.tree._nodeCount;
	/** @type {number[] | null} */
	const declarators = parsed.compress === null ? null : [];
	const analysis = analyzeMinifierTree(
		parsed.program,
		read.types,
		{
			...parsed.scopeOptions,
			...options,
			declarators,
			parameterScopes: true,
			substitutesAliases: true,
			// A visitor's edit may read what these take out of the tree.
			takesOut: !parsed.visited,
			classDeclarators: true,
			withNames: true
		},
		parsed.raise
	);
	const count = parsed.tree._nodeCount;
	if (count !== made) {
		// The nodes helpers' calls copied hold no token of their own.
		read.types = analysis.types;
		if (read.starts.length <= count) {
			read.starts = grownInts(read.starts, analysis.types.length);
			read.ends = grownInts(read.ends, analysis.types.length);
			const marks = new Uint8Array(analysis.types.length);
			marks.set(read.marks);
			read.marks = marks;
		}
		read.starts.fill(0, made + 1, count + 1);
		read.ends.fill(0, made + 1, count + 1);
		read.marks.fill(0, made + 1, count + 1);
	}
	parsed.names = {
		declarators,
		definitions: analysis.definitions,
		needsGlobalNames: analysis.toplevel.variables.length !== 0,
		privateNames: null,
		aliases: analysis.aliases || null,
		toplevel: analysis.captures ? analysis.toplevel : null,
		goneReads: analysis.goneReads || null,
		movedFunctions: analysis.movedFunctions || null,
		selfMovedFunctions: analysis.selfMovedFunctions || null,
		deadFunctionReads: analysis.deadFunctionReads || null,
		nameDefinitions: null,
		countConstLets: null,
		renames: false,
		renamesTop: false,
		properties: null,
		propertyStrings: null,
		reserved: null,
		sourceNames: new Map()
	};
	return analysis;
};

/**
 * Writes the name each definition ends with, and each private name's, on the
 * nodes naming it, once mangling chose them and an alias reads what it is set to.
 * @param {ParsedTree["tree"]} tree the tree
 * @param {TreeNames} names its names, which keep how the source spells an identifier its definition does not
 * @returns {void}
 */
const writeNames = (tree, { definitions, privateNames, sourceNames }) => {
	for (let node = 1; node <= tree.size; node++) {
		const type = tree.type(node);
		const definition = type === NodeType.Identifier ? definitions[node] : null;
		if (
			!definition &&
			(type !== NodeType.PrivateIdentifier || privateNames === null)
		) {
			continue;
		}
		const written = tree.name(node);
		const final = definition
			? definition.mangledName || definition.name
			: /** @type {Map<string, string>} */ (privateNames).get(written);
		if (final === undefined) continue;
		if (!definition || written !== definition.name) {
			sourceNames.set(node, written);
		}
		if (written !== final) tree.set(node, "name", final);
	}
};

module.exports.DECLARES_CATCH = DECLARES_CATCH;
module.exports.DECLARES_CLASS = DECLARES_CLASS;
module.exports.DECLARES_CONST = DECLARES_CONST;
module.exports.DECLARES_DEFUN = DECLARES_DEFUN;
module.exports.DECLARES_DEF_CLASS = DECLARES_DEF_CLASS;
module.exports.DECLARES_FUNARG = DECLARES_FUNARG;
module.exports.DECLARES_GLOBAL = DECLARES_GLOBAL;
module.exports.DECLARES_IMPORT = DECLARES_IMPORT;
module.exports.DECLARES_LAMBDA = DECLARES_LAMBDA;
module.exports.DECLARES_LET = DECLARES_LET;
module.exports.DECLARES_USING = DECLARES_USING;
module.exports.DECLARES_VAR = DECLARES_VAR;
module.exports.EXPORT_KEEP_NAME = EXPORT_KEEP_NAME;
module.exports.EXPORT_WANT_MANGLE = EXPORT_WANT_MANGLE;
module.exports.MinifierLabel = MinifierLabel;
module.exports.MinifierScope = MinifierScope;
module.exports.MinifierVariable = MinifierVariable;
module.exports.Reference = Reference;
module.exports.Scope = Scope;
module.exports.ScopeIdentifier = ScopeIdentifier;
module.exports.Variable = Variable;
module.exports.analyzeMinifierTree = analyzeMinifierTree;
module.exports.analyzeScope = analyzeScope;
module.exports.analyzeScopeLog = analyzeScopeLog;
module.exports.encloseUnique = encloseUnique;
module.exports.isMinifierVariable = isMinifierVariable;
module.exports.logScopes = logScopes;
module.exports.privateNamesDeclaredIn = privateNamesDeclaredIn;
module.exports.readTreeScopes = readTreeScopes;
module.exports.writeNames = writeNames;
