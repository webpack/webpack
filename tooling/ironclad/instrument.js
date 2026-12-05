/*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait

	Wraps every allocation that is provably an object in a call that
	registers it with a FinalizationRegistry, so a run says which allocation
	sites produce objects the collector never reclaims.

	  node tooling/ironclad/instrument.js --run <entry> [--details]
	  node tooling/ironclad/instrument.js --emit <file>

	Instrumented code allocates differently from the real program — wrapping an
	object makes it escape, so V8 can no longer elide it. Read the survival
	counts, never the timings.
*/

"use strict";

const fs = require("fs");
const path = require("path");
const eslintScope = require("eslint-scope");
const {
	NodeType,
	SourceProcessor,
	buildLineStarts,
	positionAt
} = require("../../lib/javascript/syntax");
const {
	LIFETIME_REGEXP,
	MARKER_REGEXP,
	NAMED_MARKER_REGEXP,
	OBJECT_SITE_TYPES,
	STATIC_LIFETIME,
	marker
} = require("./markers");
const runtime = require("./runtime");

/** @typedef {import("../../lib/javascript/syntax").CollectedComment} Comment */
/** @typedef {InstanceType<typeof import("../../lib/javascript/syntax").SourceProcessor>} JavascriptSourceProcessor */
/** @typedef {Parameters<JavascriptSourceProcessor["use"]>[0]} VisitorMap */
/** @typedef {Parameters<Extract<VisitorMap[number], Function>>[0]} JavascriptPath */
/** @typedef {{ position: number, text: string, depth: number, open: boolean }} Insertion */
/** @typedef {import("../../lib/javascript/syntax").SourceNode} SourceNode */
/** @typedef {import("estree").Function & { start: number, end: number }} FunctionNode */
/** @typedef {{ _compile(code: string, filename: string): void }} Compilable */

const RUNTIME_GLOBAL = "__ironclad";
// Holds the borrows one call takes, so they end when it returns or settles.
const CALL_FRAME = "__ironcladCall";

/**
 * A method's body cannot be wrapped: `class C { m() {} }` has no place to put a
 * call around `m() {}`.
 * @param {JavascriptPath} site path at a function expression
 * @returns {boolean} true when wrapping it would not parse
 */
const isMethodBody = (site) => {
	const parent = site.parent;
	if (!parent || site.key !== "value") return false;
	if (parent.type === "MethodDefinition") return true;
	if (parent.type !== "Property") return false;
	return parent.method || parent.kind !== "init";
};

/** @typedef {{ declared: string | null, lifetime: string | null, mutable: boolean }} Annotation */
/** @typedef {{ name: string, mutable: Set<string>, borrowed: Set<string>, mutableSelf: boolean }} FunctionContract what a function's JSDoc says about its parameters and `this` */

// Every marker in a comment, where `@move @mut` writes two.
const ALL_MARKERS_REGEXP = new RegExp(MARKER_REGEXP.source, "g");

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments so far, in source order
 * @param {number} position offset the site starts at
 * @returns {Annotation | null} marker and lifetime written immediately before it
 */
