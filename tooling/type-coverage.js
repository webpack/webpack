/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

// loosely based on https://github.com/plantain-00/type-coverage

const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { NodeFlags, SyntaxKind } = require("typescript/ast");
const is = require("typescript/ast/is");
const { API } = require("typescript/sync");
const { base, baseCounts: baseCountsFile, root } = require("./argv");
const { applyIgnores, findIgnores } = require("./type-coverage-ignore");

/** @import * as ts from "typescript/ast" */
/** @import { LineRange } from "./type-coverage-ignore.js" */

/**
 * Drops the text of string and template literal types from a printed type,
 * keeping the types in template placeholders: `"any"` and `isn't ${T}` leave
 * nothing but `T`. Scans once, so a quote inside one literal never opens another.
 * @param {string} typeText printed type
 * @returns {string} the type with literal text removed
 */
const maskLiterals = (typeText) => {
	let out = "";
	let i = 0;
	while (i < typeText.length) {
		const char = typeText[i];
		if (char === '"' || char === "'") {
			i++;
			while (i < typeText.length && typeText[i] !== char) {
				i += typeText[i] === "\\" ? 2 : 1;
			}
			i++;
			out += '""';
		} else if (char === "`") {
			i++;
			while (i < typeText.length && typeText[i] !== "`") {
				if (typeText[i] === "\\") {
					i += 2;
				} else if (typeText[i] === "$" && typeText[i + 1] === "{") {
					const start = i + 2;
					let depth = 1;
					i = start;
					while (i < typeText.length && depth > 0) {
						if (typeText[i] === "{") depth++;
						else if (typeText[i] === "}") depth--;
						i++;
					}
					out += ` ${maskLiterals(typeText.slice(start, i - 1))} `;
				} else {
					i++;
				}
			}
			i++;
		} else {
			out += char;
			i++;
		}
	}
	return out;
};

/**
 * Tells whether a printed type uses `any` as a type. The word also shows up
 * where it is no type at all: inside a string or template literal type, and as
 * the name of a parameter or property, such as `(any: SourceBucket) => ...`.
 * @param {string} typeText printed type
 * @returns {boolean} true when `any` appears as a type
 */
const mentionsAny = (typeText) =>
	/\bany\b/.test(maskLiterals(typeText).replace(/\bany\??:/g, "_:"));

// `hot/` is a project of its own, so its files reach only that program; the
// tests are one too.
const CONFIG_NAMES = [
	"tsconfig.json",
	"tsconfig.hot.json",
	"tsconfig.types.test.json"
];

const typeScript = require("./type-coverage-walk")(CONFIG_NAMES, mentionsAny);

/**
 * @typedef {object} Location
 * @property {number} line
 * @property {number} column
 */

/**
 * @typedef {object} FileReport
 * @property {string} path
 * @property {Record<number, { start: Location, end: Location }>} statementMap
 * @property {Record<string, never>} fnMap always empty, the report only counts statements
 * @property {Record<string, never>} branchMap always empty, the report only counts statements
 * @property {Record<number, number>} s
 * @property {Record<string, never>} f always empty, the report only counts statements
 * @property {Record<string, never>} b always empty, the report only counts statements
 */

/** @type {Record<string, FileReport>} */
const coverageReport = Object.create(null);

// Directories whose escape hatches, `any` and untyped identifiers the report counts.
const ESCAPE_HATCH_DIRECTORIES = [
	"lib/",
	"hot/",
	"declarations/",
	"bin/",
	"tooling/",
	"test/"
];

// Directories that also hold inputs, such as the sources the tests build or
// parse, whose types are their own; only the files the type check compiles are
// counted there.
const CHECKED_ONLY_DIRECTORIES = ["tooling/", "test/"];

// Every file a type check compiles, relative to the root.
const checkedFiles = new Set(
	typeScript.fileNames.map((fileName) =>
		path.relative(root, fileName).split(path.sep).join("/")
	)
);

/**
 * @param {string} file a file, relative to the root
 * @returns {boolean} whether the report counts its escape hatches
 */
const isCounted = (file) =>
	ESCAPE_HATCH_DIRECTORIES.some((directory) => file.startsWith(directory)) &&
	(checkedFiles.has(file) ||
		CHECKED_ONLY_DIRECTORIES.every((directory) => !file.startsWith(directory)));

