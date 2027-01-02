/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The migration report: which functions compile strict as they are, which only
 * dynamic, and the first annotation or rewrite each of those needs.
 * `node tooling/ironclad/dynamic/report.js <file or directory>…`, with
 * `--summary` for the totals alone and `--json` for a program to read.
 */

const fs = require("fs");
const path = require("path");
const syntax = require("../../../lib/javascript/syntax");

const { compile } = require("../compile");
const { withoutLeftOut } = require("../impls");
const { explainStatics } = require("../static-methods");
const { placeIn, placesOf: writtenPlacesOf, withTags } = require("../tags");
const { checkSubset, emptyFacts, lineStartsOf } = require("../typecheck");
const { NEEDS_TYPES, causeOf } = require("./automatic");
const { readStrict, takeDynamic } = require("./boundary");
const { lowerProgram } = require("./lower");
const { LENT_REQUEST } = require("./modes");
const { fieldOf, listOf } = require("./scopes");
const { Surface } = require("./surface");

const { Field, NodeType } = syntax.parser;

/** @import { JavascriptPath } from "../../../lib/javascript/syntax-parser.js" */
/** @import { FileTrial } from "../compile.js" */
/** @import { Choice } from "./automatic.js" */
/** @import { Unit } from "./lower.js" */

/**
 * Why something does not compile strict.
 * @typedef {object} Cause
 * @property {number} line where, 1-based
 * @property {number} column where, 1-based
 * @property {string | null} rule the broken rule's id of `SUBSET.md`, `null` for what the compiler refuses itself
 * @property {string} message what it needs
 * @property {string} source what is written there
 */

/**
 * @typedef {object} FunctionReport
 * @property {string} name its name, `Class.method` for a method
 * @property {number} line where it starts, 1-based
 * @property {"strict" | "dynamic" | "none"} mode the strictest mode it compiles in
 * @property {boolean} crosses whether a dynamic file may call it while it is strict
 * @property {Cause | null} cause the first thing that keeps it from compiling strict
 * @property {number} causes how many there are in it
 */

/**
 * @typedef {object} FileReport
 * @property {string} file its path
 * @property {"strict" | "dynamic" | "none"} mode the strictest mode the whole of it compiles in
 * @property {string | null} failure why it does not compile dynamic, `null` when it does
 * @property {Cause[]} causes what outside its functions keeps it from compiling strict
 * @property {FunctionReport[]} functions its top-level functions and methods, what is nested counted with them
 */

/**
 * @typedef {object} Report
 * @property {FileReport[]} files each file
 * @property {{ files: number, strictFiles: number, functions: number, strictFunctions: number, crossingFunctions: number, dynamicFunctions: number }} totals how many there are
 * @property {{ cause: string, functions: number }[]} causes what keeps the most functions from compiling strict first
 */

/**
 * A function or class of a file, by where it is.
 * @typedef {object} Place
 * @property {string} name its name
 * @property {number} start where it starts
 * @property {number} end where it ends
 */

const LOCATED_REGEXP = /:\d+:\d+: ([\s\S]*)$/;
const RULE_REGEXP = /^([\s\S]*) \(([a-z]+(?:-[a-z]+)+)\)$/;
const SOURCE_LENGTH = 60;
const ENTRY = "ironclad report.js";

/**
 * @param {string} code a file's source
 * @param {"script" | "module"=} sourceType what it is
 * @returns {{ functions: Place[], classes: Place[] }} its top-level functions and methods, and its classes
 */
