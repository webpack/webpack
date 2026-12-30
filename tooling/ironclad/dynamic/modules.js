/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Links the ES modules of a dynamic program as it is compiled: which variable
 * of which module every import and every export is, and what fails to link.
 */

const syntax = require("../../../lib/javascript/syntax");
const {
	DEFAULT_NAME,
	fieldOf,
	isNameless,
	listOf,
	namesOf
} = require("./scopes");

const { Field, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { Unit } from "./lower.js" */

// How a module is imported, as the library numbers it.
const PHASE_EVALUATION = 0;
const PHASE_DEFER = 1;
const PHASE_SOURCE = 2;

/**
 * A module another one names.
 * @typedef {object} ModuleRequest
 * @property {string} key what its unit calls it: see `importKey`
 * @property {string} specifier what the source writes
 * @property {string | null} attribute an attribute it has that no host knows
 * @property {number} phase how it is imported
 */

/**
 * What a module imports and exports, as its source says it.
 * @typedef {object} ModuleShape
 * @property {Set<string>} shared the variables other modules may see
 * @property {ModuleRequest[]} requests the modules it names, in order, each once
 * @property {Map<string, { request: number, name: string | null }>} imports by its variables, which export of which request each is, `null` for the namespace
 * @property {Map<string, string>} locals the variable of each export it has itself
 * @property {Map<string, { request: number, name: string | null }>} indirect the exports it hands on
 * @property {number[]} stars the requests it hands every export of on
 */

/**
 * What a name stands for: a variable of a module, or a namespace.
 * @typedef {object} ModuleTarget
 * @property {number} place the module's place among the program's files
 * @property {string} name its variable
 * @property {number} namespaceOf the place of the module it is the namespace of, `-1` for a variable; that of a deferred one is below `-1`
 * @property {number} slot where the variable is among the program's statics
 */

/**
 * @typedef {object} LinkedModule
 * @property {number[]} requests the places of the modules it is evaluated after, `-1 - place` for one whose evaluation is deferred
 * @property {Map<string, ModuleTarget>} exports what its namespace has, in order
 * @property {Map<string, ModuleTarget>} imports what each of its imports is
 * @property {Error | null} failure why it cannot run
 */

/**
 * @typedef {object} LinkedModules
 * @property {(LinkedModule | null)[]} modules by the place of the file, `null` for one that is no module
 */

/**
 * @param {string} specifier what an import writes
 * @param {string} type its `type` attribute, `""` for none
 * @returns {string} what `Unit.imports` calls the module
 */
const importKey = (specifier, type) =>
	type === "" ? specifier : `${type}\n${specifier}`;

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node an import
 * @returns {number} its phase
 */
const phaseOf = (site, node) => {
	const phase = site.textOf(Part.phase, node);
	return phase === "defer"
		? PHASE_DEFER
		: phase === "source"
			? PHASE_SOURCE
			: PHASE_EVALUATION;
};

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node an identifier or a string
 * @returns {string} the name it writes
 */
const nameOf = (site, node) =>
	site.type(node) === NodeType.Literal
		? /** @type {string} */ (site.value(node))
		: site.name(node);

/**
 * @param {SyntaxTree} site a module's tree
 * @param {number} root its program's node
 * @returns {ModuleShape} what it imports and exports
 */
const describeModule = (site, root) => {
	/** @type {ModuleShape} */
	const shape = {
		shared: new Set(),
		requests: [],
		imports: new Map(),
		locals: new Map(),
		indirect: new Map(),
		stars: []
	};
	/**
	 * @param {number} node an import or an export
	 * @param {number} source the specifier's node
	 * @returns {number} the request's place
	 */
	const request = (node, source) => {
		const specifier = /** @type {string} */ (site.value(source));
		let type = "";
		/** @type {string | null} */
		let attribute = null;
		for (const item of listOf(site, Field.attributes, node)) {
			const name = nameOf(site, fieldOf(site, Field.key, item));
			if (name === "type") {
				type = String(site.value(fieldOf(site, Field.value, item)));
			} else {
				attribute = name;
			}
		}
		const key = importKey(specifier, type);
		const phase = phaseOf(site, node);
		let place = shape.requests.findIndex(
			(known) => known.key === key && known.phase === phase
		);
		if (place === -1) {
			place = shape.requests.push({ key, specifier, attribute, phase }) - 1;
		} else if (attribute !== null) {
			shape.requests[place].attribute = attribute;
		}
		return place;
	};
	const statements = listOf(site, Field.body, root);
	// Modules run in the order the source names them, whether by an import or an export.
	for (const statement of statements) {
		const type = site.type(statement);
		if (
			type !== NodeType.ImportDeclaration &&
			type !== NodeType.ExportAllDeclaration &&
			type !== NodeType.ExportNamedDeclaration
		) {
			continue;
		}
		const source = fieldOf(site, Field.source, statement);
		if (source !== 0) request(statement, source);
	}
	for (const statement of statements) {
		if (site.type(statement) !== NodeType.ImportDeclaration) continue;
		const from = request(statement, fieldOf(site, Field.source, statement));
		for (const item of listOf(site, Field.specifiers, statement)) {
			const type = site.type(item);
			shape.imports.set(site.name(fieldOf(site, Field.local, item)), {
				request: from,
				name:
					type === NodeType.ImportNamespaceSpecifier
						? null
						: type === NodeType.ImportDefaultSpecifier
							? "default"
							: nameOf(site, fieldOf(site, Field.imported, item))
			});
		}
	}
	const share = (/** @type {string} */ name, /** @type {string} */ local) => {
		const known = shape.imports.get(local);
		if (known !== undefined) {
			shape.indirect.set(name, known);
			return;
		}
		shape.locals.set(name, local);
		shape.shared.add(local);
	};
	for (const statement of statements) {
		switch (site.type(statement)) {
			case NodeType.ExportAllDeclaration: {
				const from = request(statement, fieldOf(site, Field.source, statement));
				const exported = fieldOf(site, Field.exported, statement);
				if (exported === 0) {
					shape.stars.push(from);
				} else {
					shape.indirect.set(nameOf(site, exported), {
						request: from,
						name: null
					});
				}
				break;
			}
			case NodeType.ExportDefaultDeclaration: {
				const declaration = fieldOf(site, Field.declaration, statement);
				share(
					"default",
					isNameless(site, declaration)
						? DEFAULT_NAME
						: site.name(fieldOf(site, Field.id, declaration))
				);
				break;
			}
			case NodeType.ExportNamedDeclaration: {
				const declaration = fieldOf(site, Field.declaration, statement);
				if (declaration !== 0) {
					const names =
						site.type(declaration) === NodeType.VariableDeclaration
							? listOf(site, Field.declarations, declaration).flatMap((item) =>
									namesOf(site, fieldOf(site, Field.id, item))
								)
							: [fieldOf(site, Field.id, declaration)];
					for (const name of names) share(site.name(name), site.name(name));
					break;
				}
				const source = fieldOf(site, Field.source, statement);
				const from = source === 0 ? -1 : request(statement, source);
				for (const item of listOf(site, Field.specifiers, statement)) {
					const name = nameOf(site, fieldOf(site, Field.exported, item));
					const local = nameOf(site, fieldOf(site, Field.local, item));
					if (from === -1) share(name, local);
					else shape.indirect.set(name, { request: from, name: local });
				}
				break;
			}
		}
	}
	return shape;
};

/**
 * @param {Unit[]} units a program's files
 * @param {(ModuleShape | null)[]} shapes what each module imports and exports
 * @param {(Error | null)[]} failures why a file did not parse
 * @returns {LinkedModules} the modules linked
 */
const linkModules = (units, shapes, failures) => {
	/**
	 * @param {number} place a module's place
	 * @param {number} request one of its requests
	 * @returns {number} the place of the module it names, `-1` for none
	 */
	const requested = (place, request) => {
		const { requests } = /** @type {ModuleShape} */ (shapes[place]);
		const { imports } = units[place];
		const found = imports && imports.get(requests[request].key);
		return found === undefined ? -1 : found;
	};
	/**
	 * @param {number} place the place of the module named
	 * @param {number} phase how it is imported
	 * @returns {ModuleTarget} its namespace
	 */
	const namespaceTarget = (place, phase) => ({
		place,
		name: "",
		namespaceOf: phase === PHASE_DEFER ? -2 - place : place,
		slot: -1
	});
	/**
	 * `ResolveExport`.
	 * @param {number} place a module's place
	 * @param {string} name a name
	 * @param {Set<string>} seen the lookups that lead here
	 * @returns {ModuleTarget | "ambiguous" | null} what it exports by that name, `null` for nothing
	 */
	const resolve = (place, name, seen) => {
		const shape = shapes[place];
		const lookup = `${place} ${name}`;
		if (shape === null || shape === undefined || seen.has(lookup)) return null;
		seen.add(lookup);
		const local = shape.locals.get(name);
		if (local !== undefined) {
			return { place, name: local, namespaceOf: -1, slot: -1 };
		}
		const indirect = shape.indirect.get(name);
		if (indirect !== undefined) {
			const target = requested(place, indirect.request);
			return indirect.name === null
				? namespaceTarget(target, shape.requests[indirect.request].phase)
				: resolve(target, indirect.name, seen);
		}
		if (name === "default") return null;
		/** @type {ModuleTarget | null} */
		let found = null;
		for (const star of shape.stars) {
			const target = resolve(requested(place, star), name, seen);
			if (target === "ambiguous") return target;
			if (target === null) continue;
			if (found === null) {
				found = target;
			} else if (
				found.place !== target.place ||
				found.name !== target.name ||
				found.namespaceOf !== target.namespaceOf
			) {
				return "ambiguous";
			}
		}
		return found;
	};
	/**
	 * `GetExportedNames`.
	 * @param {number} place a module's place
	 * @param {Set<number>} seen the modules that lead here
	 * @param {Set<string>} into where the names go
	 * @returns {Set<string>} them
	 */
	const exportedNames = (place, seen, into) => {
		const shape = shapes[place];
		if (shape === null || shape === undefined || seen.has(place)) return into;
		const isFirst = seen.size === 0;
		seen.add(place);
		for (const name of [...shape.locals.keys(), ...shape.indirect.keys()]) {
			if (isFirst || name !== "default") into.add(name);
		}
		for (const star of shape.stars) {
			exportedNames(requested(place, star), seen, into);
		}
		return into;
	};
	/** @type {(LinkedModule | null)[]} */
	const modules = shapes.map((shape, place) => {
		if (units[place].goal !== "module") return null;
		/** @type {LinkedModule} */
		const module = {
			requests: [],
			exports: new Map(),
			imports: new Map(),
			failure: failures[place]
		};
		if (shape === null) return module;
		for (const [
			i,
			{ phase, specifier, attribute }
		] of shape.requests.entries()) {
			const target = requested(place, i);
			module.requests.push(phase === PHASE_DEFER ? -1 - target : target);
			if (module.failure !== null) continue;
			if (attribute !== null) {
				module.failure = new SyntaxError(
					`Import attribute "${attribute}" is not supported`
				);
			} else if (target === -1) {
				module.failure = new TypeError(`Cannot find module '${specifier}'`);
			}
		}
		return module;
	});
	/**
	 * @param {number} place a module's place
	 * @returns {Error | null} why it does not link itself
	 */
	const bind = (place) => {
		const shape = /** @type {ModuleShape} */ (shapes[place]);
		const module = /** @type {LinkedModule} */ (modules[place]);
		/**
		 * @param {{ request: number, name: string | null }} wanted what is imported
		 * @returns {ModuleTarget | Error} it, or why there is none
		 */
		const find = ({ request, name }) => {
			const { specifier, phase } = shape.requests[request];
			const target = requested(place, request);
			if (phase === PHASE_SOURCE) {
				return new SyntaxError(
					`Source phase import object is not defined for module '${specifier}'`
				);
			}
			if (name === null) return namespaceTarget(target, phase);
			const found = resolve(target, name, new Set());
			if (found === null) {
				return new SyntaxError(
					`The requested module '${specifier}' does not provide an export named '${name}'`
				);
			}
			return found === "ambiguous"
				? new SyntaxError(
						`The requested module '${specifier}' contains conflicting star exports for name '${name}'`
					)
				: found;
		};
		for (const wanted of shape.indirect.values()) {
			const found = find(wanted);
			if (found instanceof Error) return found;
		}
		for (const [local, wanted] of shape.imports) {
			const found = find(wanted);
			if (found instanceof Error) return found;
			module.imports.set(local, found);
		}
		for (const name of [...exportedNames(place, new Set(), new Set())].sort()) {
			const found = resolve(place, name, new Set());
			if (found !== null && found !== "ambiguous") {
				module.exports.set(name, found);
			}
		}
		return null;
	};
	const own = modules.map((module, place) =>
		module === null || module.failure !== null ? null : bind(place)
	);
	/**
	 * Every module fails with those it needs: first what does not load, from
	 * the top down, then what does not link, from the bottom up.
	 * @param {number} from a module's place
	 * @returns {Error | null} the first failure
	 */
	const failureOf = (from) => {
		/** @type {Set<number>} */
		const seen = new Set();
		/** @type {Error | null} */
		let unlinked = null;
		/**
		 * @param {number} place a module's place
		 * @returns {Error | null} what does not load
		 */
		const visit = (place) => {
			const module = modules[place];
			if (seen.has(place) || module === null || module === undefined) {
				return null;
			}
			seen.add(place);
			if (failures[place] !== null) return failures[place];
			if (shapes[place] !== null && module.failure !== null) {
				return module.failure;
			}
			for (const request of module.requests) {
				const failure = visit(request < 0 ? -1 - request : request);
				if (failure !== null) return failure;
			}
			if (unlinked === null) unlinked = own[place];
			return null;
		};
		return visit(from) || unlinked;
	};
	const reasons = modules.map((module, place) =>
		module === null ? null : failureOf(place)
	);
	for (const [place, module] of modules.entries()) {
		if (module !== null) module.failure = reasons[place];
	}
	return { modules };
};

/**
 * @param {unknown} value a value JSON wrote
 * @returns {string} an expression that makes it
 */
const literalOf = (value) => {
	if (Array.isArray(value)) return `[${value.map(literalOf).join(",")}]`;
	if (typeof value === "object" && value !== null) {
		// Computed, so that `__proto__` is a name like any other.
		return `{${Object.entries(value)
			.map(([name, item]) => `[${JSON.stringify(name)}]:${literalOf(item)}`)
			.join(",")}}`;
	}
	return Object.is(value, -0) ? "-0" : JSON.stringify(value);
};

/**
 * The module a file of another type stands for: its `default` is what it holds.
 * @param {string} text the file's text, a character for each byte of `bytes`
 * @param {string} type `json`, `text` or `bytes`
 * @returns {string} the module's source; what is wrong with the file is thrown
 */
const moduleOfText = (text, type) => {
	if (type === "bytes") {
		const bytes = `new Uint8Array([${Array.from(text, (unit) => unit.charCodeAt(0))}])`;
		return `export default new Uint8Array(${bytes}.buffer.transferToImmutable());`;
	}
	return `export default (${type === "json" ? literalOf(JSON.parse(text)) : JSON.stringify(text)});`;
};

module.exports = {
	describeModule,
	importKey,
	linkModules,
	moduleOfText,
	phaseOf
};
