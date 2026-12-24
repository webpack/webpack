/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const fs = require("fs");

/**
 * One distinct bug a run found, which the `Fuzz` workflow files.
 * @typedef {object} FuzzReport
 * @property {string} finding what broke, as `<relation> [<preset>]`, or `crash: <message>`
 * @property {string} body a Markdown report showing the source and what broke
 */

/**
 * One relation a source breaks.
 * @typedef {object} Broken
 * @property {string} relation what broke
 * @property {string} preset the print options it broke under
 * @property {string} what how it broke
 */

// How many times a finding's source is tried smaller before it stands as found.
const SHRINK_BUDGET = 400;

/**
 * @param {string} name an environment variable
 * @param {number} fallback what an unset variable means
 * @returns {number} the positive integer it holds
 */
const countFrom = (name, fallback) => {
	const raw = process.env[name];
	if (raw === undefined || raw === "") return fallback;
	const count = Number(raw);
	if (!Number.isSafeInteger(count) || count < 1) {
		throw new Error(`${name} must be a positive integer, not ${raw}`);
	}
	return count;
};

/**
 * @param {string} name the environment variable picking a seed, or `random`
 * @param {number[]} fallback the seeds an unset variable means
 * @returns {number[]} the seeds to run
 */
const seedsFrom = (name, fallback) => {
	const raw = process.env[name];
	if (!raw) return fallback;
	return [raw === "random" ? Math.floor(Math.random() * 2 ** 31) : Number(raw)];
};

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
 * @template T
 * @param {T} error what a source threw outside any relation
 * @returns {string} the first line of its message, which one report files
 */
const crashName = (error) => {
	const message = error instanceof Error ? error.message : String(error);
	return `crash: ${message.split("\n", 1)[0].slice(0, 80)}`;
};

/**
 * Adds findings to the file `FUZZ_REPORT` names, where it names one.
 * @param {readonly FuzzReport[]} reports the findings
 * @returns {void}
 */
const addFuzzReports = (reports) => {
	const file = process.env.FUZZ_REPORT;
	if (!file || reports.length === 0) return;
	/** @type {FuzzReport[]} */
	const previous = fs.existsSync(file)
		? JSON.parse(fs.readFileSync(file, "utf8"))
		: [];
	fs.writeFileSync(file, JSON.stringify([...previous, ...reports]));
};

/**
 * @param {string} seed what names the run
 * @param {string} source the source, cut down
 * @param {Broken} broken what it breaks
 * @returns {FuzzReport} its report
 */
const reportOf = (seed, source, { relation, preset, what }) => ({
	finding: `${relation} [${preset}]`,
	body: [
		`${seed} generated a source that breaks this, cut down to:`,
		codeBlock(source),
		"As a JSON string, every character visible:",
		codeBlock(JSON.stringify(source)),
		"What broke:",
		codeBlock(what)
	].join("\n\n")
});

/**
 * Cut an input down while it still breaks: drop chunks from half its length
 * down to one character, then spell each letter `a` and each digit `0`, keeping
 * each change that still breaks it, so one defect cuts down to one input.
 * @param {string} source the input
 * @param {(source: string) => boolean | Promise<boolean>} breaks whether a cut still breaks
 * @returns {Promise<string>} the smallest cut found within the budget
 */
const shrink = async (source, breaks) => {
	let current = source;
	let budget = SHRINK_BUDGET;
	for (
		let size = Math.ceil(current.length / 2);
		size >= 1 && budget > 0;
		size = size === 1 ? 0 : Math.ceil(size / 2)
	) {
		for (let at = 0; at < current.length && budget > 0;) {
			const cut = current.slice(0, at) + current.slice(at + size);
			budget--;
			if (cut !== current && (await breaks(cut))) {
				current = cut;
			} else {
				at += size;
			}
		}
	}
	for (let at = 0; at < current.length && budget > 0; at++) {
		const char = current[at];
		const plain = /[a-z]/i.test(char) ? "a" : /\d/.test(char) ? "0" : char;
		if (plain === char) continue;
		const respelled = current.slice(0, at) + plain + current.slice(at + 1);
		budget--;
		if (await breaks(respelled)) current = respelled;
	}
	return current;
};

/**
 * Searches sources for relations they break, each distinct one reported once
 * with its source cut down.
 * @param {string} seed what names the run
 * @param {() => string} next the next source per call
 * @param {(source: string) => Broken[]} read every relation a source breaks
 * @param {{ sources: number, findings: number }} limits how many sources to read and findings to stop at
 * @returns {Promise<FuzzReport[]>} the findings
 */
const searchFindings = async (seed, next, read, { sources, findings }) => {
	/**
	 * @param {string} source a source
	 * @returns {Broken[]} what it breaks, a crash being one
	 */
	const broken = (source) => {
		try {
			return read(source);
		} catch (err) {
			const error = /** @type {Error} */ (err);
			return [
				{ relation: crashName(error), preset: "any", what: `${error.stack}` }
			];
		}
	};
	/** @type {Set<string>} */
	const seen = new Set();
	/** @type {FuzzReport[]} */
	const reports = [];
	for (let i = 0; i < sources && reports.length < findings; i++) {
		const source = next();
		for (const { relation, preset } of broken(source)) {
			const key = `${relation} [${preset}]`;
			if (seen.has(key) || reports.length >= findings) continue;
			seen.add(key);
			/**
			 * @param {Broken} one a relation broken
			 * @returns {boolean} whether it is the one found
			 */
			const same = (one) => one.relation === relation && one.preset === preset;
			const cut = await shrink(source, (smaller) => broken(smaller).some(same));
			reports.push(
				reportOf(seed, cut, /** @type {Broken} */ (broken(cut).find(same)))
			);
		}
	}
	addFuzzReports(reports);
	return reports;
};

module.exports = {
	addFuzzReports,
	codeBlock,
	countFrom,
	crashName,
	reportOf,
	searchFindings,
	seedsFrom,
	shrink
};
