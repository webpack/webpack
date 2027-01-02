/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Finds which of `null` and `undefined` a `T | null | undefined` of strict code
 * can be. That holds both alike, so dynamic code is given one only where the
 * strict files can make no other: everything that reaches a parameter, a local,
 * a field or a result is followed by name through all of them, and what is not
 * followed counts as both.
 */

const syntax = require("../../../lib/javascript/syntax");
const { listElement } = require("../type-text");
const { mapTypes, setElement } = require("../typecheck");
const { fieldOf, listOf } = require("./scopes");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { JavascriptPath } from "../../../lib/javascript/syntax-parser.js" */
/** @import { Facts } from "../typecheck.js" */

/**
 * @typedef {object} FlowFile
 * @property {string} code a strict file's source
 * @property {string} file its path
 * @property {Facts} facts what the checker knows of it
 */

/**
 * What may reach a place: some of `UNDEFINED` and `NULL`, and what other places have.
 * @typedef {object} Inflow
 * @property {number} kinds the kinds themselves
 * @property {string[]} from the other places
 */

const UNDEFINED = 1;
const NULL = 2;
const BOTH = 3;
// The type, or the place, of an argument of which that is not known.
const ANY = "*";
const ABSENT_REGEXP = /((?: \| null)?)((?: \| undefined)?)$/;
const GLOBALS = new Set([
	"Array",
	"JSON",
	"Math",
	"Number",
	"Object",
	"Reflect",
	"String"
]);
// Those that give something whatever they are called with.
const MAKERS = new Set(["BigInt", "Boolean", "Number", "String", "Symbol"]);
// Calls that pass a function's arguments on.
const INDIRECT = new Set(["apply", "bind", "call"]);

/** @type {Set<number>} */
const FUNCTIONS = new Set([
	NodeType.ArrowFunctionExpression,
	NodeType.FunctionDeclaration,
	NodeType.FunctionExpression
]);

/**
 * @param {JavascriptPath} site the path
 * @param {number} node an expression, or `0`
 * @returns {number} it without parentheses
 */
