/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Haijie Xie @hai-x
*/

"use strict";

const isDependencyKind = require("../../graph/isDependencyKind");
const { Field, NodeType, Part } = require("../../javascript/syntax").parser;
const { isInlinedUsedName } = require("../../optimize/InlineExports");

/** @import Dependency from "../../graph/Dependency.js" */
/** @import Module from "../../module/Module.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import JavascriptParser, { JavascriptNodeReader } from "../../javascript/JavascriptParser.js" */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import CommonJsFullRequireDependency from "../commonjs/CommonJsFullRequireDependency.js" */
/** @import CommonJsRequireDependency from "../commonjs/CommonJsRequireDependency.js" */
/** @import ESMEvaluatedImportSpecifierDependency from "./ESMEvaluatedImportSpecifierDependency.js" */
/** @import ESMImportSpecifierDependency from "./ESMImportSpecifierDependency.js" */
/** @import ImportDependency from "../import/ImportDependency.js" */

// Tuple-encoded boolean formula over guard dependencies. Split into per-shape
// aliases so the recursive references resolve through array/object types.
// `v` = dependency-liveness atom, `p` = `"x" in ns` presence atom.
/** @typedef {["v", Dependency]} GuardAtom */
/** @typedef {["p", ESMEvaluatedImportSpecifierDependency]} GuardPresenceAtom */
/** @typedef {["?"]} GuardUnknown */
/** @typedef {["!", GuardFormula]} GuardNot */
/** @typedef {["&&" | "||" | "??", GuardFormula, GuardFormula]} GuardLogical */
/** @typedef {GuardAtom | GuardPresenceAtom | GuardUnknown | GuardNot | GuardLogical} GuardFormula */
/** @typedef {{ formula: GuardFormula, value: boolean }} DependencyGuard branch guard: the dependency is live only when the formula evaluates to `value` */
/** @typedef {ESMImportSpecifierDependency | CommonJsRequireDependency | CommonJsFullRequireDependency | ImportDependency} GuardableDependency */

/**
 * A guard frame pushed onto `parser.state.guardStack` for the duration of one
 * conditional branch body. Carries the `"x" in ns` presence guards and/or the
 * dead-branch dependency guard for that branch.
 * @typedef {object} GuardFrame
 * @property {JavascriptNodeReader=} path the reader of `node`
 * @property {number=} node the conditional test (for the lazily built formula)
 * @property {number=} depStart dependency count before the test was walked
 * @property {boolean=} condition branch truthiness the dependency guard is live for
 * @property {GuardFormula | null=} formula memoized dependency-guard formula (null = no knowable atom)
 * @property {GuardFormula | null=} presenceFormula memoized presence formula (null = no presence atom)
 */

// Tri-state truthiness: UNKNOWN means not statically known.
const UNKNOWN = 0;
const FALSE = 1;
const TRUE = 2;

/**
 * @param {number} t tri-state value
 * @returns {number} negated tri-state
 */
const flip = (t) => (t === TRUE ? FALSE : t === FALSE ? TRUE : UNKNOWN);

/**
 * @param {boolean} b boolean
 * @returns {number} tri-state value
 */
const fromBool = (b) => (b ? TRUE : FALSE);

/**
 * Build a liveness formula from a conditional test, read by id.
 * @param {JavascriptNodeReader} path the reader of the test
 * @param {number} test the conditional test
 * @param {Map<number, ESMImportSpecifierDependency>} depByRangeStart import-specifier deps in the test, keyed by range start
 * @returns {GuardFormula | null} formula, or null when it has no knowable atom
 */
const buildLivenessFormulaNode = (path, test, depByRangeStart) => {
	/**
	 * @param {number} node the node
	 * @returns {GuardFormula} formula node
	 */
	const build = (node) => {
		const type = path.type(node);
		if (type === NodeType.UnaryExpression) {
			if (path.textOf(Part.operator, node) === "!") {
				return ["!", build(path.field(0, Field.argument, node))];
			}
		} else if (type === NodeType.LogicalExpression) {
			const operator =
				/** @type {"&&" | "||" | "??"} */
				(path.textOf(Part.operator, node));
			return [
				operator,
				build(path.field(0, Field.left, node)),
				build(path.field(0, Field.right, node))
			];
		}
		const dep = depByRangeStart.get(path.start(node));
		return dep && dep.range[1] === path.end(node) ? ["v", dep] : ["?"];
	};

	const formula = build(test);
	return hasAtom(formula) ? formula : null;
};

/**
 * @param {GuardFormula} formula formula
 * @returns {boolean} true when the formula contains at least one atom
 */
const hasAtom = (formula) => {
	switch (formula[0]) {
		case "v":
		case "p":
			return true;
		case "!":
			return hasAtom(formula[1]);
		case "&&":
		case "||":
		case "??":
			return hasAtom(formula[1]) || hasAtom(formula[2]);
		default:
			return false;
	}
};

/**
 * @param {GuardFormula} formula formula
 * @param {ModuleGraph} moduleGraph module graph
 * @param {RuntimeSpec} runtime runtime
 * @returns {{ t: number, n: number }} truthy `t` and null `n` tri-states
 */
