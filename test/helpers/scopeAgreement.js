"use strict";

// Holds lib/javascript/ScopeAnalyzer.js to eslint-scope, the analyser it
// replaced, and to itself: the scopes a parse logs against those a walk does.

const { parser, scopes } = require("../../lib/javascript/syntax");
const { isStackOverflow } = require("./fixture");
const supportsEslintScope = require("./supportsEslintScope");

const { analyzeScope, ScopeLog } = scopes;
const { parseProgram, toEstreeObject } = parser;

/** @import { AnalyzeOptions, GlobalScope } from "eslint-scope" */
/** @import { Program } from "estree" */
/** @import { Report } from "./syntaxInvariants/relations.js" */

/** @typedef {ReturnType<typeof analyzeScope>} ScopeAnalysis */
/** @typedef {InstanceType<typeof scopes.Scope>} Scope */
/** @typedef {InstanceType<typeof scopes.Reference>} Reference */

/**
 * Only ever read for its offset, and narrow because eslint-scope types an
 * identifier as `Identifier | JSXIdentifier`, which is no estree `Node`, and
 * webpack's analyser records an occurrence rather than a node.
 * @typedef {{ type: string } | { start: number }} AnyNode
 */

/**
 * The surface shared by the classes each analyser builds.
 * @typedef {object} AnyScope
 * @property {string} type what opened the scope
 * @property {{ type: string }=} block the node that opened it, as eslint-scope names it
 * @property {string=} blockType its type, as webpack's analyser names it
 * @property {number=} blockStart where it starts, as webpack's analyser names it
 * @property {AnyScope[]} childScopes the scopes nested in it
 * @property {AnyVariable[]} variables the bindings it declares
 */

/**
 * @typedef {object} AnyVariable
 * @property {string} name the declared name
 * @property {AnyNode[]} identifiers declaring occurrences
 * @property {AnyReference[]} references occurrences that resolved here
 * @property {AnyScope} scope the declaring scope
 */

/**
 * @typedef {object} AnyReference
 * @property {AnyNode} identifier the identifier node
 * @property {AnyVariable | null | undefined} resolved the binding it resolved to, absent when free
 */

/**
 * @typedef {object} NormalizedScope
 * @property {string} type what opened the scope
 * @property {string} block the node that opened it, as `blockOf` names it
 * @property {{ name: string, identifiers: number[], references: number[] }[]} variables its bindings, each with where it is declared and read
 * @property {NormalizedScope[]} children the scopes nested in it, those binding nothing pruned
 */

/**
 * @typedef {object} NormalizedAnalysis
 * @property {NormalizedScope} tree the scope tree
 * @property {Record<number, string[]>} resolutions what each identifier read resolved to
 */

const SCOPE_RELATION = "scopes";
// How much of either analysis a report shows, from where they part.
const EXCERPT = 160;

/**
 * What webpack passed eslint-scope before the replacement: under eslint's own
 * defaults a `with` body (`optimistic`) and a direct `eval` (`ignoreEval`)
 * resolve nothing. `fallback` covers syntax the visitor keys have not reached.
 * @type {AnalyzeOptions}
 */
const REFERENCE_OPTIONS = {
	ecmaVersion: 6,
	sourceType: "module",
	optimistic: true,
	ignoreEval: true,
	impliedStrict: true,
	fallback: "iteration",
	// its own keys leave out an `import()`'s second argument
	childVisitorKeys: { ImportExpression: ["source", "options"] }
};

// Every parse refills it, as webpack's concatenation reuses one.
const reusedLog = new ScopeLog();

/**
 * @param {AnyNode} node any node, or an occurrence the analyser recorded
 * @returns {number} its start offset
 */
const startOf = (node) => /** @type {{ start: number }} */ (node).start;

/**
 * @param {number} a an offset
 * @param {number} b another
 * @returns {number} their order
 */
const ascending = (a, b) => a - b;

/**
 * Names the node that opened a scope. eslint-scope keeps it, webpack's analyser
 * keeps only its type and offset so the ast it came from can be released.
 * @param {AnyScope} scope a scope
 * @returns {string} a key equal for the same scope in both analyses
 */
