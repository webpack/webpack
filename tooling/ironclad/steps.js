/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const fs = require("fs");
const path = require("path");

/**
 * A syntax core's step object, `const parseSteps = {`, holds the functions the
 * parser installs into it as it loads, `parseSteps.makeAttr = makeAttr;`, so the
 * core never requires the parser. Compiled, as Rust links a function by name:
 * the installing file exports each step as `parseSteps$makeAttr`, a file reading
 * `parseSteps.makeAttr` requires that export instead, and the install is blanked.
 * Each rewrite keeps every offset and line: what it adds goes after the code.
 */

// A syntax core's object its parser installs the parse steps into: printing,
// editing and walking steps are installed by files a parse never runs.
const STEP_OBJECT_REGEXP = /^const (parseSteps) = \{$/gm;

// An install, alone on its line: `parseSteps.makeAttr = makeAttr;`.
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
	let text = texts.get(filename);
	if (text === undefined) {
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
	new Set(Array.from(code.matchAll(STEP_OBJECT_REGEXP), ([, name]) => name));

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

/**
 * A class given its file's other exports as statics, `SourceProcessor.TextEdits = TextEdits;`
 * at the top level, is only another way to reach them: compiled, each is blanked.
 * @param {string} code a file's source
 * @returns {string} it without those assignments
 */
const withoutStaticAliases = (code) => {
	if (!code.includes("\nclass ")) return code;
	const classes = new Set(
		Array.from(code.matchAll(/^class ([A-Za-z_$][\w$]*)/gm), ([, name]) => name)
	);
	return code.replace(
		/^([A-Za-z_$][\w$]*)\.[A-Za-z_$][\w$]* = [A-Za-z_$][\w$]*;$/gm,
		(line, owner) => (classes.has(owner) ? line.replace(/[^\n]/g, " ") : line)
	);
};

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @returns {string} it with the steps it installs exported, and those it reads linked
 */
const withLinkedSteps = (code, filename) => {
	code = withoutStaticAliases(code);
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

module.exports = { linkedStepFiles, withLinkedSteps };