/**
 * @typedef {object} Spot
 * @property {number} line the line, from 1
 * @property {string} name the identifier, call or type written there
 * @property {boolean=} excused whether a comment excuses it
 */

// Where TypeScript infers `any` because no type is written: the untyped spots.
/** @type {Record<string, Spot[]>} */
const untypedByFile = {};

// The `types-coverage-ignore` comments that are malformed or excuse nothing.
/** @type {string[]} */
const ignoreProblems = [];
// The lines each string or template literal of several lines spans, by file of the
// working tree: a comment written inside one is text.
/** @type {Record<string, LineRange[]>} */
const literalsByFile = {};

/**
 * Marks the spots a file's `types-coverage-ignore` comments excuse: they still
 * count, but never fail the check.
 * @template {{ line: number, excused?: boolean }} T
 * @param {string} file the file
 * @param {string} source its source
 * @param {LineRange[]} literals the lines its string and template literals span
 * @param {T[]} spots its spots
 * @param {boolean} untyped whether the spots are the untyped ones, rather than written types
 * @param {(spot: T) => Column} kindOf tells a spot's kind
 * @param {boolean} isHead whether the source is the working tree's, whose comments are checked
 * @returns {void}
 */
const markExcused = (
	file,
	source,
	literals,
	spots,
	untyped,
	kindOf,
	isHead
) => {
	const { ignores, malformed } = findIgnores(source, literals);
	const open = spots.filter(({ excused }) => !excused);
	const { kept, unused } = applyIgnores(
		open,
		ignores.filter(({ kind }) => (kind === "untyped") === untyped),
		kindOf
	);
	const left = new Set(kept);
	for (const spot of open) spot.excused = !left.has(spot);
	if (!isHead) return;
	for (const { line, kind } of unused) {
		ignoreProblems.push(`${file}:${line} excuses no \`${kind}\`: remove it`);
	}
	for (const line of untyped ? [] : malformed) {
		ignoreProblems.push(
			`${file}:${line} is not \`// types-coverage-ignore <kind>: <reason>\``
		);
	}
};