const blockOf = (scope) =>
	scope.block === undefined
		? `${scope.blockType}@${scope.blockStart}`
		: `${scope.block.type}@${startOf(scope.block)}`;

/**
 * Such a scope changes no resolution, and the built-in analyser skips opening
 * one where eslint-scope always does — so both trees are pruned of them.
 * @param {AnyScope} scope a scope
 * @returns {boolean} true when it can be dropped without changing resolution
 */
const bindsNothing = (scope) =>
	(scope.type === "block" || scope.type === "switch") &&
	scope.variables.length === 0;

/**
 * @param {AnyScope} scope scope to normalize
 * @returns {NormalizedScope} a plain, comparable view of it
 */
const normalizeScope = (scope) => {
	/** @type {NormalizedScope[]} */
	const children = [];
	for (const child of scope.childScopes) {
		const normalized = normalizeScope(child);
		if (bindsNothing(child)) children.push(...normalized.children);
		else children.push(normalized);
	}
	return {
		type: scope.type,
		block: blockOf(scope),
		variables: scope.variables.map((variable) => ({
			name: variable.name,
			// `arguments` is implicit, so it declares no identifier
			identifiers: variable.identifiers.map(startOf).sort(ascending),
			// the two walk a pattern in a different order, and read what stands in
			// nested defaults or a loop's head once more, so compare as a set
			references: [
				...new Set(
					variable.references.map((reference) => startOf(reference.identifier))
				)
			].sort(ascending)
		})),
		children
	};
};

/**
 * What webpack acts on, and insensitive to tree shape and walk order.
 * @param {AnyScope} root the outermost scope
 * @param {AnyReference[]} free the references that resolved to no binding
 * @returns {Record<number, string[]>} offset of each identifier read, to what it resolved to
 */
const resolutions = (root, free) => {
	/** @type {Map<number, Set<string>>} */
	const read = new Map();
	/**
	 * @param {AnyReference} reference reference to record
	 * @returns {void}
	 */
	const add = ({ identifier, resolved }) => {
		const start = startOf(identifier);
		const bindings = read.get(start) || new Set();
		read.set(start, bindings);
		bindings.add(
			resolved
				? `${resolved.scope.type}@${blockOf(resolved.scope)}:${resolved.name}`
				: "free"
		);
	};
	/**
	 * @param {AnyScope} scope scope to walk
	 * @returns {void}
	 */
	const walk = (scope) => {
		for (const { references } of scope.variables) {
			for (const reference of references) add(reference);
		}
		for (const child of scope.childScopes) walk(child);
	};
	walk(root);
	for (const reference of free) add(reference);
	/** @type {Record<number, string[]>} */
	const out = {};
	for (const [start, bindings] of read) out[start] = [...bindings].sort();
	return out;
};

/**
 * @param {AnyScope} root the outermost scope
 * @param {AnyReference[]} free the references that resolved to no binding
 * @returns {NormalizedAnalysis} the analysis, normalized
 */
const normalize = (root, free) => ({
	tree: normalizeScope(root),
	resolutions: resolutions(root, free)
});

/**
 * @param {ScopeAnalysis} analysis an analysis
 * @returns {NormalizedAnalysis} it, normalized
 */
const normalizeOurs = ({ globalScope, unresolvedReferences }) =>
	normalize(/** @type {AnyScope} */ (globalScope), unresolvedReferences);

/**
 * The scopes a parse logs, where they part from those a walk of its tree logs
 * and, where this Node.js runs it, from eslint-scope's.
 * @param {string} source a program
 * @param {"module" | "script"} sourceType what to read it as
 * @returns {Report[]} what differs, or nothing where the parser refuses it
 */
