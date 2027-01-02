/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const path = require("path");
const syntax = require("../../lib/javascript/syntax");
const {
	isTypeScript,
	keepsFiles,
	readSource,
	redirectOf,
	resolveSource
} = require("./externals");
const { withCopies } = require("./generics");
const { implementedClass, withImplBlocks } = require("./impls");
const {
	CELL_FIELD_REGEXP,
	RAW_FIELD_REGEXP,
	countedClasses,
	namedMarkers,
	typeMarker
} = require("./markers");
const { LINKED_READ, withLinkedSteps } = require("./steps");

const { Field, Flag, NodeType, Part, parseProgram } = syntax.parser;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { CollectedComment as Comment, JavascriptPath } from "../../lib/javascript/syntax-parser.js" */

/**
 * @typedef {object} MethodFacts
 * @property {string} name its qualified name, `Class.method`, or a function's own with `@this`
 * @property {string | null} owner the class its `this` is
 * @property {boolean} mutable whether it writes `this` itself, or says `&mut self`
 * @property {Set<string>} calls the methods it calls through `this`, by bare name
 * @property {Set<string>} reached the methods it calls through a field of `this`, as `field.method`, by bare name both
 * @property {boolean} lendsMutably whether it returns a `MutablyBorrowed<T>`, of `this` as Rust's `&mut self` alone may
 * @property {boolean} getter whether it is a getter, whose writes to `this` fill caches
 */

/**
 * @typedef {object} ProgramSource
 * @property {string} code a file's source
 */

// The built-in methods that write what they are called on: `Vec`'s, `HashMap`'s
// and `HashSet`'s `&mut self` ones.
const MUTATORS = new Set([
	"add",
	"clear",
	"copyWithin",
	"delete",
	"fill",
	"pop",
	"push",
	"reverse",
	"set",
	"shift",
	"sort",
	"splice",
	"unshift"
]);

// The built-in classes whose methods are the ones above and readers.
const COLLECTIONS = new Set(["Map", "Set", "WeakMap", "WeakSet"]);

/**
 * @param {JavascriptPath} site the path
 * @param {number} node an expression
 * @returns {string} the field it reads, `""` when it is no plain `x.field`
 */
const fieldName = (site, node) =>
	site.type(node) === NodeType.MemberExpression &&
	!site.flag(Flag.computed, node)
		? site.name(site.field(0, Field.property, node))
		: "";

// Holders whose own type says nothing of the class they hold.
const HOLDER_REGEXP =
	/^(?:Borrowed|MutablyBorrowed|Mutable|Owned|RefCell|Rc|Weak|RawPointer)<\s*(.*?)\s*(?:,\s*"\w+"\s*)?>$/;

/**
 * @param {string} doc a field's JSDoc
 * @returns {string} the class it holds, `C[]` for an array of them, `""` for anything else
 */
const heldType = (doc) => {
	const said = /@type\s*\{([^{}]*)\}/.exec(doc);
	if (said === null) return "";
	let type = said[1].trim();
	for (let before = ""; before !== type;) {
		before = type;
		type = type
			.replace(/\s*\|\s*(?:null|undefined)$/, "")
			.replace(/^\(\s*(.*?)\s*\)$/, "$1")
			.replace(HOLDER_REGEXP, "$1");
	}
	return /^[A-Za-z_$][\w$]*(?:\[\])*$/.test(type) ? type : "";
};

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments, in source order
 * @param {number} position where a declaration starts
 * @param {boolean=} cast whether a cast's `(` may sit between, as before a value
 * @returns {string} the text of the block comment right before it, past line comments, or `""`
 */