for (const file of typeScript.walkedFileNames) {
	/** @type {FileReport} */
	const rep = {
		path: path.sep !== "/" ? file.replace(/\//g, path.sep) : file,
		statementMap: {},
		fnMap: {},
		branchMap: {},
		s: {},
		f: {},
		b: {}
	};
	coverageReport[rep.path] = rep;
	const relativeFile = path.relative(root, file).split(path.sep).join("/");
	const counted = isCounted(relativeFile);
	const { identifiers, untyped } = typeScript.walkFile(file, counted);
	for (const [index, { start, end, typed }] of identifiers.entries()) {
		rep.statementMap[index] = { start, end };
		rep.s[index] = typed;
	}
	if (counted) untypedByFile[relativeFile] = untyped;
}
typeScript.close();

const outputDirectory = path.resolve(root, "coverage");
fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(
	path.resolve(outputDirectory, "coverage-types.json"),
	JSON.stringify(coverageReport),
	"utf8"
);

// What the report counts in `lib/`, `hot/`, `declarations/`, `bin/`, `tooling/` and `test/`, each written
// escape hatch under the type it stands for, and the identifiers left untyped.
const KINDS = /** @type {const} */ (["any", "unknown", "object", "Function"]);
/** @typedef {(typeof KINDS)[number]} Kind */
const COLUMNS = /** @type {const} */ ([...KINDS, "untyped"]);
/** @typedef {(typeof COLUMNS)[number]} Column */
/** @typedef {Partial<Record<Column, number>>} Counts */
/** @typedef {{ all: Record<string, Counts>, unexcused: Record<string, Counts> }} FileCounts every spot by file, and those nothing excuses */

/**
 * @typedef {object} WrittenSpot
 * @property {number} line the line, from 1
 * @property {Kind} kind the type it stands for
 * @property {string} spelling how it is written, such as `EXPECTED_ANY`
 * @property {boolean=} excused whether a comment or its spelling excuses it
 */

/**
 * Tells whether a type node is written in a bound: a type parameter's
 * constraint, such as `@template {unknown[]} T`, or the type a conditional
 * type tests against. A bound limits what may be passed; it types no value.
 * @param {ts.Node} node the type node
 * @returns {boolean} true when it is
 */
const isInBound = (node) => {
	let child = node;
	let { parent } = node;
	while (parent) {
		if (
			(is.isTypeParameterDeclaration(parent) && parent.constraint === child) ||
			(is.isConditionalTypeNode(parent) && parent.extendsType === child) ||
			(is.isJSDocTypeExpression(parent) &&
				is.isJSDocTemplateTag(parent.parent) &&
				parent.parent.constraint === parent)
		) {
			return true;
		}
		// Stop at the end of the type, where a value's declaration begins.
		if (!is.isTypeNode(parent) && !is.isJSDocTypeExpression(parent)) {
			return false;
		}
		child = parent;
		parent = parent.parent;
	}
	return false;
};

/**
 * Returns whether a type node is the whole type of a `catch` clause's
 * variable, as `catch (error: unknown)` or a JSDoc `@type` on it writes it:
 * what a `throw` hands on, which any value may be, so `unknown` is its real
 * type, as `ThrownValue` is: both count, and need no comment.
 * @param {ts.Node} node the type node
 * @returns {boolean} whether it types a caught value
 */
const isCaughtType = (node) => {
	let { parent } = node;
	if (parent && is.isJSDocTypeExpression(parent)) {
		const tag = parent.parent;
		if (!tag || !is.isJSDocTypeTag(tag) || !tag.parent) return false;
		// A JSDoc comment hangs off the declaration it documents.
		parent = tag.parent.parent;
	}
	return Boolean(
		parent &&
		is.isVariableDeclaration(parent) &&
		parent.parent &&
		is.isCatchClause(parent.parent)
	);
};

/**
 * Returns the escape hatch a type node writes, as the type it stands for and
 * its spelling. An `object` constraining or testing a type, as in
 * `@template {object} T`, says only that it is no primitive.
 * @param {ts.Node} node the node
 * @returns {{ kind: Kind, spelling: string, excused?: boolean } | undefined} the escape hatch it writes
 */
const escapeHatchOf = (node) => {
	switch (node.kind) {
		case SyntaxKind.AnyKeyword:
			return { kind: "any", spelling: "any" };
		case SyntaxKind.JSDocAllType:
			return { kind: "any", spelling: "*" };
		case SyntaxKind.JSDocNullableType:
			// `{?}`: a `?` with no type after it, read as a nullable empty reference.
			return /** @type {ts.JSDocNullableType} */ (node).type.getWidth() === 0
				? { kind: "any", spelling: "?" }
				: undefined;
		case SyntaxKind.UnknownKeyword:
			return isInBound(node)
				? undefined
				: {
						kind: "unknown",
						spelling: "unknown",
						excused: isCaughtType(node)
					};
		case SyntaxKind.ObjectKeyword:
			return isInBound(node)
				? undefined
				: { kind: "object", spelling: "object" };
	}
	if (
		!is.isTypeReferenceNode(node) ||
		!is.isIdentifier(node.typeName) ||
		node.typeArguments
	) {
		return undefined;
	}
	const spelling = node.typeName.text;
	switch (spelling) {
		case "ThrownValue":
			return { kind: "unknown", spelling, excused: true };
		case "EXPECTED_ANY":
			return { kind: "any", spelling };
		case "EXPECTED_OBJECT":
		case "Object":
			return { kind: "object", spelling };
		case "EXPECTED_FUNCTION":
		case "Function":
			return { kind: "Function", spelling };
	}
	return undefined;
};

/**
 * Finds the escape-hatch types of a file, in its JSDoc and TypeScript types alike.
 * @param {import("typescript/sync").API} api a TypeScript API client
 * @param {string} source the file's source
 * @param {string} file the file, whose extension tells TypeScript from JavaScript
 * @returns {{ spots: WrittenSpot[], literals: LineRange[] }} where each stands, and the lines each string or template literal of several lines spans
 */
const findEscapeHatches = (api, source, file) => {
	const retained = api.createSourceFile(path.resolve(root, file), source);
	const { sourceFile } = retained;
	/** @type {WrittenSpot[]} */
	const spots = [];
	/** @type {LineRange[]} */
	const literals = [];
	/**
	 * @param {ts.Node} node the node to look in
	 * @returns {void}
	 */
	const visit = (node) => {
		// WHY: TypeScript also re-parses JSDoc types into the code they annotate;
		// the JSDoc they come from is visited, so the copy would count twice.
		if ((node.flags & NodeFlags.Reparsed) !== 0) return;
		if (
			node.kind === SyntaxKind.StringLiteral ||
			node.kind === SyntaxKind.NoSubstitutionTemplateLiteral ||
			node.kind === SyntaxKind.TemplateHead ||
			node.kind === SyntaxKind.TemplateMiddle ||
			node.kind === SyntaxKind.TemplateTail
		) {
			const first = sourceFile.getLineAndCharacterOfPosition(node.getStart());
			const last = sourceFile.getLineAndCharacterOfPosition(node.end);
			if (last.line > first.line) {
				literals.push([first.line + 1, last.line + 1]);
			}
		}
		const escapeHatch = escapeHatchOf(node);
		if (escapeHatch) {
			const { line } = sourceFile.getLineAndCharacterOfPosition(
				node.getStart()
			);
			spots.push({ line: line + 1, ...escapeHatch });
		}
		// JSDoc hangs off the node it documents rather than being one of its children.
		for (const comment of node.jsDoc || []) visit(comment);
		node.forEachChild(visit);
	};
	try {
		visit(sourceFile);
	} finally {
		retained.dispose();
	}
	return { spots, literals };
};

/**
 * Returns the escape hatches of every file, from the working tree or from a git revision.
 * @param {string=} revision a git revision, or nothing for the working tree
 * @returns {Record<string, WrittenSpot[]>} spots by file
 */
const findAllEscapeHatches = (revision) => {
	const git = (/** @type {string[]} */ ...args) =>
		execFileSync("git", args, {
			cwd: root,
			encoding: "utf8",
			maxBuffer: 1024 * 1024 * 1024
		});
	const files = git(
		"ls-files",
		...(revision ? ["--with-tree", revision] : []),
		"--",
		...ESCAPE_HATCH_DIRECTORIES
	)
		.split("\n")
		.filter(
			(file) =>
				(file.endsWith(".js") || file.endsWith(".ts")) && isCounted(file)
		);
	/** @type {Record<string, WrittenSpot[]>} */
	const result = {};
	const api = new API({ cwd: root });
	try {
		for (const file of files) {
			let source;
			try {
				source = revision
					? git("show", `${revision}:${file}`)
					: fs.readFileSync(path.resolve(root, file), "utf8");
			} catch (_err) {
				// Listed by the tree but not present on this side.
				continue;
			}
			const found = findEscapeHatches(api, source, file);
			if (!revision) literalsByFile[file] = found.literals;
			const { spots } = found;
			markExcused(
				file,
				source,
				found.literals,
				spots,
				false,
				({ kind }) => kind,
				!revision
			);
			if (spots.length > 0) result[file] = spots;
		}
	} finally {
		api.close();
	}
	return result;
};

const headEscapeHatches = findAllEscapeHatches();
for (const [file, spots] of Object.entries(untypedByFile)) {
	markExcused(
		file,
		fs.readFileSync(path.resolve(root, file), "utf8"),
		literalsByFile[file] || [],
		spots,
		true,
		() => "untyped",
		true
	);
}

/** @type {FileCounts} */
const headCounts = { all: {}, unexcused: {} };
/**
 * @param {FileCounts} counts the counts to add to
 * @param {string} file the file
 * @param {Column} column the column
 * @param {boolean=} excused whether something excuses the spot
 * @returns {void}
 */
const addSpot = (counts, file, column, excused) => {
	for (const byFile of excused
		? [counts.all]
		: [counts.all, counts.unexcused]) {
		const inFile = (byFile[file] = byFile[file] || {});
		inFile[column] = (inFile[column] || 0) + 1;
	}
};
for (const [file, spots] of Object.entries(untypedByFile)) {
	for (const { excused } of spots) {
		addSpot(headCounts, file, "untyped", excused);
	}
}

// A run on the base commit writes the counts only the type checker finds, for `--base-counts` to compare with.
fs.writeFileSync(
	path.resolve(outputDirectory, "type-counts.json"),
	JSON.stringify(headCounts),
	"utf8"
);

for (const [file, spots] of Object.entries(headEscapeHatches)) {
	for (const { kind, excused } of spots) {
		addSpot(headCounts, file, kind, excused);
	}
}

/** @type {FileCounts | undefined} */
let baseCounts;
if (base) {
	/** @type {FileCounts} */
	const counts = baseCountsFile
		? JSON.parse(fs.readFileSync(path.resolve(baseCountsFile), "utf8"))
		: { all: {}, unexcused: {} };
	for (const [file, spots] of Object.entries(findAllEscapeHatches(base))) {
		for (const { kind, excused } of spots) {
			addSpot(counts, file, kind, excused);
		}
	}
	baseCounts = counts;
}

/**
 * Returns a file's count in one column.
 * @param {Record<string, Counts> | undefined} byFile counts by file
 * @param {string} file the file
 * @param {Column} column the column
 * @returns {number} the count
 */
const countOf = (byFile, file, column) =>
	(byFile && byFile[file] && byFile[file][column]) || 0;

/**
 * Sums a column over every file.
 * @param {Record<string, Counts>} byFile counts by file
 * @param {Column} column the column
 * @returns {number} the total
 */
const totalOf = (byFile, column) =>
	Object.values(byFile).reduce((sum, counts) => sum + (counts[column] || 0), 0);

/**
 * Renders a change, red when it grows and green when it shrinks.
 * @param {number} change the change
 * @returns {string} the change as the report shows it
 */
const formatChange = (change) =>
	change > 0 ? `🔴 +${change}` : change < 0 ? `🟢 −${-change}` : "—";

/**
 * Returns the share of a file's lines whose identifiers are typed, as lcov counts lines.
 * @param {FileReport} fileReport the file's report
 * @returns {{ lines: number, typed: number }} the line counts
 */
const lineCoverage = (fileReport) => {
	/** @type {Map<number, number>} */
	const lines = new Map();
	for (const [index, count] of Object.entries(fileReport.s)) {
		const { line } = fileReport.statementMap[Number(index)].start;
		lines.set(line, Math.max(lines.get(line) || 0, count));
	}
	let typed = 0;
	for (const count of lines.values()) if (count > 0) typed++;
	return { lines: lines.size, typed };
};

/**
 * Formats a share as a percentage.
 * @param {number} part the part
 * @param {number} whole the whole
 * @returns {string} the percentage, with two decimals
 */
const percent = (part, whole) =>
	whole === 0 ? "100%" : `${((100 * part) / whole).toFixed(2)}%`;

/** @type {Map<string, { lines: number, typed: number }>} */
const coverageByFile = new Map();
let allLines = 0;
let allTyped = 0;
for (const fileReport of Object.values(coverageReport)) {
	const coverage = lineCoverage(fileReport);
	allLines += coverage.lines;
	allTyped += coverage.typed;
	coverageByFile.set(
		path.relative(root, fileReport.path).split(path.sep).join("/"),
		coverage
	);
}

/**
 * Renders a count with its change against the base, or nothing when it is zero and unchanged.
 * @param {number} head the count at the head
 * @param {number | undefined} baseCount the count at the base, when there is one
 * @returns {string} the cell
 */
const countCell = (head, baseCount) => {
	const change = baseCount === undefined ? 0 : head - baseCount;
	if (change === 0) return head === 0 ? "" : String(head);
	return `${head} (${formatChange(change)})`;
};

let report = `Typed lines: **${percent(allTyped, allLines)}** (${allTyped} of ${allLines})\n\n`;
report += baseCounts
	? "| Kind | Base | Head | Change | Excused |\n| :-- | --: | --: | --: | --: |\n"
	: "| Kind | Count | Excused |\n| :-- | --: | --: |\n";
for (const column of COLUMNS) {
	const label = column === "untyped" ? "untyped" : `\`${column}\``;
	const headTotal = totalOf(headCounts.all, column);
	if (baseCounts) {
		const baseTotal = totalOf(baseCounts.all, column);
		report += `| ${label} | ${baseTotal} | ${headTotal} | ${formatChange(
			headTotal - baseTotal
		)} | ${headTotal - totalOf(headCounts.unexcused, column)} |\n`;
	} else {
		report += `| ${label} | ${headTotal} | ${headTotal - totalOf(headCounts.unexcused, column)} |\n`;
	}
}
report +=
	"\n`any` counts `EXPECTED_ANY`, a written `any` and JSDoc's `*` and `?` for any type. `unknown` counts a written `unknown` and `ThrownValue`, the `unknown` a `throw` or a rejected promise hands on. `object` counts `EXPECTED_OBJECT` and `Object`, `Function` counts `EXPECTED_FUNCTION`. Untyped counts the `any` TypeScript infers where no type is written: a type argument a call leaves to inference that comes out `any`, whether a lib signature defaults it, as in `const map = new Map()` and `Array(5)`, or a generic call infers it from an `any` argument; and `const list = []`. An identifier that only holds an `any` written in the project's files is not counted again, as the `any` row counts it where it is written; an `any` a lib signature returns, such as `JSON.parse`'s, is counted in neither row.\n";
report +=
	"\nEvery count is the real one, excused or not. Excused says how many of them a `types-coverage-ignore` comment excuses from failing the check; `ThrownValue` and an `unknown` typing a `catch` clause's variable need no comment, as a thrown value can be anything.\n";
const uncheckedConfigs = execFileSync(
	"git",
	["ls-files", "--", "test/**/test.config.js", "test/**/test.filter.js"],
	{ cwd: root, encoding: "utf8", maxBuffer: 1024 * 1024 * 1024 }
)
	.split("\n")
	.filter((file) => file !== "" && !checkedFiles.has(file)).length;
if (uncheckedConfigs > 0) {
	report += `\nNot counted: ${uncheckedConfigs} \`test.config.js\` and \`test.filter.js\` files, which no type check compiles.\n`;
}
if (base && !baseCountsFile) {
	report +=
		"\nThe base's untyped identifiers were not counted, as `--base-counts` was not given.\n";
}

const header = `| File | Typed lines | ${COLUMNS.map((column) =>
	column === "untyped" ? "untyped" : `\`${column}\``
).join(" | ")} |\n| :-- | --: |${" --: |".repeat(COLUMNS.length)}\n`;

/**
 * Renders a file's row: its coverage and each count, with their changes against the base.
 * @param {string} file the file
 * @returns {string} the row
 */
const fileRow = (file) => {
	const coverage = coverageByFile.get(file);
	const cells = COLUMNS.map((column) =>
		countCell(
			countOf(headCounts.all, file, column),
			baseCounts ? countOf(baseCounts.all, file, column) : undefined
		)
	);
	return `| \`${file}\` | ${coverage ? percent(coverage.typed, coverage.lines) : "—"} | ${cells.join(" | ")} |`;
};