const scopeFindings = (source, sourceType) => {
	/** @type {Report[]} */
	const reports = [];
	/**
	 * @param {string} other what the analysis is held to
	 * @param {string} ours the logged analysis
	 * @param {string} theirs the other one
	 * @returns {void}
	 */
	const compare = (other, ours, theirs) => {
		if (ours === theirs) return;
		let at = 0;
		while (ours[at] === theirs[at]) at++;
		at = Math.max(0, at - EXCERPT / 2);
		reports.push({
			relation: SCOPE_RELATION,
			what: `scopes otherwise than ${other}`,
			repro: `    ${ours.slice(at, at + EXCERPT)}\n      ${other}: ${theirs.slice(at, at + EXCERPT)}`
		});
	};
	try {
		const program = parseProgram(source, 0, { sourceType, scopes: reusedLog });
		if (program === undefined) return reports;
		const logged = analyzeScope(program, true);
		const ours = normalizeOurs(logged);
		// Read before the next parse takes the tree's place.
		const reference = supportsEslintScope()
			? /** @type {GlobalScope} */ (
					// lazy: on a node the suite skips, loading the reference is what throws
					require("eslint-scope").analyze(
						// eslint-scope reads `range` to tell a function's parameter
						// list from its body, which the tree's ESTree objects carry
						/** @type {Program} */ (toEstreeObject(program)),
						REFERENCE_OPTIONS
					).globalScope
				)
			: undefined;
		if (reference !== undefined) {
			compare(
				"eslint-scope",
				JSON.stringify(ours),
				JSON.stringify(
					normalize(/** @type {AnyScope} */ (reference), reference.through)
				)
			);
		}
		// A tree parsed without `scopes` is logged by a walk.
		const walked = analyzeScope(
			/** @type {number} */ (parseProgram(source, 0, { sourceType })),
			true
		);
		compare(
			"a walk",
			JSON.stringify([ours, [...logged.shorthandIdentifierStarts].sort()]),
			JSON.stringify([
				normalizeOurs(walked),
				[...walked.shorthandIdentifierStarts].sort()
			])
		);
	} catch (err) {
		// Which walk runs out of stack first is the engine's.
		if (!isStackOverflow(err)) throw err;
	}
	return reports;
};

/**
 * Every scope of an analysis, a line each in walk order, numbered and indented
 * under the scope it is in, then a line per binding: where it is declared and,
 * after `<-`, each reference as its start and the number of the scope it is in.
 * @param {ScopeAnalysis} analysis an analysis
 * @returns {string} its text, ending in the free references
 */
const scopesText = ({ globalScope, unresolvedReferences }) => {
	/** @type {string[]} */
	const out = [];
	/** @type {Map<Scope, number>} */
	const numbers = new Map();
	/**
	 * @param {Scope} scope a scope to number, then those in it
	 * @returns {void}
	 */
	const number = (scope) => {
		numbers.set(scope, numbers.size);
		for (const child of scope.childScopes) number(child);
	};
	/**
	 * @param {Reference} reference a reference
	 * @returns {string} where it starts and the scope it is in
	 */
	const at = ({ identifier, from }) =>
		`${identifier.start}#${numbers.get(from)}`;
	/**
	 * @param {Scope} scope a scope to write, then those in it
	 * @param {string} indent what its lines start with
	 * @returns {void}
	 */
	const write = (scope, indent) => {
		out.push(`${indent}#${numbers.get(scope)} ${scope.type} ${blockOf(scope)}`);
		for (const { name, identifiers, references } of scope.variables) {
			const declared = identifiers.map(({ start, end }) => `[${start},${end}]`);
			out.push(
				[`${indent}  ${name}`, ...declared].join(" ") +
					(references.length === 0 ? "" : ` <- ${references.map(at).join(" ")}`)
			);
		}
		for (const child of scope.childScopes) write(child, `${indent}  `);
	};
	number(globalScope);
	write(globalScope, "");
	if (unresolvedReferences.length !== 0) {
		out.push(
			`free: ${unresolvedReferences
				.map((one) => `${one.identifier.name} ${at(one)}`)
				.join(", ")}`
		);
	}
	return out.join("\n");
};

module.exports = { SCOPE_RELATION, scopeFindings, scopesText };
