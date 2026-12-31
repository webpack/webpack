/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	Field,
	Flag,
	NodeType,
	Part,
	decodeJsxText,
	getLineInfo,
	isIdentifierChar,
	isIdentifierStart,
	keywordTypes
} = require("./syntax-parser");
const { reservedWords } = require("./syntax-tokenizer");
const { hasOwn } = require("./terser-option-names");

/** @import { TreePlugin } from "../util/SourceProcessor.js" */
/** @import { CollectedComment, ParserPosition, SyntaxTree } from "./syntax-parser.js" */

/**
 * What an element turns into, as `@babel/plugin-transform-react-jsx` names its options.
 * @typedef {object} JsxPluginOptions
 * @property {("automatic" | "classic")=} runtime whether calls are to the functions of `<importSource>/jsx-runtime`, imported where one is called (the default), or to `pragma`, which the source brings into scope; a `@jsxRuntime` comment decides for its file
 * @property {string=} importSource the package whose `jsx-runtime` the automatic runtime imports ("react" by default); `@jsxImportSource` in a file
 * @property {string=} pragma what the classic runtime calls ("React.createElement" by default); `@jsx` in a file
 * @property {string=} pragmaFrag what the classic runtime creates a fragment of ("React.Fragment" by default); `@jsxFrag` in a file
 * @property {boolean=} pure whether the calls are marked as doing nothing but answer (by default, where they are React's own)
 * @property {boolean=} throwIfNamespace whether a name such as `a:b` is refused (the default), as React has none
 * @property {boolean=} development whether the automatic runtime calls `jsxDEV` of `<importSource>/jsx-dev-runtime`
 */
/**
 * A source a print reads for its plugins, each of which may rewrite its tree.
 * @typedef {object} ReadSource
 * @property {SyntaxTree} tree the tree
 * @property {number} program its program
 * @property {string} text the source
 * @property {CollectedComment[]} comments the source's comments
 */
/** @typedef {TreePlugin<ReadSource, never> & { option?: undefined }} JsxPlugin the plugin, which reads no option of the print */
/** @typedef {"createElement" | "Fragment" | "jsx" | "jsxs" | "jsxDEV"} RuntimeName a function or a component of a runtime */
/** @typedef {{ runtime: string, importSource: string, pragma: string, pragmaFrag: string }} FileOptions what a file's comments may set */

const DEFAULT_IMPORT_SOURCE = "react";
const DEFAULT_PRAGMA = "React.createElement";
const DEFAULT_PRAGMA_FRAG = "React.Fragment";

/** A line of a comment holding nothing but what sets a file's options. */
const FILE_OPTIONS_LINE =
	/^[^\S\r\n]*(?:\*[^\S\r\n]*)?((?:@jsx(?:Frag|ImportSource|Runtime)?[^\S\r\n]+\S+[^\S\r\n]*)+)$/gm;

/** By what a comment spells, the option it sets. */
const FILE_OPTIONS = new Map(
	/** @type {[string, keyof FileOptions][]} */ ([
		["@jsx", "pragma"],
		["@jsxFrag", "pragmaFrag"],
		["@jsxImportSource", "importSource"],
		["@jsxRuntime", "runtime"]
	])
);

/** The words that name a variable of sloppy code alone. */
const STRICT_RESERVED_WORDS = new Set(reservedWords.strict.split(" "));

/** By `NodeType`, 1 for what turns into a call. */
const ELEMENT_TYPES = new Uint8Array(256);
ELEMENT_TYPES[NodeType.JSXElement] = 1;
ELEMENT_TYPES[NodeType.JSXFragment] = 1;

/**
 * @param {string} name a name
 * @returns {boolean} whether it is an IdentifierName, ECMA-262 §12.7
 */
const isIdentifierName = (name) => {
	let first = true;
	for (const char of name) {
		const code = /** @type {number} */ (char.codePointAt(0));
		if (!(first ? isIdentifierStart : isIdentifierChar)(code, true)) {
			return false;
		}
		first = false;
	}
	return !first;
};

