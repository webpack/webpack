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
const { NodeType, SourceProcessor } = require("../../lib/javascript/syntax");
const { MARKER_REGEXP, OBJECT_SITE_TYPES, marker } = require("./markers");
const runtime = require("./runtime");

/** @typedef {import("acorn").Node} Node */
/** @typedef {import("acorn").Comment} Comment */
/** @typedef {import("../../lib/javascript/syntax").VisitedNode} VisitedNode */
/** @typedef {InstanceType<typeof import("../../lib/javascript/syntax").SourceProcessor>} JavascriptSourceProcessor */
/** @typedef {Parameters<JavascriptSourceProcessor["use"]>[0]} VisitorMap */
/** @typedef {Parameters<Extract<VisitorMap[number], Function>>[0]} JavascriptPath */
/** @typedef {{ position: number, text: string, depth: number }} Insertion */
/** @typedef {{ _compile(code: string, filename: string): void }} Compilable */

const RUNTIME_GLOBAL = "__ironclad";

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
	const property = /** @type {import("estree").Property} */ (
		/** @type {unknown} */ (parent)
	);
	return property.method || property.kind !== "init";
};

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments so far, in source order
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
		const id = runtime.defineSite({
			// `positionAt` always sets `column`; `SourcePosition` just types it optional.
			column: /** @type {number} */ (location.column) + 1,
			declared:
				declaredAt(code, comments, start) ||
				declaredAt(code, comments, statementStart(site)),
			file,
			kind: node.type,
			line: location.line
		});
		depth++;
		insertions.push({
			depth,
			position: start,
			text: `${RUNTIME_GLOBAL}.track(`
		});
		insertions.push({ depth, position: node.end, text: `, ${id})` });
	};

	/** @type {VisitorMap} */
	const visitors = {
		[NodeType.Comment]: (site) => {
			comments.push(/** @type {Comment} */ (site.node));
		},
		[NodeType.Literal]: (site) => {
			if (
				/** @type {import("acorn").Literal} */ (
					/** @type {unknown} */ (site.node)
				).regex
			) {
				record(site);
			}
		},
		[NodeType.FunctionExpression]: (site) => {
			if (!isMethodBody(site)) record(site);
		}
	};
	for (const type of OBJECT_SITE_TYPES) {
		if (type === "FunctionExpression") continue;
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