/**
 * Lists where a file's escape hatches, `any` and untyped identifiers stand, by line.
 * @param {string} file the file
 * @param {(column: Column) => boolean=} wanted which columns to list, all when not given
 * @returns {string[]} one item per spot
 */
const spotsOf = (file, wanted = () => true) => {
	/** @type {[number, string][]} */
	const items = [];
	for (const { line, kind, spelling, excused } of headEscapeHatches[file] ||
		[]) {
		if (!wanted(kind)) continue;
		items.push([
			line,
			`\`${kind}\`${spelling === kind ? "" : ` (\`${spelling}\`)`}${excused ? ", excused" : ""}`
		]);
	}
	for (const { line, name, excused } of wanted("untyped")
		? untypedByFile[file] || []
		: []) {
		items.push([line, `untyped \`${name}\`${excused ? ", excused" : ""}`]);
	}
	return items
		.sort((a, b) => a[0] - b[0])
		.map(([line, text]) => `- \`${file}:${line}\` ${text}`);
};

// A pull request comment holds at most 65536 characters.
const MAX_LISTED_SPOTS = 300;

if (baseCounts) {
	const { all, unexcused } = baseCounts;
	/**
	 * How much a column grew in a file, counting a spot that lost its excuse:
	 * the check fails on it though the file holds as many as before.
	 * @param {string} file the file
	 * @param {Column} column the column
	 * @returns {number} how much, negative where it shrank
	 */
	const growthOf = (file, column) =>
		Math.max(
			countOf(headCounts.unexcused, file, column) -
				countOf(unexcused, file, column),
			0
		) || countOf(headCounts.all, file, column) - countOf(all, file, column);
	const changed = [
		...new Set([...Object.keys(all), ...Object.keys(headCounts.all)])
	]
		.filter((file) =>
			COLUMNS.some(
				(column) =>
					growthOf(file, column) !== 0 ||
					// A new excuse shows too, though the file holds as many as before.
					countOf(headCounts.unexcused, file, column) !==
						countOf(unexcused, file, column)
			)
		)
		.sort();
	if (changed.length > 0) {
		report += `\n#### Changed by this pull request\n\n${header}${changed.map(fileRow).join("\n")}\n`;
		/**
		 * @param {string} file the file
		 * @param {Column} column the column
		 * @returns {boolean} whether this pull request made the column grow in the file
		 */
		const grew = (file, column) => growthOf(file, column) > 0;
		/**
		 * Renders spots as a collapsible list, cut short where a comment would grow too long.
		 * @param {string} summary the list's summary
		 * @param {string[]} spots the spots
		 * @param {boolean} open whether the list starts open
		 * @returns {string} the list, or nothing when there are no spots
		 */
		const spotList = (summary, spots, open) => {
			if (spots.length === 0) return "";
			const listed = spots.slice(0, MAX_LISTED_SPOTS);
			const more =
				spots.length > listed.length
					? `\n- … and ${spots.length - listed.length} more, listed in the job summary\n`
					: "";
			return `\n<details${open ? " open" : ""}><summary>${summary}</summary>\n\n${listed.join("\n")}\n${more}\n</details>\n`;
		};
		report += spotList(
			"Where this pull request adds them, in every column it grows",
			changed.flatMap((file) => spotsOf(file, (column) => grew(file, column))),
			true
		);
		report += spotList(
			"What the files this pull request changes still have",
			changed.flatMap((file) => spotsOf(file, (column) => !grew(file, column))),
			false
		);
	} else {
		report +=
			"\nThis pull request adds or removes no escape hatch, `any` or untyped identifier.\n";
	}
}

