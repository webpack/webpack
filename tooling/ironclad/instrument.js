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
const { NodeType, SourceProcessor } = require("../../lib/javascript/syntax");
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
/** @typedef {{ position: number, text: string, depth: number }} Insertion */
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

// Every marker in a comment, where `@move @mut` writes two.
const ALL_MARKERS_REGEXP = new RegExp(MARKER_REGEXP.source, "g");
// What a `const` or `let` may hold immutably: a literal that makes a container.
const IMMUTABLE_LITERALS = new Set(["ObjectExpression", "ArrayExpression"]);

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
	const markers = allMatches(ALL_MARKERS_REGEXP, text).map((match) =>
		marker(match[1])
	);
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
 * @param {string} code source to instrument
 * @param {string} file name to report sites under
 * @returns {string} the same program, with each allocation registered
 */
const transform = (code, file) => {
	/** @type {Comment[]} */
	const comments = [];
	/** @type {Insertion[]} */
	const insertions = [];
	let depth = 0;

	/**
	 * @param {JavascriptPath} site path at a provable object
	 */
	const record = (site) => {
		const node = site.node;
		const start = node.start;
		const location = site.loc();
		const annotation = annotationAt(code, comments, start) ||
			annotationAt(code, comments, statementStart(site)) || {
				declared: null,
				lifetime: null,
				mutable: false
			};
		const declaration = site.ancestor(2);
		// As in Rust, a binding is immutable unless it says `@mut`.
		const isImmutable =
			!annotation.mutable &&
			IMMUTABLE_LITERALS.has(node.type) &&
			site.key === "init" &&
			declaration !== null &&
			declaration.type === "VariableDeclaration" &&
			declaration.kind !== "var";
		const id = runtime.defineSite({
			// `positionAt` always sets `column`; `SourcePosition` just types it optional.
			column: /** @type {number} */ (location.column) + 1,
			declared: annotation.declared,
			file,
			immutable: isImmutable,
			kind: node.type,
			lifetime: annotation.lifetime,
			line: location.line
		});
		depth++;
		insertions.push({
			depth,
			position: start,
			text: `${RUNTIME_GLOBAL}.${isImmutable ? "immutable" : "track"}(`
		});
		insertions.push({ depth, position: node.end, text: `, ${id})` });
	};

	/**
	 * Rebinds every parameter the function's JSDoc borrows to a lent proxy, first
	 * thing in its body.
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
				if (kind === "borrow" || kind === "borrowMut" || kind === "move") {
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
				kind: /** @type {"borrow" | "borrowMut" | "move"} */ (contract.kind),
				lifetime,
				line: location.line,
				outlivesCall:
					lifetime !== null &&
					(lifetime === STATIC_LIFETIME || returnLifetimes.has(lifetime)),
				parameter: name
			});
			if (contract.kind === "move") {
				statements.push(`${name} = ${RUNTIME_GLOBAL}.take(${name}, ${id});`);
			} else {
				borrows = true;
				statements.push(
					`${name} = ${RUNTIME_GLOBAL}.borrow(${name}, ${id}, ${CALL_FRAME});`
				);
			}
		}
		if (statements.length === 0) return;
		// Only a borrow has an end, so only then is the body wrapped to mark it.
		const prologue = borrows
			? `const ${CALL_FRAME} = ${RUNTIME_GLOBAL}.enter(); ${statements.join(" ")} try {`
			: statements.join(" ");
		const epilogue = borrows
			? `} finally { ${RUNTIME_GLOBAL}.leave(${CALL_FRAME}); }`
			: "";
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
				depth: Number.MAX_SAFE_INTEGER,
				position,
				text: ` ${prologue}`
			});
			if (borrows) {
				insertions.push({
					depth: ownDepth + 0.5,
					position: body.end - 1,
					text: ` ${epilogue} `
				});
			}
			return;
		}
		// `x => expr` becomes `x => { … try { return (expr); } finally { … } }`, inside its own `track(`.
		const arrow = arrowEnd(code, node);
		insertions.push({
			depth: Number.MAX_SAFE_INTEGER,
			position: arrow,
			text: ` { ${prologue} return (`
		});
		insertions.push({
			depth: ownDepth + 0.5,
			position: node.end,
			text: borrows ? `); ${epilogue} }` : "); }"
		});
	};

	/** @type {VisitorMap} */
	const visitors = {
		[NodeType.Comment]: (site) => {
			comments.push(/** @type {Comment} */ (site.node));
		},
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
		}
	};
	for (const type of OBJECT_SITE_TYPES) {
		if (type === "FunctionExpression" || type === "ArrowFunctionExpression") {
			continue;
		}
		visitors[NodeType[/** @type {keyof typeof NodeType} */ (type)]] = record;
	}

	try {
		new SourceProcessor().use(visitors).process(code);
	} catch (_err) {
		return code;
	}
	if (insertions.length === 0) return code;

	// Every position is an offset into the original source, so applying them
	// from the end backwards keeps all the earlier ones valid, nesting included.
	insertions.sort((a, b) => b.position - a.position || a.depth - b.depth);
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
		/** @type {Compilable} */ (/** @type {unknown} */ (loaded))._compile(
			transform(code, relative),
			filename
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