/**
 * @param {string} text an element's text as written
 * @returns {string} what it shows: its lines trimmed and joined by a space, the empty ones left out
 */
const joinTextLines = (text) => {
	const lines = text.split(/\r\n|\n|\r/);
	const last = lines.length - 1;
	/** @type {string[]} */
	const shown = [];
	for (let i = 0; i <= last; i++) {
		let line = lines[i].replace(/\t/g, " ");
		if (i !== 0) line = line.replace(/^ +/, "");
		if (i !== last) line = line.replace(/ +$/, "");
		if (line !== "") shown.push(line);
	}
	return shown.join(" ");
};

/** Turns the elements of one tree into calls. */
class JsxTransform {
	/**
	 * @param {ReadSource} read the source
	 * @param {JsxPluginOptions} options the plugin's options
	 */
	constructor({ tree, program, text, comments }, options) {
		this.tree = tree;
		this.program = program;
		this.text = text;
		this.comments = comments;
		this.options = options;
		this.development = options.development === true;
		this.throwsForNamespace = options.throwIfNamespace !== false;
		/** @type {FileOptions} */
		this.file = {
			runtime: options.runtime || "automatic",
			importSource: options.importSource || DEFAULT_IMPORT_SOURCE,
			pragma: options.pragma || DEFAULT_PRAGMA,
			pragmaFrag: options.pragmaFrag || DEFAULT_PRAGMA_FRAG
		};
		this.isClassic = false;
		/** @type {number[]} what holds the element being rewritten, the outermost first */
		this.holders = [];
		/** What a call's flags are, `Flag.pure` where it is marked. */
		this.callFlags = 0;
		/** @type {Set<string> | undefined} the names the source spells, once a new one is needed */
		this.names = undefined;
		/** @type {Map<string, Map<RuntimeName, string>>} by module, the local names of what is imported of it */
		this.imports = new Map();
		/** @type {Map<string, string>} by module, the name it is required as */
		this.requires = new Map();
	}

	/**
	 * Rewrites the tree.
	 * @returns {void}
	 */
	run() {
		const { tree, program } = this;
		let read = false;
		tree.rewrite(program, ELEMENT_TYPES, this.holders, (node) => {
			if (!read) {
				this.readFileOptions();
				read = true;
			}
			return tree.type(node) === NodeType.JSXFragment
				? this.fragment(node)
				: this.element(node);
		});
		this.addImports();
	}

	/**
	 * @param {number} node where in the source
	 * @param {string} message what is wrong
	 * @returns {never} nothing, as it throws
	 */
	raise(node, message) {
		const position = this.tree.start(node);
		const loc = getLineInfo(this.text, position);
		const error =
			/** @type {SyntaxError & { pos: number, loc: ParserPosition }} */ (
				new SyntaxError(`${message} (${loc.line}:${loc.column})`)
			);
		error.pos = position;
		error.loc = loc;
		throw error;
	}