const bareOf = (site, node) => {
	let at = node;
	while (at !== 0 && site.type(at) === NodeType.ParenthesizedExpression) {
		at = fieldOf(site, Field.expression, at);
	}
	return at;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node what is called, or a member
 * @returns {string} the name it is found by, `""` for none
 */
const calledName = (site, node) => {
	const callee = bareOf(site, node);
	if (site.type(callee) === NodeType.Identifier) return site.name(callee);
	return site.type(callee) === NodeType.MemberExpression &&
		!site.flag(Flag.computed, callee)
		? site.name(fieldOf(site, Field.property, callee))
		: "";
};

/**
 * @param {string} type a type
 * @returns {number} the kinds it has
 */
const absentIn = (type) => {
	const [, isNull, isUndefined] = /** @type {RegExpExecArray} */ (
		ABSENT_REGEXP.exec(type)
	);
	return (isNull === "" ? 0 : NULL) | (isUndefined === "" ? 0 : UNDEFINED);
};

/** Follows what may be absent through a program's strict files. */
class NothingFlow {
	/**
	 * @param {FlowFile[]} files the strict files
	 */
	constructor(files) {
		/** @type {Map<string, Inflow>} */
		this.places = new Map();
		// The functions strict files declare, and those used other than by a call.
		/** @type {Set<string>} */
		this.declared = new Set();
		/** @type {Set<string>} */
		this.escaped = new Set();
		// Each call, until all functions are known.
		/** @type {{ name: string, given: { inflow: Inflow, type: string }[], spread: number }[]} */
		this.calls = [];
		// How many parameters each function has, at most.
		/** @type {Map<string, number>} */
		this.counts = new Map();
		// What the answers so far rely on: none of it may be filled by others.
		/** @type {Set<string>} */
		this.seen = new Set();
		// The functions of objects the host gives, the classes that extend one, and those.
		/** @type {Set<string>} */
		this.members = new Set();
		/** @type {Set<string>} */
		this.derived = new Set();
		/** @type {Set<string>} */
		this.extended = new Set();
		/** @type {Facts} */
		this.facts = files[0].facts;
		this.file = "";
		for (const { code, file, facts } of files) {
			for (const members of facts.hosts.values()) {
				for (const [name, { parameters }] of members) {
					if (parameters !== null) this.members.add(name);
				}
			}
			for (const [name, parent] of facts.parents) {
				this.derived.add(name);
				this.extended.add(parent);
			}
			this.facts = facts;
			this.file = file;
			this.read(code);
		}
		this.passCalls();
	}

	/**
	 * @param {string} place a place
	 * @param {Inflow} inflow what reaches it
	 * @returns {void}
	 */
	add(place, { kinds, from }) {
		const known = this.places.get(place);
		if (known === undefined) {
			this.places.set(place, { kinds, from: [...from] });
			return;
		}
		known.kinds |= kinds;
		known.from.push(...from);
	}

	/**
	 * @param {string} place a parameter dynamic code may give either
	 * @returns {void}
	 */
	addGiver(place) {
		this.add(place, { kinds: BOTH, from: [] });
	}

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node an expression
	 * @returns {string} its type, `""` when it is not known
	 */
	typeOf(site, node) {
		const type = this.facts.types.get(`${site.start(node)}:${site.end(node)}`);
		return type === undefined || type === null ? "" : type;
	}

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} expression an expression, `0` for none
	 * @returns {Inflow} which kinds it can be
	 */
	inflowOf(site, expression) {
		const node = bareOf(site, expression);
		if (node === 0) return { kinds: UNDEFINED, from: [] };
		const merge = (/** @type {number[]} */ ...nodes) => {
			const inflows = nodes.map((each) => this.inflowOf(site, each));
			return {
				kinds: inflows.reduce((kinds, each) => kinds | each.kinds, 0),
				from: inflows.flatMap(({ from }) => from)
			};
		};
		switch (site.type(node)) {
			case NodeType.ConditionalExpression:
				return merge(
					fieldOf(site, Field.consequent, node),
					fieldOf(site, Field.alternate, node)
				);
			case NodeType.LogicalExpression: {
				const right = fieldOf(site, Field.right, node);
				return site.textOf(Part.operator, node) === "&&"
					? merge(fieldOf(site, Field.left, node), right)
					: merge(right);
			}
			case NodeType.AssignmentExpression:
				return merge(fieldOf(site, Field.right, node));
			case NodeType.ArrayExpression:
			case NodeType.ArrowFunctionExpression:
			case NodeType.FunctionExpression:
			case NodeType.NewExpression:
			case NodeType.ObjectExpression:
			case NodeType.TemplateLiteral:
			case NodeType.ThisExpression:
				return { kinds: 0, from: [] };
			case NodeType.Literal:
				return {
					kinds:
						site.source(site.start(node), site.end(node)) === "null" ? NULL : 0,
					from: []
				};
			case NodeType.UnaryExpression:
				return {
					kinds: site.textOf(Part.operator, node) === "void" ? UNDEFINED : 0,
					from: []
				};
			default:
		}
		if (
			site.type(node) === NodeType.Identifier &&
			site.name(node) === "undefined"
		) {
			return { kinds: UNDEFINED, from: [] };
		}
		const type = this.typeOf(site, node);
		if (type !== "" && absentIn(type) !== BOTH) {
			return { kinds: absentIn(type), from: [] };
		}
		if (site.type(node) === NodeType.Identifier) {
			return { kinds: 0, from: [`local:${this.file}:${site.name(node)}`] };
		}
		if (site.type(node) === NodeType.MemberExpression) {
			const name = calledName(site, node);
			const owner = this.typeOf(site, fieldOf(site, Field.object, node));
			if (name === "" || owner === "" || this.facts.hosts.has(owner)) {
				return { kinds: BOTH, from: [] };
			}
			// Only a class's instance is sure to have each field.
			return {
				kinds: this.facts.classes.has(owner) ? 0 : UNDEFINED,
				from: [`field:${name}`]
			};
		}
		if (site.type(node) === NodeType.CallExpression) {
			const name = calledName(site, fieldOf(site, Field.callee, node));
			if (MAKERS.has(name)) return { kinds: 0, from: [] };
			return { kinds: 0, from: [`result:${name}`] };
		}
		return { kinds: BOTH, from: [] };
	}

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a function, the path's node or around it
	 * @param {number} above which ancestor of the path's node the function is in
	 * @returns {string} the name it is called by, `""` when nothing says
	 */
	nameOf(site, node, above) {
		const parent = site.ancestor(above) || 0;
		if (site.type(node) === NodeType.FunctionDeclaration) {
			return site.name(fieldOf(site, Field.id, node));
		}
		if (parent === 0) return "";
		if (site.type(parent) === NodeType.VariableDeclarator) {
			const id = fieldOf(site, Field.id, parent);
			return site.type(id) === NodeType.Identifier ? site.name(id) : "";
		}
		if (
			site.type(parent) !== NodeType.MethodDefinition ||
			site.flag(Flag.computed, parent)
		) {
			return "";
		}
		const name = site.name(fieldOf(site, Field.key, parent));
		if (name !== "constructor") return name;
		const owner = site.ancestor(above + 2);
		const id = owner ? fieldOf(site, Field.id, owner) : 0;
		return id === 0 ? "" : `new ${site.name(id)}`;
	}

	/**
	 * Notes what reaches a function's parameters and what it returns.
	 * @param {JavascriptPath} site the path, at a function
	 * @returns {void}
	 */
	addFunction(site) {
		const name = this.nameOf(site, site.node, 0);
		const parameters = listOf(site, Field.params, site.node);
		if (name !== "") {
			this.declared.add(name);
			this.counts.set(
				name,
				Math.max(this.counts.get(name) || 0, parameters.length)
			);
		}
		for (const [i, parameter] of parameters.entries()) {
			const isDefault = site.type(parameter) === NodeType.AssignmentPattern;
			const id = isDefault ? fieldOf(site, Field.left, parameter) : parameter;
			if (site.type(id) !== NodeType.Identifier) continue;
			const place = `local:${this.file}:${site.name(id)}`;
			this.add(
				place,
				name === ""
					? { kinds: BOTH, from: [] }
					: { kinds: 0, from: [`given:${name}:${i}`] }
			);
			if (isDefault) {
				this.add(
					place,
					this.inflowOf(site, fieldOf(site, Field.right, parameter))
				);
			}
		}
		if (name === "") return;
		const body = fieldOf(site, Field.body, site.node);
		if (site.type(body) !== NodeType.BlockStatement) {
			this.add(`result:${name}`, this.inflowOf(site, body));
			return;
		}
		const statements = listOf(site, Field.body, body);
		const last = statements[statements.length - 1];
		const isEnded =
			last !== undefined &&
			(site.type(last) === NodeType.ReturnStatement ||
				site.type(last) === NodeType.ThrowStatement);
		this.add(`result:${name}`, { kinds: isEnded ? 0 : UNDEFINED, from: [] });
	}

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} owner what a method is called on
	 * @returns {boolean} whether its methods are the language's own
	 */
	isBuiltin(site, owner) {
		const node = bareOf(site, owner);
		if (
			site.type(node) === NodeType.Identifier &&
			GLOBALS.has(site.name(node))
		) {
			return true;
		}
		const type = this.typeOf(site, node).replace(ABSENT_REGEXP, "");
		return (
			type === "string" ||
			listElement(type) !== null ||
			mapTypes(type) !== null ||
			setElement(type) !== null
		);
	}

	/**
	 * @param {JavascriptPath} site the path, at a call or a `new`
	 * @param {string} name what it calls
	 * @returns {void}
	 */
	addCall(site, name) {
		const given = listOf(site, Field.arguments, site.node);
		const isSpread = (/** @type {number} */ argument) =>
			site.type(argument) === NodeType.SpreadElement;
		this.calls.push({
			name: INDIRECT.has(name) ? "" : name,
			given: given.map((argument) => {
				if (!isSpread(argument)) {
					return {
						inflow: this.inflowOf(site, argument),
						type: this.typeOf(site, argument)
					};
				}
				const item = listElement(
					this.typeOf(site, fieldOf(site, Field.argument, argument))
				);
				return {
					inflow: {
						kinds: item === null ? BOTH : absentIn(item),
						from: []
					},
					type: item === null ? "" : item
				};
			}),
			// From the first spread one on, each may be at any later place.
			spread: given.findIndex(isSpread)
		});
	}

	/**
	 * Notes a function used other than by a call: who calls it then is not known.
	 * @param {JavascriptPath} site the path, at a name
	 * @returns {void}
	 */
	addUse(site) {
		const { node } = site;
		const name = site.name(node);
		let parent = site.ancestor(0) || 0;
		let used = node;
		let above = 1;
		if (parent === 0) return;
		if (
			site.type(parent) === NodeType.MemberExpression &&
			fieldOf(site, Field.property, parent) === node &&
			!site.flag(Flag.computed, parent)
		) {
			used = parent;
			parent = site.ancestor(1) || 0;
			above = 2;
			if (parent === 0) return;
		}
		const isOf = (/** @type {number} */ field) =>
			fieldOf(site, field, parent) === used;
		const isExport = (/** @type {number} */ assignment) => {
			const left = fieldOf(site, Field.left, assignment);
			return /^(?:module\.)?exports\b/.test(
				site.source(site.start(left), site.end(left))
			);
		};
		switch (site.type(parent)) {
			case NodeType.CallExpression:
			case NodeType.NewExpression:
				if (isOf(Field.callee)) return;
				break;
			case NodeType.ClassDeclaration:
			case NodeType.FunctionDeclaration:
				return;
			case NodeType.MemberExpression:
				// A class whose static member is read; a function gives itself up so.
				if (!this.declared.has(name)) return;
				break;
			case NodeType.BinaryExpression:
				if (site.textOf(Part.operator, parent) === "instanceof") return;
				break;
			case NodeType.VariableDeclarator:
				if (isOf(Field.id)) return;
				break;
			case NodeType.MethodDefinition:
			case NodeType.PropertyDefinition:
				if (isOf(Field.key)) return;
				break;
			case NodeType.AssignmentExpression:
				if (isOf(Field.left) || isExport(parent)) return;
				break;
			case NodeType.Property: {
				const owner = site.ancestor(above) || 0;
				if (owner === 0) return;
				if (site.type(owner) === NodeType.ObjectPattern) {
					// Under another name from here on.
					const value = fieldOf(site, Field.value, parent);
					if (
						isOf(Field.key) &&
						!(
							site.type(value) === NodeType.Identifier &&
							site.name(value) === name
						)
					) {
						break;
					}
					return;
				}
				const around = site.ancestor(above + 1) || 0;
				if (
					around !== 0 &&
					site.type(around) === NodeType.AssignmentExpression &&
					isExport(around)
				) {
					return;
				}
				break;
			}
			default:
		}
		this.escaped.add(name);
	}

	/**
	 * Has each call give its arguments to the functions of its name, and those of
	 * a function value to whoever asks for their type.
	 * @returns {void}
	 */
	passCalls() {
		const builders = [...this.declared].filter((name) =>
			this.extended.has(name.slice(4))
		);
		/** @type {Set<string>} */
		const locals = new Set();
		for (const place of this.places.keys()) {
			if (place.startsWith("local:")) {
				locals.add(place.slice(place.lastIndexOf(":") + 1));
			}
		}
		for (const { name, given, spread } of this.calls) {
			const known = spread === -1 ? given.length : spread;
			const isKnown = this.declared.has(name);
			const isBuilder =
				name === "super" || (!isKnown && this.derived.has(name.slice(4)));
			if (
				!isKnown &&
				!isBuilder &&
				name.startsWith("new ") &&
				!locals.has(name.slice(4))
			) {
				continue;
			}
			for (const callee of isBuilder ? builders : isKnown ? [name] : []) {
				const count = this.counts.get(callee) || 0;
				for (let i = 0; i < count; i++) {
					const place = `given:${callee}:${i}`;
					if (i < known) {
						this.add(place, given[i].inflow);
						continue;
					}
					this.add(place, { kinds: UNDEFINED, from: [] });
					for (const { inflow } of given.slice(known)) this.add(place, inflow);
				}
			}
			if (
				isBuilder ||
				(isKnown &&
					!locals.has(name) &&
					!this.places.has(`field:${name}`) &&
					!this.members.has(name))
			) {
				continue;
			}
			for (const [i, { inflow, type }] of given.entries()) {
				const base = type.replace(ABSENT_REGEXP, "");
				this.add(
					`value:${
						base === "" ||
						base === "null" ||
						base === "undefined" ||
						base.startsWith("record") ||
						this.derived.has(base)
							? ANY
							: base
					}:${i < known ? i : ANY}`,
					inflow
				);
			}
		}
		this.calls.length = 0;
	}

	/**
	 * @param {string[]} starts places
	 * @returns {number} the kinds that can reach one of them
	 */
	kindsOf(starts) {
		let kinds = 0;
		const seen = new Set(starts);
		// The set grows as it is read.
		for (const place of seen) {
			const [what, name] = place.split(":", 2);
			if (
				what === "given" &&
				(!this.declared.has(name) ||
					this.escaped.has(name.replace(/^new /, "")))
			) {
				return BOTH;
			}
			const inflow = this.places.get(place);
			if (inflow === undefined) {
				// Nobody calls so, or it is not followed.
				if (what === "given" || what === "value") continue;
				return BOTH;
			}
			kinds |= inflow.kinds;
			if (kinds === BOTH) return BOTH;
			for (const other of inflow.from) seen.add(other);
		}
		for (const place of seen) this.seen.add(place);
		return kinds;
	}

	/**
	 * @param {string} type a type, without what may be absent
	 * @param {number} index a parameter's place
	 * @returns {number} the kinds a function value is given for one of it there
	 */
	kindsGiven(type, index) {
		return this.kindsOf([
			`value:${type}:${index}`,
			`value:${ANY}:${index}`,
			`value:${type}:${ANY}`,
			`value:${ANY}:${ANY}`
		]);
	}

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} target what is assigned
	 * @param {Inflow} inflow what it is assigned
	 * @returns {void}
	 */
	assign(site, target, inflow) {
		const node = bareOf(site, target);
		const name = calledName(site, node);
		if (name === "") return;
		this.add(
			site.type(node) === NodeType.Identifier
				? `local:${this.file}:${name}`
				: `field:${name}`,
			inflow
		);
	}

	/**
	 * Reads a file.
	 * @param {string} code its source
	 * @returns {void}
	 */
	read(code) {
		const onFunction = (/** @type {JavascriptPath} */ site) =>
			this.addFunction(site);
		const onPattern = (/** @type {JavascriptPath} */ site) => {
			for (const property of listOf(site, Field.properties, site.node)) {
				if (site.type(property) !== NodeType.Property) continue;
				const key = site.flag(Flag.computed, property)
					? ""
					: site.name(fieldOf(site, Field.key, property));
				const value = fieldOf(site, Field.value, property);
				const isDefault = site.type(value) === NodeType.AssignmentPattern;
				this.assign(
					site,
					isDefault ? fieldOf(site, Field.left, value) : value,
					key === ""
						? { kinds: BOTH, from: [] }
						: { kinds: UNDEFINED, from: [`field:${key}`] }
				);
			}
		};
		new syntax.SourceProcessor()
			.use({
				[NodeType.ArrowFunctionExpression]: onFunction,
				[NodeType.FunctionDeclaration]: onFunction,
				[NodeType.FunctionExpression]: onFunction,
				[NodeType.ObjectPattern]: onPattern,
				[NodeType.ArrayPattern]: (site) => {
					for (const element of listOf(site, Field.elements, site.node)) {
						if (element !== 0 && site.type(element) === NodeType.Identifier) {
							this.assign(site, element, { kinds: BOTH, from: [] });
						}
					}
				},
				[NodeType.VariableDeclarator]: (site) => {
					const { parent } = site;
					const owner = site.ancestor(1);
					// What a loop binds is an item of something.
					const isLooped =
						owner !== undefined &&
						(site.type(owner) === NodeType.ForOfStatement ||
							site.type(owner) === NodeType.ForInStatement) &&
						fieldOf(site, Field.left, owner) === parent;
					const id = fieldOf(site, Field.id, site.node);
					if (site.type(id) !== NodeType.Identifier) return;
					this.assign(
						site,
						id,
						isLooped
							? { kinds: BOTH, from: [] }
							: this.inflowOf(site, fieldOf(site, Field.init, site.node))
					);
				},
				[NodeType.AssignmentExpression]: (site) => {
					this.assign(
						site,
						fieldOf(site, Field.left, site.node),
						this.inflowOf(site, fieldOf(site, Field.right, site.node))
					);
				},
				[NodeType.PropertyDefinition]: (site) => {
					if (site.flag(Flag.computed, site.node)) return;
					this.add(
						`field:${site.name(fieldOf(site, Field.key, site.node))}`,
						this.inflowOf(site, fieldOf(site, Field.value, site.node))
					);
				},
				[NodeType.ObjectExpression]: (site) => {
					for (const property of listOf(site, Field.properties, site.node)) {
						if (
							site.type(property) !== NodeType.Property ||
							site.flag(Flag.computed, property)
						) {
							continue;
						}
						const key = fieldOf(site, Field.key, property);
						if (site.type(key) !== NodeType.Identifier) continue;
						this.add(
							`field:${site.name(key)}`,
							this.inflowOf(site, fieldOf(site, Field.value, property))
						);
					}
				},
				[NodeType.ReturnStatement]: (site) => {
					for (let i = 0; ; i++) {
						const owner = site.ancestor(i);
						if (!owner) return;
						if (!FUNCTIONS.has(site.type(owner))) continue;
						this.add(
							`result:${this.nameOf(site, owner, i + 1)}`,
							this.inflowOf(site, fieldOf(site, Field.argument, site.node))
						);
						return;
					}
				},
				[NodeType.CallExpression]: (site) => {
					const callee = bareOf(site, fieldOf(site, Field.callee, site.node));
					if (
						site.type(callee) === NodeType.MemberExpression &&
						this.isBuiltin(site, fieldOf(site, Field.object, callee))
					) {
						return;
					}
					this.addCall(
						site,
						site.type(callee) === NodeType.Super
							? "super"
							: calledName(site, callee)
					);
				},
				[NodeType.NewExpression]: (site) => {
					this.addCall(
						site,
						`new ${calledName(site, fieldOf(site, Field.callee, site.node))}`
					);
				},
				[NodeType.Identifier]: (site) => {
					this.addUse(site);
				}
			})
			.process(code, { sourceType: "script" });
	}
}

module.exports = { BOTH, NULL, NothingFlow };
