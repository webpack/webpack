/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const fs = require("fs");
const fc = require("fast-check");
const { invariantFindings } = require("./syntaxInvariants");

/** @import { InvariantFinding, SyntaxInvariants } from "./syntaxInvariants/index.js" */

/**
 * A finding the syntax is known to report on some generated sources.
 * @typedef {object} KnownFinding
 * @property {string} relation the relation it breaks
 * @property {string} contains text its repro holds
 * @property {string[]=} presets the presets it shows under, every one where absent
 * @property {((source: string) => boolean)=} when whether the source it shows in is one it explains, every source where absent
 * @property {string} why why it is no bug
 */

/**
 * The options one fuzz run takes.
 * @typedef {object} FuzzOptions
 * @property {readonly KnownFinding[]=} known findings that are no bug
 * @property {number=} maxLength the most pieces one source joins
 */

/**
 * One distinct bug a run found: what the Fuzz workflow files as one issue.
 * @typedef {object} FuzzReport
 * @property {string} finding what broke, as `<relation> [<preset>]`, or `crash: <message>`
 * @property {string} body a Markdown report showing the source and what broke
 */

/**
 * The seed CI replays; `FUZZ_SEED` picks another and `FUZZ_RUNS` searches longer.
 */
const SEED = 7;
const RUNS = 1000;

/**
 * @param {string | undefined} value an environment variable
 * @param {number} fallback what an unset variable means
 * @returns {number} the number it holds
 */
const numberFrom = (value, fallback) => {
	if (value === undefined || value === "") return fallback;
	const number = Number(value);
	if (!Number.isInteger(number)) {
		throw new Error(`Expected an integer, got ${JSON.stringify(value)}`);
	}
	return number;
};

/**
 * @param {InvariantFinding} finding what broke
 * @returns {string} the relation and preset it broke, which one issue files
 */
const findingName = ({ preset, report }) => `${report.relation} [${preset}]`;

/**
 * @param {ThrownValue} error what a source threw outside any relation
 * @returns {string} the first line of its message, which one issue files
 */
const crashName = (error) => {
	const message = error instanceof Error ? error.message : String(error);
	return `crash: ${message.split("\n", 1)[0].slice(0, 80)}`;
};

/**
 * @param {string} source the generated source the findings are for
 * @param {readonly InvariantFinding[]} findings what broke
 * @param {readonly KnownFinding[]} known findings that are no bug
 * @returns {InvariantFinding[]} each finding no known entry explains
 */
const unexplainedFindings = (source, findings, known) =>
	findings.filter(({ preset, report }) =>
		known.every(
			(entry) =>
				!(
					entry.relation === report.relation &&
					report.repro.includes(entry.contains) &&
					(entry.presets === undefined || entry.presets.includes(preset)) &&
					(entry.when === undefined || entry.when(source))
				)
		)
	);

/**
 * What a generated source broke that no known finding explains.
 */
class FindingsError extends Error {
	/**
	 * @param {InvariantFinding[]} findings each unexplained finding
	 */
	constructor(findings) {
		super(
			findings
				.map(({ preset, report }) =>
					[`${report.relation} [${preset}] ${report.what}`, report.repro].join(
						"\n"
					)
				)
				.join("\n\n")
		);
		this.name = "FindingsError";
		this.findings = findings;
	}
}

/**
 * @param {string} text what a Markdown code block shows
 * @returns {string} the block, its fence longer than any backtick run inside
 */