const placesOf = (code, sourceType = "script") => {
	/** @type {Place[]} */
	const functions = [];
	/** @type {Place[]} */
	const classes = [];
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a class or a function, or anything else
	 * @param {string} name what it is bound to
	 * @param {number} from what it is written in
	 * @returns {void}
	 */
	const add = (site, node, name, from) => {
		if (node === 0) return;
		const place = { name, start: site.start(from), end: site.end(from) };
		switch (site.type(node)) {
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				functions.push(place);
				break;
			case NodeType.ClassDeclaration:
			case NodeType.ClassExpression: {
				const id = fieldOf(site, Field.id, node);
				if (id !== 0) place.name = site.name(id);
				classes.push(place);
				const members = listOf(
					site,
					Field.body,
					fieldOf(site, Field.body, node)
				);
				for (const member of members) {
					if (site.type(member) !== NodeType.MethodDefinition) continue;
					const key = fieldOf(site, Field.key, member);
					functions.push({
						name: `${place.name}.${site.source(site.start(key), site.end(key))}`,
						start: site.start(member),
						end: site.end(member)
					});
				}
				break;
			}
		}
	};
	new syntax.SourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				for (const outer of listOf(site, Field.body, site.node)) {
					const exported =
						site.type(outer) === NodeType.ExportNamedDeclaration ||
						site.type(outer) === NodeType.ExportDefaultDeclaration
							? fieldOf(site, Field.declaration, outer)
							: 0;
					const statement = exported === 0 ? outer : exported;
					switch (site.type(statement)) {
						case NodeType.FunctionDeclaration:
						case NodeType.ClassDeclaration: {
							const id = fieldOf(site, Field.id, statement);
							add(
								site,
								statement,
								id === 0 ? "default" : site.name(id),
								statement
							);
							break;
						}
						case NodeType.VariableDeclaration:
							for (const item of listOf(site, Field.declarations, statement)) {
								const id = fieldOf(site, Field.id, item);
								add(
									site,
									fieldOf(site, Field.init, item),
									site.source(site.start(id), site.end(id)),
									item
								);
							}
							break;
						case NodeType.ExpressionStatement: {
							const expression = fieldOf(site, Field.expression, statement);
							if (site.type(expression) !== NodeType.AssignmentExpression) {
								break;
							}
							const left = fieldOf(site, Field.left, expression);
							add(
								site,
								fieldOf(site, Field.right, expression),
								site.source(site.start(left), site.end(left)),
								expression
							);
							break;
						}
					}
				}
			}
		})
		.process(code, { sourceType });
	return { functions, classes };
};

/**
 * Finds what files take of dynamic ones with the types they give it, as they
 * do in a program that mixes both.
 * @param {string[]} files their absolute paths
 * @returns {Map<string, string>} by `redirectKey` of `externals.js`, the files declaring that
 */