const docBefore = (code, comments, position, cast = false) => {
	let index = comments.length;
	for (let low = 0; low < index;) {
		const middle = (low + index) >> 1;
		if (comments[middle].end > position) index = middle;
		else low = middle + 1;
	}
	while (--index >= 0) {
		const comment = comments[index];
		if (
			!(cast ? /^[\s(]*$/ : /^\s*$/).test(code.slice(comment.end, position))
		) {
			return "";
		}
		if (comment.type === "Block") return code.slice(comment.start, comment.end);
		position = comment.start;
	}
	return "";
};

/**
 * What a file declares that a method's `this` depends on, or a program's files together.
 * @typedef {object} Declarations
 * @property {Map<string, MethodFacts>} methods its methods, and functions with `@this`
 * @property {Map<string, string | null>} parents each class, with the one it extends
 * @property {Map<string, Set<number>>} lentMutably each function's and method's parameters lent as `&mut`, by bare name: a call names the callee, never its class
 * @property {Map<string, string>} aliases each class by another name
 * @property {Set<string>} sharedClasses the ones an `Rc<C>` or `Weak<C>` names
 * @property {Set<string>} interiorFields fields a holder writes through `&self`: `RefCell<T>` and `RawPointer<T>` ones
 * @property {Set<string>} rawFields `RawPointer<T>` ones alone: a raw pointer, whose `&mut` calls still want `&mut self`
 * @property {Map<string, Map<string, ClassField>>} classFields each class's own fields
 * @property {{ field: string, type: string }[]} typedFields each field with the class its type names, `""` for none
 */

/**
 * A field as its class declares it.
 * @typedef {object} ClassField
 * @property {boolean} interior whether a holder writes it through `&self`
 * @property {boolean} raw whether it is a raw pointer
 * @property {string} type the class it holds, `C[]` for an array of them, `""` where that is not said
 */

/** @typedef {(facts: MethodFacts, site: JavascriptPath, body: number, docAt: (position: number) => string) => void} BodyVisitor */

/**
 * @returns {Declarations} none yet
 */
const noDeclarations = () => ({
	methods: new Map(),
	parents: new Map(),
	lentMutably: new Map(),
	aliases: new Map(),
	sharedClasses: new Set(),
	interiorFields: new Set(),
	rawFields: new Set(),
	classFields: new Map(),
	typedFields: []
});

/**
 * Reads what a file declares.
 * @param {string} code its source
 * @param {Comment[]} comments its comments, in source order
 * @param {Declarations} declarations where that goes
 * @param {BodyVisitor | null} visitBody what walks each method's body, once every file's declarations are known
 * @returns {void}
 */
const readDeclarations = (code, comments, declarations, visitBody) => {
	const {
		methods,
		parents,
		lentMutably,
		aliases,
		sharedClasses,
		interiorFields,
		rawFields,
		classFields,
		typedFields
	} = declarations;

	// What an `Rc<C>` or `Weak<C>` reaches is written through any holder.
	for (const { name } of countedClasses(code)) sharedClasses.add(name);

	/**
	 * @param {string} name a callee's bare name
	 * @param {string} doc its JSDoc
	 * @param {string[]} parameters its parameters' names
	 */
	const recordModes = (name, doc, parameters) => {
		for (const { kind, name: parameter } of namedMarkers(doc)) {
			if (kind !== "borrowMut") continue;
			const index = parameters.indexOf(parameter);
			if (index === -1) continue;
			let set = lentMutably.get(name);
			if (set === undefined) lentMutably.set(name, (set = new Set()));
			set.add(index);
		}
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} fn a function
	 * @returns {string[]} its parameters' names, `""` for a pattern
	 */
	const parameterNames = (site, fn) => {
		/** @type {string[]} */
		const names = [];
		for (let i = 0; i < site.fieldCount(Field.params, fn); i++) {
			let param = site.field(i, Field.params, fn);
			if (site.type(param) === NodeType.AssignmentPattern) {
				param = site.field(0, Field.left, param);
			}
			if (site.type(param) === NodeType.RestElement) {
				param = site.field(0, Field.argument, param);
			}
			names.push(
				site.type(param) === NodeType.Identifier ? site.name(param) : ""
			);
		}
		return names;
	};

	for (const comment of code.includes("Cell") ? comments : []) {
		const text = code.slice(comment.start, comment.end);
		if (!text.includes("Cell")) continue;
		for (const cell of text.matchAll(
			/([A-Za-z_$][\w$]*)\??\s*:\s*(?:Ref)?Cell\s*</g
		)) {
			interiorFields.add(cell[1]);
		}
	}
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} fn the function
	 * @param {string} name its qualified name
	 * @param {string | null} owner its class
	 * @param {string} doc its JSDoc
	 * @param {string} kind `method`, `get`, `set` or `constructor`
	 */
	const addMethod = (site, fn, name, owner, doc, kind) => {
		const bare = name.slice(name.lastIndexOf(".") + 1);
		recordModes(bare, doc, parameterNames(site, fn));
		if (kind === "constructor") {
			recordModes(owner || "", doc, parameterNames(site, fn));
			return;
		}
		const said = namedMarkers(doc).some(
			({ kind: said, name }) => name === "this" && said === "borrowMut"
		);
		/** @type {MethodFacts} */
		const facts = {
			name,
			owner,
			// A setter writes, as Rust's `&mut self` setter does; a getter fills
			// its caches through `&self`, as `Cell` and `OnceCell` do.
			mutable: said || kind === "set",
			calls: new Set(),
			reached: new Set(),
			lendsMutably: /@returns?\s*\{\s*\(?\s*MutablyBorrowed\s*</.test(doc),
			getter: kind === "get"
		};
		if (visitBody !== null) {
			visitBody(facts, site, site.field(0, Field.body, fn), (position) =>
				docBefore(code, comments, position, true)
			);
		}
		methods.set(name, facts);
	};
	// The class last entered, whose constructor declares its fields.
	let within = { name: "", end: -1 };
	new JavascriptSourceProcessor()
		.use({
			[NodeType.ClassDeclaration]: (site) => {
				const id = site.field(0, Field.id, site.node);
				if (id === 0) return;
				const implemented = implementedClass(site.name(id));
				const className = implemented || site.name(id);
				within = { name: className, end: site.end(site.node) };
				const superClass = site.field(0, Field.superClass, site.node);
				// An impl block leaves its class's parent to the class's declaration.
				if (implemented === null) {
					parents.set(
						className,
						superClass !== 0 && site.type(superClass) === NodeType.Identifier
							? site.name(superClass)
							: null
					);
				}
				const body = site.field(0, Field.body, site.node);
				for (let i = 0; i < site.fieldCount(Field.body, body); i++) {
					const method = site.field(i, Field.body, body);
					const key = site.field(0, Field.key, method);
					if (
						site.type(method) !== NodeType.MethodDefinition ||
						site.flag(Flag.static, method) ||
						site.type(key) !== NodeType.Identifier
					) {
						continue;
					}
					const kind = /** @type {string} */ (site.textOf(Part.kind, method));
					const fn = site.field(0, Field.value, method);
					const prefix = kind === "get" || kind === "set" ? `${kind}:` : "";
					addMethod(
						site,
						fn,
						`${className}.${prefix}${site.name(key)}`,
						className,
						docBefore(code, comments, site.start(method)),
						kind
					);
				}
			},
			[NodeType.FunctionDeclaration]: (site) => {
				if (
					site.type(/** @type {number} */ (site.parent)) !== NodeType.Program
				) {
					return;
				}
				const doc = docBefore(code, comments, site.start());
				const name = site.name(site.field(0, Field.id, site.node));
				const self = /@this\s*\{\s*(?:[A-Za-z]+<\s*)?([A-Za-z_$][\w$]*)/.exec(
					doc
				);
				if (self === null) {
					recordModes(name, doc, parameterNames(site, site.node));
					return;
				}
				addMethod(site, site.node, name, self[1], doc, "method");
			},
			[NodeType.VariableDeclarator]: (site) => {
				const init = site.field(0, Field.init, site.node);
				const id = site.field(0, Field.id, site.node);
				// `const BaseParser = SyntaxParser`: a class by another name.
				if (
					init !== 0 &&
					site.type(id) === NodeType.Identifier &&
					site.type(init) === NodeType.Identifier
				) {
					aliases.set(site.name(id), site.name(init));
				}
				if (
					init === 0 ||
					site.type(id) !== NodeType.Identifier ||
					(site.type(init) !== NodeType.ArrowFunctionExpression &&
						site.type(init) !== NodeType.FunctionExpression)
				) {
					return;
				}
				const declaration = /** @type {number} */ (site.parent);
				recordModes(
					site.name(id),
					docBefore(code, comments, site.start(declaration)),
					parameterNames(site, init)
				);
			},
			// `/** @type {RefCell<T>} */ this.f = …`: a field written through `&self`.
			[NodeType.ExpressionStatement]: (site) => {
				const expression = site.field(0, Field.expression, site.node);
				if (site.type(expression) !== NodeType.AssignmentExpression) return;
				const left = site.field(0, Field.left, expression);
				if (
					site.type(left) !== NodeType.MemberExpression ||
					site.type(site.field(0, Field.object, left)) !==
						NodeType.ThisExpression ||
					site.flag(Flag.computed, left)
				) {
					return;
				}
				const field = site.name(site.field(0, Field.property, left));
				const doc = docBefore(code, comments, site.start());
				const raw = RAW_FIELD_REGEXP.test(doc);
				const interior = raw || CELL_FIELD_REGEXP.test(doc);
				if (interior) interiorFields.add(field);
				if (raw) rawFields.add(field);
				if (site.start() < within.end) {
					let fields = classFields.get(within.name);
					if (fields === undefined) {
						classFields.set(within.name, (fields = new Map()));
					}
					const right = site.field(0, Field.right, expression);
					const made =
						site.type(right) === NodeType.NewExpression
							? site.field(0, Field.callee, right)
							: 0;
					const held =
						heldType(doc) ||
						(doc === "" && made !== 0 && site.type(made) === NodeType.Identifier
							? site.name(made)
							: "");
					// Its declaration says what it is; a later write of it says nothing.
					const known = fields.get(field);
					if (known === undefined || (known.type === "" && !known.interior)) {
						fields.set(field, { interior, raw, type: held });
					}
				}
				const type = /@type\s*\{\s*([A-Za-z_$][\w$]*)/.exec(doc);
				typedFields.push({ field, type: type === null ? "" : type[1] });
			}
		})
		.process(code, { sourceType: "script" });
};

/**
 * A source as read, which many programs share.
 * @typedef {object} ReadSource
 * @property {Comment[]} comments its comments
 * @property {Declarations} declarations what it declares
 * @property {Walk[]} walks what its methods' bodies were found to do, the last used first
 */

/**
 * What a file's methods do in a program that declares what it asks of it alike.
 * @typedef {object} Walk
 * @property {Map<string, string>} asked each field and function it asked the program of, with what that said
 * @property {MethodFacts[]} found what its methods do
 */

// What each source read declares, by its text.
/** @type {Map<string, ReadSource | null>} */
const declarationsBySource = new Map();
const SOURCES_KEPT = 1024;
const WALKS_KEPT = 8;

/**
 * @param {string} code a source
 * @returns {ReadSource | null} what it declares, `null` when it does not parse
 */
const declarationsOf = (code) => {
	let found = declarationsBySource.get(code);
	if (found === undefined) {
		/** @type {Comment[]} */
		const comments = [];
		const declarations = noDeclarations();
		try {
			parseProgram(code, 0, { sourceType: "script", comments });
			readDeclarations(code, comments, declarations, null);
			found = {
				comments,
				declarations,
				walks: []
			};
		} catch (_err) {
			// A source that does not parse declares nothing: its checker says why.
			found = null;
		}
		if (declarationsBySource.size === SOURCES_KEPT) {
			declarationsBySource.clear();
		}
		declarationsBySource.set(code, found);
	}
	return found;
};

/**
 * Which methods take `this` as Rust's `&mut self`, inferred as rustc never
 * does: one writes `this`, at any depth short of an interior-mutable field,
 * calls one that does, or lends part of `this` where `&mut` is wanted.
 * @param {ProgramSource[]} sources every file of the program
 * @returns {Set<string>} each such method, as `Class.method`, and each function with `@this` by its name
 */
const mutatingMethods = (sources) => {
	const program = noDeclarations();
	const {
		methods,
		parents,
		lentMutably,
		aliases,
		sharedClasses,
		interiorFields,
		rawFields,
		classFields,
		typedFields
	} = program;
	// Fields holding a counted class: `Rc<T>`, whose data no write reaches, but
	// whose `&mut self` methods still want the holder's `&mut`.
	/** @type {Set<string>} */
	const sharedFields = new Set();
	// The files with methods, whose bodies are walked once every declaration is known.
	/** @type {{ code: string, read: ReadSource }[]} */
	const walked = [];
	for (const { code } of sources) {
		const read = declarationsOf(code);
		if (read === null) continue;
		const { declarations: own } = read;
		if (own.methods.size > 0) walked.push({ code, read });
		for (const [name, facts] of own.methods) methods.set(name, facts);
		for (const [name, parent] of own.parents) parents.set(name, parent);
		for (const [name, places] of own.lentMutably) {
			lentMutably.set(
				name,
				new Set([...(lentMutably.get(name) || []), ...places])
			);
		}
		for (const [name, named] of own.aliases) aliases.set(name, named);
		for (const name of own.sharedClasses) sharedClasses.add(name);
		for (const name of own.interiorFields) interiorFields.add(name);
		for (const name of own.rawFields) rawFields.add(name);
		for (const [name, fields] of own.classFields) {
			classFields.set(
				name,
				new Map([...(classFields.get(name) || []), ...fields])
			);
		}
		typedFields.push(...own.typedFields);
	}
	// Fields only ever typed a built-in collection: no method of a class runs on one.
	/** @type {Map<string, boolean>} */
	const collectionFields = new Map();
	for (const { field, type } of typedFields) {
		if (sharedClasses.has(type)) sharedFields.add(field);
		collectionFields.set(
			field,
			collectionFields.get(field) !== false && COLLECTIONS.has(type)
		);
	}

	/**
	 * @param {string} name a class
	 * @returns {string | null} the class it extends, past `const Base = Parser`, or null
	 */
	const parentOf = (name) => {
		const parent = parents.get(name);
		if (parent === undefined || parent === null) return null;
		return aliases.get(parent) || parent;
	};

	/**
	 * @param {string | null} owner a class
	 * @param {string} name a field's name
	 * @returns {ClassField | undefined} the field as it or a class it extends declares it
	 */
	const fieldOf = (owner, name) => {
		/** @type {Set<string>} */
		const seen = new Set();
		for (let at = owner; at !== null && !seen.has(at); at = parentOf(at)) {
			seen.add(at);
			const fields = classFields.get(at);
			const found = fields === undefined ? undefined : fields.get(name);
			if (found !== undefined) return found;
		}
		return undefined;
	};

	// What the file being walked asked of the program so far.
	/** @type {Map<string, string>} */
	let asked = new Map();

	/**
	 * What a field is where its holder's class is known; elsewhere what any
	 * field of that name is.
	 * @param {string} holder the holder's class, `""` when it is not known
	 * @param {string} name the field's name
	 * @returns {ClassField & { shared: boolean }} the field
	 */
	const readField = (holder, name) => {
		const known = holder === "" ? undefined : fieldOf(holder, name);
		return known === undefined
			? {
					interior: interiorFields.has(name),
					raw: rawFields.has(name),
					shared: sharedFields.has(name),
					type: ""
				}
			: {
					...known,
					shared:
						known.type === ""
							? sharedFields.has(name)
							: sharedClasses.has(known.type)
				};
	};

	/**
	 * @param {string} name a function's bare name
	 * @returns {string} the places of the arguments it is lent `&mut`
	 */
	const readLent = (name) => {
		const places = lentMutably.get(name);
		return places === undefined ? "" : [...places].sort().join(",");
	};

	/**
	 * @param {string} holder a class, `""` when it is not known
	 * @param {string} name a field's name
	 * @returns {string} what `readField` says of it, to compare
	 */
	const fieldAnswer = (holder, name) => {
		const { interior, raw, shared, type } = readField(holder, name);
		return `${interior} ${raw} ${shared} ${type}`;
	};

	/**
	 * @param {string} holder the holder's class, `""` when it is not known
	 * @param {string} name the field's name
	 * @returns {ClassField & { shared: boolean }} the field, noted as asked for
	 */
	const fieldFacts = (holder, name) => {
		const question = `${holder}.${name}`;
		if (!asked.has(question)) asked.set(question, fieldAnswer(holder, name));
		return readField(holder, name);
	};

	/**
	 * @param {Walk} walk what a file's methods were found to do before
	 * @returns {boolean} whether this program says the same of all that depends on
	 */
	const isSame = (walk) => {
		for (const [question, answer] of walk.asked) {
			const dot = question.indexOf(".");
			const now =
				dot === -1
					? readLent(question)
					: fieldAnswer(question.slice(0, dot), question.slice(dot + 1));
			if (now !== answer) return false;
		}
		return true;
	};

	/**
	 * @param {MethodFacts} facts the method's facts
	 * @param {JavascriptPath} site the path
	 * @param {number} node an expression
	 * @param {boolean} written whether it is written, else lent `&mut` or called with it
	 * @param {Map<string, string>} names each name a pattern gave a field of `this`, with that field
	 * @param {Map<string, string>} types what each of those names holds
	 * @returns {{ isUnder: boolean, type: string }} whether it is `this` or a place under it that needs `&mut self` so, and the class it holds
	 */
	const placeUnder = (facts, site, node, written, names, types) => {
		const type = site.type(node);
		if (type === NodeType.ThisExpression) {
			return { isUnder: true, type: facts.owner || "" };
		}
		// `const { stack } = this`: a name for that field.
		if (type === NodeType.Identifier) {
			const name = site.name(node);
			return { isUnder: names.has(name), type: types.get(name) || "" };
		}
		if (type === NodeType.ChainExpression) {
			const inner = site.field(0, Field.expression, node);
			return placeUnder(facts, site, inner, written, names, types);
		}
		if (type !== NodeType.MemberExpression) return { isUnder: false, type: "" };
		const object = site.field(0, Field.object, node);
		const holder = placeUnder(facts, site, object, written, names, types);
		if (site.flag(Flag.computed, node)) {
			return {
				isUnder: holder.isUnder,
				type: holder.type.endsWith("[]") ? holder.type.slice(0, -2) : ""
			};
		}
		const field = fieldFacts(
			holder.type,
			site.name(site.field(0, Field.property, node))
		);
		return {
			// A cell further down too, `this.log.lines`: what holds it is only read.
			isUnder: holder.isUnder && !(field.interior && (written || !field.raw)),
			type: field.type
		};
	};

	/**
	 * @param {MethodFacts} facts the method's facts
	 * @param {JavascriptPath} site the path
	 * @param {number} node an expression
	 * @param {boolean} written whether it is written, else lent `&mut` or called with it
	 * @param {Map<string, string>} names each name a pattern gave a field of `this`, with that field
	 * @param {Map<string, string>} types what each of those names holds
	 * @returns {boolean} whether it is `this` or a place under it that needs `&mut self` so
	 */
	const underThis = (facts, site, node, written, names, types) => {
		// A name is given another value, not the field it named.
		if (written && site.type(node) === NodeType.Identifier) return false;
		if (written) {
			// What a counted field of `this` holds is written through any holder.
			let inner = node;
			let field = 0;
			while (
				site.type(inner) === NodeType.MemberExpression ||
				site.type(inner) === NodeType.ChainExpression
			) {
				field = inner;
				inner = site.field(
					0,
					site.type(inner) === NodeType.ChainExpression
						? Field.expression
						: Field.object,
					inner
				);
			}
			if (
				field !== 0 &&
				field !== node &&
				site.type(inner) === NodeType.ThisExpression &&
				!site.flag(Flag.computed, field) &&
				fieldFacts(
					facts.owner || "",
					site.name(site.field(0, Field.property, field))
				).shared
			) {
				return false;
			}
		}
		return placeUnder(facts, site, node, written, names, types).isUnder;
	};

	/**
	 * Notes what `const { stack } = this` names: each field no cell holds.
	 * @param {MethodFacts} facts the method's facts, filled in
	 * @param {JavascriptPath} site the path, live
	 * @param {number} declarator a declaration's `pattern = value`
	 * @param {Map<string, string>} names where each name goes, with its field
	 * @param {Map<string, string>} types where what each name holds goes
	 */
	const nameFields = (facts, site, declarator, names, types) => {
		const id = site.field(0, Field.id, declarator);
		const init = site.field(0, Field.init, declarator);
		if (
			init === 0 ||
			site.type(id) !== NodeType.ObjectPattern ||
			!underThis(facts, site, init, false, names, types)
		) {
			return;
		}
		const holder = placeUnder(facts, site, init, false, names, types).type;
		for (let i = 0; i < site.fieldCount(Field.properties, id); i++) {
			const property = site.field(i, Field.properties, id);
			if (
				site.type(property) !== NodeType.Property ||
				site.flag(Flag.computed, property)
			) {
				continue;
			}
			const field = site.name(site.field(0, Field.key, property));
			const value = site.field(0, Field.value, property);
			if (site.type(value) !== NodeType.Identifier) continue;
			if (site.type(init) === NodeType.ThisExpression) {
				facts.calls.add(`get:${field}`);
			}
			const { interior, shared, type } = fieldFacts(holder, field);
			if (!interior && !shared) {
				names.set(site.name(value), field);
				types.set(site.name(value), type);
			}
		}
	};

	/**
	 * @param {MethodFacts} facts the method's facts, filled in
	 * @param {JavascriptPath} site the path, live
	 * @param {number} body its body
	 * @param {(position: number) => string} docAt the JSDoc right before a position
	 */
	const visitBody = (facts, site, body, docAt) => {
		/** @type {Map<string, string>} */
		const names = new Map();
		/** @type {Map<string, string>} */
		const types = new Map();
		/**
		 * @param {number} node a node of the body
		 */
		const visit = (node) => {
			if (node === 0 || facts.mutable) return;
			const type = site.type(node);
			// A nested `function` has a `this` of its own.
			if (
				type === NodeType.FunctionExpression ||
				type === NodeType.FunctionDeclaration ||
				type === NodeType.ClassDeclaration ||
				type === NodeType.ClassExpression
			) {
				return;
			}
			// `/** @type {MutablyBorrowed<T>} */ const stack = this.stack`: a field lent `&mut`.
			if (type === NodeType.VariableDeclaration) {
				const doc = docAt(site.start(node));
				const declared = typeMarker(doc) === "borrowMut";
				for (let i = 0; i < site.fieldCount(Field.declarations, node); i++) {
					const init = site.field(
						0,
						Field.init,
						site.field(i, Field.declarations, node)
					);
					// `const list = /** @type {MutablyBorrowed<T>} */ (this.list)` lends it too.
					if (
						init !== 0 &&
						(declared || typeMarker(docAt(site.start(init))) === "borrowMut") &&
						underThis(facts, site, init, false, names, types)
					) {
						facts.mutable = true;
						return;
					}
					nameFields(
						facts,
						site,
						site.field(i, Field.declarations, node),
						names,
						types
					);
				}
			} else if (type === NodeType.ReturnStatement) {
				const lent = site.field(0, Field.argument, node);
				if (
					facts.lendsMutably &&
					lent !== 0 &&
					site.type(lent) !== NodeType.ThisExpression &&
					underThis(facts, site, lent, false, names, types)
				) {
					facts.mutable = true;
					return;
				}
			} else if (type === NodeType.AssignmentExpression) {
				if (
					!facts.getter &&
					underThis(
						facts,
						site,
						site.field(0, Field.left, node),
						true,
						names,
						types
					)
				) {
					facts.mutable = true;
					return;
				}
			} else if (type === NodeType.UpdateExpression) {
				if (
					!facts.getter &&
					underThis(
						facts,
						site,
						site.field(0, Field.argument, node),
						true,
						names,
						types
					)
				) {
					facts.mutable = true;
					return;
				}
			} else if (
				type === NodeType.MemberExpression &&
				site.type(site.field(0, Field.object, node)) ===
					NodeType.ThisExpression &&
				!site.flag(Flag.computed, node)
			) {
				// `this.inGenerator` runs a getter, a call like any other.
				facts.calls.add(
					`get:${site.name(site.field(0, Field.property, node))}`
				);
			} else if (
				type === NodeType.CallExpression ||
				type === NodeType.NewExpression
			) {
				const callee = site.field(0, Field.callee, node);
				/** @type {string | null} */
				let calleeName = null;
				if (site.type(callee) === NodeType.Identifier) {
					// `getEdits().adopt(this)`, its file required on first use, is linked as
					// `getEdits$_$adopt(this)`: `adopt` is what that file declares.
					calleeName = /** @type {string} */ (
						site.name(callee).split(LINKED_READ).pop()
					);
				} else if (
					site.type(callee) === NodeType.MemberExpression &&
					!site.flag(Flag.computed, callee)
				) {
					calleeName = site.name(site.field(0, Field.property, callee));
					const object = site.field(0, Field.object, callee);
					if (
						site.type(object) === NodeType.ThisExpression ||
						site.type(object) === NodeType.Super
					) {
						facts.calls.add(calleeName);
					} else if (underThis(facts, site, object, false, names, types)) {
						if (MUTATORS.has(calleeName)) {
							facts.mutable = true;
							return;
						}
						const field =
							site.type(object) === NodeType.Identifier
								? names.get(site.name(object))
								: fieldName(site, object);
						facts.reached.add(`${field}.${calleeName}`);
					}
				}
				if (calleeName !== null && !asked.has(calleeName)) {
					asked.set(calleeName, readLent(calleeName));
				}
				const lent =
					calleeName === null ? undefined : lentMutably.get(calleeName);
				if (lent !== undefined) {
					for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
						if (
							lent.has(i) &&
							underThis(
								facts,
								site,
								site.field(i, Field.arguments, node),
								false,
								names,
								types
							)
						) {
							facts.mutable = true;
							return;
						}
					}
				}
			}
			for (const child of site.children(node)) visit(child);
		};
		visit(body);
	};
	for (const { code, read } of walked) {
		let walk = read.walks.find(isSame);
		if (walk === undefined) {
			asked = new Map();
			/** @type {Map<string, MethodFacts>} */
			const own = new Map();
			readDeclarations(
				code,
				read.comments,
				{ ...noDeclarations(), methods: own },
				visitBody
			);
			walk = { asked, found: [...own.values()] };
		}
		// Only the last few: what a program says of a name rarely has more answers.
		read.walks = [walk, ...read.walks.filter((other) => other !== walk)].slice(
			0,
			WALKS_KEPT
		);
		const { found } = walk;
		for (const facts of found) methods.set(facts.name, { ...facts });
	}

	/**
	 * @param {string | null} owner a class
	 * @param {string} name a method's bare name
	 * @returns {MethodFacts | undefined} the method `this.name()` calls there, inherited or its own
	 */
	const resolve = (owner, name) => {
		for (let at = owner; at !== null; at = parentOf(at)) {
			const found = methods.get(`${at}.${name}`);
			if (found !== undefined) return found;
		}
		return undefined;
	};

	// Each bare name some mutating method has, for a call through a field.
	/** @type {Set<string>} */
	const mutableNames = new Set();
	// What decides whether each method left does, found once: who it calls, the
	// names it calls that no class it knows declares, and who it overrides.
	/** @type {{ facts: MethodFacts, called: MethodFacts[], names: string[] }[]} */
	let pending = [];
	/** @type {[MethodFacts, MethodFacts][]} */
	let overrides = [];
	for (const facts of methods.values()) {
		const bare = facts.name.slice(facts.name.lastIndexOf(".") + 1);
		if (facts.owner !== null) {
			const overridden = resolve(parentOf(facts.owner), bare);
			if (overridden !== undefined) overrides.push([facts, overridden]);
		}
		if (facts.mutable) {
			mutableNames.add(bare);
			continue;
		}
		/** @type {MethodFacts[]} */
		const called = [];
		/** @type {string[]} */
		const names = [];
		for (const name of facts.calls) {
			const found = resolve(facts.owner, name);
			if (found === undefined) names.push(name);
			else called.push(found);
		}
		for (const reached of facts.reached) {
			const [field, name] = reached.split(".", 2);
			if (collectionFields.get(field) !== true) names.push(name);
		}
		pending.push({ facts, called, names });
	}
	for (let changed = true; changed;) {
		changed = false;
		pending = pending.filter(({ facts, called, names }) => {
			facts.mutable =
				facts.mutable ||
				called.some((callee) => callee.mutable) ||
				names.some((name) => mutableNames.has(name));
			if (!facts.mutable) return true;
			mutableNames.add(facts.name.slice(facts.name.lastIndexOf(".") + 1));
			changed = true;
			return false;
		});
		// An override and the method it overrides take `this` alike, as a trait's
		// implementations match it: one `&mut self` makes the other so too.
		overrides = overrides.filter(([facts, overridden]) => {
			if (!facts.mutable && !overridden.mutable) return true;
			if (overridden.mutable !== facts.mutable) changed = true;
			overridden.mutable = true;
			facts.mutable = true;
			return false;
		});
	}
	/** @type {Set<string>} */
	const mutating = new Set();
	for (const facts of methods.values()) {
		if (facts.mutable) mutating.add(facts.name);
	}
	return mutating;
};

// Each required file as a check reads it, while the file stays the same.
/** @type {Map<string, { written: string, source: string }>} */
const linkedSources = new Map();

/**
 * @param {string} filename a required file's absolute path
 * @returns {string} its source, its impl blocks and steps linked; what cannot be read is thrown
 */
const linkedSourceOf = (filename) => {
	const written = readSource(filename);
	const cached = linkedSources.get(filename);
	if (cached !== undefined && cached.written === written) {
		return withCopies(cached.source, filename);
	}
	const source = withLinkedSteps(withImplBlocks(written), filename);
	linkedSources.set(filename, { written, source });
	return withCopies(source, filename);
};

// Each file's result while the sources it reads stay the same.
/** @type {Map<string, { sources: string[], mutating: Set<string> }>} */
const known = new Map();

// What each source requires by a path at its top level.
/** @type {Map<string, string[]>} */
const requests = new Map();

/**
 * @param {string} source a file's source
 * @returns {string[]} the paths it requires at its top level, as written
 */
const requestsOf = (source) => {
	let found = requests.get(source);
	if (found === undefined) {
		found = Array.from(
			source.matchAll(
				/^(?:const|let)\b[^;]*?\brequire\("(\.{1,2}\/[^"]+)"\)/gm
			),
			(match) => match[1]
		);
		if (requests.size === SOURCES_KEPT) requests.clear();
		requests.set(source, found);
	}
	return found;
};

// The file each request names, by the one asking, once no file is to change.
/** @type {Map<string, Map<string, string>>} */
const requiredFiles = new Map();

/**
 * @param {string} from a file's absolute path
 * @param {string} request a path it requires, as written
 * @returns {string} the absolute path of the file that is, or would be
 */
const requiredFile = (from, request) => {
	let known = requiredFiles.get(from);
	if (known === undefined) {
		known = new Map();
		requiredFiles.set(from, known);
	}
	let required = keepsFiles() ? known.get(request) : undefined;
	if (required === undefined) {
		const base = path.resolve(path.dirname(from), request);
		required =
			resolveSource(from, base) || (base.endsWith(".js") ? base : `${base}.js`);
		known.set(request, required);
	}
	return required;
};

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @returns {Set<string>} the methods `mutatingMethods` finds in it and every file it requires at its top level, at any depth
 */
const mutatingMethodsOf = (code, filename) => {
	/** @type {string[]} */
	const sources = [];
	const seen = new Set([filename]);
	/** @type {[string, string][]} */
	const queue = [[filename, code]];
	while (queue.length > 0) {
		const [at, source] = /** @type {[string, string]} */ (queue.shift());
		sources.push(source);
		// The compiler may hand over a rewritten source, its `require`s blanked:
		// the file as the program has it still names them.
		let paths = requestsOf(source);
		if (at === filename && !isTypeScript(at)) {
			try {
				paths = [...paths, ...requestsOf(readSource(at))];
			} catch (_err) {
				// A source with no file names only its own.
			}
		}
		// A top-level `require` only: what a class extends is loaded with it.
		for (const request of paths) {
			const required = requiredFile(at, request);
			if (seen.has(required) || redirectOf(at, required) !== undefined) {
				continue;
			}
			seen.add(required);
			try {
				queue.push([required, linkedSourceOf(required)]);
			} catch (_err) {
				// One that cannot be read declares nothing here.
			}
		}
	}
	const cached = known.get(filename);
	if (
		cached !== undefined &&
		cached.sources.length === sources.length &&
		cached.sources.every((source, i) => source === sources[i])
	) {
		return cached.mutating;
	}
	const mutating = mutatingMethods(sources.map((source) => ({ code: source })));
	known.set(filename, { sources, mutating });
	return mutating;
};

module.exports = { MUTATORS, mutatingMethods, mutatingMethodsOf };