	/**
	 * Reads the options the file's comments set, once an element asks for them.
	 * One choosing the runtime leaves what the plugin's options say of the other aside.
	 * @returns {void}
	 */
	readFileOptions() {
		const { file, options, program } = this;
		/** @type {Partial<FileOptions>} */
		const given = {};
		for (const { value } of this.comments) {
			if (!value.includes("@jsx")) continue;
			FILE_OPTIONS_LINE.lastIndex = 0;
			let line;
			while ((line = FILE_OPTIONS_LINE.exec(value)) !== null) {
				const words = line[1].trim().split(/\s+/);
				for (let i = 0; i < words.length; i += 2) {
					const name = /** @type {keyof FileOptions} */ (
						FILE_OPTIONS.get(words[i])
					);
					given[name] = words[i + 1];
				}
			}
		}
		// Only the automatic runtime is one of a package.
		if (given.runtime === undefined && given.importSource !== undefined) {
			given.runtime = "automatic";
		}
		Object.assign(file, given);
		const asked =
			given.runtime === undefined ? { ...options, ...given } : given;
		if (file.runtime !== "classic" && file.runtime !== "automatic") {
			this.raise(program, 'The JSX runtime is either "classic" or "automatic"');
		}
		this.isClassic = file.runtime === "classic";
		if (this.isClassic) {
			if (asked.importSource) {
				this.raise(program, "The classic JSX runtime takes no importSource");
			}
			for (const name of /** @type {const} */ (["pragma", "pragmaFrag"])) {
				if (!file[name].split(".").every(isIdentifierName)) {
					this.raise(program, `The JSX ${name} is a name or a path of them`);
				}
			}
		} else if (asked.pragma || asked.pragmaFrag) {
			this.raise(
				program,
				"The automatic JSX runtime takes no pragma or pragmaFrag"
			);
		}
		const isReact = this.isClassic
			? file.pragma === DEFAULT_PRAGMA
			: file.importSource === DEFAULT_IMPORT_SOURCE;
		if (options.pure === undefined ? isReact : options.pure) {
			this.callFlags = Flag.pure;
		}
	}

	/**
	 * @param {string} base a name
	 * @returns {string} it, numbered where the source spells it already
	 */
	uniqueName(base) {
		const { tree } = this;
		let { names } = this;
		if (names === undefined) {
			names = new Set();
			for (let node = tree.size; node > 0; node--) {
				const type = tree.type(node);
				if (type === NodeType.Identifier || type === NodeType.JSXIdentifier) {
					names.add(tree.name(node));
				}
			}
			this.names = names;
		}
		let name = base;
		for (let i = 2; names.has(name); i++) name = `${base}${i}`;
		names.add(name);
		return name;
	}

	/**
	 * @param {string} name a name
	 * @param {number} at the node whose place it takes
	 * @returns {number} an identifier
	 */
	identifier(name, at) {
		const { tree } = this;
		return tree.addValueNode(
			NodeType.Identifier,
			tree.start(at),
			tree.end(at),
			name
		);
	}

	/**
	 * @param {string} value a string
	 * @param {number} at the node whose place it takes
	 * @returns {number} its literal
	 */
	string(value, at) {
		const { tree } = this;
		return tree.addLiteralNode(
			tree.start(at),
			tree.end(at),
			value,
			JSON.stringify(value)
		);
	}

	/**
	 * @param {boolean | null} value a value
	 * @param {number} at the node whose place it takes
	 * @returns {number} its literal
	 */
	constant(value, at) {
		const { tree } = this;
		return tree.addLiteralNode(
			tree.start(at),
			tree.end(at),
			value,
			String(value)
		);
	}

	/**
	 * @param {number} object an expression
	 * @param {number} property a name, or a string where computed
	 * @param {number} at the node whose place it takes
	 * @returns {number} the member
	 */
	member(object, property, at) {
		const { tree } = this;
		return tree.addNode(
			NodeType.MemberExpression,
			tree.start(at),
			tree.end(at),
			tree.type(property) === NodeType.Literal ? Flag.computed : 0,
			object,
			property
		);
	}

	/**
	 * @param {number} key a name or a string
	 * @param {number} value an expression
	 * @param {number} at the node whose place it takes
	 * @returns {number} the property
	 */
	property(key, value, at) {
		const { tree } = this;
		// `__proto__: a` would set the prototype, not a prop
		const setsPrototype =
			tree.type(key) === NodeType.Identifier && tree.name(key) === "__proto__";
		return tree.addNode(
			NodeType.Property,
			tree.start(at),
			tree.end(at),
			setsPrototype ? Flag.computed : 0,
			setsPrototype ? this.string("__proto__", key) : key,
			value,
			tree.addValue("init")
		);
	}