const redirectsOf = (files) => {
	/** @type {Map<string, number>} */
	const places = new Map();
	/** @type {Unit[]} */
	const units = [];
	const place = (/** @type {Unit} */ unit) => {
		places.set(unit.file, units.length);
		return units.push(unit) - 1;
	};
	/** @type {Map<string, ReturnType<typeof readStrict>>} */
	const strict = new Map();
	for (const file of files) {
		const code = withTags(fs.readFileSync(file, "utf8"), file);
		// A type written before a `require`: most files give none.
		if (!/\*\/\s*\(\s*require\(/.test(code)) continue;
		const read = readStrict(code, file);
		read.requires = read.requires.filter(
			({ names, type }) => names !== null && type !== null
		);
		if (read.requires.length === 0) continue;
		strict.set(file, read);
		place({ code, file, goal: "commonjs", isStrict: true });
	}
	for (const [file, { requires }] of strict) {
		const unit = units[/** @type {number} */ (places.get(file))];
		unit.requires = new Map();
		for (const { request } of requires) {
			const base = path.resolve(path.dirname(file), request);
			const found = [base, `${base}.js`].find(
				(name) => fs.existsSync(name) && fs.statSync(name).isFile()
			);
			if (found === undefined) continue;
			const known = places.get(found);
			unit.requires.set(
				request,
				known === undefined || units[known].isStrict
					? place({ code: "", file: found, goal: "commonjs" })
					: known
			);
		}
	}
	// What cannot be declared is refused where the compiler meets it.
	return units.length === 0
		? new Map()
		: takeDynamic(units, strict, () => {}).redirects;
};

/**
 * Finds what the strict compiler refuses of files, each lowered once.
 * @param {string[]} files their absolute paths
 * @returns {Promise<Map<string, FileTrial | string>>} what it found of each, a text for one it could not get through
 */
const tryStrict = async (files) => {
	/** @type {Map<string, FileTrial | string>} */
	const found = new Map();
	const entry = path.join(path.dirname(files[0]), ENTRY);
	const code = files
		.map((file, i) => {
			const request = path
				.relative(path.dirname(entry), file)
				.split(path.sep)
				.join("/");
			return `const file${i} = require("${request.startsWith(".") ? request : `./${request}`}");`;
		})
		.join("\n");
	const trial = { files: new Set(files), found: new Map() };
	try {
		await compile(code, ENTRY, entry, {
			trial,
			redirects: redirectsOf(files)
		});
		for (const [file, tried] of trial.found) found.set(file, tried);
		// Files no one program holds, as two declare a class of one name: the rest apart.
		const left = files.filter((file) => !found.has(file));
		if (left.length > 0 && left.length < files.length) {
			for (const [file, tried] of await tryStrict(left)) found.set(file, tried);
		}
	} catch (err) {
		// What stops a program may be in one file only: the others are tried alone.
		if (files.length === 1) {
			found.set(files[0], err instanceof Error ? err.message : String(err));
			return found;
		}
		for (const file of files) {
			for (const [name, tried] of await tryStrict([file])) {
				found.set(name, tried);
			}
		}
	}
	return found;
};

/**
 * @param {string} code a file's source
 * @param {string} file its name
 * @returns {string | null} why it does not compile dynamic, `null` when it does
 */
const tryDynamic = (code, file) => {
	try {
		lowerProgram([{ code, file, goal: "commonjs" }]);
		return null;
	} catch (err) {
		return err instanceof Error ? err.message : String(err);
	}
};

/**
 * @param {string} code a file's source
 * @param {number} start where in it
 * @returns {string} what is written there, up to the line's end
 */
const lineAt = (code, start) =>
	code.slice(start, start + SOURCE_LENGTH).split("\n", 1)[0];

/**
 * Finds the functions and methods whose types dynamic files know too.
 * @param {string[]} files their absolute paths
 * @returns {Map<string, Set<string>>} their names, by file
 */
const crossingOf = (files) => {
	/** @type {Unit[]} */
	const units = files.map((file) => ({
		code: withTags(fs.readFileSync(file, "utf8"), file),
		file,
		goal: "commonjs",
		isStrict: true
	}));
	const strict = new Map(
		units.map(({ code, file }) => [file, readStrict(code, file)])
	);
	const surface = new Surface(units, strict);
	/** @type {Map<string, Set<string>>} */
	const found = new Map();
	const checked = units.map(({ code, file }) => {
		const facts = emptyFacts();
		try {
			checkSubset(code, file, facts);
		} catch (_err) {
			// What the checker cannot get through crosses nowhere.
		}
		return facts;
	});
	for (const [place, facts] of checked.entries()) {
		surface.learn(facts, strict.get(files[place]));
	}
	surface.finishLearning();
	const isRefused = (/** @type {string} */ name) => {
		const place = surface.declared.get(name);
		// An array a strict instance has is of no class a file declares.
		return (
			place !== undefined && surface.refusedClass(name, checked[place]) !== ""
		);
	};
	for (const [place, { file }] of units.entries()) {
		/** @type {Set<string>} */
		const names = new Set();
		found.set(file, names);
		const facts = checked[place];
		const { functions, classes } =
			/** @type {ReturnType<typeof readStrict>} */ (strict.get(file));
		const declared = new Map(functions);
		for (const [className, { members }] of classes) {
			if (isRefused(className)) continue;
			for (const [method, own] of members) {
				if (own !== null) declared.set(`${className}.${method}`, own);
			}
		}
		for (const [name, own] of declared) {
			const signature = facts.signatures.get(name);
			if (signature === undefined || signature.thisType !== undefined) continue;
			const shape = surface.shapeOf(
				signature,
				own,
				place,
				name.slice(name.lastIndexOf(".") + 1).replace(/^\w+:/, "")
			);
			if (
				typeof shape !== "string" &&
				[shape.returns, ...shape.parameters].every(
					({ type, isInstance }) => !(isInstance === true && isRefused(type))
				)
			) {
				names.add(name.replace(/\.(?:get|set):/, "."));
			}
		}
	}
	return found;
};

/**
 * @param {string} file a file's absolute path
 * @param {FileTrial | string | undefined} tried what the strict compiler found of it
 * @param {Set<string>} crossing the names of the functions whose types cross
 * @returns {FileReport} its report
 */
const reportFile = (file, tried, crossing) => {
	const written = fs.readFileSync(file, "utf8");
	// The checker and the compiler tell a place in what its tags became.
	const code = withTags(written, file);
	const locations = writtenPlacesOf(code);
	const lineStarts = lineStartsOf(written);
	const { functions, classes } = placesOf(code);
	const failure = tryDynamic(code, file);
	const other = failure === null ? "dynamic" : "none";
	/** @type {{ start: number, cause: Cause }[]} */
	const found = [];
	/** @type {Set<string>} */
	const seen = new Set();
	/**
	 * @param {number} start where
	 * @param {string} text what is refused, perhaps with its rule
	 * @returns {void}
	 */
	const add = (start, text) => {
		const named = RULE_REGEXP.exec(text);
		const [refused, rule] = named === null ? [text, null] : named.slice(1);
		const message = explainStatics(refused);
		const key = `${start} ${message}`;
		if (seen.has(key)) return;
		seen.add(key);
		const { line, column } = locations.get(start);
		found.push({
			start,
			cause: {
				line,
				column: column + 1,
				rule,
				message,
				source: lineAt(written, lineStarts[line - 1] + column)
			}
		});
	};
	/** @type {number[]} */
	let lowered = [];
	if (tried === undefined || typeof tried === "string") {
		add(0, tried || "the compiler did not reach it");
	} else {
		({ lowered } = tried);
		const lines = lineStartsOf(code);
		for (const { line, column, message, rule } of tried.problems) {
			add(placeIn(code, lines, { line, column }), `${message} (${rule})`);
		}
		for (const { start, text } of tried.refused) {
			const located = LOCATED_REGEXP.exec(text);
			add(start, located === null ? text : located[1]);
		}
	}
	// By place, the checker's first where both say something of one.
	found.sort(
		(a, b) =>
			a.start - b.start ||
			Number(a.cause.rule === null) - Number(b.cause.rule === null)
	);
	/** @type {Map<Place, Cause[]>} */
	const inside = new Map(functions.map((place) => [place, []]));
	/** @type {Map<Place, Cause>} */
	const ofClass = new Map();
	/** @type {Cause[]} */
	const outside = [];
	const ordered = [...functions].sort((a, b) => a.start - b.start);
	let next = 0;
	for (const { start, cause } of found) {
		while (next < ordered.length && ordered[next].end <= start) next++;
		const place = ordered[next];
		if (place !== undefined && place.start <= start) {
			/** @type {Cause[]} */ (inside.get(place)).push(cause);
			continue;
		}
		outside.push(cause);
		const holder = classes.find(
			(item) => item.start <= start && start < item.end
		);
		if (holder !== undefined && !ofClass.has(holder)) {
			ofClass.set(holder, cause);
		}
	}
	// What only Node.js runs, a `NodeOnly` class among it, is blank there.
	const kept = withoutLeftOut(code);
	/** @type {FunctionReport[]} */
	const reports = functions.map((place) => {
		const causes = /** @type {Cause[]} */ (inside.get(place));
		let [cause = null] = causes;
		const holder = classes.find(
			(item) => item.start < place.start && place.end <= item.end
		);
		const { line } = locations.get(place.start);
		if (
			lowered.every((start) => !(place.start <= start && start < place.end))
		) {
			// No method of a class left out compiles, whatever is in it.
			const { line: at, column: from } = locations.get(place.start);
			const isLeftOut = kept.slice(place.start, place.end).trim() === "";
			cause = isLeftOut
				? {
						line: at,
						column: from + 1,
						rule: null,
						message:
							"its class is `NodeOnly`, code compiled programs leave out",
						source: lineAt(code, place.start)
					}
				: holder === undefined && place.name.includes(".")
					? {
							line: at,
							column: from + 1,
							rule: null,
							message:
								"a function made in an assignment is top-level code; declare it, then export it by its name",
							source: lineAt(code, place.start)
						}
					: cause || (holder && ofClass.get(holder)) || outside[0] || null;
		}
		return {
			name: place.name,
			line,
			mode: cause === null ? "strict" : other,
			crosses: cause === null && crossing.has(place.name),
			cause,
			causes: causes.length
		};
	});
	return {
		file: path.relative(process.cwd(), file),
		mode:
			outside.length === 0 && reports.every(({ mode }) => mode === "strict")
				? "strict"
				: other,
		failure,
		causes: outside,
		functions: reports
	};
};

/**
 * @param {Cause} cause a cause
 * @returns {string} what it has in common with others: its rule, or its message without the names in it
 */
const kindOfCause = ({ rule, message }) =>
	rule === null ? message.split("\n", 1)[0].replace(/`[^`]*`/g, "`…`") : rule;

/**
 * @param {string[]} names files and directories
 * @returns {string[]} each file of JavaScript there, by absolute path, once
 */
const filesOf = (names) => {
	/** @type {Set<string>} */
	const files = new Set();
	const visit = (/** @type {string} */ name) => {
		if (!fs.statSync(name).isDirectory()) {
			files.add(name);
			return;
		}
		for (const item of fs.readdirSync(name, { withFileTypes: true })) {
			const at = path.join(name, item.name);
			if (item.isDirectory()) {
				if (item.name !== "node_modules") visit(at);
			} else if (item.name.endsWith(".js")) {
				files.add(at);
			}
		}
	};
	for (const name of names) visit(path.resolve(name));
	return [...files];
};

/**
 * @param {string[]} names files and directories
 * @returns {Promise<Report>} what compiles strict there, and what the rest needs
 */
const report = async (names) => {
	const paths = filesOf(names);
	if (paths.length === 0) throw new Error("no JavaScript file is there");
	const tried = await tryStrict(paths);
	const crossing = crossingOf(paths);
	const files = paths.map((file) =>
		reportFile(file, tried.get(file), crossing.get(file) || new Set())
	);
	/** @type {Map<string, number>} */
	const causes = new Map();
	const totals = {
		files: files.length,
		strictFiles: 0,
		functions: 0,
		strictFunctions: 0,
		crossingFunctions: 0,
		dynamicFunctions: 0
	};
	for (const { mode, functions } of files) {
		if (mode === "strict") totals.strictFiles++;
		for (const { mode: own, cause, crosses } of functions) {
			totals.functions++;
			if (crosses) totals.crossingFunctions++;
			if (own === "strict") totals.strictFunctions++;
			else if (own === "dynamic") totals.dynamicFunctions++;
			if (cause === null) continue;
			const kind = kindOfCause(cause);
			causes.set(kind, (causes.get(kind) || 0) + 1);
		}
	}
	return {
		files,
		totals,
		causes: [...causes]
			.sort((a, b) => b[1] - a[1])
			.map(([cause, functions]) => ({ cause, functions }))
	};
};

/**
 * @param {Cause} cause a cause
 * @returns {string} it on one line
 */
const formatCause = ({ line, column, rule, message, source }) =>
	`${line}:${column}: ${message.split("\n", 1)[0]}${rule === null ? "" : ` (${rule})`}: ${source}`;

/**
 * @param {Report} made a report
 * @param {boolean} isSummary whether only its totals are asked for
 * @returns {string} it as text
 */
const formatReport = ({ files, totals, causes }, isSummary) => {
	/** @type {string[]} */
	const lines = [];
	for (const { file, mode, failure, causes: outside, functions } of files) {
		const strict = functions.filter((item) => item.mode === "strict").length;
		lines.push(
			`${file}: ${mode === "none" ? "does not compile" : mode}, ${strict} of ${functions.length} functions strict`
		);
		if (failure !== null) lines.push(`  not dynamic either: ${failure}`);
		if (isSummary) continue;
		for (const cause of outside) lines.push(`  ${formatCause(cause)}`);
		for (const { name, cause } of functions) {
			if (cause !== null) lines.push(`  ${name}: ${formatCause(cause)}`);
		}
	}
	lines.push(
		"",
		`${totals.strictFiles} of ${totals.files} files and ${totals.strictFunctions} of ${totals.functions} functions compile strict, ${totals.crossingFunctions} of them for dynamic callers too; ${totals.dynamicFunctions} functions only dynamic.`
	);
	if (causes.length > 0) {
		lines.push("What each of the others needs first:");
		for (const { cause, functions } of causes) {
			lines.push(`${String(functions).padStart(6)}  ${cause}`);
		}
	}
	return lines.join("\n");
};

/**
 * Reports what of a program is compiled with ownership, as its types say.
 * @param {Unit[]} units its files
 * @returns {string} it as text, `""` for none
 */
const formatOwned = (units) => {
	/** @type {string[]} */
	const lines = [];
	for (const { code, file, isStrict } of units) {
		if (isStrict !== true) continue;
		lines.push(`${path.relative(process.cwd(), file)}:`);
		for (const { name } of placesOf(code).functions) {
			lines.push(`  ${name}: ownership`);
		}
	}
	return lines.map((line) => `${line}\n`).join("");
};

/**
 * Reports a program as it was compiled: what became of each function without
 * ownership types.
 * @param {Map<Unit, Choice[]>} choices what `splitAutomatic` of `automatic.js` chose
 * @returns {string} it as text
 */
const formatChoices = (choices) => {
	/** @type {string[]} */
	const lines = [];
	/** @type {Map<string, number>} */
	const causes = new Map();
	let functionCount = 0;
	let strictCount = 0;
	for (const [unit, chosen] of choices) {
		const { code, file, goal } = unit;
		const byStart = new Map(chosen.map((choice) => [choice.start, choice]));
		// What `modes.js` wrote to lend a function is no function of the file.
		const functions = placesOf(
			code,
			goal === "module" ? "module" : "script"
		).functions.filter(({ name }) => !name.includes(LENT_REQUEST));
		const strict = chosen.filter(({ mode }) => mode === "strict").length;
		functionCount += functions.length;
		strictCount += strict;
		lines.push(
			`${path.relative(process.cwd(), file)}: ${strict} of ${functions.length} functions strict`
		);
		for (const { name, start } of functions) {
			const known =
				byStart.get(start) || chosen.find((choice) => choice.name === name);
			const choice = known || {
				name,
				start,
				mode: "dynamic",
				reason: {
					start,
					message:
						/[.]/.test(name) || chosen.length > 0
							? "only functions declared at the top of a file go strict by themselves"
							: NEEDS_TYPES
				}
			};
			const cause = causeOf(unit, choice);
			if (cause === null) {
				lines.push(`  ${name}: strict`);
				continue;
			}
			const { line, column, message, source } = cause;
			lines.push(
				`  ${name}: dynamic: ${line}:${column}: ${message}: ${source}`
			);
			const kind = message.replace(/`[^`]*`/g, "`…`");
			causes.set(kind, (causes.get(kind) || 0) + 1);
		}
	}
	lines.push(
		"",
		`${strictCount} of ${functionCount} functions are strict, ${functionCount - strictCount} dynamic.`
	);
	if (causes.size > 0) {
		lines.push("What keeps the others dynamic:");
		for (const [kind, count] of [...causes].sort((a, b) => b[1] - a[1])) {
			lines.push(`${String(count).padStart(6)}  ${kind}`);
		}
	}
	return lines.join("\n");
};

/**
 * @param {string[]} args the command line after the script
 * @returns {Promise<void>} once the report is written
 */
const main = async (args) => {
	const names = args.filter((arg) => !arg.startsWith("--"));
	if (names.length === 0) {
		throw new Error(
			"usage: report.js [--summary] [--json] <file or directory>…"
		);
	}
	const made = await report(names);
	process.stdout.write(
		`${args.includes("--json") ? JSON.stringify(made, null, "\t") : formatReport(made, args.includes("--summary"))}\n`
	);
};

module.exports = { formatChoices, formatOwned, formatReport, report };

if (require.main === module) {
	main(process.argv.slice(2)).catch((err) => {
		console.error(err.message);
		process.exitCode = 1;
	});
}