const evalLivenessFormula = (formula, moduleGraph, runtime) => {
	switch (formula[0]) {
		case "v": {
			const dep = /** @type {ESMImportSpecifierDependency} */ (formula[1]);
			const module = moduleGraph.getModule(dep);
			if (!module) return { t: UNKNOWN, n: UNKNOWN };
			const used = moduleGraph
				.getExportsInfo(module)
				.getUsedName(dep.getIds(moduleGraph), runtime);
			// Only a bare inlined primitive is knowable; a property suffix is not.
			if (!isInlinedUsedName(used) || used.suffix.length !== 0) {
				return { t: UNKNOWN, n: UNKNOWN };
			}
			const value = used.value;
			const nullish = value.kind === "null" || value.kind === "undefined";
			return {
				t: fromBool(!nullish && Boolean(value.value)),
				n: fromBool(nullish)
			};
		}
		case "!":
			// `!x` always yields a boolean -> never nullish.
			return {
				t: flip(evalLivenessFormula(formula[1], moduleGraph, runtime).t),
				n: FALSE
			};
		case "&&": {
			const l = evalLivenessFormula(formula[1], moduleGraph, runtime);
			const r = evalLivenessFormula(formula[2], moduleGraph, runtime);
			const t =
				l.t === FALSE || r.t === FALSE
					? FALSE
					: l.t === TRUE && r.t === TRUE
						? TRUE
						: UNKNOWN;
			return { t, n: UNKNOWN };
		}
		case "||": {
			const l = evalLivenessFormula(formula[1], moduleGraph, runtime);
			const r = evalLivenessFormula(formula[2], moduleGraph, runtime);
			const t =
				l.t === TRUE || r.t === TRUE
					? TRUE
					: l.t === FALSE && r.t === FALSE
						? FALSE
						: UNKNOWN;
			return { t, n: UNKNOWN };
		}
		case "??": {
			const l = evalLivenessFormula(formula[1], moduleGraph, runtime);
			const r = evalLivenessFormula(formula[2], moduleGraph, runtime);
			// `l ?? r` is l when l non-nullish, else r.
			const t =
				l.n === FALSE ? l.t : l.n === TRUE ? r.t : l.t === r.t ? l.t : UNKNOWN;
			return { t, n: UNKNOWN };
		}
		default:
			return { t: UNKNOWN, n: UNKNOWN };
	}
};

/**
 * Whether any guard proves its branch dead.
 * @param {DependencyGuard[]} guards dependency guards
 * @param {ModuleGraph} moduleGraph module graph
 * @param {RuntimeSpec} runtime runtime
 * @returns {boolean} true when a test is provably the opposite of its branch
 */
const isDeadByGuards = (guards, moduleGraph, runtime) => {
	for (const guard of guards) {
		const t = evalLivenessFormula(guard.formula, moduleGraph, runtime).t;
		if (t !== UNKNOWN && t !== (guard.value ? TRUE : FALSE)) return true;
	}
	return false;
};

/**
 * Builds (once) the liveness formula for a frame from the import specifier deps
 * created while walking the test.
 * @param {JavascriptParser} parser the parser
 * @param {GuardFrame} frame guard frame
 * @returns {GuardFormula | null} formula, or null when it has no knowable atom
 */
const buildFrameLivenessFormula = (parser, frame) => {
	const deps = /** @type {Module} */ (parser.state.module).dependencies;
	/** @type {Map<number, ESMImportSpecifierDependency>} */
	const depByRangeStart = new Map();
	for (let i = /** @type {number} */ (frame.depStart); i < deps.length; i++) {
		const dep = deps[i];
		// Exclude `"x" in ns` evaluated deps; those feed the presence formula only.
		if (
			isDependencyKind(dep, "esm-import-specifier") &&
			!dep.is("esm-evaluated-import-specifier") &&
			dep.range
		) {
			depByRangeStart.set(dep.range[0], dep);
		}
	}
	return buildLivenessFormulaNode(
		/** @type {JavascriptNodeReader} */ (frame.path),
		/** @type {number} */ (frame.node),
		depByRangeStart
	);
};

/**
 * Build a presence formula from a conditional test, read by id. Statically
 * decided `||`/`??` operands are folded away, so the result holds only
 * `"x" in ns` presence atoms (plus `&&`/`!`).
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of the test
 * @param {number} test the conditional test
 * @param {Map<number, ESMEvaluatedImportSpecifierDependency>} depByRangeStart in-operator deps in the test, keyed by range start
 * @returns {GuardFormula | null} formula, or null when it has no presence atom
 */