	/**
	 * @param {number[]} properties properties
	 * @param {number} at the element's
	 * @returns {number} the object
	 */
	object(properties, at) {
		const { tree } = this;
		// From where the attributes do, so a break before them is one in the object.
		const opening = tree.field(0, Field.openingElement, at);
		const start =
			opening === 0
				? tree.start(at)
				: tree.end(tree.field(0, Field.name, opening));
		return tree.addNode(
			NodeType.ObjectExpression,
			start,
			tree.end(at),
			0,
			tree.addList(properties, properties.length)
		);
	}

	/**
	 * @param {string} path a name, or a path of them
	 * @param {number} at the node whose place it takes
	 * @returns {number} what reads it
	 */
	path(path, at) {
		let read = 0;
		for (const name of path.split(".")) {
			const identifier =
				name === "this" && read === 0
					? this.tree.addNode0(
							NodeType.ThisExpression,
							this.tree.start(at),
							this.tree.end(at),
							0
						)
					: this.identifier(name, at);
			read = read === 0 ? identifier : this.member(read, identifier, at);
		}
		return read;
	}

	/**
	 * @param {RuntimeName} name a function or a component of the runtime
	 * @param {number} at the node whose place it takes
	 * @returns {number} what reads it, imported or required where the runtime is automatic
	 */
	runtimeName(name, at) {
		const { file, imports, requires } = this;
		if (this.isClassic) {
			const option = name === "Fragment" ? "pragmaFrag" : "pragma";
			const [root] = file[option].split(".", 1);
			// One scope may reserve a word another reads a variable by.
			if (root !== "this" && this.isReserved(root, at)) {
				this.raise(at, `The JSX ${option} is a name or a path of them`);
			}
			return this.path(file[option], at);
		}
		const isElementCall = name === "createElement";
		const module = isElementCall
			? file.importSource
			: `${file.importSource}/${this.development ? "jsx-dev-runtime" : "jsx-runtime"}`;
		if (this.tree.textOf(Part.sourceType, this.program) !== "module") {
			let required = requires.get(module);
			if (required === undefined) {
				required = this.uniqueName(
					isElementCall ? "_jsxSource" : "_jsxRuntime"
				);
				requires.set(module, required);
			}
			return this.member(
				this.identifier(required, at),
				this.identifier(name, at),
				at
			);
		}
		let names = imports.get(module);
		if (names === undefined) {
			names = new Map();
			imports.set(module, names);
		}
		let local = names.get(name);
		if (local === undefined) {
			local = this.uniqueName(`_${name}`);
			names.set(name, local);
		}
		return this.identifier(local, at);
	}

	/**
	 * @param {number} node an element or a fragment
	 * @param {RuntimeName} name what is called for it
	 * @param {number[]} args the arguments
	 * @returns {number} the call
	 */
	call(node, name, args) {
		const { tree } = this;
		return tree.addNode(
			NodeType.CallExpression,
			tree.start(node),
			tree.end(node),
			this.callFlags,
			this.runtimeName(name, tree.field(0, Field.openingElement, node) || node),
			tree.addList(args, args.length)
		);
	}

	/**
	 * @param {number} node a name of an element or an attribute
	 * @returns {string} it as written, less its spaces
	 */
	nameText(node) {
		const { tree } = this;
		if (tree.type(node) !== NodeType.JSXNamespacedName) return tree.name(node);
		if (this.throwsForNamespace) {
			this.raise(
				node,
				"React has no namespaced names; `throwIfNamespace: false` lets them through"
			);
		}
		const namespace = tree.name(tree.field(0, Field.namespace, node));
		return `${namespace}:${tree.name(tree.field(0, Field.name, node))}`;
	}

	/**
	 * @param {number} node a name
	 * @returns {number} the identifier it spells, a string where it spells none
	 */
	nameNode(node) {
		const name = this.nameText(node);
		return isIdentifierName(name)
			? this.identifier(name, node)
			: this.string(name, node);
	}