const annotationAt = (code, comments, position) => {
	// Every comment run up against the site counts: `/** 'static */ /** @mut */`.
	let text = "";
	let edge = position;
	for (let index = comments.length - 1; index >= 0; index--) {
		const comment = comments[index];
		if (comment.end > edge) continue;
		// Only whitespace and grouping parens may sit between the two.
		if (!/^[\s(]*$/.test(code.slice(comment.end, edge))) break;
		text = `${comment.value} ${text}`;
		edge = comment.start;
	}
	const markers = allMatches(ALL_MARKERS_REGEXP, text)
		// `@once done` names a parameter of the function the comment documents.
		.filter(
			(match) =>
				!/^[ \t]+[A-Za-z_$]/.test(text.slice(match.index + match[0].length))
		)
		.map((match) => marker(match[1]));
	const lifetime = LIFETIME_REGEXP.exec(text);
	if (markers.length === 0 && !lifetime) return null;
	return {
		declared: markers.find((name) => name !== "mut") || null,
		lifetime: lifetime ? lifetime[1] : null,
		mutable: markers.includes("mut")
	};
};

/**
 * `/** @move *\/ const a = {}` marks the statement, not the expression, so the
 * declaration is where the marker has to be looked for as well.
 * @param {JavascriptPath} site path at an allocation
 * @returns {number} offset of the declaration that introduces it, else its own
 */
const statementStart = (site) => {
	const declaration = site.ancestor(2);
	if (
		site.key !== "init" ||
		!declaration ||
		declaration.type !== "VariableDeclaration"
	) {
		return site.node.start;
	}
	return declaration.start;
};

// Nodes a function's JSDoc may sit in front of instead of the function itself.
const FUNCTION_HOLDERS = new Set([
	"AssignmentExpression",
	"ExportDefaultDeclaration",
	"ExportNamedDeclaration",
	"ExpressionStatement",
	"MethodDefinition",
	"Property",
	"PropertyDefinition",
	"VariableDeclaration",
	"VariableDeclarator"
]);
// Lifetimes named on `@returns`, with its `{type}` dropped so `{'a' | 'b'}` reads as types.
const RETURNS_REGEXP = /@returns?\b([^\n]*)/g;
const RETURN_LIFETIME_REGEXP = /'[A-Za-z_$][\w$]*/g;

/**
 * @param {RegExp} regexp a global regexp
 * @param {string} text text to search
 * @returns {RegExpExecArray[]} every match
 */
const allMatches = (regexp, text) => {
	/** @type {RegExpExecArray[]} */
	const matches = [];
	regexp.lastIndex = 0;
	let match = regexp.exec(text);
	while (match !== null) {
		matches.push(match);
		match = regexp.exec(text);
	}
	return matches;
};

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments so far, in source order
 * @param {JavascriptPath} site path at a function
 * @returns {Comment | null} the block comment documenting it
 */
const docOf = (code, comments, site) => {
	const positions = [site.node.start];
	for (let level = 1; level <= 4; level++) {
		const holder = site.ancestor(level);
		if (!holder || !FUNCTION_HOLDERS.has(holder.type)) break;
		positions.push(holder.start);
	}
	for (const position of positions) {
		for (let index = comments.length - 1; index >= 0; index--) {
			const comment = comments[index];
			if (comment.end > position) continue;
			if (
				comment.type === "Block" &&
				/^[\s(]*$/.test(code.slice(comment.end, position))
			) {
				return comment;
			}
			break;
		}
	}
	return null;
};

/**
 * @param {JavascriptPath} site path at a function
 * @returns {string} the name a report can call it by
 */
const functionName = (site) => {
	const node = /** @type {FunctionNode} */ (site.node);
	if ("id" in node && node.id) return node.id.name;
	const parent = site.parent;
	if (!parent) return "<anonymous>";
	if (parent.type === "VariableDeclarator" && parent.id.type === "Identifier") {
		return parent.id.name;
	}
	if (
		(parent.type === "CallExpression" || parent.type === "NewExpression") &&
		site.key === "arguments"
	) {
		const callee = site.text(/** @type {SourceNode} */ (parent.callee));
		return `${parent.type === "NewExpression" ? "new " : ""}${callee} callback`;
	}
	if (parent.type === "AssignmentExpression") {
		return site.text(/** @type {SourceNode} */ (parent.left));
	}
	if (
		(parent.type === "Property" ||
			parent.type === "MethodDefinition" ||
			parent.type === "PropertyDefinition") &&
		!parent.computed
	) {
		return site.text(/** @type {SourceNode} */ (parent.key));
	}
	return "<anonymous>";
};

/**
 * The `=>` of a concise arrow, found by scanning from its last parameter so a
 * comment before the body — a JSDoc cast, say — cannot hold a false match.
 * @param {string} code source
 * @param {FunctionNode} node an arrow function
 * @returns {number} the offset just past its `=>`
 */
const arrowEnd = (code, node) => {
	const last = node.params[node.params.length - 1];
	let index = last ? /** @type {SourceNode} */ (last).end : node.start;
	while (index < code.length) {
		if (code.startsWith("/*", index)) {
			index = code.indexOf("*/", index + 2) + 2;
		} else if (code.startsWith("//", index)) {
			index = code.indexOf("\n", index + 2);
		} else if (code.startsWith("=>", index)) {
			return index + 2;
		} else {
			index++;
		}
	}
	return index;
};

/**
 * @param {SourceNode} node an expression
 * @returns {SourceNode} the identifier a chain of member accesses starts from, else the node
 */
const baseOf = (node) => {
	let current = node;
	while (current.type === "MemberExpression") {
		current = /** @type {SourceNode} */ (current.object);
	}
	return current;
};

/**
 * @param {SourceNode} node a member or call
 * @returns {boolean} true when some link of the chain is `?.`, whose short circuit a wrapper would break
 */
const isOptionalChain = (node) => {
	let current = node;
	for (;;) {
		if (current.type === "MemberExpression") {
			if (current.optional) return true;
			current = /** @type {SourceNode} */ (current.object);
		} else if (current.type === "CallExpression") {
			if (current.optional) return true;
			current = /** @type {SourceNode} */ (current.callee);
		} else {
			return false;
		}
	}
};

/**
 * A parameter as a binding: Rust's `fn f(p: T)` may not write `p` unless it is
 * `mut p`. A `@borrow` one is left to its proxy, which sees writes at any depth.
 * @param {string} code source
 * @param {Comment[]} comments all of its comments
 * @param {number[]} lineStarts its line starts
 * @param {Map<number, FunctionContract>} contracts each function's JSDoc contract
 * @param {import("eslint").Scope.Definition} definition the parameter's definition
 * @param {string} file name to report it under
 * @returns {number | undefined} its binding id, or undefined when it may be written
 */
const defineParameter = (
	code,
	comments,
	lineStarts,
	contracts,
	definition,
	file
) => {
	const fn = /** @type {SourceNode} */ (
		/** @type {unknown} */ (definition.node)
	);
	const name = /** @type {SourceNode} */ (
		/** @type {unknown} */ (definition.name)
	);
	const parameter = definition.name.name;
	const contract = contracts.get(fn.start);
	if (
		contract &&
		(contract.mutable.has(parameter) || contract.borrowed.has(parameter))
	) {
		return undefined;
	}
	const own = annotationAt(code, comments, name.start);
	if (own && own.mutable) return undefined;
	const location = positionAt(lineStarts, name.start);
	return runtime.defineBinding({
		column: /** @type {number} */ (location.column) + 1,
		destructured: false,
		file,
		kind: "parameter",
		line: location.line,
		name: parameter,
		owner: contract ? contract.name : "<anonymous>"
	});
};

/**
 * @typedef {object} FieldMoveSource
 * @property {string} path the member path moved, as `resolve` or `output.path`
 * @property {SourceNode} base what the path is read from: an identifier or `this`
 * @property {string} destination where the value goes
 * @property {string} text the moved expression as written
 * @property {number} start where the moved expression starts
 */

/**
 * @param {SourceNode} node an expression
 * @returns {{ base: SourceNode, path: string } | null} a plain member chain's base and dotted path
 */
const memberPath = (node) => {
	/** @type {string[]} */
	const segments = [];
	let current = node;
	while (current.type === "MemberExpression") {
		const member = /** @type {import("estree").MemberExpression} */ (
			/** @type {unknown} */ (current)
		);
		if (member.computed || member.property.type !== "Identifier") return null;
		segments.unshift(member.property.name);
		current = /** @type {SourceNode} */ (member.object);
	}
	if (segments.length === 0) return null;
	if (current.type !== "Identifier" && current.type !== "ThisExpression") {
		return null;
	}
	return { base: current, path: segments.join(".") };
};

/**
 * @param {SourceNode} node a member expression
 * @returns {string} what identifies it, since a chain's members share a start
 */
const memberKey = (node) => `${node.start}:${node.end}`;

/**
 * @typedef {object} MoveRoles
 * @property {Map<number, { id: number, destination: string }>} moves identifier offset of each `b = a` source, to the moved binding and where it went
 * @property {Map<number, number>} uses identifier offset of each plain read of a moved binding
 * @property {Map<number, number>} declared identifier offset of each moved binding's declaration
 * @property {Map<number, number>} assigned identifier offset of each reassignment target
 * @property {Map<string, { site: number, base: number | null, path: string }>} fieldMoves each `b = x.path` source, by member key
 */

/**
 * Rust's `let b = a;` moves `a`'s value, and `a` may not be used afterwards;
 * `let b = x.path;` moves that path out of `x`, which `&self` cannot allow.
 * Every binding something is moved out of is found here, with the references
 * that move it, read it, and give it a value again.
 * @param {import("eslint-scope").ScopeManager} scopeManager the program's scopes
 * @param {Map<number, string>} moveSources identifier offset of each `b = a` source, to the name of `b`
 * @param {Map<string, FieldMoveSource>} fieldMoveSources each `b = x.path` source, by member key
 * @param {number[]} lineStarts the source's line starts
 * @param {string} file name to report bindings under
 * @returns {MoveRoles} where to put each check
 */
const resolveMoves = (
	scopeManager,
	moveSources,
	fieldMoveSources,
	lineStarts,
	file
) => {
	/** @type {MoveRoles} */
	const roles = {
		moves: new Map(),
		uses: new Map(),
		declared: new Map(),
		assigned: new Map(),
		fieldMoves: new Map()
	};
	/**
	 * @param {FieldMoveSource} source the move
	 * @returns {number} its site id
	 */
	const defineFieldMove = (source) => {
		const location = positionAt(lineStarts, source.start);
		return runtime.defineFieldMove({
			column: /** @type {number} */ (location.column) + 1,
			destination: source.destination,
			file,
			fromThis: source.base.type === "ThisExpression",
			line: location.line,
			text: source.text
		});
	};
	/** @type {Map<number, [string, FieldMoveSource]>} */
	const fieldBases = new Map();
	for (const [key, source] of fieldMoveSources) {
		if (source.base.type === "ThisExpression") {
			roles.fieldMoves.set(key, {
				site: defineFieldMove(source),
				base: null,
				path: source.path
			});
		} else {
			fieldBases.set(source.base.start, [key, source]);
		}
	}
	for (const scope of scopeManager.scopes) {
		for (const variable of scope.variables) {
			const definition = variable.defs[0];
			if (
				!definition ||
				(definition.type !== "Variable" && definition.type !== "Parameter") ||
				definition.name.type !== "Identifier"
			) {
				continue;
			}
			/**
			 * @param {import("eslint-scope").Reference} reference a reference
			 * @returns {number} where its identifier starts
			 */
			const startOf = (reference) =>
				/** @type {SourceNode} */ (
					/** @type {unknown} */ (reference.identifier)
				).start;
			const isMoved = variable.references.some(
				(reference) =>
					moveSources.has(startOf(reference)) ||
					fieldBases.has(startOf(reference))
			);
			if (!isMoved) continue;
			const name = /** @type {SourceNode} */ (
				/** @type {unknown} */ (definition.name)
			);
			const location = positionAt(lineStarts, name.start);
			const id = runtime.defineMovable({
				column: /** @type {number} */ (location.column) + 1,
				file,
				line: location.line,
				name: definition.name.name
			});
			roles.declared.set(name.start, id);
			for (const reference of variable.references) {
				const start = startOf(reference);
				const destination = moveSources.get(start);
				const field = fieldBases.get(start);
				if (destination !== undefined) {
					roles.moves.set(start, { id, destination });
				} else if (field !== undefined) {
					roles.fieldMoves.set(field[0], {
						site: defineFieldMove(field[1]),
						base: id,
						path: field[1].path
					});
				} else if (reference.isWrite()) {
					if (!reference.init) roles.assigned.set(start, id);
				} else if (reference.isRead()) {
					roles.uses.set(start, id);
				}
			}
		}
	}
	return roles;
};

/**
 * Every `const`, `let` and `var` without `@mut`, as `eslint-scope` resolves
 * them, keyed by the offset of each identifier that refers to one.
 * @param {string} code source
 * @param {Comment[]} comments all of its comments
 * @param {SourceNode} ast its program, parsed with ranges
 * @param {Map<number, SourceNode>} loopUpdates each `for` loop's update clause, by where its declaration starts
 * @param {Map<number, FunctionContract>} contracts each function's JSDoc contract, by where the function starts
 * @param {Map<number, string>} moveSources identifier offset of each `b = a` source, to the name of `b`
 * @param {Map<string, FieldMoveSource>} fieldMoveSources each `b = x.path` source, by member key
 * @param {string} file name to report bindings under
 * @returns {{ byReference: Map<number, number>, moves: MoveRoles }} reference offset to binding id, and where values move
 */
const resolveBindings = (
	code,
	comments,
	ast,
	loopUpdates,
	contracts,
	moveSources,
	fieldMoveSources,
	file
) => {
	/** @type {Map<number, number>} */
	const byReference = new Map();
	const scopeManager = eslintScope.analyze(
		/** @type {import("estree").Program} */ (/** @type {unknown} */ (ast)),
		{
			ecmaVersion: 2022,
			sourceType: /** @type {import("estree").Program} */ (
				/** @type {unknown} */ (ast)
			).sourceType,
			// Node types this `eslint-scope` predates are walked by their keys.
			fallback: "iteration",
			ignoreEval: true,
			optimistic: true
		}
	);
	const lineStarts = buildLineStarts(code);
	const moves = resolveMoves(
		scopeManager,
		moveSources,
		fieldMoveSources,
		lineStarts,
		file
	);
	for (const scope of scopeManager.scopes) {
		for (const variable of scope.variables) {
			const definition = variable.defs[0];
			if (!definition) continue;
			if (definition.type === "Parameter") {
				const id = defineParameter(
					code,
					comments,
					lineStarts,
					contracts,
					definition,
					file
				);
				if (id === undefined) continue;
				const declared = /** @type {SourceNode} */ (
					/** @type {unknown} */ (definition.name)
				);
				for (const reference of variable.references) {
					const identifier = /** @type {SourceNode} */ (
						/** @type {unknown} */ (reference.identifier)
					);
					// A default value's own write is the declaration, not a write.
					if (identifier.start === declared.start) continue;
					byReference.set(identifier.start, id);
				}
				continue;
			}
			if (definition.type !== "Variable") continue;
			const declarator = /** @type {import("estree").VariableDeclarator} */ (
				definition.node
			);
			const declaration = /** @type {SourceNode} */ (
				/** @type {unknown} */ (definition.parent)
			);
			const init = /** @type {SourceNode | null} */ (
				/** @type {unknown} */ (declarator.init)
			);
			const name = /** @type {SourceNode} */ (
				/** @type {unknown} */ (definition.name)
			);
			// `@mut` on the declaration covers every name in it; one in front of a
			// destructured name covers that name, as `let (a, mut b)` does.
			const annotation =
				(init && annotationAt(code, comments, init.start)) ||
				annotationAt(code, comments, declaration.start);
			const own =
				declarator.id === definition.name
					? null
					: annotationAt(code, comments, name.start);
			if ((annotation && annotation.mutable) || (own && own.mutable)) continue;
			const location = positionAt(lineStarts, name.start);
			const id = runtime.defineBinding({
				column: /** @type {number} */ (location.column) + 1,
				destructured: declarator.id !== definition.name,
				file,
				owner: null,
				kind: /** @type {"const" | "let" | "var"} */ (
					/** @type {import("estree").VariableDeclaration} */ (
						/** @type {unknown} */ (declaration)
					).kind
				),
				line: location.line,
				name: definition.name.name
			});
			// `for (let i = 0; …; i++)` is Rust's `for i in 0..n`: the loop steps it.
			const update = loopUpdates.get(declaration.start);
			for (const reference of variable.references) {
				if (reference.init) continue;
				const identifier = /** @type {SourceNode} */ (
					/** @type {unknown} */ (reference.identifier)
				);
				if (
					update &&
					identifier.start >= update.start &&
					identifier.end <= update.end
				) {
					continue;
				}
				byReference.set(identifier.start, id);
			}
		}
	}
	return { byReference, moves };
};

/**
 * @param {string} code source to instrument
 * @param {string} file name to report sites under
 * @returns {string} the same program, with each allocation registered
 */
const transform = (code, file) => {
	/** @type {Comment[]} */
	const comments = [];
	/** @type {SourceNode | undefined} */
	let program;
	/** @type {Map<number, SourceNode>} */
	const loopUpdates = new Map();
	/** @type {Map<number, FunctionContract>} */
	const contracts = new Map();
	/** @type {Map<number, string>} */
	const moveSources = new Map();
	/** @type {Map<string, FieldMoveSource>} */
	const fieldMoveSources = new Map();
	/**
	 * @param {SourceNode} source the expression a value is moved out of
	 * @param {string} destination where it goes
	 */
	const recordMove = (source, destination) => {
		if (source.type === "Identifier") {
			moveSources.set(source.start, destination);
			return;
		}
		const chain = memberPath(source);
		if (!chain) return;
		fieldMoveSources.set(memberKey(source), {
			base: chain.base,
			destination,
			path: chain.path,
			start: source.start,
			text: code.slice(source.start, source.end)
		});
	};
	/**
	 * @param {JavascriptPath} site path at a function
	 */
	const readContract = (site) => {
		const doc = docOf(code, comments, site);
		/** @type {FunctionContract} */
		const contract = {
			name: functionName(site),
			mutable: new Set(),
			borrowed: new Set(),
			mutableSelf: false
		};
		if (doc) {
			for (const match of allMatches(NAMED_MARKER_REGEXP, doc.value)) {
				const kind = marker(match[1]);
				// `@mut this` is Rust's `&mut self`.
				if ((kind === "mut" || kind === "borrowMut") && match[2] === "this") {
					contract.mutableSelf = true;
				} else if (kind === "mut" || kind === "borrowMut") {
					contract.mutable.add(match[2]);
				} else if (kind === "borrow") {
					contract.borrowed.add(match[2]);
				}
			}
		}
		contracts.set(site.node.start, contract);
	};
	try {
		// First every comment, so a binding's `@mut` is known before its first use.
		new SourceProcessor()
			.use({
				[NodeType.Comment]: (site) => {
					comments.push(/** @type {Comment} */ (site.node));
				},
				[NodeType.Program]: (site) => {
					program = /** @type {SourceNode} */ (site.node);
				},
				[NodeType.FunctionDeclaration]: readContract,
				[NodeType.FunctionExpression]: readContract,
				[NodeType.ArrowFunctionExpression]: readContract,
				// `const b = a`, `b = a` and `x.f = a` move `a`'s value; `const b = x.f`
				// moves `f` out of `x`. A declaration marked `@b` or `@bm` borrows instead.
				[NodeType.VariableDeclarator]: (site) => {
					const declarator =
						/** @type {import("estree").VariableDeclarator} */ (
							/** @type {unknown} */ (site.node)
						);
					if (declarator.id.type !== "Identifier" || !declarator.init) return;
					const init = /** @type {SourceNode} */ (declarator.init);
					const declaration = /** @type {SourceNode} */ (site.parent);
					const annotation =
						annotationAt(code, comments, init.start) ||
						annotationAt(code, comments, declaration.start);
					if (
						annotation &&
						(annotation.declared === "borrow" ||
							annotation.declared === "borrowMut")
					) {
						return;
					}
					recordMove(init, declarator.id.name);
				},
				[NodeType.AssignmentExpression]: (site) => {
					const assignment =
						/** @type {import("estree").AssignmentExpression} */ (
							/** @type {unknown} */ (site.node)
						);
					if (assignment.operator !== "=") return;
					const right = /** @type {SourceNode} */ (assignment.right);
					if (assignment.left.type === "Identifier") {
						recordMove(right, assignment.left.name);
					} else if (
						assignment.left.type === "MemberExpression" &&
						right.type === "Identifier"
					) {
						const left = /** @type {SourceNode} */ (assignment.left);
						moveSources.set(right.start, code.slice(left.start, left.end));
					}
				},
				[NodeType.ForStatement]: (site) => {
					const loop = /** @type {import("estree").ForStatement} */ (
						/** @type {unknown} */ (site.node)
					);
					if (loop.init && loop.update) {
						loopUpdates.set(
							/** @type {SourceNode} */ (loop.init).start,
							/** @type {SourceNode} */ (loop.update)
						);
					}
				}
			})
			.process(code, { ranges: true });
	} catch (_err) {
		return code;
	}
	/** @type {Map<number, number>} */
	let bindingOf;
	/** @type {MoveRoles} */
	let moves;
	try {
		({ byReference: bindingOf, moves } = resolveBindings(
			code,
			comments,
			/** @type {SourceNode} */ (program),
			loopUpdates,
			contracts,
			moveSources,
			fieldMoveSources,
			file
		));
	} catch (_err) {
		// What scope analysis cannot read is still instrumented, without bindings.
		bindingOf = new Map();
		moves = {
			moves: new Map(),
			uses: new Map(),
			declared: new Map(),
			assigned: new Map(),
			fieldMoves: new Map()
		};
	}
	/**
	 * @param {SourceNode} node an expression
	 * @returns {number | undefined} the immutable binding its member chain starts from
	 */
	/** @type {Map<number, number | null>} */
	const selfBindings = new Map();
	/**
	 * `this` of the method a write sits in, as a binding: Rust's `&self`, unless
	 * its JSDoc says `@mut this`. Arrow functions share their method's `this`; a
	 * constructor or a field initializer builds the value, so it may write.
	 * @param {JavascriptPath} site path at the write
	 * @returns {number | undefined} the binding, or undefined when `this` may be written
	 */
	const selfBinding = (site) => {
		for (let level = 1; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor) return undefined;
			if (
				ancestor.type === "PropertyDefinition" ||
				ancestor.type === "StaticBlock"
			) {
				return undefined;
			}
			if (
				ancestor.type !== "FunctionDeclaration" &&
				ancestor.type !== "FunctionExpression"
			) {
				continue;
			}
			const cached = selfBindings.get(ancestor.start);
			if (cached !== undefined) return cached === null ? undefined : cached;
			const holder = site.ancestor(level + 1);
			const contract = contracts.get(ancestor.start);
			const isConstructor =
				holder !== null &&
				holder.type === "MethodDefinition" &&
				holder.kind === "constructor";
			/** @type {number | null} */
			let id = null;
			if (!isConstructor && !(contract && contract.mutableSelf)) {
				const named =
					holder !== null &&
					(holder.type === "MethodDefinition" || holder.type === "Property")
						? /** @type {SourceNode} */ (holder.key)
						: ancestor;
				const location = site.loc(named);
				id = runtime.defineBinding({
					column: /** @type {number} */ (location.column) + 1,
					destructured: false,
					file,
					kind: "self",
					line: location.line,
					name: "this",
					owner: contract ? contract.name : "<anonymous>"
				});
			}
			selfBindings.set(ancestor.start, id);
			return id === null ? undefined : id;
		}
	};

	/**
	 * @param {SourceNode} node an expression
	 * @param {JavascriptPath} site path at the expression using it
	 * @returns {number | undefined} the immutable binding its member chain starts from
	 */
	const immutableBase = (node, site) => {
		const base = baseOf(node);
		if (base.type === "ThisExpression") return selfBinding(site);
		return base.type === "Identifier" ? bindingOf.get(base.start) : undefined;
	};

	/** @type {Insertion[]} */
	const insertions = [];
	let depth = 0;
	/**
	 * Surrounds `node` with `before` and `after`, nested inside whatever
	 * surrounds it already.
	 * @param {SourceNode} node what to surround
	 * @param {string} before text in front of it
	 * @param {string} after text behind it
	 */
	const surround = (node, before, after) => {
		depth++;
		insertions.push({ depth, open: true, position: node.start, text: before });
		insertions.push({ depth, open: false, position: node.end, text: after });
	};

	/**
	 * @param {JavascriptPath} site path at a provable object
	 */
	const record = (site) => {
		const node = /** @type {SourceNode} */ (site.node);
		const location = site.loc();
		const annotation = annotationAt(code, comments, node.start) ||
			annotationAt(code, comments, statementStart(site)) || {
				declared: null,
				lifetime: null,
				mutable: false
			};
		const id = runtime.defineSite({
			// `positionAt` always sets `column`; `SourcePosition` just types it optional.
			column: /** @type {number} */ (location.column) + 1,
			declared: annotation.declared,
			file,
			kind: node.type,
			lifetime: annotation.lifetime,
			line: location.line
		});
		// A function made `@once` is handed out behind a call counter.
		const wrapper =
			annotation.declared === "once" &&
			(node.type === "FunctionExpression" ||
				node.type === "ArrowFunctionExpression")
				? "onceSite"
				: "track";
		surround(node, `${RUNTIME_GLOBAL}.${wrapper}(`, `, ${id})`);
	};

	/**
	 * Rebinds every parameter to what its JSDoc says it is — borrowed, or taken
	 * by value — first thing in its body.
	 * @param {JavascriptPath} site path at a function
	 * @param {number} ownDepth depth of the function's own `track(` call, if any
	 */
	const lendParameters = (site, ownDepth) => {
		const doc = docOf(code, comments, site);
		const node = /** @type {FunctionNode} */ (site.node);
		/** @type {Set<string>} */
		const returnLifetimes = new Set();
		/** @type {Map<string, { kind: string, lifetime: string | null }>} */
		const declared = new Map();
		if (doc) {
			for (const returns of allMatches(RETURNS_REGEXP, doc.value)) {
				const text = returns[1].replace(/\{[^}]*\}/g, "");
				for (const lifetime of allMatches(RETURN_LIFETIME_REGEXP, text)) {
					returnLifetimes.add(lifetime[0]);
				}
			}
			for (const match of allMatches(NAMED_MARKER_REGEXP, doc.value)) {
				const kind = marker(match[1]);
				if (
					kind === "borrow" ||
					kind === "borrowMut" ||
					kind === "move" ||
					kind === "once"
				) {
					declared.set(match[2], { kind, lifetime: match[3] || null });
				}
			}
		}
		/** @type {string[]} */
		const statements = [];
		let borrows = false;
		for (const parameter of node.params) {
			const identifier =
				parameter.type === "AssignmentPattern" ? parameter.left : parameter;
			if (identifier.type !== "Identifier") continue;
			const name = identifier.name;
			const explicit = declared.get(name);
			// As in Rust, a parameter that says nothing is taken by value — a
			// callback's included.
			const contract = explicit || { kind: "move", lifetime: null };
			// Reported where the parameter is declared, next to what its JSDoc says.
			const location = site.loc(
				/** @type {SourceNode} */ (/** @type {unknown} */ (identifier))
			);
			const lifetime = contract.lifetime;
			const id = runtime.defineLoan({
				callee: functionName(site),
				column: /** @type {number} */ (location.column) + 1,
				file,
				implicit: !explicit,
				kind: /** @type {"borrow" | "borrowMut" | "move" | "once"} */ (
					contract.kind
				),
				lifetime,
				line: location.line,
				outlivesCall:
					lifetime !== null &&
					(lifetime === STATIC_LIFETIME || returnLifetimes.has(lifetime)),
				parameter: name
			});
			if (contract.kind === "move") {
				statements.push(`${name} = ${RUNTIME_GLOBAL}.take(${name}, ${id});`);
			} else if (contract.kind === "once") {
				// Rust's `F: FnOnce`: taken by value, and callable once.
				statements.push(
					`${name} = ${RUNTIME_GLOBAL}.once(${RUNTIME_GLOBAL}.take(${name}, ${id}), ${id});`
				);
			} else {
				borrows = true;
				statements.push(
					`${name} = ${RUNTIME_GLOBAL}.borrow(${name}, ${id}, ${CALL_FRAME});`
				);
			}
		}
		// A parameter that is moved out of owns its argument from entry.
		for (const parameter of node.params) {
			const identifier =
				parameter.type === "AssignmentPattern" ? parameter.left : parameter;
			if (identifier.type !== "Identifier") continue;
			const movable = moves.declared.get(
				/** @type {SourceNode} */ (/** @type {unknown} */ (identifier)).start
			);
			if (movable !== undefined) {
				statements.push(
					`${RUNTIME_GLOBAL}.claim(${identifier.name}, ${movable});`
				);
			}
		}
		// A `@mut this` method checks how it was reached: Rust's `&mut self`.
		const contract = contracts.get(node.start);
		if (
			contract &&
			contract.mutableSelf &&
			node.type !== "ArrowFunctionExpression"
		) {
			statements.unshift(
				`${RUNTIME_GLOBAL}.mutableSelf(this, ${JSON.stringify(contract.name)});`
			);
		}
		if (statements.length === 0) return;
		// Only a borrow has an end, so only then is the body wrapped to mark it.
		const prologue = borrows
			? `const ${CALL_FRAME} = ${RUNTIME_GLOBAL}.enter(); ${statements.join(" ")} try {`
			: statements.join(" ");
		const epilogue = borrows
			? `} finally { ${RUNTIME_GLOBAL}.leave(${CALL_FRAME}); }`
			: "";
		// Inside the function's own `track(`, around everything its body holds.
		const innerDepth = ownDepth + 0.5;
		const body = /** @type {SourceNode} */ (node.body);
		if (body.type === "BlockStatement") {
			// After any directive, or `"use strict"` would stop being one.
			let position = body.start + 1;
			for (const statement of body.body) {
				if (!("directive" in statement)) break;
				position = /** @type {SourceNode} */ (
					/** @type {unknown} */ (statement)
				).end;
			}
			insertions.push({
				depth: innerDepth,
				open: true,
				position,
				text: ` ${prologue}`
			});
			if (borrows) {
				insertions.push({
					depth: innerDepth,
					open: false,
					position: body.end - 1,
					text: ` ${epilogue} `
				});
			}
			return;
		}
		// `x => expr` becomes `x => { … try { return (expr); } finally { … } }`.
		insertions.push({
			depth: innerDepth,
			open: true,
			position: arrowEnd(code, node),
			text: ` { ${prologue} return (`
		});
		insertions.push({
			depth: innerDepth,
			open: false,
			position: node.end,
			text: borrows ? `); ${epilogue} }` : "); }"
		});
	};

	/**
	 * A write through an immutable binding: an assignment, update or `delete`
	 * whose target is reached from it.
	 * @param {SourceNode} node the writing expression
	 * @param {SourceNode} target what it writes
	 * @param {JavascriptPath} site path at the writing expression
	 */
	const checkWrite = (node, target, site) => {
		if (target.type === "Identifier") {
			const id = bindingOf.get(target.start);
			if (id !== undefined) {
				surround(node, `(${RUNTIME_GLOBAL}.rebound(${id}), `, ")");
			}
			return;
		}
		if (target.type !== "MemberExpression") return;
		const id = immutableBase(target, site);
		if (id !== undefined) {
			surround(node, `(${RUNTIME_GLOBAL}.wrote(${id}), `, ")");
		}
	};

	/** @type {VisitorMap} */
	const visitors = {
		[NodeType.Literal]: (site) => {
			if ("regex" in site.node) record(site);
		},
		[NodeType.FunctionExpression]: (site) => {
			if (!isMethodBody(site)) record(site);
			lendParameters(site, depth);
		},
		[NodeType.ArrowFunctionExpression]: (site) => {
			record(site);
			lendParameters(site, depth);
		},
		[NodeType.FunctionDeclaration]: (site) => {
			lendParameters(site, ++depth);
		},
		[NodeType.MemberExpression]: (site) => {
			const member = /** @type {SourceNode} */ (site.node);
			const move = moves.fieldMoves.get(memberKey(member));
			if (move === undefined) return;
			if (move.base === null) {
				surround(
					member,
					`(${RUNTIME_GLOBAL}.moveFromThis(`,
					`, ${move.site}))`
				);
				return;
			}
			const chain = /** @type {{ base: SourceNode, path: string }} */ (
				memberPath(member)
			);
			const base = /** @type {import("estree").Identifier} */ (
				/** @type {unknown} */ (chain.base)
			).name;
			surround(
				member,
				`(${RUNTIME_GLOBAL}.moveField(${base}, ${move.base}, ${move.site}, ${JSON.stringify(move.path)}, `,
				"))"
			);
		},
		[NodeType.VariableDeclarator]: (site) => {
			const declarator = /** @type {import("estree").VariableDeclarator} */ (
				/** @type {unknown} */ (site.node)
			);
			if (declarator.id.type !== "Identifier" || !declarator.init) return;
			const movable = moves.declared.get(
				/** @type {SourceNode} */ (/** @type {unknown} */ (declarator.id)).start
			);
			if (movable !== undefined) {
				surround(
					/** @type {SourceNode} */ (declarator.init),
					`${RUNTIME_GLOBAL}.claim(`,
					`, ${movable})`
				);
			}
		},
		[NodeType.Identifier]: (site) => {
			const identifier = /** @type {SourceNode} */ (site.node);
			const move = moves.moves.get(identifier.start);
			const use = moves.uses.get(identifier.start);
			if (move === undefined && use === undefined) return;
			const parent = site.parent;
			// A shorthand property's key sits where its value does, but is no read.
			if (parent !== null && parent.type === "Property" && site.key === "key") {
				return;
			}
			// `{ a }` only reads `a` as its value, which has to be spelled out to wrap it.
			const shorthand =
				parent !== null &&
				parent.type === "Property" &&
				parent.shorthand &&
				site.key === "value";
			const name = /** @type {import("estree").Identifier} */ (
				/** @type {unknown} */ (identifier)
			).name;
			let after = `, ${use}))`;
			if (move !== undefined) {
				after = `, ${move.id}, ${JSON.stringify(move.destination)}))`;
			} else {
				// The member path read off the binding, and whether it is written.
				/** @type {string[]} */
				const segments = [];
				/** @type {SourceNode} */
				let top = identifier;
				let write = false;
				for (let level = 1; ; level++) {
					const ancestor = site.ancestor(level);
					if (
						ancestor !== null &&
						ancestor.type === "MemberExpression" &&
						ancestor.object === /** @type {unknown} */ (top) &&
						!ancestor.computed &&
						ancestor.property.type === "Identifier"
					) {
						segments.push(ancestor.property.name);
						top = /** @type {SourceNode} */ (ancestor);
						continue;
					}
					write =
						ancestor !== null &&
						top !== identifier &&
						((ancestor.type === "AssignmentExpression" &&
							ancestor.left === /** @type {unknown} */ (top)) ||
							(ancestor.type === "UpdateExpression" &&
								ancestor.argument === /** @type {unknown} */ (top)) ||
							(ancestor.type === "UnaryExpression" &&
								ancestor.operator === "delete"));
					break;
				}
				after = `, ${use}, ${JSON.stringify(segments.join("."))}, ${write}))`;
			}
			const open = move !== undefined ? "moveOut" : "usePath";
			surround(
				identifier,
				`${shorthand ? `${name}: ` : ""}(${RUNTIME_GLOBAL}.${open}(`,
				after
			);
		},
		[NodeType.AssignmentExpression]: (site) => {
			const node = /** @type {import("estree").AssignmentExpression} */ (
				/** @type {unknown} */ (site.node)
			);
			// Reassigning a moved binding gives it a value of its own again.
			if (node.left.type === "Identifier") {
				const movable = moves.assigned.get(
					/** @type {SourceNode} */ (/** @type {unknown} */ (node.left)).start
				);
				if (movable !== undefined) {
					surround(
						/** @type {SourceNode} */ (site.node),
						`${RUNTIME_GLOBAL}.claim(`,
						`, ${movable})`
					);
				}
			}
			checkWrite(
				/** @type {SourceNode} */ (site.node),
				/** @type {SourceNode} */ (node.left),
				site
			);
		},
		[NodeType.UpdateExpression]: (site) => {
			const node = /** @type {import("estree").UpdateExpression} */ (
				/** @type {unknown} */ (site.node)
			);
			checkWrite(
				/** @type {SourceNode} */ (site.node),
				/** @type {SourceNode} */ (node.argument),
				site
			);
		},
		[NodeType.UnaryExpression]: (site) => {
			const node = /** @type {import("estree").UnaryExpression} */ (
				/** @type {unknown} */ (site.node)
			);
			if (node.operator !== "delete") return;
			checkWrite(
				/** @type {SourceNode} */ (site.node),
				/** @type {SourceNode} */ (node.argument),
				site
			);
		},
		[NodeType.CallExpression]: (site) => {
			const call = /** @type {SourceNode} */ (site.node);
			const node = /** @type {import("estree").CallExpression} */ (
				/** @type {unknown} */ (call)
			);
			// An optional chain's short circuit would not survive a wrapper.
			if (
				isOptionalChain(call) ||
				(site.parent !== null && site.parent.type === "ChainExpression")
			) {
				return;
			}
			/** @type {[SourceNode, number][]} */
			const tagged = [];
			for (const argument of node.arguments) {
				if (argument.type !== "Identifier") continue;
				const id = bindingOf.get(/** @type {SourceNode} */ (argument).start);
				if (id !== undefined) {
					tagged.push([/** @type {SourceNode} */ (argument), id]);
				}
			}
			const callee = node.callee;
			const method =
				callee.type === "MemberExpression" &&
				!callee.computed &&
				callee.property.type === "Identifier"
					? callee.property.name
					: null;
			const receiver =
				method === null
					? null
					: /** @type {SourceNode} */ (
							/** @type {import("estree").MemberExpression} */ (callee).object
						);
			const receiverId =
				receiver === null ? undefined : immutableBase(receiver, site);
			// The tags an immutable path puts on arguments and receiver last until the call returns.
			if (tagged.length > 0 || receiverId !== undefined) {
				surround(
					call,
					`${RUNTIME_GLOBAL}.called(${RUNTIME_GLOBAL}.mark(), `,
					")"
				);
			}
			for (const [argument, id] of tagged) {
				surround(argument, `${RUNTIME_GLOBAL}.lent(`, `, ${id})`);
			}
			if (receiver !== null && receiverId !== undefined) {
				surround(
					receiver,
					`${RUNTIME_GLOBAL}.via(`,
					`, ${receiverId}, ${JSON.stringify(method)})`
				);
			}
		}
	};
	for (const type of OBJECT_SITE_TYPES) {
		if (type === "FunctionExpression" || type === "ArrowFunctionExpression") {
			continue;
		}
		visitors[NodeType[/** @type {keyof typeof NodeType} */ (type)]] = record;
	}

	new SourceProcessor().use(visitors).process(code);
	if (insertions.length === 0) return code;

	// Every position is an offset into the original source, so applying them
	// from the end backwards keeps all the earlier ones valid. Text applied
	// later at one position lands in front of what is there, so at a shared
	// position openings go innermost first and closings outermost first, and
	// closings — which end what came before — land in front of openings.
	insertions.sort(
		(a, b) =>
			b.position - a.position ||
			Number(b.open) - Number(a.open) ||
			(a.open ? b.depth - a.depth : a.depth - b.depth)
	);
	let output = code;
	for (const insertion of insertions) {
		output =
			output.slice(0, insertion.position) +
			insertion.text +
			output.slice(insertion.position);
	}
	return output;
};