const buildPresenceFormulaNode = (parser, path, test, depByRangeStart) => {
	/**
	 * @param {number} node the node
	 * @returns {boolean | undefined} the operand's value, when known
	 */
	const asBool = (node) => parser.evaluateExpression(node).asBool();
	/**
	 * @param {number} node the node
	 * @returns {GuardFormula} formula node
	 */
	const build = (node) => {
		const type = path.type(node);
		if (type === NodeType.UnaryExpression) {
			if (path.textOf(Part.operator, node) === "!") {
				return ["!", build(path.field(0, Field.argument, node))];
			}
		} else if (type === NodeType.LogicalExpression) {
			const operator = path.textOf(Part.operator, node);
			const left = path.field(0, Field.left, node);
			const right = path.field(0, Field.right, node);
			if (operator === "&&") return ["&&", build(left), build(right)];
			if (operator === "||") {
				if (asBool(left) === false) return build(right);
				if (asBool(right) === false) return build(left);
				return ["?"];
			}
			const nullish = parser.evaluateExpression(left).asNullish();
			if (nullish === true) return build(right);
			if (nullish === false) return build(left);
			return ["?"];
		}
		const dep = depByRangeStart.get(path.start(node));
		return dep && dep.range[1] === path.end(node) ? ["p", dep] : ["?"];
	};

	const formula = build(test);
	return hasAtom(formula) ? formula : null;
};

/**
 * Whether a presence formula guarantees `ns.member` is present. "Must be truthy"
 * semantics: the member is guaranteed when some `"member" in ns` atom must hold
 * for the branch condition. Statically-dead branches never reach here - the
 * parser eliminates them before the branch body is walked.
 * @param {GuardFormula} formula presence formula
 * @param {string} name namespace binding name
 * @param {string} member member key
 * @param {boolean} needTruthy whether the formula must be truthy
 * @returns {boolean} true when the member is guaranteed present
 */
const evalPresenceFormula = (formula, name, member, needTruthy) => {
	switch (formula[0]) {
		case "p": {
			const dep = formula[1];
			return (
				needTruthy &&
				dep.directImport === true &&
				dep.name === name &&
				dep.ids.length === 1 &&
				dep.ids[0] === member
			);
		}
		case "!":
			return evalPresenceFormula(formula[1], name, member, !needTruthy);
		case "&&":
			return (
				needTruthy &&
				(evalPresenceFormula(formula[1], name, member, true) ||
					evalPresenceFormula(formula[2], name, member, true))
			);
		default:
			return false;
	}
};

/**
 * Builds (once) the presence formula for a frame from the in-operator deps
 * created while walking the test.
 * @param {JavascriptParser} parser the parser
 * @param {GuardFrame} frame guard frame
 * @returns {GuardFormula | null} formula, or null when it has no presence atom
 */
const buildFramePresenceFormula = (parser, frame) => {
	const deps = /** @type {Module} */ (parser.state.module).dependencies;
	/** @type {Map<number, ESMEvaluatedImportSpecifierDependency>} */
	const depByRangeStart = new Map();
	for (let i = /** @type {number} */ (frame.depStart); i < deps.length; i++) {
		const dep = deps[i];
		if (isDependencyKind(dep, "esm-evaluated-import-specifier") && dep.range) {
			depByRangeStart.set(dep.range[0], dep);
		}
	}
	return buildPresenceFormulaNode(
		parser,
		/** @type {JavascriptNodeReader} */ (frame.path),
		/** @type {number} */ (frame.node),
		depByRangeStart
	);
};

/**
 * Whether an active presence guard proves `ns.member` present, suppressing
 * export-presence errors. Each frame is evaluated against its branch condition,
 * so the `else` of `if (!("x" in ns))` also guards `ns.x`.
 * @param {JavascriptParser} parser the parser
 * @param {GuardFrame[]} stack the guard stack
 * @param {string} name namespace binding name
 * @param {string} member member key
 * @returns {boolean} true when a guard proves the member present
 */
const isPresentByGuards = (parser, stack, name, member) => {
	for (let i = stack.length - 1; i >= 0; i--) {
		const frame = stack[i];
		if (frame.depStart === undefined) continue;
		let formula = frame.presenceFormula;
		if (formula === undefined) {
			formula = frame.presenceFormula = buildFramePresenceFormula(
				parser,
				frame
			);
		}
		if (
			formula !== null &&
			evalPresenceFormula(
				formula,
				name,
				member,
				/** @type {boolean} */ (frame.condition)
			)
		) {
			return true;
		}
	}
	return false;
};

/**
 * Tags a freshly created dependency with the active dependency guards.
 * @param {JavascriptParser} parser the parser
 * @param {GuardableDependency} dep the dependency
 */
const attachDependencyGuards = (parser, dep) => {
	const stack = parser.state.guardStack;
	if (stack === undefined || stack.length === 0) return;
	/** @type {DependencyGuard[] | undefined} */
	let guards;
	for (const frame of stack) {
		if (frame.depStart === undefined) continue;
		let formula = frame.formula;
		if (formula === undefined) {
			formula = frame.formula = buildFrameLivenessFormula(parser, frame);
		}
		if (formula === null) continue;
		(guards || (guards = [])).push({
			formula,
			value: /** @type {boolean} */ (frame.condition)
		});
	}
	if (guards !== undefined) dep.branchGuards = guards;
};

module.exports.attachDependencyGuards = attachDependencyGuards;
module.exports.isDeadByGuards = isDeadByGuards;
module.exports.isPresentByGuards = isPresentByGuards;
