/*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait

	Wraps every allocation that is provably an object in a call that
	registers it with a FinalizationRegistry, so a run says which allocation
	sites produce objects the collector never reclaims.

	  node --expose-gc tooling/ironclad/instrument.js --run <entry>
	  node tooling/ironclad/instrument.js --emit <file>

	Instrumented code allocates differently from the real program — wrapping an
	object makes it escape, so V8 can no longer elide it. Read the survival
	counts, never the timings.
*/

"use strict";

const fs = require("fs");
const path = require("path");
const {
	WebpackParser,
	buildLineStarts,
	positionAt
} = require("../../lib/javascript/syntax");
const { MARKER_REGEXP, isObjectSite, marker } = require("./markers");
const runtime = require("./runtime");

/** @typedef {import("acorn").Node} Node */
/** @typedef {import("acorn").Comment} Comment */
/** @typedef {{ position: number, text: string, depth: number }} Insertion */
/** @typedef {{ _compile(code: string, filename: string): void }} Compilable */

const RUNTIME_GLOBAL = "__ironclad";

// A function that is a method's body cannot be wrapped: `class C { m() {} }`
// has no place to put a call around `m() {}`.
const METHOD_HOLDERS = new Set(["MethodDefinition", "Property"]);

/**
 * @param {Node} node candidate site
 * @param {Node | undefined} parent its parent
 * @returns {boolean} true when wrapping it would not parse
 */
const isMethodBody = (node, parent) => {
	if (!parent || !METHOD_HOLDERS.has(parent.type)) return false;
	const holder =
		/** @type {{ type: string, value?: unknown, method?: boolean, kind?: string }} */ (
			/** @type {unknown} */ (parent)
		);
	if (holder.value !== /** @type {unknown} */ (node)) return false;
	return (
		holder.type === "MethodDefinition" ||
		Boolean(holder.method) ||
		holder.kind !== "init"
	);
};

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments
 * @param {number} position offset the site starts at
 * @returns {string | null} marker written immediately before it
 */
const declaredAt = (code, comments, position) => {
	for (let index = comments.length - 1; index >= 0; index--) {
		const comment = comments[index];
		if (comment.end > position) continue;
		// Only whitespace and grouping parens may sit between the two.
		if (!/^[\s(]*$/.test(code.slice(comment.end, position))) return null;
		const match = MARKER_REGEXP.exec(comment.value);
		return match ? marker(match[1]) : null;
	}
	return null;
};

/**
 * `/** @move *\/ const a = {}` marks the statement, not the expression, so the
 * declaration is where the marker has to be looked for as well.
 * @param {Node} node allocation site
 * @param {Node[]} ancestors its ancestors, outermost first
 * @returns {number} offset of the declaration that introduces it, else its own
 */
const statementStart = (node, ancestors) => {
	const declarator = ancestors[ancestors.length - 1];
	const declaration = ancestors[ancestors.length - 2];
	if (
		!declarator ||
		declarator.type !== "VariableDeclarator" ||
		/** @type {import("estree").VariableDeclarator} */ (
			/** @type {unknown} */ (declarator)
		).init !== /** @type {unknown} */ (node) ||
		!declaration ||
		declaration.type !== "VariableDeclaration"
	) {
		return node.start;
	}
	return declaration.start;
};

/**
 * @param {Node} root tree to walk
 * @param {(node: Node, ancestors: Node[]) => void} visit called per node
 * @returns {void}
 */
const walk = (root, visit) => {
	/** @type {Node[]} */
	const ancestors = [];
	/**
	 * @param {Node} node current node
	 * @returns {void}
	 */
	const step = (node) => {
		visit(node, ancestors);
		ancestors.push(node);
		for (const key of Object.keys(node)) {
			if (key === "type" || key === "loc" || key === "range") continue;
			const value = /** @type {Record<string, unknown>} */ (
				/** @type {unknown} */ (node)
			)[key];
			for (const child of Array.isArray(value) ? value : [value]) {
				if (!child || typeof (/** @type {Node} */ (child).type) !== "string") {
					continue;
				}
				step(/** @type {Node} */ (child));
			}
		}
		ancestors.pop();
	};
	step(root);
};

/**
 * @param {string} code source to instrument
 * @param {string} file name to report sites under
 * @returns {string} the same program, with each allocation registered
 */
const transform = (code, file) => {
	/** @type {Comment[]} */
	const comments = [];
	let ast;
	// webpack's own parse: module first, downgrading in place on script-only
	// syntax, and a full script parse only when that still throws.
	for (const sourceType of ["module", "script"]) {
		try {
			comments.length = 0;
			ast = WebpackParser.parse(
				code,
				/** @type {import("acorn").Options} */ ({
					allowHashBang: true,
					allowReturnOutsideFunction: true,
					ecmaVersion: "latest",
					moduleFallback: sourceType === "module",
					onComment: comments,
					sourceType
				})
			);
			break;
		} catch (_err) {
			ast = undefined;
		}
	}
	if (!ast) return code;
	// webpack parses without `locations`; lines come from offsets, as it does.
	const lineStarts = buildLineStarts(code);

	/** @type {Insertion[]} */
	const insertions = [];
	let depth = 0;
	walk(
		/** @type {Node} */ (/** @type {unknown} */ (ast)),
		(node, ancestors) => {
			depth++;
			const parent = ancestors[ancestors.length - 1];
			if (!isObjectSite(node) || isMethodBody(node, parent)) return;
			const start = node.start;
			const location = positionAt(lineStarts, start);
			const id = runtime.defineSite({
				// `positionAt` always sets `column`; `SourcePosition` just types it optional.
				column: /** @type {number} */ (location.column) + 1,
				declared:
					declaredAt(code, comments, start) ||
					declaredAt(code, comments, statementStart(node, ancestors)),
				file,
				kind: node.type,
				line: location.line
			});
			insertions.push({
				depth,
				position: start,
				text: `${RUNTIME_GLOBAL}.track(`
			});
			insertions.push({ depth, position: node.end, text: `, ${id})` });
		}
	);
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
			"usage: instrument.js --run <entry> [--include <dir>] | --emit <file>\n"
		);
		process.exitCode = 1;
		return;
	}
	if (typeof globalThis.gc !== "function") {
		process.stdout.write("run node with --expose-gc\n");
		process.exitCode = 1;
		return;
	}
	const resolved = path.resolve(entry);
	install(valueOf("--include") || path.dirname(resolved));
	/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (globalThis))[
		RUNTIME_GLOBAL
	] = runtime;
	const exported = require(resolved);
	if (typeof exported === "function") await exported();
	await runtime.settle();
	process.stdout.write(`${runtime.format()}\n`);
};

module.exports = { install, transform };

if (require.main === module) {
	main().catch((err) => {
		process.stdout.write(`${err.stack}\n`);
		process.exitCode = 1;
	});
}