// Every file still owing a real type.
const remaining = Object.keys(headCounts.all)
	.filter((file) =>
		COLUMNS.some((column) => countOf(headCounts.all, file, column))
	)
	.sort((a, b) => {
		const total = (/** @type {string} */ file) =>
			COLUMNS.reduce(
				(sum, column) => sum + countOf(headCounts.all, file, column),
				0
			);
		return total(b) - total(a) || (a < b ? -1 : 1);
	});
report += `\n<details><summary>${remaining.length} file(s) in <code>lib/</code>, <code>hot/</code>, <code>declarations/</code>, <code>bin/</code>, <code>tooling/</code> and <code>test/</code> still have an escape hatch, \`any\` or untyped identifiers</summary>\n\n${header}${remaining.map(fileRow).join("\n")}\n\n</details>\n`;

fs.writeFileSync(
	path.resolve(outputDirectory, "types-coverage.md"),
	`## Types Coverage\n\n${report}`,
	"utf8"
);
// Every spot of every file, too long for the pull request comment.
fs.writeFileSync(
	path.resolve(outputDirectory, "types-coverage-spots.md"),
	`## Where types are still owed\n\n${remaining.flatMap((file) => spotsOf(file)).join("\n")}\n`,
	"utf8"
);
console.log(report);

// A pull request that adds a spot of any kind fails the Types Coverage job,
// unless a `types-coverage-ignore` comment excuses it: it counts all the same. Untyped needs
// `--base-counts`: `--base` alone has no untyped column.
if (baseCounts) {
	/** @type {[Column, string][]} */
	const failing = [
		["Function", "Write the function's signature instead"],
		["any", "Write the real type or a generic instead"],
		["unknown", "Write the real type or a generic instead"],
		["object", "Write the real type or a generic instead"]
	];
	if (baseCountsFile) {
		failing.push(["untyped", "Write a type for each"]);
	}
	const base = baseCounts.unexcused;
	for (const [column, remedy] of failing) {
		// By file, so one removed elsewhere never hides one added.
		const grown = Object.keys(headCounts.unexcused).filter(
			(file) =>
				countOf(headCounts.unexcused, file, column) >
				countOf(base, file, column)
		);
		if (grown.length === 0) continue;
		const label =
			column === "untyped" ? "untyped identifier(s)" : `\`${column}\`(s)`;
		const added = grown.map(
			(file) =>
				`${file} (${countOf(base, file, column)} → ${countOf(headCounts.unexcused, file, column)})`
		);
		console.error(
			`This pull request adds ${label} without a \`types-coverage-ignore\` comment: ${added.join(", ")}. ${remedy}, or excuse it with \`// types-coverage-ignore ${column}: <reason>\`; see coverage/types-coverage-spots.md.`
		);
		process.exitCode = 1;
	}
	if (ignoreProblems.length > 0) process.exitCode = 1;
}
for (const problem of ignoreProblems) console.error(problem);