	/**
	 * @param {number} index a statement's index
	 * @param {number} node the program or block holding it
	 * @returns {string | null} the directive it is, less its quotes, `null` where it is none
	 */
	directive(index, node) {
		const { tree } = this;
		const statement = tree.field(index, Field.body, node);
		return tree.type(statement) === NodeType.ExpressionStatement
			? tree.textOf(Part.directive, statement)
			: null;
	}

	/**
	 * @returns {boolean} whether the element being rewritten stands in strict code
	 */
	isStrict() {
		const { holders, program, tree } = this;
		if (tree.textOf(Part.sourceType, program) === "module") return true;
		return holders.some((holder) => {
			const type = tree.type(holder);
			if (
				type === NodeType.ClassDeclaration ||
				type === NodeType.ClassExpression
			) {
				return true;
			}
			if (type !== NodeType.Program && type !== NodeType.BlockStatement) {
				return false;
			}
			let index = 0;
			let directive;
			// Ends at the statement holding the element, which is no directive.
			do {
				directive = this.directive(index++, holder);
			} while (directive !== null && directive !== "use strict");
			return directive !== null;
		});
	}

	/**
	 * @param {number} flag `Flag.async` or `Flag.generator`
	 * @param {number} at a node of the element being rewritten
	 * @returns {boolean} whether the function it stands in is one, or a static block is, where `await` is reserved too
	 */
	isInFunction(flag, at) {
		const { holders, tree } = this;
		for (let i = holders.length - 1; i >= 0; i--) {
			const holder = holders[i];
			switch (tree.type(holder)) {
				case NodeType.FunctionDeclaration:
				case NodeType.FunctionExpression:
					return tree.flag(flag, holder);
				case NodeType.ArrowFunctionExpression:
					if (tree.flag(flag, holder)) return true;
					// Its parameters read what the function around it does.
					if (this.isWithin(at, tree.field(0, Field.body, holder))) {
						return false;
					}
					break;
				case NodeType.PropertyDefinition:
					// Its key does so too, its value as a method.
					if (this.isWithin(at, tree.field(0, Field.value, holder))) {
						return false;
					}
					break;
				case NodeType.StaticBlock:
					return true;
			}
		}
		return false;
	}

	/**
	 * @param {number} at a node of the element being rewritten
	 * @returns {boolean} whether a class field's value or a static block holds it, with no function of its own `arguments` between
	 */
	isInInitializer(at) {
		const { holders, tree } = this;
		for (let i = holders.length - 1; i >= 0; i--) {
			const holder = holders[i];
			switch (tree.type(holder)) {
				case NodeType.FunctionDeclaration:
				case NodeType.FunctionExpression:
					return false;
				case NodeType.PropertyDefinition:
					if (this.isWithin(at, tree.field(0, Field.value, holder))) {
						return true;
					}
					break;
				case NodeType.StaticBlock:
					return true;
			}
		}
		return false;
	}

	/**
	 * @param {number} at a node
	 * @param {number} last the last child of one holding it, 0 for none
	 * @returns {boolean} whether it stands in that child
	 */
	isWithin(at, last) {
		const { tree } = this;
		return last !== 0 && tree.start(at) >= tree.start(last);
	}

	/**
	 * @param {string} name a name
	 * @param {number} at a node of the element being rewritten
	 * @returns {boolean} whether it reads no variable where that stands
	 */
	isReserved(name, at) {
		if (hasOwn(keywordTypes, name) || name === reservedWords[6]) return true;
		if (name === "arguments") return this.isInInitializer(at);
		if (name === "await") {
			return (
				this.tree.textOf(Part.sourceType, this.program) === "module" ||
				this.isInFunction(Flag.async, at)
			);
		}
		return (
			STRICT_RESERVED_WORDS.has(name) &&
			(this.isStrict() ||
				(name === "yield" && this.isInFunction(Flag.generator, at)))
		);
	}