/**
 * @param {string} directory root whose files get instrumented
 * @returns {void}
 */
const install = (directory) => {
	const root = path.resolve(directory);
	const self = path.join(__dirname, path.sep);
	const original = require.extensions[".js"];
	require.extensions[".js"] = (loaded, filename) => {
		const inScope =
			filename.startsWith(root + path.sep) &&
			!filename.includes(`${path.sep}node_modules${path.sep}`) &&
			!filename.startsWith(self);
		if (!inScope) {
			original(loaded, filename);
			return;
		}
		const code = fs.readFileSync(filename, "utf8");
		const relative = path.relative(root, filename);
		const instrumented = transform(code, relative);
		runtime.evaluate(() =>
			/** @type {Compilable} */ (/** @type {unknown} */ (loaded))._compile(
				instrumented,
				filename
			)
		);
	};
};

/**
 * @returns {Promise<void>} resolves once the report is printed
 */
const main = async () => {
	const args = process.argv.slice(2);
	/**
	 * @param {string} name flag to read
	 * @returns {string | null} its value
	 */
	const valueOf = (name) => {
		const index = args.indexOf(name);
		return index === -1 ? null : args[index + 1];
	};
	const emit = valueOf("--emit");
	if (emit) {
		const code = fs.readFileSync(emit, "utf8");
		process.stdout.write(transform(code, path.basename(emit)));
		return;
	}
	const entry = valueOf("--run");
	if (!entry) {
		process.stdout.write(
			"usage: instrument.js --run <entry> [--include <dir>] [--details] | --emit <file>\n"
		);
		process.exitCode = 1;
		return;
	}
	const resolved = path.resolve(entry);
	install(valueOf("--include") || path.dirname(resolved));
	/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (globalThis))[
		RUNTIME_GLOBAL
	] = runtime;
	const exported = require(resolved);
	/** @type {import("./runtime").Owner} */
	const owner =
		typeof exported === "function"
			? { run: exported }
			: {
					run: exported.run || (() => {}),
					dispose: exported.dispose
				};
	const result = await runtime.audit(owner);
	const problems = runtime.formatProblems({ ...result, file: null });
	if (problems) process.stdout.write(`${problems}\n`);
	if (args.includes("--details")) {
		process.stdout.write(
			`${problems ? "\n" : ""}${runtime.formatAudit({ ...result, file: null })}\n`
		);
	}
	if (result.violations.length > 0) process.exitCode = 1;
};

module.exports = { install, transform };

if (require.main === module) {
	main().catch((err) => {
		process.stdout.write(`${err.stack}\n`);
		process.exitCode = 1;
	});
}
