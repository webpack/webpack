/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const fs = require("fs");
const path = require("path");
const { currentRedirects, noteRead, redirectKey } = require("./externals");

/**
 * A syntax core's step object, `const parseSteps = {`, holds the functions the
 * parser installs into it as it loads, `parseSteps.mkEl = mkEl;`, so the
 * core never requires the parser. Compiled, as Rust links a function by name:
 * the installing file exports each step as `parseSteps$mkEl`, a file reading
 * `parseSteps.mkEl` requires that export instead, and the install is blanked.
 *
 * What a file reaches of another only as it runs is linked the same way: a
 * facade's half, `require("./syntax").parser`, is the file its getter requires,
 * and `getEditor().settle`, of a `getEditor` that requires its file once, is that
 * file's `settle`. Each rewrite keeps every offset and line: what it adds goes
 * after the code.
 */

// A syntax core's object its parser installs the parse steps into: printing,
// editing and walking steps are installed by files a parse never runs.
const STEP_OBJECT_REGEXP = /^const (parseSteps) = \{$/gm;

// An install, alone on its line: `parseSteps.mkEl = mkEl;`.
const INSTALL_REGEXP =
	/^[ \t]*([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*) = ([A-Za-z_$][\w$]*);[ \t]*$/gm;

// A relative `require`, its request captured.
const REQUIRE_REGEXP = /require\("(\.{1,2}\/[^"]+)"\)/g;

/** @type {Map<string, string>} each file's text by its absolute path */
const texts = new Map();

/**
 * @param {string} filename a file's absolute path
 * @returns {string} its text, empty when it cannot be read
 */
const textOf = (filename) => {
	// A file compiled in two parts is read as its owned one.
	const part = currentRedirects().get(redirectKey("", filename));
	if (part !== undefined) return part;
	let text = texts.get(filename);
	if (text === undefined) {
		noteRead(filename);
		try {
			text = fs.readFileSync(filename, "utf8");
		} catch (_err) {
			text = "";
		}
		texts.set(filename, text);
	}
	return text;
};

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @returns {Set<string>} the absolute paths of the files it requires
 */
const requiredBy = (code, filename) => {
	/** @type {Set<string>} */
	const found = new Set();
	for (const [, request] of code.matchAll(REQUIRE_REGEXP)) {
		const base = path.resolve(path.dirname(filename), request);
		found.add(base.endsWith(".js") ? base : `${base}.js`);
	}
	return found;
};

/**
 * @param {string} code a file's source
 * @returns {Set<string>} the step objects it declares
 */
const stepObjectsOf = (code) =>
	code.includes("const parseSteps")
		? new Set(Array.from(code.matchAll(STEP_OBJECT_REGEXP), ([, name]) => name))
		: new Set();

/**
 * @param {string} from the requiring file's absolute path
 * @param {string} to the required file's absolute path
 * @returns {string} the request `require` names it by
 */
const requestOf = (from, to) => {
	const relative = path
		.relative(path.dirname(from), to)
		.replace(/\\/g, "/")
		.replace(/\.js$/, "");
	return relative.startsWith(".") ? relative : `./${relative}`;
};

/** @type {Map<string, Map<string, string>>} each declaring file's installed steps: `object.field` to the installing file */
const installers = new Map();

/**
 * @param {string} declaring a file declaring step objects
 * @returns {Map<string, string>} each step another file of its directory installs, `object.field`, to that file
 */
const installersOf = (declaring) => {
	let found = installers.get(declaring);
	if (found !== undefined) return found;
	found = new Map();
	installers.set(declaring, found);
	const objects = stepObjectsOf(textOf(declaring));
	if (objects.size === 0) return found;
	const directory = path.dirname(declaring);
	for (const name of fs.readdirSync(directory).sort()) {
		const installer = path.join(directory, name);
		if (!name.endsWith(".js") || installer === declaring) continue;
		const code = textOf(installer);
		if (!requiredBy(code, installer).has(declaring)) continue;
		for (const [, object, field] of code.matchAll(INSTALL_REGEXP)) {
			if (objects.has(object)) found.set(`${object}.${field}`, installer);
		}
	}
	return found;
};

// Each file's `SourceProcessor.TextEdits` that `withoutStaticAliases` blanks, by its path.
/** @type {Map<string, Set<string>>} */
const assignedStatics = new Map();

/**
 * @param {string} filename a file's absolute path
 * @returns {Set<string>} each static its classes are given from outside, `SourceProcessor.TextEdits`, as it was last linked
 */
const assignedStaticsOf = (filename) =>
	assignedStatics.get(filename) || new Set();

/**
 * A class given its file's other exports as statics, `SourceProcessor.TextEdits = TextEdits;`
 * at the top level, is only another way to reach them: compiled, each is blanked.
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @returns {string} it without those assignments
 */
const withoutStaticAliases = (code, filename) => {
	/** @type {Set<string>} */
	const assigned = new Set();
	assignedStatics.set(filename, assigned);
	if (!code.includes("\nclass ")) return code;
	const classes = new Set(
		Array.from(code.matchAll(/^class ([A-Za-z_$][\w$]*)/gm), ([, name]) => name)
	);
	return code.replace(
		/^([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*) = [A-Za-z_$][\w$]*;$/gm,
		(line, owner, name) => {
			if (!classes.has(owner)) return line;
			assigned.add(`${owner}.${name}`);
			return line.replace(/[^\n]/g, " ");
		}
	);
};

// Between a function requiring a file and what is read of it, `getEditor$_$settle`:
// as long as the `().` it stands for.
const LINKED_READ = "$_$";

// A half of a facade, `require("./syntax").parser`, perhaps on lines of its own.
const HALF_REGEXP = /require\("(\.{1,2}\/[^"]+)"\)\s*\.([A-Za-z_$][\w$]*)/g;

// A file required as a function first runs, `const getEditor = memoize(() =>
// require("./editor"))` or `() => editor || (editor = require("./editor"))`,
// perhaps one binding it exports.
const LAZY_REGEXP =
	/^const ([A-Za-z_$][\w$]*) = (?:memoize\(\s*)?\(\) =>\s*(?:([A-Za-z_$][\w$]*) \|\| \(\2 = )?require\("(\.{1,2}\/[^"]+)"\)(?:\.([A-Za-z_$][\w$]*))?\s*\)?;$/gm;

/**
 * @param {string} from the requiring file's absolute path
 * @param {string} request what it requires
 * @returns {string} the required file's absolute path
 */
const resolvedFrom = (from, request) => {
	const base = path.resolve(path.dirname(from), request);
	return base.endsWith(".js") ? base : `${base}.js`;
};

/** @type {Map<string, string | null>} each half asked for, `file\0name`, with the file it is */
const halves = new Map();

/**
 * @param {string} facade a file exporting getters alone, `get parser() { return parser(); }`
 * @param {string} name one of them
 * @returns {string | null} the file it gives, all that exports, `null` where it gives anything else
 */
const halfOf = (facade, name) => {
	const key = `${facade}\0${name}`;
	const known = halves.get(key);
	if (known !== undefined) return known;
	const text = textOf(facade);
	const getter = new RegExp(
		`^\\tget ${name.replace(/\$/g, "\\$")}\\(\\) \\{\\s*return ([^;]+);\\s*\\}`,
		"m"
	).exec(text);
	let given = getter === null ? "" : getter[1];
	// `return parser();` of `const parser = () => _parser || (_parser = require("./parser"))`.
	const called = /^([A-Za-z_$][\w$]*)\(\)$/.exec(given);
	for (const [, local, , request, member] of text.matchAll(LAZY_REGEXP)) {
		if (called !== null && local === called[1] && member === undefined) {
			given = `require("${request}")`;
		}
	}
	const required = /^require\("(\.{1,2}\/[^"]+)"\)$/.exec(given);
	const half = required === null ? null : resolvedFrom(facade, required[1]);
	halves.set(key, half);
	return half;
};

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @returns {string} it with each facade's half it requires at once the file that half is
 */
const withLinkedHalves = (code, filename) =>
	code.replace(HALF_REGEXP, (written, request, name) => {
		const half = halfOf(resolvedFrom(filename, request), name);
		if (half === null) return written;
		const linked = `require("${requestOf(filename, half)}")`;
		return linked.length > written.length
			? written
			: linked + written.slice(linked.length).replace(/[^\n]/g, " ");
	});

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @returns {string} it with each read of what a lazily required file exports linked, `getEditor().settle` as `getEditor$_$settle`
 */
const withLinkedReads = (code, filename) => {
	/** @type {Map<string, string>} */
	const added = new Map();
	let out = code;
	for (const [, local, , request, member] of code.matchAll(LAZY_REGEXP)) {
		let required = resolvedFrom(filename, request);
		if (member !== undefined) {
			const half = halfOf(required, member);
			if (half === null) continue;
			required = half;
		}
		if (required === filename || textOf(required) === "") continue;
		out = out.replace(
			new RegExp(
				`(?<![\\w$.])${local.replace(/\$/g, "\\$")}\\(\\)\\.([A-Za-z_$][\\w$]*)`,
				"g"
			),
			(_read, name) => {
				added.set(
					`${local}${LINKED_READ}${name}`,
					`\nconst { ${name}: ${local}${LINKED_READ}${name} } = require("${requestOf(
						filename,
						required
					)}");`
				);
				return `${local}${LINKED_READ}${name}`;
			}
		);
	}
	return added.size === 0 ? out : `${out}${[...added.values()].join("")}\n`;
};

/**
 * @param {string} written a file's source
 * @param {string} filename its absolute path
 * @returns {string} it with the steps it installs exported, and what it reads of other files linked
 */
const linkSteps = (written, filename) => {
	const code = withLinkedReads(
		withLinkedHalves(withoutStaticAliases(written, filename), filename),
		filename
	);
	const required = requiredBy(code, filename);
	// The files whose step objects this one may read or install into: itself, and those it requires.
	/** @type {Map<string, string>} each step object it can name, by name, to its declaring file */
	const objects = new Map();
	for (const declaring of [filename, ...required]) {
		const declared = stepObjectsOf(
			declaring === filename ? code : textOf(declaring)
		);
		for (const object of declared) {
			if (!objects.has(object)) objects.set(object, declaring);
		}
	}
	if (objects.size === 0) return code;
	let tail = "";
	let out = code.replace(INSTALL_REGEXP, (line, object, field, local) => {
		const declaring = objects.get(object);
		if (declaring === undefined || declaring === filename) return line;
		tail += `\nmodule.exports.${object}$${field} = ${local};`;
		return line.replace(/[^\n]/g, " ");
	});
	for (const [object, declaring] of objects) {
		for (const [step, installer] of installersOf(declaring)) {
			if (installer === filename || !step.startsWith(`${object}.`)) continue;
			const field = step.slice(object.length + 1);
			const use = new RegExp(`(?<![\\w$.])${object}\\.${field}(?![\\w$])`, "g");
			if (!use.test(out)) continue;
			out = out.replace(use, `${object}$${field}`);
			tail += `\nconst { ${object}$${field} } = require("${requestOf(
				filename,
				installer
			)}");`;
		}
	}
	return tail === "" ? out : `${out}${tail}\n`;
};

/** @type {Map<string, { written: string, redirects: Map<string, string>, code: string }>} each file as it was last linked, by its absolute path */
const linked = new Map();

/**
 * @param {string} written a file's source
 * @param {string} filename its absolute path
 * @returns {string} it as `linkSteps` gives it, linked once while nothing it reads changes
 */
const withLinkedSteps = (written, filename) => {
	const redirects = currentRedirects();
	const known = linked.get(filename);
	if (
		known !== undefined &&
		known.written === written &&
		known.redirects === redirects
	) {
		return known.code;
	}
	const code = linkSteps(written, filename);
	linked.set(filename, { written, redirects, code });
	return code;
};

/**
 * @param {string} code a file's source, its steps linked
 * @param {string} filename its absolute path
 * @returns {Set<string>} the files it requires only for the steps they install
 */
const linkedStepFiles = (code, filename) => {
	/** @type {Set<string>} */
	const found = new Set();
	for (const [, request] of code.matchAll(
		/^const \{ parseSteps\$[\w$]+ \} = require\("(\.{1,2}\/[^"]+)"\);$/gm
	)) {
		const base = path.resolve(path.dirname(filename), request);
		found.add(base.endsWith(".js") ? base : `${base}.js`);
	}
	return found;
};

/**
 * @param {string} code a file's source, its reads linked
 * @param {string} filename its absolute path
 * @returns {Set<string>} the files only its functions require, for what they read of them
 */
const linkedReadFiles = (code, filename) => {
	/** @type {Set<string>} */
	const found = new Set();
	for (const [, local, request] of code.matchAll(
		/^const \{ [\w$]+: ([\w$]+) \} = require\("(\.{1,2}\/[^"]+)"\);$/gm
	)) {
		if (local.includes(LINKED_READ)) found.add(resolvedFrom(filename, request));
	}
	return found;
};

module.exports = {
	LINKED_READ,
	assignedStaticsOf,
	linkedReadFiles,
	linkedStepFiles,
	requestOf,
	withLinkedSteps
};