const codeBlock = (text) => {
	const runs = text.match(/`+/g) || [];
	const longest = Math.max(2, ...runs.map((run) => run.length));
	const fence = "`".repeat(longest + 1);
	return `${fence}\n${text}\n${fence}`;
};

/**
 * @param {() => string} read prints something
 * @returns {string} what it printed as a JSON string, or what it threw
 */
const shown = (read) => {
	try {
		return JSON.stringify(read());
	} catch (error) {
		return `threw ${error instanceof Error ? error.message : String(error)}`;
	}
};

/**
 * What a printer finding's preset prints of the whole source, and of that
 * print again, so the issue shows the outputs a repro only cuts from.
 * @param {SyntaxInvariants} syntax the syntax's answers
 * @param {string} source the shrunk source
 * @param {InvariantFinding} finding what broke
 * @returns {string[]} Markdown lines, none for a parse finding or a cut source
 */
const printedLines = (syntax, source, { label, preset, report }) => {
	if (label !== "fuzz" || preset === "parse") return [];
	const printer = syntax.printers(source).find(({ name }) => name === preset);
	if (printer === undefined) return [];
	const pass = report.again;
	// The relation's own second pass where it ran one, as a reprint never moves it.
	const reprint = pass ? () => pass.text : printer.reprint || printer.minify;
	/** @type {string | null} */
	let printed = null;
	/** @type {string | null} */
	let again = null;
	try {
		printed = printer.minify(source);
		again = reprint(printed);
	} catch (_error) {
		// `shown` below reports what threw.
	}
	const lines = [
		`Printed under \`${preset}\`, then ${pass ? pass.pass : "printed"} again, as JSON strings:`,
		codeBlock(
			[
				`source:  ${JSON.stringify(source)}`,
				`printed: ${shown(() => printer.minify(source))}`,
				`again:   ${shown(() => reprint(/** @type {string} */ (printed)))}`
			].join("\n")
		)
	];
	if (printed !== null && again !== null && printed !== again) {
		let at = 0;
		while (at < printed.length && printed[at] === again[at]) at++;
		lines.push(
			`The two prints part at offset ${at}: ${JSON.stringify(printed.slice(at, at + 40))} became ${JSON.stringify(again.slice(at, at + 40))}.`
		);
	}
	return lines;
};

/**
 * @param {SyntaxInvariants} syntax the syntax's answers
 * @param {string} source the shrunk source that broke the invariants
 * @param {ThrownValue} error what the property threw on it
 * @param {number} seed the seed the run took
 * @returns {string} a Markdown report showing the source and what broke
 */
const fuzzReport = (syntax, source, error, seed) => {
	const lines = [
		`Seed ${seed} generated a source that breaks the invariants.`,
		"#### Source",
		codeBlock(source),
		"As a JSON string, every character visible:",
		codeBlock(JSON.stringify(source)),
		"#### What broke"
	];
	if (error instanceof FindingsError) {
		for (const finding of error.findings) {
			const { preset, report } = finding;
			const where = finding.label === "fuzz" ? "" : ` (${finding.label})`;
			lines.push(
				`##### \`${report.relation}\` under \`${preset}\`: ${report.what}${where}`,
				codeBlock(report.repro),
				...printedLines(syntax, source, finding)
			);
		}
	} else {
		// A crash shows where it came from.
		lines.push(codeBlock(String(error instanceof Error ? error.stack : error)));
	}
	return lines.join("\n\n");
};

/**
 * Joins random sequences of a syntax's pieces into sources and holds each to
 * the invariants its fixtures are held to; a failure shrinks to the shortest.
 * `FUZZ_FINDINGS` searches on past a failure for that many distinct ones, each
 * a relation and preset or a crash no earlier one named, and `FUZZ_SIZE=max`
 * joins up to `maxLength` pieces where fast-check stops at ten.
 * @param {SyntaxInvariants} syntax the syntax's answers
 * @param {readonly string[]} pieces what a source is joined from
 * @param {FuzzOptions=} options the known findings and source length
 * @returns {void}
 */
const fuzzSyntax = (syntax, pieces, options = {}) => {
	const { known = [], maxLength = 32 } = options;
	const seed = numberFrom(process.env.FUZZ_SEED, SEED);
	const numRuns = numberFrom(process.env.FUZZ_RUNS, RUNS);
	const most = numberFrom(process.env.FUZZ_FINDINGS, 1);
	// fast-check joins at most ten pieces unless asked for the whole length.
	const size = process.env.FUZZ_SIZE === "max" ? "max" : undefined;
	/** @type {Set<string>} */
	const named = new Set();
	/** @type {FuzzReport[]} */
	const reports = [];
	while (reports.length < most) {
		const details = fc.check(
			fc.property(
				fc
					.array(fc.constantFrom(...pieces), { maxLength, size })
					.map((parts) => parts.join("")),
				(source) => {
					/** @type {InvariantFinding[]} */
					let findings;
					try {
						findings = invariantFindings(syntax, [["fuzz", source]]);
					} catch (error) {
						if (named.has(crashName(error))) return;
						throw error;
					}
					const left = unexplainedFindings(source, findings, known).filter(
						(finding) => !named.has(findingName(finding))
					);
					if (left.length > 0) throw new FindingsError(left);
				}
			),
			{ seed, numRuns }
		);
		if (!details.failed) break;
		const [source] = /** @type {[string]} */ (details.counterexample);
		const error = details.errorInstance;
		if (!(error instanceof FindingsError)) {
			const name = crashName(error);
			named.add(name);
			reports.push({
				finding: name,
				body: fuzzReport(syntax, source, error, seed)
			});
			continue;
		}
		// One source can break several relations: each gets a report of its own.
		/** @type {Map<string, InvariantFinding[]>} */
		const groups = new Map();
		for (const finding of error.findings) {
			const name = findingName(finding);
			const group = groups.get(name);
			if (group === undefined) groups.set(name, [finding]);
			else group.push(finding);
		}
		for (const [name, findings] of groups) {
			if (reports.length >= most) break;
			named.add(name);
			reports.push({
				finding: name,
				body: fuzzReport(syntax, source, new FindingsError(findings), seed)
			});
		}
	}
	if (reports.length === 0) return;
	// The Fuzz workflow files each one as an issue of its own.
	if (process.env.FUZZ_REPORT) {
		fs.writeFileSync(process.env.FUZZ_REPORT, JSON.stringify(reports));
	}
	throw new Error(
		reports.map(({ finding, body }) => `${finding}\n\n${body}`).join("\n\n")
	);
};

module.exports = { fuzzSyntax };