	/**
	 * @param {number} node an element's name
	 * @returns {number} what the element is of: a string for a tag, else what reads the component
	 */
	component(node) {
		const { tree } = this;
		if (tree.type(node) === NodeType.JSXMemberExpression) {
			const object = tree.field(0, Field.object, node);
			let read;
			if (tree.type(object) === NodeType.JSXIdentifier) {
				const root = tree.name(object);
				if (
					root !== "this" &&
					(!isIdentifierName(root) || this.isReserved(root, object))
				) {
					this.raise(object, `\`${root}\` is no name of a variable`);
				}
				read = this.path(root, object);
			} else {
				read = this.component(object);
			}
			return this.member(
				read,
				this.nameNode(tree.field(0, Field.property, node)),
				node
			);
		}
		const name = this.nameText(node);
		if (name === "this") return this.path(name, node);
		return /^[a-z]/.test(name) ? this.string(name, node) : this.nameNode(node);
	}

	/**
	 * @param {number} node an element or a fragment
	 * @returns {number[]} its children, less what shows nothing
	 */
	children(node) {
		const { tree } = this;
		/** @type {number[]} */
		const children = [];
		const count = tree.fieldCount(Field.children, node);
		for (let i = 0; i < count; i++) {
			const child = tree.field(i, Field.children, node);
			switch (tree.type(child)) {
				case NodeType.JSXText: {
					// Trimmed as written, so a spelled-out space (`&#32;`) stays.
					const text = joinTextLines(
						/** @type {string} */ (tree.textOf(Part.raw, child))
					);
					if (text !== "") {
						children.push(this.string(decodeJsxText(text), child));
					}
					break;
				}
				case NodeType.JSXExpressionContainer: {
					const expression = tree.field(0, Field.expression, child);
					if (tree.type(expression) !== NodeType.JSXEmptyExpression) {
						children.push(expression);
					}
					break;
				}
				case NodeType.JSXSpreadChild:
					return this.raise(child, "React has no spread children");
				default:
					children.push(child);
			}
		}
		return children;
	}

	/**
	 * @param {number} node an attribute
	 * @returns {number} its value
	 */
	attributeValue(node) {
		const { tree } = this;
		const value = tree.field(0, Field.value, node);
		if (value === 0) return this.constant(true, node);
		if (tree.type(value) === NodeType.JSXExpressionContainer) {
			return tree.field(0, Field.expression, value);
		}
		if (tree.type(value) !== NodeType.Literal) return value;
		const raw = /** @type {string} */ (tree.textOf(Part.raw, value));
		return this.string(
			raw.includes("\n")
				? decodeJsxText(raw.slice(1, -1).replace(/\n\s+/g, " "))
				: /** @type {string} */ (tree.value(value)),
			value
		);
	}

	/**
	 * @param {number} node an object
	 * @returns {boolean} whether it sets its prototype, which its properties alone would do to another
	 */
	setsPrototype(node) {
		const { tree } = this;
		const count = tree.fieldCount(Field.properties, node);
		for (let i = 0; i < count; i++) {
			const property = tree.field(i, Field.properties, node);
			if (
				tree.type(property) !== NodeType.Property ||
				tree.flag(Flag.computed | Flag.shorthand | Flag.method, property)
			) {
				continue;
			}
			const key = tree.field(0, Field.key, property);
			if (
				(tree.type(key) === NodeType.Identifier
					? tree.name(key)
					: tree.value(key)) === "__proto__"
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Adds what an attribute sets to the properties before it.
	 * @param {number} node an attribute
	 * @param {number[]} properties the properties, added to
	 * @returns {void}
	 */
	addAttribute(node, properties) {
		const { tree } = this;
		if (tree.type(node) !== NodeType.JSXSpreadAttribute) {
			properties.push(
				this.property(
					this.nameNode(tree.field(0, Field.name, node)),
					this.attributeValue(node),
					node
				)
			);
			return;
		}
		const argument = tree.field(0, Field.argument, node);
		if (
			tree.type(argument) === NodeType.ObjectExpression &&
			!this.setsPrototype(argument)
		) {
			const count = tree.fieldCount(Field.properties, argument);
			for (let i = 0; i < count; i++) {
				properties.push(tree.field(i, Field.properties, argument));
			}
			return;
		}
		properties.push(
			tree.addNode(
				NodeType.SpreadElement,
				tree.start(node),
				tree.end(node),
				0,
				argument
			)
		);
	}

	/**
	 * @param {number} node an attribute
	 * @returns {string} its name, empty for a spread or a namespaced one
	 */
	attributeName(node) {
		const { tree } = this;
		if (tree.type(node) === NodeType.JSXSpreadAttribute) return "";
		const name = tree.field(0, Field.name, node);
		return tree.type(name) === NodeType.JSXIdentifier ? tree.name(name) : "";
	}

	/**
	 * @param {number[]} children an element's children
	 * @param {number[]} properties the properties, added to
	 * @returns {void}
	 */
	addChildren(children, properties) {
		if (children.length === 0) return;
		const { tree } = this;
		const [first] = children;
		const value =
			children.length === 1
				? first
				: tree.addNode(
						NodeType.ArrayExpression,
						tree.start(first),
						tree.end(children[children.length - 1]),
						0,
						tree.addList(children, children.length)
					);
		properties.push(
			this.property(this.identifier("children", value), value, value)
		);
	}

	/**
	 * @param {number} node an element or a fragment
	 * @param {number} type what it is of
	 * @param {number[]} children its children
	 * @param {number[]} properties its properties, less `children`
	 * @param {number} key its key, 0 without one
	 * @returns {number} the automatic runtime's call
	 */
	runtimeCall(node, type, children, properties, key) {
		const { tree } = this;
		this.addChildren(children, properties);
		const args = [type, this.object(properties, node)];
		const isStatic = children.length > 1;
		if (this.development) {
			args.push(
				key ||
					tree.addNode(
						NodeType.UnaryExpression,
						tree.start(node),
						tree.end(node),
						Flag.prefix,
						tree.addValue("void"),
						tree.addLiteralNode(tree.start(node), tree.end(node), 0, "0")
					),
				this.constant(isStatic, node)
			);
		} else if (key !== 0) {
			args.push(key);
		}
		return this.call(
			node,
			this.development ? "jsxDEV" : isStatic ? "jsxs" : "jsx",
			args
		);
	}

	/**
	 * @param {number} node a fragment
	 * @returns {number} the call creating it
	 */
	fragment(node) {
		const children = this.children(node);
		const type = this.runtimeName("Fragment", node);
		return this.isClassic
			? this.call(node, "createElement", [
					type,
					this.constant(null, node),
					...children
				])
			: this.runtimeCall(node, type, children, [], 0);
	}

	/**
	 * @param {number} node an element
	 * @returns {number} the call creating it
	 */
	element(node) {
		const { tree } = this;
		const opening = tree.field(0, Field.openingElement, node);
		const count = tree.fieldCount(Field.attributes, opening);
		/** @type {number[]} */
		const properties = [];
		/** @type {Set<string>} */
		const seen = new Set();
		let key = 0;
		let spreads = false;
		let keyAfterSpread = false;
		const type = this.component(tree.field(0, Field.name, opening));
		for (let i = 0; i < count; i++) {
			const attribute = tree.field(i, Field.attributes, opening);
			const name = this.attributeName(attribute);
			if (name === "key") {
				if (tree.field(0, Field.value, attribute) === 0) {
					this.raise(attribute, 'A "key" attribute takes a value');
				}
				if (spreads) keyAfterSpread = true;
			} else if (
				!this.isClassic &&
				(name === "__self" || name === "__source")
			) {
				if (seen.has(name)) {
					this.raise(attribute, `An element takes one ${name} attribute`);
				}
				seen.add(name);
			} else if (tree.type(attribute) === NodeType.JSXSpreadAttribute) {
				spreads = true;
			}
		}
		// A key a spread may set before it is one of the props, which only
		// `createElement` reads a key from.
		const createsElement = this.isClassic || keyAfterSpread;
		for (let i = 0; i < count; i++) {
			const attribute = tree.field(i, Field.attributes, opening);
			const name = this.attributeName(attribute);
			if (!createsElement && name === "key") {
				key = this.attributeValue(attribute);
			} else if (createsElement || !seen.has(name)) {
				this.addAttribute(attribute, properties);
			}
		}
		const children = this.children(node);
		if (!createsElement) {
			return this.runtimeCall(node, type, children, properties, key);
		}
		const [only] = properties;
		const props =
			properties.length === 0
				? this.constant(null, opening)
				: properties.length === 1 &&
					  tree.type(only) === NodeType.SpreadElement &&
					  tree.type(tree.field(0, Field.argument, only)) !==
							NodeType.ObjectExpression
					? tree.field(0, Field.argument, only)
					: this.object(properties, node);
		return this.call(node, "createElement", [type, props, ...children]);
	}

	/**
	 * Adds the statements bringing in what the calls read: imports after the
	 * module's own, or a script's `require` calls after its directives.
	 * @returns {void}
	 */
	addImports() {
		const { imports, program, requires, tree } = this;
		if (imports.size === 0 && requires.size === 0) return;
		let index = 0;
		let inDirectives = true;
		const count = tree.fieldCount(Field.body, program);
		for (let i = 0; i < count; i++) {
			inDirectives = inDirectives && this.directive(i, program) !== null;
			if (
				inDirectives ||
				(imports.size !== 0 &&
					tree.type(tree.field(i, Field.body, program)) ===
						NodeType.ImportDeclaration)
			) {
				index = i + 1;
			}
		}
		const offset =
			index === 0
				? tree.start(program)
				: tree.end(tree.field(index - 1, Field.body, program));
		const first = tree.size + 1;
		/** @type {number[]} */
		const statements = [];
		for (const [module, names] of imports) {
			/** @type {number[]} */
			const specifiers = [];
			for (const [name, local] of names) {
				specifiers.push(
					tree.addNode(
						NodeType.ImportSpecifier,
						offset,
						offset,
						0,
						this.identifier(name, program),
						this.identifier(local, program)
					)
				);
			}
			statements.push(
				tree.addNode(
					NodeType.ImportDeclaration,
					offset,
					offset,
					0,
					tree.addList(specifiers, specifiers.length),
					this.string(module, program),
					tree.addList([], 0)
				)
			);
		}
		for (const [module, local] of requires) {
			const argument = this.string(module, program);
			const declarator = tree.addNode(
				NodeType.VariableDeclarator,
				offset,
				offset,
				0,
				this.identifier(local, program),
				tree.addNode(
					NodeType.CallExpression,
					offset,
					offset,
					0,
					this.identifier("require", program),
					tree.addList([argument], 1)
				)
			);
			statements.push(
				tree.addNode(
					NodeType.VariableDeclaration,
					offset,
					offset,
					0,
					tree.addList([declarator], 1),
					tree.addValue("var")
				)
			);
		}
		tree.place(first, tree.size, offset);
		tree.spliceList(program, Field.body, index, 0, statements);
	}
}

/**
 * Turns JSX elements into the calls creating them, changing only the tree.
 * @implements {JsxPlugin}
 */
class SyntaxJsxPlugin {
	/**
	 * @param {JsxPluginOptions=} options what an element turns into
	 */
	constructor(options = {}) {
		const { runtime } = options;
		if (
			runtime !== undefined &&
			runtime !== "automatic" &&
			runtime !== "classic"
		) {
			throw new TypeError(
				`jsxPlugin: "runtime" is either "automatic" or "classic", not ${JSON.stringify(runtime)}`
			);
		}
		this.options = options;
		// Before what reads or renames the names it adds.
		this.stage = -1;
	}

	/**
	 * @param {ReadSource} read the source, parsed
	 * @returns {void}
	 */
	apply(read) {
		new JsxTransform(read, this.options).run();
	}
}

module.exports = SyntaxJsxPlugin;
