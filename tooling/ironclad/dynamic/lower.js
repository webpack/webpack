/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Turns a file of plain JavaScript into the few operations `emit.js` writes as
 * WebAssembly: every name bound, every pattern, class, `finally` and iteration
 * spelled out.
 */

const syntax = require("../../../lib/javascript/syntax");
const { CalleePrinter } = require("./callees");
const { describeModule, linkModules, phaseOf } = require("./modules");
const { parseSource } = require("./parse");
const {
	DEFAULT_NAME,
	EVAL_VARIABLES,
	analyze,
	fieldOf,
	isCopied,
	isNameless,
	listOf,
	readScopes,
	writeScopes
} = require("./scopes");
const scopes = require("./scopes");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { LinkedModules, ModuleShape } from "./modules.js" */
/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { FileTypes, GivenKind, ProgramTypes } from "./declared.js" */
/** @import { Analysis, FunctionInfo, FunctionKind, EvalSite, Goal, OuterScopes, Reference, Scope, Variable } from "./scopes.js" */

/**
 * An operation, one of those the functions below make. Those without `op`s of
 * their own to run are leaves.
 * @typedef {object} Code
 * @property {string} op which one
 * @property {Code[]=} items what it runs, in order
 * @property {string=} name a runtime function, an operator, a label or a word
 * @property {number=} index a local, an argument, a cache or a number
 * @property {number=} from the local holding a scope, `-1` for the function's own
 * @property {number=} hops how many scopes above that one
 * @property {number=} slot the variable's place there
 * @property {LoweredFunction=} target the function made, or for a call the one known to be called
 * @property {boolean=} isValue whether the last item is what it gives
 * @property {string=} type what the object a property is read, written or called of is said to be: see `declared.js`
 * @property {{ place: number, node: number }=} said for a call, the function it is said to be of
 * @property {LoweredFunction=} likely that function, once all are lowered
 * @property {boolean=} isObject for a variable read, whether it is one that always has an object once it is initialized
 * @property {boolean=} mayLack for a property, whether its type says that an object may be without it
 * @property {boolean=} isRare for a call, whether it is likely never run
 * @property {number=} of for a scope that is another function's own, the local holding that: see `inline.js`
 * @property {boolean=} isMethod for a property read, whether it is called at once
 * @property {boolean=} isAdding for a property write, whether it likely adds the property
 * @property {unknown=} value the value itself, in evaluated code
 * @property {number=} at where in the file what it is of stands, for `stacks.js`; `-1` for nowhere
 * @property {PutIn=} by for code put in place of a call, that call
 * @property {string=} on for a call of a method, the class of what it is called on, as far as the source tells
 * @property {string=} method for a call of a method, its name
 */

/**
 * Where code of another function was put: see `inline.js`.
 * @typedef {object} PutIn
 * @property {LoweredFunction} target the function it is of
 * @property {Code} call the call it stands for
 */

/**
 * A function ready to be written.
 * @typedef {object} LoweredFunction
 * @property {string} name its name in the source, for reports
 * @property {number} index its place in the program's functions
 * @property {number} length how many parameters it counts
 * @property {number} flags what it may do, as the runtime's flags
 * @property {boolean} isResumable whether it stops and goes on: a generator or an async function
 * @property {string | null} starter the library function a call of a resumable one goes to
 * @property {number} locals how many locals it has
 * @property {boolean} isEscaping whether something but a call that knows it may call it
 * @property {Code} code what it does
 * @property {boolean=} isTyped whether its file says what its values are
 * @property {(GivenKind | undefined)[]=} given what its file says each parameter is
 * @property {Scope | null=} around the nearest scope with a cell around it
 * @property {[number, number]} source where its source starts and ends in its file
 * @property {string=} shown its name as `error.stack` has it, when that is another one
 * @property {string=} home the class it is a method of, or `Object`
 * @property {number=} place its file's place among the program's
 * @property {boolean=} isStrict whether it is in strict mode
 */

/**
 * A program ready to be written.
 * @typedef {object} LoweredProgram
 * @property {LoweredFunction[]} functions its functions
 * @property {number[]} entries each file's own function
 * @property {string[]} strings its string literals
 * @property {string[]} keys the names of its object literals, those of one side by side
 * @property {number} statics how many values are kept once made, a template's objects
 * @property {number} linker the function that names the modules to the library, `-1` without any
 * @property {number} sources the function that tells it each function's source, `-1` unless they are kept
 * @property {boolean=} recordsCalls whether each call leaves a record for `findCall`
 */

/**
 * What a file was before it became what is compiled, as one of TypeScript.
 * @typedef {object} SourceOrigin
 * @property {(offset: number) => string} locate gives the line and column there of a place in it, `1:1` for the first
 * @property {() => { text: string, placeOf: (start: number, end: number) => [number, number] } | null} readable gives what `toString` shows its functions from, and where one is in that, `null` for what is compiled
 */

/**
 * A file of a program.
 * @typedef {object} Unit
 * @property {string} code its source
 * @property {string} file its name
 * @property {Goal} goal how its own names are bound
 * @property {SourceOrigin=} origin what it was, when it is not compiled as it is written
 * @property {boolean=} isLibrary whether it may call the runtime
 * @property {boolean=} runsOnce whether nothing can have it run again, so there is one of each of its variables
 * @property {Map<string, number>=} requires the place of each file it requires, by what it writes
 * @property {Map<string, string>=} resolves the path of each file it only asks the path of, by what it writes
 * @property {Map<string, number>=} imports the place of each module it may import, by what it writes
 * @property {Record<string, string>=} meta what its `import.meta` has
 * @property {boolean=} isEager whether it runs before the program's first file, as what makes a global does
 * @property {boolean=} isConverted whether it is a CommonJS file made of an ES module, which may still have what only one has
 * @property {boolean=} keepsRequire whether it is a module with a `require` of its own, for the parts it is made of
 * @property {boolean=} isBridge whether it is a module that requires a CommonJS file for others to import
 * @property {boolean=} isStrict whether it is in ironclad's typed subset, compiled by the strict compiler
 * @property {number=} owned the place of the strict part of a file with both, which its own path is the path of too
 * @property {boolean=} isRewritten whether a strict file is not compiled as its path has it, but as its `code`
 * @property {boolean=} isImported whether it is a module that runs only once another file imports it
 * @property {boolean=} isAutomatic whether each of its functions is compiled strict where that changes nothing: see `automatic.js`
 * @property {CarefulFunction[]=} functions of the strict part of such a file, those the file starts with a call of
 * @property {Map<number, number>=} guards of such a file, by where a function starts, the number of the strict one it calls first
 */

/**
 * A function compiled strict beside its dynamic self.
 * @typedef {object} CarefulFunction
 * @property {string} name its name
 * @property {number} of its file's place
 * @property {number} start where it starts there
 * @property {string[]} builtins what of the language it calls, `owner name` each: once a program has replaced one, it is not entered
 */

/**
 * Evaluated code: what is around it, and whether it gives its completion value.
 * @typedef {object} Evaluation
 * @property {OuterScopes | null} outer the scopes around a direct `eval`
 */

/**
 * Where a `break`, a `continue` or a `return` may go, or what it crosses.
 * @typedef {object} Target
 * @property {"loop" | "continue" | "block" | "finally" | "function"} kind what it is
 * @property {string} label the label its end or start has
 * @property {Set<string>} names the names the source gives it
 * @property {number=} mode for a `finally`, the local saying how it was entered
 * @property {number=} held for a `finally`, the local with the value thrown or returned
 * @property {{ to: Target, isReturn: boolean }[]=} exits for a `finally`, the jumps that cross it
 */

/**
 * What an assignment writes to, its object and name evaluated once.
 * @typedef {object} Place
 * @property {Code[]} before what is run first
 * @property {() => Code} read its value
 * @property {(value: Code) => Code} write sets it, giving nothing
 */

// How many links of a chain are lowered into one another.
const LONGEST_CHAIN = 64;
// The runtime's flags for a function: see `objects.js`.
const IS_CONSTRUCTOR = 4;
// Of an array this is `LENGTH_READONLY`: strict code keeps no function that has it.
const READS_THIS = 64;
const IS_CLASS = 128;
// The expressions that always give an object.
/** @type {Set<number>} */
const MAKES_OBJECT = new Set([
	NodeType.ArrayExpression,
	NodeType.ArrowFunctionExpression,
	NodeType.ClassExpression,
	NodeType.FunctionExpression,
	NodeType.NewExpression,
	NodeType.ObjectExpression
]);
const MAKES_THIS = 256;
const IS_SLOPPY = 1024;
const IS_GENERATOR = 4096;
const IS_ASYNC = 8192;
// A property's attributes, and a descriptor's fields.
const METHOD = 5;
const PLAIN = 7;
const HAS_ALL = 0xf0;
const HAS_GETTER = 0x160;
const HAS_SETTER = 0x260;
const ENUMERABLE = 2;
const CONFIGURABLE = 4;
const ACCESSOR = 8;

// What the runtime is told went wrong: see `library/errors.js`.
const FAIL_READ = 2;
const FAIL_UNINITIALIZED = 8;
const FAIL_NOT_DEFINED = 9;
const FAIL_CONSTANT = 10;
const FAIL_CLASS_CALL = 17;
const FAIL_NOT_AN_OBJECT = 27;
const FAIL_SUPER_TWICE = 35;
const FAIL_NO_SUPER = 36;
const FAIL_DERIVED_RETURN = 37;
const FAIL_DESTRUCTURE = 38;
const FAIL_BAD_TARGET = 39;

// The class of the object that keeps the `var`s a direct `eval` added.
const CLASS_VARIABLES = 113;
// Added to what `DECLARE_GLOBAL` takes for a name evaluated code declares, which `delete` removes.
const IS_DELETABLE = 8;

// What code reads of a function to ask what its call was given, or what called it.
const ASKS_OF_FUNCTION = /\.\s*(?:arguments|caller)\b/;
// Code that runs nothing of the program, so that it makes no global.
const MAKES_NOTHING = new Set([
	"boolean",
	"constant",
	"function",
	"int",
	"local",
	"null",
	"number",
	"scoped",
	"shared",
	"string",
	"undefined"
]);

// Why a coroutine stops.
const STOP_INITIAL = 1;
const STOP_YIELD = 2;
const STOP_AWAIT = 3;
const STOP_DELEGATE = 4;

// What goes between a name of the library and its file's, where all its files
// are one: a function declared so is still called by the first.
const OWNER_MARK = "$of$";
// What a call site only tells where each call leaves a record.
const ASKS_OF_CALLS = new Set(["getFunction", "getThis", "getTypeName"]);

// A file that asks where it is: any other's name is left out of the program.
const NAMES_FILE = /\b__(?:file|dir)name\b|\bmodule\.(?:filename|id|path)\b/;

const EMPTY = Object.freeze({ op: "seq", items: [], isValue: false });

// Where in its file what is being lowered stands, which each operation made
// then keeps for `error.stack`.
let position = -1;
// Whether they do: evaluated code has no need to while nothing asks for it.
let isPlaced = true;

/**
 * @param {string} op an operation
 * @param {Partial<Code>=} rest its other parts
 * @returns {Code} it
 */
const code = (op, rest) =>
	isPlaced ? { op, at: position, ...rest } : { op, ...rest };

/**
 * @template T
 * @param {number} place where in its file something stands
 * @param {() => T} make lowers it
 * @returns {T} what that gives
 */
const standing = (place, make) => {
	const before = position;
	position = place;
	const made = make();
	position = before;
	return made;
};

const undefinedCode = () => code("undefined");
const holeCode = () => code("hole");
const nullCode = () => code("null");
const int = (/** @type {number} */ index) => code("int", { index });
const number = (/** @type {number} */ index) => code("number", { index });
const boolean = (/** @type {boolean} */ value) =>
	code("boolean", { index: value ? 1 : 0 });
const local = (/** @type {number} */ index) => code("local", { index });
const setLocal = (/** @type {number} */ index, /** @type {Code} */ value) =>
	code("setLocal", { index, items: [value] });
// A runtime function's call, and a library function's.
const run = (/** @type {string} */ name, /** @type {Code[]} */ ...items) =>
	code("run", { name, items });
const library = (/** @type {string} */ name, /** @type {Code[]} */ ...items) =>
	code("library", { name, items });
const seq = (/** @type {Code[]} */ items) =>
	items.length === 1 && items[0].op === "seq" && !items[0].isValue
		? items[0]
		: code("seq", { items, isValue: false });
const valueOf = (/** @type {Code[]} */ ...items) =>
	items.length === 1 ? items[0] : code("seq", { items, isValue: true });
const drop = (/** @type {Code} */ value) => code("drop", { items: [value] });
// Has a local's value be made there: Binaryen would put it back where it is read.
const hold = (/** @type {number} */ index) =>
	code("hold", { items: [local(index)] });
const truth = (/** @type {Code} */ value) => code("truth", { items: [value] });
const not = (/** @type {Code} */ value) => code("not", { items: [value] });
const same = (/** @type {Code} */ left, /** @type {Code} */ right) =>
	code("same", { items: [left, right] });
/**
 * @param {Code} test a condition
 * @param {Code} then what runs when it holds
 * @param {Code=} otherwise what runs when it does not
 * @returns {Code} an `if` statement
 */
const when = (test, then, otherwise) =>
	code("if", {
		items: otherwise === undefined ? [test, then] : [test, then, otherwise],
		isValue: false
	});
const choose = (
	/** @type {Code} */ test,
	/** @type {Code} */ then,
	/** @type {Code} */ otherwise
) => code("if", { items: [test, then, otherwise], isValue: true });
const block = (/** @type {string} */ name, /** @type {Code} */ body) =>
	code("block", { name, items: [body] });
const loop = (/** @type {string} */ name, /** @type {Code} */ body) =>
	code("loop", { name, items: [body] });
const jump = (/** @type {string} */ name) => code("break", { name });

/**
 * @param {SyntaxTree} site a tree
 * @param {number} node a node
 * @returns {boolean} whether it is a function, no class
 */
const isFunction = (site, node) => {
	const type = site.type(node);
	return (
		type === NodeType.FunctionDeclaration ||
		type === NodeType.FunctionExpression ||
		type === NodeType.ArrowFunctionExpression
	);
};

/**
 * What the files of one program share: its functions, literals and statics.
 */
class ProgramLowering {
	/**
	 * @param {string[]} strings the literals that come first
	 */
	constructor(strings) {
		/** @type {LoweredFunction[]} */
		this.functions = [];
		/** @type {Map<string, number>} */
		this.strings = new Map(strings.map((text, i) => [text, i]));
		// The names of object literals, and where those of each one start.
		/** @type {string[]} */
		this.keys = [];
		/** @type {Map<string, number>} */
		this.keyLists = new Map();
		/** @type {number} */
		this.statics = 0;
		/** @type {number} */
		this.labels = 0;
		// The static that keeps each module's namespace, by the module's place.
		/** @type {Map<number, number>} */
		this.namespaces = new Map();
		// Whether it is code evaluated at run time.
		/** @type {boolean} */
		this.isEvaluated = false;
		// Whether its source asks what a running function was called with.
		/** @type {boolean} */
		this.recordsCalls = false;
		// The calls whose function a type names.
		/** @type {Code[]} */
		this.said = [];
	}

	/**
	 * @param {number} target a module's place, or below `-1` that of a deferred one
	 * @returns {Code} its namespace object
	 */
	namespace(target) {
		let index = this.namespaces.get(target);
		if (index === undefined) {
			index = this.statics++;
			this.namespaces.set(target, index);
		}
		return code("static", {
			index,
			items: [
				library(
					"NEW_NAMESPACE",
					number(target < 0 ? -2 - target : target),
					boolean(target < 0)
				)
			]
		});
	}

	/**
	 * @param {string} text a string
	 * @returns {Code} it as a literal
	 */
	string(text) {
		let index = this.strings.get(text);
		if (index === undefined) {
			index = this.strings.size;
			this.strings.set(text, index);
		}
		return code("string", { index, name: text });
	}

	/**
	 * @param {string[]} names the names of an object literal
	 * @returns {number} where they are among those of all
	 */
	keyList(names) {
		const text = names.map((name) => `${name.length}:${name}`).join("");
		let from = this.keyLists.get(text);
		if (from === undefined) {
			from = this.keys.length;
			this.keyLists.set(text, from);
			this.keys.push(...names);
		}
		return from;
	}

	/**
	 * @param {string} name what the label is for
	 * @returns {string} a label nothing else has
	 */
	label(name) {
		return `${name}${this.labels++}`;
	}
}

/**
 * Lowers one file.
 */
class FileLowering {
	/**
	 * @param {ProgramLowering} program the program it is part of
	 * @param {SyntaxTree} site its tree
	 * @param {Analysis} analysis its scopes
	 * @param {Unit} unit the file
	 * @param {number} place its place among the program's files
	 * @param {Evaluation | null=} evaluation how it is evaluated, `null` for a file compiled ahead
	 * @param {FileTypes | null=} types what its JSDoc says, `null` for none
	 */
	constructor(
		program,
		site,
		analysis,
		unit,
		place,
		evaluation = null,
		types = null
	) {
		/** @type {ProgramLowering} */
		this.program = program;
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {Analysis} */
		this.analysis = analysis;
		/** @type {Unit} */
		this.unit = unit;
		/** @type {number} */
		this.place = place;
		// Whether it has an `import()`, so that the library must know what it may import.
		/** @type {boolean} */
		this.isImporting = false;
		// Each function named by a call, by its node, filled in once it is lowered.
		/** @type {Map<number, LoweredFunction>} */
		this.known = new Map();
		// Whether its own statements await.
		/** @type {boolean} */
		this.hasAwait = false;
		// The static that keeps its `import.meta`.
		/** @type {number} */
		this.metaSlot = -1;
		/** @type {Evaluation | null} */
		this.evaluation = evaluation;
		/** @type {FileTypes | null} */
		this.types = types;
	}

	/**
	 * @param {number} node an expression
	 * @returns {string | undefined} what kind of value it is said to give
	 */
	typeOf(node) {
		const type = this.types === null ? null : this.types.typeOf(node);
		return type === null ? undefined : type.kind;
	}

	/**
	 * @returns {number} the static that keeps its `import.meta`
	 */
	meta() {
		if (this.metaSlot === -1) this.metaSlot = this.program.statics++;
		return this.metaSlot;
	}

	/**
	 * @param {number} node a member expression
	 * @returns {boolean} whether the object is said to be one that may be without that property
	 */
	mayLack(node) {
		const { site, types } = this;
		if (types === null || site.flag(Flag.computed, node)) return false;
		const type = types.typeOf(fieldOf(site, Field.object, node));
		return (
			type !== null &&
			type.optional !== undefined &&
			type.optional.has(site.name(fieldOf(site, Field.property, node)))
		);
	}

	/**
	 * @param {number} node a member expression
	 * @returns {{ place: number, node: number } | null} the getter that reading it is said to call
	 */
	getterOf(node) {
		const { site, types } = this;
		if (types === null || site.flag(Flag.computed, node)) return null;
		const type = types.typeOf(fieldOf(site, Field.object, node));
		return type === null || type.getter === undefined
			? null
			: type.getter(site.name(fieldOf(site, Field.property, node)));
	}

	/**
	 * @param {number} root the program's node
	 * @param {string[]} parameters the names its function takes
	 * @returns {LoweredFunction} its function
	 */
	lowerProgram(root, parameters) {
		const { program } = this.analysis;
		const lowering = new FunctionLowering(this, program, null);
		const statements = listOf(this.site, Field.body, root);
		position = this.site.start(root);
		const { goal, isBridge } = this.unit;
		lowering.shown = this.evaluation !== null ? "eval" : "";
		// What `require` runs is called on the module's `exports`.
		if (goal === "commonjs" && !isBridge) lowering.home = "Object";
		const body = lowering.lowerFile(statements, parameters);
		({ hasAwait: this.hasAwait } = lowering);
		return lowering.finish(this.unit.file, parameters.length, 0, body);
	}

	/**
	 * @param {number} node a function's node
	 * @returns {LoweredFunction} the function, lowered already or later
	 */
	knownFunction(node) {
		let target = this.known.get(node);
		if (target === undefined) {
			target = {
				name: "",
				index: -1,
				length: 0,
				flags: 0,
				isResumable: false,
				starter: null,
				locals: 0,
				code: EMPTY,
				source: [0, 0],
				isEscaping: !this.analysis.bound.has(node)
			};
			this.known.set(node, target);
		}
		return target;
	}

	/**
	 * @param {string} message what is not supported
	 * @param {number} node where
	 * @returns {Error} an error saying so
	 */
	refusal(message, node) {
		const start = this.site.start(node);
		const { code, file, origin } = this.unit;
		const before = code.slice(0, start).split("\n");
		const place =
			origin === undefined
				? `${before.length}:${before[before.length - 1].length + 1}`
				: origin.locate(start);
		return new Error(
			`${file}:${place}: ${message} is not supported in dynamic mode yet`
		);
	}
}

/**
 * Lowers one function.
 */
class FunctionLowering {
	/**
	 * @param {FileLowering} file the file it is in
	 * @param {FunctionInfo} info the function
	 * @param {FunctionLowering | null} parent the function around it
	 */
	constructor(file, info, parent) {
		/** @type {FileLowering} */
		this.file = file;
		/** @type {ProgramLowering} */
		this.program = file.program;
		/** @type {SyntaxTree} */
		this.site = file.site;
		/** @type {FunctionInfo} */
		this.info = info;
		/** @type {FunctionLowering | null} */
		this.parent = parent;
		/** @type {number} */
		this.locals = 0;
		// The scope the code being lowered is in.
		/** @type {Scope} */
		this.scope = info.scope;
		/** @type {Target[]} */
		this.targets = [{ kind: "function", label: "", names: new Set() }];
		// The labels right before a statement, for the loop they name.
		/** @type {string[]} */
		this.labels = [];
		// The label and the local of the optional chain being lowered.
		/** @type {{ label: string, result: number } | null} */
		this.chain = null;
		// The calls made ahead of the chain they are in, by node: the local of each result.
		/** @type {Map<number, number>} */
		this.known = new Map();
		/** @type {string} */
		this.name = "";
		// How the source names what the next pattern takes apart, for an error:
		// `""` for a property another pattern reads, `null` when it does not.
		/** @type {string | null} */
		this.patternSource = null;
		// Where a derived class's constructor checks what it returns.
		/** @type {{ label: string, result: number } | null} */
		this.exit = null;
		// The local with what the scope must dispose of.
		/** @type {number} */
		this.resources = -1;
		// Whether it awaits, which decides how a module is evaluated.
		/** @type {boolean} */
		this.hasAwait = false;
		// The local with the completion value of evaluated code, `-1` where nothing takes it.
		/** @type {number} */
		this.completion = -1;
		// Where its source starts and ends.
		/** @type {[number, number]} */
		this.source = [0, 0];
		// The class whose elements are being lowered, or `Object`, and what a
		// function without a name is given to: both for the next function alone.
		/** @type {string} */
		this.owner = "";
		/** @type {string} */
		this.inferred = "";
		// The two of this one: see `LoweredFunction`.
		/** @type {string | undefined} */
		this.shown = undefined;
		/** @type {string} */
		this.home = "";
	}

	/**
	 * @returns {number} a new local
	 */
	local() {
		return this.locals++;
	}

	/**
	 * @param {string} name the function's name
	 * @param {number} length how many parameters it counts
	 * @param {number} flags what it may do
	 * @param {Code} body what it does
	 * @returns {LoweredFunction} it, among the program's
	 */
	finish(name, length, flags, body) {
		const { isGenerator, isAsync } = this.info;
		// A module stops once its functions are made, then wherever it awaits.
		const isModule =
			this.info.kind === "program" && this.file.unit.goal === "module";
		/** @type {LoweredFunction} */
		const lowered = {
			name,
			index: this.program.functions.length,
			length,
			flags,
			isResumable: isGenerator || isAsync || isModule,
			starter: isGenerator
				? isAsync
					? "START_ASYNC_GENERATOR"
					: "START_GENERATOR"
				: isAsync
					? "START_ASYNC"
					: isModule
						? "START_MODULE"
						: null,
			locals: this.locals,
			code: body,
			source: this.source,
			isEscaping: true,
			home: this.home,
			place: this.file.place,
			isStrict: this.info.strict,
			...(this.shown !== undefined && { shown: this.shown })
		};
		if (this.file.types !== null) {
			lowered.isTyped = true;
			if (this.info.node !== 0) {
				lowered.given = this.file.types.givenTo(this.info.node);
			}
			let around = this.parent === null ? null : this.parent.scope;
			while (around !== null && around.captures === 0) around = around.parent;
			lowered.around = around;
		}
		if (this.info.node !== 0) {
			const known = this.file.knownFunction(this.info.node);
			if (known.index === -1) {
				const { isEscaping } = known;
				Object.assign(known, lowered, { isEscaping });
				this.program.functions.push(known);
				return known;
			}
		}
		this.program.functions.push(lowered);
		return lowered;
	}

	// Scopes and names

	/**
	 * @param {Scope} from a scope of this function
	 * @param {Scope} to one around it, or itself, that has a cell
	 * @returns {{ from: number, hops: number }} the local holding a cell, and how many above it is the one
	 */
	pathTo(from, to) {
		/** @type {Scope | null} */
		let at = from;
		while (at !== null && at.owner === this.info) {
			if (at.captures > 0 && at === to) return { from: at.local, hops: 0 };
			at = at.parent;
		}
		let hops = 0;
		while (at !== null && at !== to) {
			if (at.captures > 0) hops++;
			at = at.parent;
		}
		return { from: -1, hops };
	}

	/**
	 * @param {Scope | null} scope a scope
	 * @returns {Code} the nearest cell around it, a closure's or a new scope's parent
	 */
	cellAround(scope) {
		let at = scope;
		while (at !== null && at.captures === 0) at = at.parent;
		if (at === null) return code("noScope");
		const { from, hops } = this.pathTo(/** @type {Scope} */ (scope), at);
		return code("scope", { from, hops });
	}

	/**
	 * Makes a scope's cell and starts its variables.
	 * @param {Scope} scope the scope
	 * @returns {Code[]} what does it
	 */
	enter(scope) {
		/** @type {Code[]} */
		const steps = [];
		if (scope.captures > 0) {
			scope.local = this.local();
			steps.push(
				code("newScope", {
					index: scope.local,
					slot: scope.captures,
					items: [this.cellAround(scope.parent)]
				})
			);
		}
		for (const variable of scope.variables.values()) {
			if (variable.isShared) {
				// It starts as the hole, like every static.
				if (variable.kind === "var") {
					steps.push(this.writeVariable(variable, scope, undefinedCode()));
				}
				continue;
			}
			if (!variable.captured) variable.place = this.local();
			if (variable.kind === "var" && !variable.captured) {
				steps.push(setLocal(variable.place, undefinedCode()));
			}
			if (variable.checked) {
				steps.push(this.writeVariable(variable, scope, holeCode()));
			}
		}
		this.scope = scope;
		return steps;
	}

	/**
	 * @param {Variable} variable a variable
	 * @param {Scope} from the scope it is read in
	 * @returns {Code} its value
	 */
	readVariable(variable, from) {
		if (variable.value !== undefined) {
			return code("constant", { value: variable.value });
		}
		if (variable.namespaceOf !== -1) {
			return this.program.namespace(variable.namespaceOf);
		}
		if (variable.slot !== -1) return code("shared", { index: variable.slot });
		if (!variable.captured) return local(variable.place);
		return code("scoped", {
			...this.pathTo(from, variable.scope),
			slot: variable.place
		});
	}

	/**
	 * @param {Variable} variable a variable
	 * @param {Scope} from the scope it is written in
	 * @param {Code} value its new value
	 * @returns {Code} what sets it, giving nothing
	 */
	writeVariable(variable, from, value) {
		if (variable.slot !== -1) {
			return code("setShared", { index: variable.slot, items: [value] });
		}
		if (!variable.captured) return setLocal(variable.place, value);
		return code("setScoped", {
			...this.pathTo(from, variable.scope),
			slot: variable.place,
			items: [value]
		});
	}

	/**
	 * @param {string} name a binding the language keeps
	 * @returns {Code} its value
	 */
	hidden(name) {
		const { variable } = this.file.analysis.hidden(name, this.scope);
		if (variable === null) return undefinedCode();
		const value = this.readVariable(variable, this.scope);
		if (name !== "this" || this.thisKind() !== "derived") return value;
		return run("checkThis", value);
	}

	/**
	 * @param {string} name a binding the language keeps
	 * @param {Code} value its value
	 * @returns {Code} what sets it
	 */
	setHidden(name, value) {
		const { variable } = this.file.analysis.hidden(name, this.scope);
		return variable === null
			? drop(value)
			: this.writeVariable(variable, this.scope, value);
	}

	/**
	 * @returns {FunctionKind} what the function whose `this` this one sees is
	 */
	thisKind() {
		return this.info.receiver.kind;
	}

	/**
	 * @param {Reference} reference a name in the source
	 * @returns {Code} its value
	 */
	readReference(reference) {
		if (reference.objects.length === 0) return this.readBound(reference);
		const { before, target } = this.resolveWith(reference);
		return valueOf(before, this.readResolved(reference, target));
	}

	/**
	 * Finds which object of a `with` has a name, asking the nearest first.
	 * @param {Reference} reference a name with a `with` around it
	 * @returns {{ before: Code, target: number }} what finds it, and the local with the object, `undefined` for none
	 */
	resolveWith({ name, objects }) {
		const target = this.local();
		/** @type {Code} */
		let find = setLocal(target, undefinedCode());
		for (let i = objects.length - 1; i >= 0; i--) {
			const object = this.readVariable(objects[i], this.scope);
			find = when(
				truth(library("HAS_IN_WITH", object, this.program.string(name))),
				setLocal(target, object),
				find
			);
		}
		return { before: find, target };
	}

	/**
	 * @param {Reference} reference a name with a `with` around it
	 * @param {number} target the local with the object that has it
	 * @param {Code=} otherwise its value when none has it
	 * @returns {Code} its value
	 */
	readResolved(reference, target, otherwise = this.readBound(reference)) {
		return choose(
			same(local(target), undefinedCode()),
			otherwise,
			library(
				"GET_IN_WITH",
				local(target),
				this.program.string(reference.name),
				boolean(this.info.strict)
			)
		);
	}

	/**
	 * @param {Reference} reference a name with a `with` around it
	 * @param {number} target the local with the object that has it
	 * @param {number} held the local with its new value
	 * @param {boolean} isInitial whether this initializes it
	 * @returns {Code} what sets it, giving nothing
	 */
	writeResolved(reference, target, held, isInitial) {
		return when(
			same(local(target), undefinedCode()),
			this.writeReference(
				{ ...reference, objects: [] },
				local(held),
				isInitial
			),
			drop(
				library(
					"SET_IN_WITH",
					local(target),
					this.program.string(reference.name),
					local(held),
					boolean(this.info.strict)
				)
			)
		);
	}

	/**
	 * @param {Reference} reference a name in the source
	 * @returns {Code} its value, whatever `with` is around it
	 */
	readBound(reference) {
		const { variable, name } = reference;
		if (variable === null) {
			if (name === "undefined") return undefinedCode();
			return code("global", {
				items: [this.program.string(name)],
				isValue: true
			});
		}
		this.escape(variable);
		if (!reference.checked && !variable.isAssigned && variable.init !== 0) {
			const constant = this.constant(variable.init);
			if (constant !== null) return constant;
		}
		const value = this.readVariable(variable, this.scope);
		if (this.isObject(variable)) value.isObject = true;
		// The library's files run in an order that initializes each name first.
		return reference.checked &&
			!this.file.unit.isLibrary &&
			(variable.kind !== "import" || variable.isLate)
			? run("checkReady", value, this.program.string(name))
			: value;
	}

	/**
	 * @param {Variable} variable a variable
	 * @returns {boolean} whether it is an object from when it is initialized on
	 */
	isObject({ kind, isAssigned, init }) {
		if (kind !== "const" || isAssigned || init === 0) return false;
		const { site } = this;
		let node = init;
		while (site.type(node) === NodeType.ParenthesizedExpression) {
			node = fieldOf(site, Field.expression, node);
		}
		return MAKES_OBJECT.has(site.type(node));
	}

	/**
	 * @param {Variable} variable a variable whose value goes somewhere
	 * @returns {void}
	 */
	escape(variable) {
		if (variable.init !== 0 && isFunction(this.site, variable.init)) {
			this.file.knownFunction(variable.init).isEscaping = true;
		}
	}

	/**
	 * @param {number} callee what is called
	 * @returns {{ value: Code, target: LoweredFunction } | null} its value and the function it is known to be, `null` for any other
	 */
	knownCallee(callee) {
		const { site } = this;
		if (site.type(callee) !== NodeType.Identifier) return null;
		const { variable, checked, objects } = this.referenceOf(callee);
		if (
			variable === null ||
			checked ||
			objects.length > 0 ||
			variable.isAssigned ||
			variable.init === 0 ||
			!isFunction(site, variable.init)
		) {
			return null;
		}
		return {
			value: this.readVariable(variable, this.scope),
			target: this.file.knownFunction(variable.init)
		};
	}

	/**
	 * @param {number} node an expression
	 * @returns {Code | null} its value when it is a number, a string or the like as written
	 */
	constant(node) {
		const { site } = this;
		if (site.type(node) === NodeType.UnaryExpression) {
			const operand = fieldOf(site, Field.argument, node);
			return site.textOf(Part.operator, node) === "-" &&
				site.type(operand) === NodeType.Literal &&
				typeof site.value(operand) === "number"
				? number(-(/** @type {number} */ (site.value(operand))))
				: null;
		}
		return site.type(node) === NodeType.Literal &&
			(site.textOf(Part.raw, node) === "null" ||
				["boolean", "number", "string"].includes(typeof site.value(node)))
			? this.lowerLiteral(node)
			: null;
	}

	/**
	 * @param {Reference} reference a name in the source
	 * @param {Code} value its new value
	 * @param {boolean=} isInitial whether this initializes it
	 * @param {Code=} wasThere for a name nothing declares, whether the global object had it
	 * @returns {Code} what sets it, giving nothing
	 */
	writeReference(
		reference,
		value,
		isInitial = false,
		wasThere = boolean(true)
	) {
		const { variable, name, objects } = reference;
		if (objects.length > 0) {
			// Which object has the name is settled before the value is computed.
			const { before, target } = this.resolveWith(reference);
			const held = this.local();
			return seq([
				before,
				setLocal(held, value),
				this.writeResolved(reference, target, held, isInitial)
			]);
		}
		if (variable === null) {
			return drop(
				library(
					"SET_GLOBAL",
					this.program.string(name),
					value,
					boolean(this.info.strict),
					boolean(isInitial),
					wasThere
				)
			);
		}
		if (isInitial) return this.writeVariable(variable, this.scope, value);
		if (variable.isConstant) {
			if (variable.kind === "self" && !this.info.strict) return drop(value);
			return seq([
				drop(value),
				...(reference.checked ? [drop(this.readBound(reference))] : []),
				this.fail(FAIL_CONSTANT, this.program.string(name))
			]);
		}
		if (!reference.checked) {
			return this.writeVariable(variable, this.scope, value);
		}
		const held = this.local();
		return seq([
			setLocal(held, value),
			drop(this.readBound(reference)),
			this.writeVariable(variable, this.scope, local(held))
		]);
	}

	/**
	 * @param {number} node an identifier's node
	 * @returns {Reference} what it means
	 */
	referenceOf(node) {
		const reference = this.file.analysis.references.get(node);
		if (reference === undefined) {
			throw this.file.refusal("this name", node);
		}
		return reference;
	}

	/**
	 * @param {number} what what went wrong
	 * @param {Code=} first a value the message names
	 * @param {Code=} second another
	 * @returns {Code} what throws the error
	 */
	fail(what, first = undefinedCode(), second = undefinedCode()) {
		return run("fail", int(what), first, second);
	}

	// Functions

	/**
	 * @param {number[]} statements a file's statements
	 * @param {string[]} parameters the names its function takes
	 * @returns {Code} what the file does
	 */
	lowerFile(statements, parameters) {
		const steps = this.enter(this.info.scope);
		this.bindHidden(steps);
		for (const [index, name] of parameters.entries()) {
			steps.push(
				this.writeVariable(
					/** @type {Variable} */ (this.info.scope.variables.get(name)),
					this.scope,
					code("argument", { index })
				)
			);
		}
		if (this.file.evaluation !== null) {
			this.completion = this.local();
			steps.push(setLocal(this.completion, undefinedCode()));
		}
		if (this.file.unit.goal === "script") {
			this.declareGlobals(steps);
		} else if (this.file.unit.goal === "eval") {
			this.declareAround(steps);
		} else if (this.file.unit.goal === "module") {
			this.hoist(statements, steps);
			steps.push(
				drop(code("yield", { index: STOP_INITIAL, items: [undefinedCode()] }))
			);
			this.lowerDisposing(statements, steps, (inner) => {
				for (const statement of statements) {
					this.lowerStatement(statement, inner);
				}
			});
			return seq(steps);
		}
		this.lowerStatements(statements, steps);
		if (this.completion !== -1) {
			steps.push(code("return", { items: [local(this.completion)] }));
		}
		return seq(steps);
	}

	/**
	 * A script's own names are the global object's, or shared with other scripts.
	 * @param {Code[]} steps where what declares them goes
	 * @returns {void}
	 */
	declareGlobals(steps) {
		/** @type {[string, number][]} */
		const names = [];
		for (const variable of this.info.scope.variables.values()) {
			if (variable.kind === "hidden") continue;
			names.push([
				variable.name,
				variable.isLexical
					? variable.kind === "const"
						? 3
						: 2
					: variable.kind === "function"
						? 1
						: 0
			]);
		}
		this.declareNames(names, steps);
	}

	/**
	 * Declares global names once none of them clashes.
	 * @param {[string, number][]} names each name, and what `DECLARE_GLOBAL` takes for it
	 * @param {Code[]} steps where what declares them goes
	 * @returns {void}
	 */
	declareNames(names, steps) {
		// Alone, the name is checked as it is declared.
		for (const hook of names.length > 1
			? ["CHECK_GLOBAL", "DECLARE_GLOBAL"]
			: ["DECLARE_GLOBAL"]) {
			for (const [name, kind] of names) {
				steps.push(
					drop(library(hook, this.program.string(name), number(kind)))
				);
			}
		}
	}

	/**
	 * Declares what evaluated code outside strict mode does around it.
	 * @param {Code[]} steps where what declares it goes
	 * @returns {void}
	 */
	declareAround(steps) {
		const { outerNames } = this.file.analysis;
		if (outerNames.size === 0) return;
		const names = [...outerNames];
		const varScope = this.varScope();
		if (varScope === null) {
			this.declareNames(
				[
					...names.filter(([, kind]) => kind === "function"),
					...names.filter(([, kind]) => kind === "var")
				].map(([name, kind]) => [
					name,
					(kind === "function" ? 1 : 0) + IS_DELETABLE
				]),
				steps
			);
			return;
		}
		const added = /** @type {Variable} */ (
			varScope.variables.get(EVAL_VARIABLES)
		);
		const object = () => this.readVariable(added, this.scope);
		let isMade = false;
		for (const [name] of names) {
			if (varScope.variables.has(name)) continue;
			if (!isMade) {
				isMade = true;
				steps.push(
					when(
						same(object(), undefinedCode()),
						this.writeVariable(
							added,
							this.scope,
							run("newObject", nullCode(), int(CLASS_VARIABLES))
						)
					)
				);
			}
			steps.push(
				when(
					not(
						truth(library("HAS_IN_WITH", object(), this.program.string(name)))
					),
					this.writeAround(name, undefinedCode())
				)
			);
		}
	}

	/**
	 * @returns {Scope | null} where the `var`s of evaluated code go, `null` for the global object
	 */
	varScope() {
		const { evaluation } = this.file;
		return evaluation === null || evaluation.outer === null
			? null
			: evaluation.outer.varScope;
	}

	/**
	 * @param {string} name a `var` or function that evaluated code declares around it
	 * @param {Code} value its new value
	 * @returns {Code} what sets it, giving nothing
	 */
	writeAround(name, value) {
		const varScope = this.varScope();
		if (varScope === null) {
			return drop(
				library(
					"SET_GLOBAL",
					this.program.string(name),
					value,
					boolean(false),
					boolean(true),
					boolean(true)
				)
			);
		}
		const known = varScope.variables.get(name);
		if (known !== undefined) {
			return this.writeVariable(known, this.scope, value);
		}
		return drop(
			library(
				"SET_IN_WITH",
				this.readVariable(
					/** @type {Variable} */ (varScope.variables.get(EVAL_VARIABLES)),
					this.scope
				),
				this.program.string(name),
				value,
				boolean(false)
			)
		);
	}

	/**
	 * @param {Scope} scope a scope that declares functions
	 * @returns {boolean} whether those go around evaluated code
	 */
	isDeclaredAround(scope) {
		return (
			this.file.unit.goal === "eval" &&
			!this.info.strict &&
			scope === this.file.analysis.program.scope
		);
	}

	/**
	 * @param {Code} value a statement's completion value
	 * @returns {Code[]} what keeps it, nothing where none is asked
	 */
	complete(value) {
		return this.completion === -1 ? [] : [setLocal(this.completion, value)];
	}

	/**
	 * @param {Code[]} steps where what sets `this` and the like goes
	 * @returns {void}
	 */
	bindHidden(steps) {
		const { variables } = this.info.scope;
		const receiver = variables.get("this");
		const { kind, strict } = this.info;
		if (receiver !== undefined) {
			steps.push(
				this.writeVariable(
					receiver,
					this.scope,
					strict || kind === "derived" || kind === "constructor"
						? code("receiver")
						: run("sloppyThis", code("receiver"))
				)
			);
		}
		const newTarget = variables.get("new.target");
		if (newTarget !== undefined) {
			steps.push(this.writeVariable(newTarget, this.scope, code("newTarget")));
		}
		const callee = variables.get("%callee");
		if (callee !== undefined) {
			steps.push(this.writeVariable(callee, this.scope, code("callee")));
		}
		const args = variables.get("arguments");
		if (args !== undefined && args.kind === "hidden") {
			steps.push(
				this.writeVariable(
					args,
					this.scope,
					library(
						"NEW_ARGUMENTS",
						code("rest", { index: 0 }),
						strict || !this.info.isSimple ? undefinedCode() : code("callee")
					)
				)
			);
			for (const [index, variable] of this.info.mapped.entries()) {
				if (variable === undefined) continue;
				steps.push(
					run(
						"mapArgument",
						this.readVariable(args, this.scope),
						int(index),
						local(this.info.scope.local),
						int(variable.place)
					)
				);
			}
		}
	}

	/**
	 * @param {number} node a function's node
	 * @param {string} name its name, for reports
	 * @param {number=} source the node its source is, a class or a method for its function
	 * @returns {LoweredFunction} the function lowered
	 */
	lowerFunction(node, name, source = node) {
		const { site } = this;
		const info = /** @type {FunctionInfo} */ (
			this.file.analysis.functions.get(node)
		);
		const inner = new FunctionLowering(this.file, info, this);
		inner.source = this.sourceOf(source);
		if (name === "") inner.shown = this.inferred;
		inner.home = this.owner;
		this.owner = "";
		this.inferred = "";
		const outerPosition = position;
		[position] = inner.source;
		const params = listOf(site, Field.params, node);
		const steps = inner.enter(info.scope);
		inner.bindHidden(steps);
		const isClass = info.kind === "constructor" || info.kind === "derived";
		if (isClass) inner.startConstructor(steps);
		let length = params.findIndex(
			(param) =>
				site.type(param) === NodeType.AssignmentPattern ||
				site.type(param) === NodeType.RestElement
		);
		if (length === -1) length = params.length;
		// With an expression among them, each is unbound until its turn.
		for (const [index, param] of params.entries()) {
			if (site.type(param) === NodeType.RestElement) {
				inner.bindPattern(
					fieldOf(site, Field.argument, param),
					code("rest", { index }),
					true,
					steps
				);
			} else {
				inner.bindPattern(param, code("argument", { index }), true, steps);
			}
		}
		if (info.body !== info.scope) {
			steps.push(...inner.enter(info.body));
			for (const variable of info.body.variables.values()) {
				const param = info.scope.variables.get(variable.name);
				if (variable.kind === "var" && param !== undefined) {
					steps.push(
						inner.writeVariable(
							variable,
							info.body,
							inner.readVariable(param, info.body)
						)
					);
				}
			}
		}
		if (info.isGenerator) {
			steps.push(
				drop(code("yield", { index: STOP_INITIAL, items: [undefinedCode()] }))
			);
		}
		const { guards } = this.file.unit;
		const guard = guards && guards.get(site.start(node));
		if (guard !== undefined) {
			// The strict one gives the hole where it leaves the call to the body.
			const given = inner.local();
			steps.push(
				setLocal(
					given,
					code("intrinsicCall", {
						name: `strict${guard}`,
						items: params.map((param) => {
							const name =
								site.type(param) === NodeType.AssignmentPattern
									? fieldOf(site, Field.left, param)
									: param;
							const { variable } = inner.referenceOf(name);
							return inner.readVariable(
								/** @type {Variable} */ (variable),
								inner.scope
							);
						})
					})
				),
				when(
					not(same(local(given), holeCode())),
					code("return", { items: [local(given)] })
				)
			);
		}
		const body = fieldOf(site, Field.body, node);
		if (info.kind === "derived") {
			const exit = { label: this.program.label("exit"), result: inner.local() };
			inner.exit = exit;
			/** @type {Code[]} */
			const own = [setLocal(exit.result, undefinedCode())];
			inner.lowerStatements(listOf(site, Field.body, body), own);
			steps.push(block(exit.label, seq(own)), inner.checkResult(exit.result));
		} else if (site.type(body) === NodeType.BlockStatement) {
			inner.lowerStatements(listOf(site, Field.body, body), steps);
		} else {
			inner.returnValue(inner.lower(body), steps);
		}
		const makes =
			(info.kind === "function" || isClass) &&
			!info.isGenerator &&
			!info.isAsync;
		const lowered = inner.finish(
			name,
			length,
			(makes ? IS_CONSTRUCTOR : 0) |
				(isClass ? IS_CLASS : 0) |
				(info.scope.variables.has("this") || info.hasEval ? READS_THIS : 0) |
				(info.kind === "derived" ? MAKES_THIS : 0) |
				(makes && !info.strict ? IS_SLOPPY : 0) |
				(info.isGenerator ? IS_GENERATOR : 0) |
				(info.isAsync ? IS_ASYNC : 0),
			seq(steps)
		);
		position = outerPosition;
		return lowered;
	}

	/**
	 * @param {number} node a function, a class or an element of one
	 * @returns {[number, number]} where its source starts and ends, without `static`
	 */
	sourceOf(node) {
		const { site } = this;
		let start = site.start(node);
		if (
			site.type(node) === NodeType.MethodDefinition &&
			site.flag(Flag.static, node)
		) {
			const [prefix] = /** @type {RegExpExecArray} */ (
				/^static(?:\s|\/\/.*|\/\*[^]*?\*\/)*/.exec(
					this.file.unit.code.slice(start, site.end(node))
				)
			);
			start += prefix.length;
		}
		return [start, site.end(node)];
	}

	/**
	 * What a class's constructor does before its own code.
	 * @param {Code[]} steps where it goes
	 * @returns {void}
	 */
	startConstructor(steps) {
		steps.push(
			when(
				same(code("newTarget"), undefinedCode()),
				// It throws before the call has a frame.
				standing(-1, () => this.fail(FAIL_CLASS_CALL, code("callee")))
			)
		);
		if (this.info.kind === "constructor") {
			steps.push(this.setFields(code("receiver")));
		}
	}

	/**
	 * @param {Code} object a new object
	 * @returns {Code} what gives it its class's fields
	 */
	setFields(object) {
		const { variable } = this.file.analysis.hidden("%fields", this.scope);
		if (variable === null || variable.isEmpty) return EMPTY;
		const fields = this.readVariable(variable, this.scope);
		return when(
			not(same(fields, undefinedCode())),
			drop(this.call(fields, object, []))
		);
	}

	/**
	 * @param {Code} callee what is called
	 * @param {Code} receiver what `this` is
	 * @param {Code[]} args its arguments
	 * @param {string=} name how the source names it, for an error
	 * @returns {Code} the call
	 */
	call(callee, receiver, args, name = "") {
		// The error names it, by a literal.
		this.program.string(name);
		return code("call", {
			items: [callee, receiver, ...args],
			name
		});
	}

	/**
	 * @param {LoweredFunction} target a function
	 * @param {Code} name its name
	 * @returns {Code} what makes it here
	 */
	closure(target, name) {
		return code("function", {
			target,
			items: [this.cellAround(this.scope), name]
		});
	}

	/**
	 * A function expression, a method or a class, named by what it is given to.
	 * @param {number} node an expression
	 * @param {Code | null} name the name, when it has none itself
	 * @param {string} text the name when known, for reports
	 * @param {string=} owner what `home` of a function is
	 * @returns {Code} its value
	 */
	lowerNamed(node, name, text, owner = "") {
		const { site } = this;
		const type = site.type(node);
		if (
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression ||
			type === NodeType.FunctionDeclaration
		) {
			this.owner = owner;
			const id = fieldOf(site, Field.id, node);
			if (id !== 0) {
				const own = site.name(id);
				if (own !== text) this.owner = "";
				const self = this.file.analysis.scopes.get(id);
				if (self === undefined) {
					return this.closure(
						this.lowerFunction(node, own),
						this.program.string(own)
					);
				}
				const outer = this.scope;
				const steps = this.enter(self);
				const variable = /** @type {Variable} */ (self.variables.get(own));
				const made = this.local();
				steps.push(
					setLocal(
						made,
						this.closure(
							this.lowerFunction(node, own),
							this.program.string(own)
						)
					),
					this.writeVariable(variable, self, local(made)),
					local(made)
				);
				this.scope = outer;
				return valueOf(...steps);
			}
			return this.closure(
				this.lowerFunction(node, text),
				name === null ? this.program.string("") : name
			);
		}
		if (
			type === NodeType.ClassExpression &&
			fieldOf(site, Field.id, node) === 0
		) {
			return this.lowerClass(
				node,
				name === null ? this.program.string("") : name
			);
		}
		return this.lower(node);
	}

	// Classes

	/**
	 * @param {number} node a class
	 * @param {Code} name its name
	 * @returns {Code} the class
	 */
	lowerClass(node, name) {
		const { site } = this;
		const { analysis } = this.file;
		const scope = /** @type {Scope} */ (analysis.scopes.get(node));
		const outer = this.scope;
		const wasStrict = this.info.strict;
		this.info.strict = true;
		const steps = this.enter(scope);
		const id = fieldOf(site, Field.id, node);
		const text = id === 0 ? "" : site.name(id);
		const superClass = fieldOf(site, Field.superClass, node);
		const body = fieldOf(site, Field.body, node);
		const elements = listOf(site, Field.body, body);
		const parent = this.local();
		const prototype = this.local();
		const made = this.local();
		// As `error.stack` has it: a class takes the name of what it is given to.
		const own = text || (name.op === "string" ? String(name.name) : "");
		for (const variable of scope.variables.values()) {
			if (variable.name.startsWith("#")) {
				steps.push(
					this.writeVariable(
						variable,
						scope,
						run(
							"newPrivate",
							this.program.string(
								this.privateText(variable.name, elements, own)
							)
						)
					)
				);
			}
		}
		if (superClass === 0) {
			steps.push(setLocal(prototype, run("newPlain")));
		} else {
			steps.push(
				setLocal(parent, this.lower(superClass)),
				setLocal(prototype, run("classPrototype", local(parent)))
			);
		}
		const constructor = elements.find(
			(element) =>
				site.type(element) === NodeType.MethodDefinition &&
				site.textOf(Part.kind, element) === "constructor"
		);
		this.inferred = own;
		steps.push(
			setLocal(
				made,
				this.closure(
					constructor === undefined
						? this.defaultConstructor(superClass !== 0, text, node)
						: this.lowerFunction(
								fieldOf(site, Field.value, constructor),
								text,
								node
							),
					name
				)
			),
			run(
				"linkClass",
				local(made),
				local(prototype),
				superClass === 0 ? undefinedCode() : local(parent)
			)
		);
		/** @type {number[]} */
		const instanceFields = [];
		/** @type {number[]} */
		const ownFields = [];
		/** @type {number[]} */
		const privateMethods = [];
		/** @type {Code[]} */
		const ownPrivates = [];
		for (const element of elements) {
			if (element === constructor) continue;
			const type = site.type(element);
			const isStatic = site.flag(Flag.static, element);
			if (type === NodeType.StaticBlock) {
				ownFields.push(element);
				continue;
			}
			const key = fieldOf(site, Field.key, element);
			const isComputed = site.flag(Flag.computed, element);
			if (type === NodeType.PropertyDefinition) {
				(isStatic ? ownFields : instanceFields).push(element);
				if (isComputed) {
					steps.push(
						this.setHidden(
							`key ${element}`,
							run("toPropertyKey", this.lower(key))
						)
					);
				}
				continue;
			}
			const kind = /** @type {string} */ (site.textOf(Part.kind, element));
			const value = fieldOf(site, Field.value, element);
			const target = local(isStatic ? made : prototype);
			if (site.type(key) === NodeType.PrivateIdentifier) {
				const called = `#${site.name(key)}`;
				const method = this.method(
					element,
					value,
					this.program.string(
						kind === "get" || kind === "set" ? `${kind} ${called}` : called
					),
					called,
					target,
					own
				);
				if (isStatic) {
					ownPrivates.push(
						this.addPrivate(local(made), called, method, kind, elements)
					);
				} else {
					privateMethods.push(element);
					steps.push(this.setHidden(`method ${element}`, method));
				}
				continue;
			}
			this.defineMethod(element, kind, value, target, METHOD, steps, own);
		}
		const { variable: fields } = analysis.hidden("%fields", scope);
		const instance = /** @type {FunctionInfo} */ (analysis.fields.get(body));
		steps.push(
			this.writeVariable(
				/** @type {Variable} */ (fields),
				scope,
				instanceFields.length + privateMethods.length === 0
					? undefinedCode()
					: this.initializer(
							instance,
							instanceFields,
							privateMethods,
							elements,
							local(prototype),
							own
						)
			)
		);
		if (id !== 0) {
			steps.push(
				this.writeVariable(
					/** @type {Variable} */ (scope.variables.get(text)),
					scope,
					local(made)
				)
			);
		}
		steps.push(...ownPrivates);
		if (ownFields.length > 0) {
			const starter = /** @type {FunctionInfo} */ (analysis.statics.get(body));
			steps.push(
				drop(
					this.call(
						this.initializer(
							starter,
							ownFields,
							[],
							elements,
							local(made),
							own,
							true
						),
						local(made),
						[]
					)
				)
			);
		}
		steps.push(local(made));
		this.scope = outer;
		this.info.strict = wasStrict;
		return valueOf(...steps);
	}

	/**
	 * @param {boolean} isDerived whether its class extends another
	 * @param {string} name the class's name
	 * @param {number} node the class
	 * @returns {LoweredFunction} the constructor of a class that writes none
	 */
	defaultConstructor(isDerived, name, node) {
		const info = new scopes.FunctionInfo(
			0,
			isDerived ? "derived" : "constructor",
			this.info,
			true
		);
		info.scope.parent = this.scope;
		const inner = new FunctionLowering(this.file, info, this);
		inner.source = this.sourceOf(node);
		if (name === "" && this.inferred !== "") inner.shown = this.inferred;
		this.inferred = "";
		/** @type {Code[]} */
		const steps = [];
		inner.startConstructor(steps);
		if (isDerived) {
			const made = inner.local();
			steps.push(
				setLocal(
					made,
					this.program.isEvaluated
						? run(
								"constructArray",
								run("getPrototype", code("callee")),
								code("newTarget"),
								code("rest", { index: 0 })
							)
						: run(
								"construct",
								run("getPrototype", code("callee")),
								code("newTarget"),
								code("intrinsicCall", { name: "argumentCount", items: [] }),
								code("intrinsicCall", {
									name: "argumentsFrom",
									items: [int(0)]
								}),
								int(0)
							)
				),
				inner.setFields(local(made)),
				code("return", { items: [local(made)] })
			);
		}
		return inner.finish(
			name,
			0,
			IS_CONSTRUCTOR | IS_CLASS | (isDerived ? MAKES_THIS : 0),
			seq(steps)
		);
	}

	/**
	 * A method, tied to the object `super` starts from when it reads that.
	 * @param {number} element its node
	 * @param {number} node its function
	 * @param {Code} name its name
	 * @param {string} text its name when known, for reports
	 * @param {Code} home the object it is defined on
	 * @param {string} owner the class it is of, or `Object`
	 * @returns {Code} the method
	 */
	method(element, node, name, text, home, owner) {
		this.owner = owner;
		const lowered = this.lowerFunction(node, text, element);
		const info = /** @type {FunctionInfo} */ (
			this.file.analysis.functions.get(node)
		);
		const made = this.closure(lowered, name);
		if (name.op === "string" && name.name !== text) lowered.shown = name.name;
		if (!info.scope.variables.has("%callee")) return made;
		const held = this.local();
		return valueOf(
			setLocal(held, made),
			run("setExtra", local(held), home),
			local(held)
		);
	}

	/**
	 * Defines a method, a getter or a setter of a class or an object.
	 * @param {number} element its node
	 * @param {string} kind `method`, `get` or `set`
	 * @param {number} value its function
	 * @param {Code} target the object it is defined on
	 * @param {number} flags its attributes
	 * @param {Code[]} steps where what defines it goes
	 * @param {string=} owner the class it is of, an object's own by default
	 * @returns {void}
	 */
	defineMethod(element, kind, value, target, flags, steps, owner = "Object") {
		const { site } = this;
		const key = fieldOf(site, Field.key, element);
		const prefix = kind === "get" || kind === "set" ? `${kind} ` : "";
		/** @type {Code} */
		let name;
		/** @type {Code} */
		let where;
		let text = "";
		if (site.flag(Flag.computed, element)) {
			const held = this.local();
			steps.push(setLocal(held, run("toPropertyKey", this.lower(key))));
			where = local(held);
			name = library(
				"SET_FUNCTION_NAME",
				local(held),
				this.program.string(prefix)
			);
			const path = this.pathText(key);
			// Any other name is only known once the program runs.
			this.inferred = /^Symbol\.\w+$/.test(path) ? `${prefix}[${path}]` : "";
		} else {
			text = this.keyText(key);
			where = this.key(text);
			name = this.program.string(prefix + text);
		}
		const method = this.method(element, value, name, text, target, owner);
		steps.push(
			drop(
				kind === "get" || kind === "set"
					? run(
							"defineMember",
							target,
							where,
							int(
								(flags & (ENUMERABLE | CONFIGURABLE)) |
									(kind === "get" ? HAS_GETTER : HAS_SETTER)
							),
							kind === "get" ? method : undefinedCode(),
							kind === "get" ? undefinedCode() : method
						)
					: run(
							"defineMember",
							target,
							where,
							int(flags | HAS_ALL),
							method,
							undefinedCode()
						)
			)
		);
	}

	/**
	 * @param {Code} object what gets it
	 * @param {string} name a private method's name
	 * @param {Code} method the method
	 * @param {string} kind `method`, `get` or `set`
	 * @param {number[]} elements the class's elements, one of which may be the accessor's other half
	 * @returns {Code} what gives it to the object
	 */
	addPrivate(object, name, method, kind, elements) {
		const { site } = this;
		const key = this.hidden(name);
		if (kind !== "get" && kind !== "set") {
			return run("addPrivate", object, key, method, int(0));
		}
		// The accessor's other half, when it was given first.
		const half = elements.find(
			(element) =>
				fieldOf(this.site, Field.key, element) !== 0 &&
				this.site.type(fieldOf(this.site, Field.key, element)) ===
					NodeType.PrivateIdentifier &&
				`#${this.site.name(fieldOf(this.site, Field.key, element))}` === name
		);
		const isSecond =
			half !== undefined && site.textOf(Part.kind, half) !== kind;
		return run(
			"addPrivateAccessor",
			object,
			key,
			method,
			int(kind === "get" ? 1 : 0),
			int(isSecond ? 1 : 0)
		);
	}

	/**
	 * The function that sets a class's fields, or a new object's.
	 * @param {FunctionInfo} info the function
	 * @param {number[]} elements the fields and static blocks, in order
	 * @param {number[]} methods the private methods, given first
	 * @param {number[]} all every element of the class
	 * @param {Code} home where its `super` starts from
	 * @param {string} owner the class's name
	 * @param {boolean=} isStatic whether they are the class's own
	 * @returns {Code} the function
	 */
	initializer(info, elements, methods, all, home, owner, isStatic = false) {
		const { site } = this;
		const inner = new FunctionLowering(this.file, info, this);
		inner.home = owner;
		inner.shown = isStatic
			? "<static_initializer>"
			: "<instance_members_initializer>";
		const steps = inner.enter(info.scope);
		inner.bindHidden(steps);
		const receiver = () => inner.hidden("this");
		for (const element of methods) {
			steps.push(
				inner.addPrivate(
					receiver(),
					`#${site.name(fieldOf(site, Field.key, element))}`,
					inner.hidden(`method ${element}`),
					/** @type {string} */ (site.textOf(Part.kind, element)),
					all
				)
			);
		}
		for (const element of elements) {
			if (site.type(element) === NodeType.StaticBlock) {
				const own = /** @type {Scope} */ (
					this.file.analysis.scopes.get(element)
				);
				steps.push(...inner.enter(own));
				inner.lowerStatements(listOf(site, Field.body, element), steps);
				inner.scope = info.scope;
				continue;
			}
			const key = fieldOf(site, Field.key, element);
			const value = fieldOf(site, Field.value, element);
			if (site.type(key) === NodeType.PrivateIdentifier) {
				const name = `#${site.name(key)}`;
				steps.push(
					run(
						"addPrivate",
						receiver(),
						inner.hidden(name),
						value === 0
							? undefinedCode()
							: inner.lowerNamed(value, this.program.string(name), name, owner),
						int(1)
					)
				);
				continue;
			}
			const isComputed = site.flag(Flag.computed, element);
			const text = isComputed ? "" : this.keyText(key);
			const where = isComputed
				? inner.hidden(`key ${element}`)
				: this.key(text);
			steps.push(
				run(
					"defineField",
					receiver(),
					where,
					value === 0
						? undefinedCode()
						: inner.lowerNamed(
								value,
								isComputed
									? library("SET_FUNCTION_NAME", where, this.program.string(""))
									: this.program.string(text),
								text,
								owner
							)
				)
			);
		}
		const made = this.closure(
			inner.finish("", 0, 0, seq(steps)),
			this.program.string("")
		);
		if (!info.scope.variables.has("%callee")) return made;
		const held = this.local();
		return valueOf(
			setLocal(held, made),
			run("setExtra", local(held), home),
			local(held)
		);
	}

	// Properties

	/**
	 * @param {string} name a private name
	 * @param {number[]} elements the elements of its class
	 * @param {string} own the class's name, `""` for none
	 * @returns {string} what its key is described as: for a method or an accessor, with what an error asks for instead
	 */
	privateText(name, elements, own) {
		const { site } = this;
		for (const element of elements) {
			if (site.type(element) !== NodeType.MethodDefinition) continue;
			const key = fieldOf(site, Field.key, element);
			if (
				site.type(key) !== NodeType.PrivateIdentifier ||
				this.keyText(key) !== name
			) {
				continue;
			}
			return `${name}\n${site.flag(Flag.static, element) ? "" : "an instance of "}class ${own || "anonymous"}`;
		}
		return name;
	}

	/**
	 * @param {number} node a property's name, not computed
	 * @returns {string} it
	 */
	keyText(node) {
		const { site } = this;
		if (site.type(node) === NodeType.Identifier) return site.name(node);
		if (site.type(node) === NodeType.PrivateIdentifier) {
			return `#${site.name(node)}`;
		}
		return String(site.value(node));
	}

	/**
	 * @param {string} text a property's name
	 * @returns {Code} its key: a number for an array index
	 */
	key(text) {
		const index = Number(text);
		return String(index >>> 0) === text && index < 4294967295
			? number(index)
			: this.program.string(text);
	}

	/**
	 * @param {Code} object a value
	 * @param {string} name a property's name
	 * @returns {Code} its value
	 */
	member(object, name) {
		const key = this.key(name);
		return code(key.op === "number" ? "getIndex" : "getMember", {
			items: [object, key]
		});
	}

	/**
	 * @param {Code} object a value
	 * @param {string} name a property's name
	 * @param {Code} value its new value
	 * @returns {Code} what sets it, giving nothing
	 */
	setMember(object, name, value) {
		const key = this.key(name);
		return code(key.op === "number" ? "setIndex" : "setMember", {
			items: [object, key, value],
			isValue: this.info.strict
		});
	}

	/**
	 * @param {number} node a member expression
	 * @param {Code} object its object
	 * @returns {Code} its value
	 */
	readMember(node, object) {
		return standing(
			this.site.flag(Flag.computed, node)
				? this.after(fieldOf(this.site, Field.object, node))
				: this.site.start(fieldOf(this.site, Field.property, node)),
			() => this.readMemberHere(node, object)
		);
	}

	/**
	 * @param {number} node a member expression
	 * @param {Code} object its object
	 * @returns {Code} its value
	 */
	readMemberHere(node, object) {
		const { site } = this;
		const property = fieldOf(site, Field.property, node);
		if (site.type(property) === NodeType.PrivateIdentifier) {
			return run(
				"getPrivate",
				object,
				this.readBound(this.referenceOf(property))
			);
		}
		if (
			!site.flag(Flag.computed, node) &&
			this.asksOfCall(site.name(property), fieldOf(site, Field.object, node))
		) {
			this.program.recordsCalls = true;
			return library(
				"READ_CALL",
				object,
				this.program.string(site.name(property))
			);
		}
		if (
			!site.flag(Flag.computed, node) &&
			ASKS_OF_CALLS.has(site.name(property))
		) {
			this.program.recordsCalls = true;
		}
		const type = this.file.typeOf(fieldOf(site, Field.object, node));
		const read = site.flag(Flag.computed, node)
			? code("getIndex", { items: [object, this.lower(property)] })
			: this.member(object, site.name(property));
		if (type !== undefined) {
			read.type = type;
			if (this.file.mayLack(node)) read.mayLack = true;
			const getter = this.file.getterOf(node);
			if (getter !== null) {
				read.said = getter;
				this.program.said.push(read);
			}
		}
		return read;
	}

	/**
	 * @param {string} name a property's name
	 * @param {number} node what it is read of
	 * @returns {boolean} whether it asks what a running function was called with, or by
	 */
	asksOfCall(name, node) {
		const { site } = this;
		if (name !== "arguments" && name !== "caller") return false;
		if (site.type(node) !== NodeType.Identifier) return false;
		// What evaluated code names may be a function of the program.
		if (this.program.isEvaluated) return true;
		// `arguments` is any object's: only a name that is a function's asks for it.
		const text = site.name(node);
		const variable =
			this.referenceOf(node).variable ||
			this.file.analysis.program.scope.variables.get(text);
		// Outside strict mode a function may be given to a name nothing declares.
		if (variable === undefined) return name === "caller" && !this.info.strict;
		return (
			variable.kind === "function" ||
			variable.kind === "self" ||
			(name === "caller" && variable.kind === "var")
		);
	}

	/**
	 * What an assignment writes to, each part of it evaluated once.
	 * @param {number} node an identifier or a member expression
	 * @returns {Place} it
	 */
	place(node) {
		const { site } = this;
		const type = site.type(node);
		if (type === NodeType.ParenthesizedExpression) {
			return this.place(fieldOf(site, Field.expression, node));
		}
		if (type === NodeType.Identifier) {
			const reference = this.referenceOf(node);
			if (reference.objects.length > 0) {
				const { before, target } = this.resolveWith(reference);
				const held = this.local();
				return {
					before: [before],
					read: () => this.readResolved(reference, target),
					write: (value) =>
						seq([
							setLocal(held, value),
							this.writeResolved(reference, target, held, false)
						])
				};
			}
			return {
				before: [],
				read: () => this.readReference(reference),
				write: (value) => this.writeReference(reference, value)
			};
		}
		if (type === NodeType.CallExpression) {
			// Outside strict mode this throws once run, not when parsed.
			return {
				before: [drop(this.lower(node)), this.fail(FAIL_BAD_TARGET)],
				read: undefinedCode,
				write: drop
			};
		}
		if (type !== NodeType.MemberExpression) {
			throw this.file.refusal("this assignment target", node);
		}
		const property = fieldOf(site, Field.property, node);
		const object = fieldOf(site, Field.object, node);
		const isComputed = site.flag(Flag.computed, node);
		if (site.type(object) === NodeType.Super) {
			const receiver = this.local();
			const key = this.local();
			const home = this.local();
			const before = [
				setLocal(receiver, this.hidden("this")),
				setLocal(
					key,
					isComputed ? this.lower(property) : this.key(site.name(property))
				),
				setLocal(home, run("superOf", this.hidden("%callee")))
			];
			return {
				before,
				read: () => {
					if (isComputed) {
						before.push(setLocal(key, run("toPropertyKey", local(key))));
					}
					return run("getSuper", local(home), local(key), local(receiver));
				},
				write: (value) =>
					run(
						"setSuper",
						local(home),
						local(key),
						value,
						local(receiver),
						int(this.info.strict ? 1 : 0)
					)
			};
		}
		const held = this.local();
		const before = [setLocal(held, this.lower(object))];
		if (site.type(property) === NodeType.PrivateIdentifier) {
			const reference = this.referenceOf(property);
			return {
				before,
				read: () => run("getPrivate", local(held), this.readBound(reference)),
				write: (value) =>
					run("setPrivate", local(held), this.readBound(reference), value)
			};
		}
		if (!isComputed) {
			const name = site.name(property);
			const { kind } = this.info;
			const isBuilding =
				site.type(object) === NodeType.ThisExpression &&
				(kind === "constructor" || kind === "derived");
			return {
				before,
				read: () => this.member(local(held), name),
				write: (value) => ({
					...this.setMember(local(held), name, value),
					isAdding: isBuilding
				})
			};
		}
		const key = this.local();
		before.push(setLocal(key, this.lower(property)));
		const written = this.file.typeOf(object);
		const typed = written === undefined ? {} : { type: written };
		return {
			before,
			read: () => {
				// Read then written, its name is converted once.
				before.push(setLocal(key, run("keyFor", local(held), local(key))));
				return code("getIndex", {
					items: [local(held), local(key)],
					...typed
				});
			},
			write: (value) =>
				code("setIndex", {
					items: [local(held), local(key), value],
					isValue: this.info.strict,
					...typed
				})
		};
	}

	// Patterns

	/**
	 * Binds a pattern's names, or assigns its targets.
	 * @param {number} pattern the pattern
	 * @param {Code} value what it takes apart
	 * @param {boolean} isBinding whether it binds new names, else it assigns
	 * @param {Code[]} steps where what does it goes
	 * @returns {void}
	 */
	bindPattern(pattern, value, isBinding, steps) {
		const { site, patternSource: source } = this;
		this.patternSource = null;
		const type = site.type(pattern);
		if (type === NodeType.AssignmentPattern) {
			const left = fieldOf(site, Field.left, pattern);
			const right = fieldOf(site, Field.right, pattern);
			const isPlain =
				site.type(left) !== NodeType.ArrayPattern &&
				site.type(left) !== NodeType.ObjectPattern;
			const place = isPlain && !isBinding ? this.place(left) : null;
			if (place !== null) steps.push(...place.before);
			const held = this.local();
			const name =
				site.type(left) === NodeType.Identifier ? site.name(left) : "";
			steps.push(
				setLocal(held, value),
				when(
					same(local(held), undefinedCode()),
					setLocal(
						held,
						this.lowerNamed(
							right,
							name === "" ? null : this.program.string(name),
							name
						)
					)
				)
			);
			if (place !== null) {
				steps.push(place.write(local(held)));
			} else {
				this.patternSource = source;
				this.bindPattern(left, local(held), isBinding, steps);
			}
			return;
		}
		if (type === NodeType.ArrayPattern) {
			this.bindArray(pattern, value, isBinding, steps);
			return;
		}
		if (type === NodeType.ObjectPattern) {
			this.bindObject(pattern, value, isBinding, steps, source);
			return;
		}
		if (isBinding) {
			steps.push(this.writeReference(this.referenceOf(pattern), value, true));
			return;
		}
		const place = this.place(pattern);
		steps.push(...place.before, place.write(value));
	}

	/**
	 * Gives the names of `[a, b]` the values of `[b, a]` without an array, as
	 * long as the program left alone how arrays iterate.
	 * @param {number} pattern the pattern
	 * @param {number} value the expression its value is
	 * @param {boolean} isBinding whether it declares its names
	 * @returns {Code[] | null} what does it, then the array; `null` for a pattern with more than names or a value with more than elements
	 */
	bindTuple(pattern, value, isBinding) {
		const { site } = this;
		if (
			this.program.isEvaluated ||
			site.type(pattern) !== NodeType.ArrayPattern ||
			site.type(value) !== NodeType.ArrayExpression
		) {
			return null;
		}
		const targets = listOf(site, Field.elements, pattern);
		const items = listOf(site, Field.elements, value);
		if (
			targets.length > 8 ||
			items.length < targets.length ||
			items.length > 8 ||
			targets.some(
				(target) =>
					target === 0 ||
					site.type(target) !== NodeType.Identifier ||
					this.referenceOf(target).objects.length > 0
			) ||
			items.some(
				(item) => item === 0 || site.type(item) === NodeType.SpreadElement
			)
		) {
			return null;
		}
		const held = items.map(() => this.local());
		const array = () => code("array", { items: held.map(local) });
		/** @type {Code[]} */
		const plain = [];
		for (const [i, target] of targets.entries()) {
			this.bindPattern(target, local(held[i]), isBinding, plain);
		}
		/** @type {Code[]} */
		const slow = [];
		this.bindArray(pattern, array(), isBinding, slow);
		return [
			...items.map((item, i) => setLocal(held[i], this.lower(item))),
			when(run("iterateUnchanged"), seq(plain), seq(slow)),
			array()
		];
	}

	/**
	 * @param {number} pattern an array pattern
	 * @param {Code} value what it takes apart
	 * @param {boolean} isBinding whether it binds new names
	 * @param {Code[]} steps where what does it goes
	 * @returns {void}
	 */
	bindArray(pattern, value, isBinding, steps) {
		const { site } = this;
		const iterator = this.local();
		steps.push(setLocal(iterator, run("startIterator", value)));
		const next = () => run("orUndefined", run("stepIterator", local(iterator)));
		// Lowered inside, so that a `yield` among them closes it too.
		const bind = (/** @type {Code[]} */ inner) => {
			for (const item of listOf(site, Field.elements, pattern)) {
				if (item === 0) {
					inner.push(drop(run("skipItem", local(iterator))));
					continue;
				}
				if (site.type(item) === NodeType.RestElement) {
					const target = fieldOf(site, Field.argument, item);
					const place =
						!isBinding && site.type(target) === NodeType.MemberExpression
							? this.place(target)
							: null;
					if (place !== null) inner.push(...place.before);
					const rest = run("restOf", local(iterator));
					if (place !== null) inner.push(place.write(rest));
					else this.bindPattern(target, rest, isBinding, inner);
					continue;
				}
				const target =
					site.type(item) === NodeType.AssignmentPattern
						? fieldOf(site, Field.left, item)
						: item;
				if (!isBinding && site.type(target) === NodeType.MemberExpression) {
					const place = this.place(target);
					inner.push(...place.before);
					const held = this.local();
					inner.push(setLocal(held, next()));
					if (target !== item) {
						inner.push(
							when(
								same(local(held), undefinedCode()),
								setLocal(held, this.lower(fieldOf(site, Field.right, item)))
							)
						);
					}
					inner.push(place.write(local(held)));
					continue;
				}
				this.bindPattern(item, next(), isBinding, inner);
			}
		};
		steps.push(this.closing(iterator, null, bind, true));
	}

	/**
	 * Runs code that reads an iterator, closing it when the code leaves early.
	 * @param {number} iterator the local with its record
	 * @param {Target | null} around what a `break` that ends the loop goes to
	 * @param {(steps: Code[]) => void} body adds the code
	 * @param {boolean} closesAfter whether it is closed when the code ends too
	 * @param {boolean=} isAsync whether closing it waits
	 * @returns {Code} what does it
	 */
	closing(iterator, around, body, closesAfter, isAsync = false) {
		return this.protect(body, (mode, steps) => {
			const close = (/** @type {number} */ checked) =>
				isAsync
					? this.closeAsync(iterator, checked === 1)
					: run("closeIterator", local(iterator), int(checked));
			const failed = this.local();
			const closed = when(
				same(local(mode), number(1)),
				// The error that closed it hides one from closing it.
				code("try", {
					index: failed,
					items: [close(0), EMPTY]
				}),
				close(1)
			);
			steps.push(
				closesAfter ? closed : when(not(same(local(mode), number(0))), closed)
			);
		});
	}

	/**
	 * @param {number} iterator the local with an async iterator's record
	 * @param {boolean} isChecked whether what `return` gives must be an object
	 * @returns {Code} what closes it
	 */
	closeAsync(iterator, isChecked) {
		const method = this.local();
		const result = this.local();
		return seq([
			setLocal(method, run("returnOf", local(iterator))),
			when(
				not(same(local(method), undefinedCode())),
				seq([
					setLocal(
						result,
						this.await(
							this.call(
								local(method),
								run("iteratorTarget", local(iterator)),
								[]
							)
						)
					),
					...(isChecked ? [this.checkObject(local(result))] : [])
				])
			)
		]);
	}

	/**
	 * @param {Code} value a value
	 * @returns {Code} what throws when it is no object
	 */
	checkObject(value) {
		return when(
			not(run("isObject", value)),
			this.fail(FAIL_NOT_AN_OBJECT, value)
		);
	}

	/**
	 * @param {number} pattern an object pattern
	 * @param {Code} value what it takes apart
	 * @param {boolean} isBinding whether it binds new names
	 * @param {Code[]} steps where what does it goes
	 * @param {string | null} source how the source names the value: see `patternSource`
	 * @returns {void}
	 */
	bindObject(pattern, value, isBinding, steps, source) {
		const { site } = this;
		const held = this.local();
		const items = listOf(site, Field.properties, pattern);
		const hasRest = items.some(
			(item) => site.type(item) === NodeType.RestElement
		);
		const excluded = hasRest ? this.local() : -1;
		steps.push(
			setLocal(held, value),
			when(
				run("isNullish", local(held)),
				this.failToDestructure(items, held, source)
			)
		);
		if (hasRest) {
			steps.push(setLocal(excluded, run("newArray", int(0), int(0))));
		}
		for (const item of items) {
			if (site.type(item) === NodeType.RestElement) {
				const target = fieldOf(site, Field.argument, item);
				const rest = this.local();
				const place =
					!isBinding && site.type(target) === NodeType.MemberExpression
						? this.place(target)
						: null;
				if (place !== null) steps.push(...place.before);
				steps.push(
					setLocal(rest, run("newPlain")),
					run("copyProperties", local(rest), local(held), local(excluded))
				);
				if (place !== null) steps.push(place.write(local(rest)));
				else this.bindPattern(target, local(rest), isBinding, steps);
				continue;
			}
			const key = fieldOf(site, Field.key, item);
			/** @type {Code} */
			let read;
			if (site.flag(Flag.computed, item)) {
				const name = this.local();
				steps.push(setLocal(name, run("toPropertyKey", this.lower(key))));
				read = run("get", local(held), local(name));
				if (hasRest) steps.push(run("push", local(excluded), local(name)));
			} else {
				const text = this.keyText(key);
				read = this.member(local(held), text);
				if (hasRest) {
					steps.push(run("push", local(excluded), this.key(text)));
				}
			}
			const target = fieldOf(site, Field.value, item);
			const plain =
				site.type(target) === NodeType.AssignmentPattern
					? fieldOf(site, Field.left, target)
					: target;
			if (!isBinding && site.type(plain) === NodeType.MemberExpression) {
				const place = this.place(plain);
				steps.push(...place.before);
				const got = this.local();
				steps.push(setLocal(got, read));
				if (plain !== target) {
					steps.push(
						when(
							same(local(got), undefinedCode()),
							setLocal(got, this.lower(fieldOf(site, Field.right, target)))
						)
					);
				}
				steps.push(place.write(local(got)));
				continue;
			}
			// What it reads next is a property, whose name an error says.
			this.patternSource = "";
			this.bindPattern(target, read, isBinding, steps);
		}
	}

	/**
	 * @param {number[]} items an object pattern's properties
	 * @param {number} held the local with what is taken apart
	 * @param {string | null} source how the source names that, `""` for what another pattern read
	 * @returns {Code} what throws that it is `undefined` or `null`
	 */
	failToDestructure(items, held, source) {
		const [first] = items;
		return first === undefined
			? this.failToTakeApart(items, held, source)
			: standing(this.site.start(first), () =>
					this.failToTakeApart(items, held, source)
				);
	}

	/**
	 * @param {number[]} items an object pattern's properties
	 * @param {number} held the local with what is taken apart
	 * @param {string | null} source how the source names that, `""` for what another pattern read
	 * @returns {Code} what throws that it is `undefined` or `null`
	 */
	failToTakeApart(items, held, source) {
		const { site } = this;
		const [first] = items;
		if (
			first === undefined ||
			site.type(first) === NodeType.RestElement ||
			site.flag(Flag.computed, first)
		) {
			return this.fail(FAIL_DESTRUCTURE, local(held));
		}
		const name = this.keyText(fieldOf(site, Field.key, first));
		if (source === "") {
			return this.fail(FAIL_READ, local(held), this.program.string(name));
		}
		return this.fail(
			FAIL_DESTRUCTURE,
			local(held),
			this.program.string(
				source === null || source.startsWith("(intermediate")
					? `property '${name}' of `
					: `property '${name}' of '${source}'`
			)
		);
	}

	// Leaving

	/**
	 * Runs code, then more code however it ends: a `finally`.
	 * @param {(steps: Code[]) => void} body adds the code
	 * @param {(mode: number, steps: Code[], held: number) => void} after adds what runs after it, given the local saying how it ended: `0` at its end, `1` thrown, above for a jump; and the one with what it threw
	 * @returns {Code} what does it
	 */
	protect(body, after) {
		const mode = this.local();
		const held = this.local();
		/** @type {Target} */
		const target = {
			kind: "finally",
			label: this.program.label("finally"),
			names: new Set(),
			mode,
			held,
			exits: []
		};
		/** @type {Code[]} */
		const inner = [];
		this.targets.push(target);
		body(inner);
		this.targets.pop();
		/** @type {Code[]} */
		const steps = [
			setLocal(mode, number(0)),
			block(
				target.label,
				code("try", {
					index: held,
					items: [seq(inner), setLocal(mode, number(1))]
				})
			)
		];
		after(mode, steps, held);
		steps.push(
			when(
				same(local(mode), number(1)),
				code("throw", { items: [local(held)] })
			)
		);
		for (const [
			i,
			{ to, isReturn }
		] of /** @type {{ to: Target, isReturn: boolean }[]} */ (
			target.exits
		).entries()) {
			/** @type {Code[]} */
			const leave = [];
			if (isReturn) this.returnRaw(local(held), leave);
			else this.leaveTo(to, leave);
			steps.push(when(same(local(mode), number(i + 2)), seq(leave)));
		}
		return seq(steps);
	}

	/**
	 * Jumps out of a statement, through each `finally` in between.
	 * @param {Target} to where
	 * @param {Code[]} steps where what jumps goes
	 * @returns {void}
	 */
	leaveTo(to, steps) {
		const crossed = this.crossed(to);
		if (crossed === null) {
			steps.push(jump(to.label));
			return;
		}
		steps.push(
			setLocal(
				/** @type {number} */ (crossed.mode),
				number(this.exitOf(crossed, to, false))
			),
			jump(crossed.label)
		);
	}

	/**
	 * @param {Target | null} to where a jump goes, `null` out of the function
	 * @returns {Target | null} the innermost `finally` it crosses
	 */
	crossed(to) {
		for (let i = this.targets.length - 1; i >= 0; i--) {
			if (this.targets[i] === to) return null;
			if (this.targets[i].kind === "finally") return this.targets[i];
		}
		return null;
	}

	/**
	 * @param {Target} crossed a `finally`
	 * @param {Target} to where a jump through it goes
	 * @param {boolean} isReturn whether it returns
	 * @returns {number} what its mode is set to for that jump
	 */
	exitOf(crossed, to, isReturn) {
		const exits = /** @type {{ to: Target, isReturn: boolean }[]} */ (
			crossed.exits
		);
		let index = exits.findIndex(
			(exit) => exit.isReturn === isReturn && (isReturn || exit.to === to)
		);
		if (index === -1) index = exits.push({ to, isReturn }) - 1;
		return index + 2;
	}

	/**
	 * `return value`.
	 * @param {Code} value the value
	 * @param {Code[]} steps where it goes
	 * @returns {void}
	 */
	returnValue(value, steps) {
		if (this.info.isGenerator && this.info.isAsync) {
			value = this.await(value);
		}
		this.returnRaw(value, steps);
	}

	/**
	 * @param {Code} value a value to return, through each `finally` around
	 * @param {Code[]} steps where it goes
	 * @returns {void}
	 */
	returnRaw(value, steps) {
		const crossed = this.crossed(null);
		if (crossed !== null) {
			steps.push(
				setLocal(/** @type {number} */ (crossed.held), value),
				setLocal(
					/** @type {number} */ (crossed.mode),
					number(this.exitOf(crossed, this.targets[0], true))
				),
				jump(crossed.label)
			);
			return;
		}
		if (this.exit !== null) {
			steps.push(setLocal(this.exit.result, value), jump(this.exit.label));
			return;
		}
		steps.push(code("return", { items: [value] }));
	}

	/**
	 * What a derived class's constructor does once it returned, past every `try`.
	 * @param {number} result the local with what it returned
	 * @returns {Code} what gives the new object
	 */
	checkResult(result) {
		return seq([
			when(
				run("isObject", local(result)),
				code("return", { items: [local(result)] })
			),
			when(
				not(same(local(result), undefinedCode())),
				this.fail(FAIL_DERIVED_RETURN)
			),
			code("return", { items: [this.hidden("this")] })
		]);
	}

	// Coroutines

	/**
	 * @param {Code} value a value
	 * @returns {Code} what it settles with
	 */
	await(value) {
		this.hasAwait = true;
		const held = this.local();
		return valueOf(
			setLocal(held, code("yield", { index: STOP_AWAIT, items: [value] })),
			when(
				same(code("mode"), number(1)),
				code("throw", { items: [local(held)] })
			),
			local(held)
		);
	}

	/**
	 * @param {Code} value a value to give out
	 * @param {number} why `STOP_YIELD`, or `STOP_DELEGATE` for another iterator's result as it is
	 * @returns {Code} what the generator is resumed with
	 */
	yield(value, why) {
		const held = this.local();
		const mode = this.local();
		/** @type {Code[]} */
		const leave = [];
		this.returnValue(local(held), leave);
		return valueOf(
			setLocal(held, code("yield", { index: why, items: [value] })),
			setLocal(mode, code("mode")),
			when(
				same(local(mode), number(1)),
				code("throw", { items: [local(held)] })
			),
			when(same(local(mode), number(2)), seq(leave)),
			local(held)
		);
	}

	/**
	 * `yield*`.
	 * @param {number} node its operand
	 * @returns {Code} what the inner iterator returned
	 */
	delegate(node) {
		const { isAsync } = this.info;
		const iterator = this.local();
		const mode = this.local();
		const received = this.local();
		const result = this.local();
		const label = this.program.label("delegate");
		const again = this.program.label("again");
		/** @type {Code[]} */
		const leave = [];
		this.returnRaw(local(received), leave);
		const target = () => run("iteratorTarget", local(iterator));
		const method = this.local();
		return valueOf(
			setLocal(
				iterator,
				isAsync
					? library(
							"START_ASYNC_ITERATOR",
							this.lower(node),
							this.program.string(this.calleeText(node))
						)
					: run("startSlowIterator", this.lower(node))
			),
			setLocal(mode, number(0)),
			setLocal(received, undefinedCode()),
			block(
				label,
				loop(
					again,
					seq([
						when(
							same(local(mode), number(0)),
							setLocal(method, run("iteratorMethod", local(iterator))),
							seq([
								setLocal(
									method,
									choose(
										same(local(mode), number(1)),
										this.member(target(), "throw"),
										this.member(target(), "return")
									)
								),
								when(
									run("isNullish", local(method)),
									seq([
										when(
											same(local(mode), number(1)),
											seq([
												isAsync
													? this.closeAsync(iterator, true)
													: run("closeIterator", local(iterator), int(1)),
												drop(library("FAIL_DELEGATE"))
											])
										),
										...(isAsync
											? [setLocal(received, this.await(local(received)))]
											: []),
										seq(leave)
									])
								)
							])
						),
						setLocal(
							result,
							this.call(local(method), target(), [local(received)])
						),
						...(isAsync ? [setLocal(result, this.await(local(result)))] : []),
						this.checkObject(local(result)),
						when(
							truth(this.member(local(result), "done")),
							seq([
								setLocal(received, this.member(local(result), "value")),
								when(same(local(mode), number(2)), seq(leave)),
								jump(label)
							])
						),
						setLocal(
							received,
							code("yield", {
								index: isAsync ? STOP_YIELD : STOP_DELEGATE,
								items: [
									isAsync ? this.member(local(result), "value") : local(result)
								]
							})
						),
						setLocal(mode, code("mode")),
						...(isAsync
							? [
									when(
										same(local(mode), number(2)),
										// A rejected value is thrown into the inner iterator instead.
										code("try", {
											index: received,
											items: [
												setLocal(received, this.await(local(received))),
												setLocal(mode, number(1))
											]
										})
									)
								]
							: []),
						jump(again)
					])
				)
			),
			local(received)
		);
	}

	// Statements

	/**
	 * @param {number[]} statements the statements of a scope just entered
	 * @param {Code[]} steps where their code goes
	 * @returns {void}
	 */
	lowerStatements(statements, steps) {
		this.hoist(statements, steps);
		this.lowerDisposing(statements, steps, (inner) => {
			for (const statement of statements) this.lowerStatement(statement, inner);
		});
	}

	/**
	 * Lowers what a scope runs, then disposes of what its `using` declarations bound.
	 * @param {number[]} statements the scope's statements
	 * @param {Code[]} steps where the code goes
	 * @param {(steps: Code[]) => void} body adds what the scope runs
	 * @returns {void}
	 */
	lowerDisposing(statements, steps, body) {
		const { site } = this;
		const kinds = new Set(
			statements.map((statement) =>
				site.type(statement) === NodeType.VariableDeclaration
					? site.textOf(Part.kind, statement)
					: null
			)
		);
		const isAsync = kinds.has("await using");
		if (!isAsync && !kinds.has("using")) {
			body(steps);
			return;
		}
		const outer = this.resources;
		const resources = this.local();
		steps.push(
			setLocal(resources, undefinedCode()),
			this.protect(
				(inner) => {
					this.resources = resources;
					body(inner);
					this.resources = outer;
				},
				(mode, after, held) => {
					after.push(
						when(
							not(same(local(resources), undefinedCode())),
							this.dispose(resources, mode, held, isAsync)
						)
					);
				}
			)
		);
	}

	/**
	 * @param {number} resources the local with what a scope must dispose of
	 * @param {number} mode the local saying how the scope ended
	 * @param {number} held the local with what it threw
	 * @param {boolean} isAsync whether disposing may wait
	 * @returns {Code} what disposes of them, the last one first
	 */
	dispose(resources, mode, held, isAsync) {
		const start = library(
			"DISPOSE_RESOURCES",
			local(resources),
			same(local(mode), number(1)),
			local(held),
			boolean(false)
		);
		if (!isAsync) return drop(start);
		const label = this.program.label("disposed");
		const again = this.program.label("again");
		const value = this.local();
		const isFailed = this.local();
		const error = this.local();
		return seq([
			setLocal(value, start),
			block(
				label,
				loop(
					again,
					seq([
						when(same(local(value), holeCode()), jump(label)),
						setLocal(isFailed, boolean(false)),
						code("try", {
							index: error,
							items: [
								drop(this.await(local(value))),
								setLocal(isFailed, boolean(true))
							]
						}),
						setLocal(
							value,
							library(
								"DISPOSE_RESOURCES",
								local(resources),
								local(isFailed),
								local(error),
								boolean(true)
							)
						),
						jump(again)
					])
				)
			)
		]);
	}

	/**
	 * @param {Code} value what a `using` declaration is given
	 * @param {boolean} isAsync whether it is an `await using` one
	 * @returns {Code} what has the scope dispose of it
	 */
	addResource(value, isAsync) {
		return setLocal(
			this.resources,
			library("ADD_RESOURCE", local(this.resources), value, boolean(isAsync))
		);
	}

	/**
	 * Makes the functions a scope declares, before its statements run.
	 * @param {number[]} statements the scope's statements
	 * @param {Code[]} steps where their code goes
	 * @returns {void}
	 */
	hoist(statements, steps) {
		const { site } = this;
		for (let statement of statements) {
			if (
				site.type(statement) === NodeType.ExportNamedDeclaration ||
				site.type(statement) === NodeType.ExportDefaultDeclaration
			) {
				statement = fieldOf(site, Field.declaration, statement);
				if (statement === 0) continue;
			}
			while (site.type(statement) === NodeType.LabeledStatement) {
				statement = fieldOf(site, Field.body, statement);
			}
			if (site.type(statement) !== NodeType.FunctionDeclaration) continue;
			const id = fieldOf(site, Field.id, statement);
			if (id === 0) {
				steps.push(
					this.writeDefault(
						this.closure(
							this.lowerFunction(statement, "default"),
							this.program.string("default")
						)
					)
				);
				continue;
			}
			const reference = this.referenceOf(id);
			const made = this.closure(
				this.lowerFunction(statement, site.name(id)),
				this.program.string(site.name(id))
			);
			steps.push(
				this.isDeclaredAround(this.scope)
					? this.writeAround(site.name(id), made)
					: this.writeReference({ ...reference, objects: [] }, made, true)
			);
		}
	}

	/**
	 * @param {Code} value what a module's `export default` gives
	 * @returns {Code} what sets it
	 */
	writeDefault(value) {
		const { scope } = this.info;
		return this.writeVariable(
			/** @type {Variable} */ (scope.variables.get(DEFAULT_NAME)),
			scope,
			value
		);
	}

	/**
	 * @param {number} node a statement
	 * @returns {Code} what it does
	 */
	statement(node) {
		/** @type {Code[]} */
		const steps = [];
		if (node !== 0) this.lowerStatement(node, steps);
		return seq(steps);
	}

	/**
	 * A statement's body: one that is a function has a block of its own.
	 * @param {number} node a statement, `0` for none
	 * @returns {Code} what it does
	 */
	body(node) {
		if (node === 0 || this.site.type(node) !== NodeType.FunctionDeclaration) {
			return this.statement(node);
		}
		const scope = this.file.analysis.scopes.get(node);
		if (scope === undefined) return this.statement(node);
		const outer = this.scope;
		const steps = this.enter(scope);
		this.lowerStatements([node], steps);
		this.scope = outer;
		return seq(steps);
	}

	/**
	 * @param {number} node a statement
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerStatement(node, steps) {
		const before = position;
		position = this.site.start(node);
		this.lowerStatementItself(node, steps);
		position = before;
	}

	/**
	 * @param {number} node a statement
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerStatementItself(node, steps) {
		const { site } = this;
		const type = site.type(node);
		const names = this.labels;
		if (type !== NodeType.LabeledStatement) this.labels = [];
		switch (type) {
			case NodeType.ExpressionStatement: {
				const value = this.lower(fieldOf(site, Field.expression, node));
				if (this.completion === -1) steps.push(drop(value));
				else steps.push(...this.complete(value));
				return;
			}
			case NodeType.EmptyStatement:
			case NodeType.DebuggerStatement:
			case NodeType.ImportDeclaration:
			case NodeType.ExportAllDeclaration:
				return;
			case NodeType.ExportNamedDeclaration: {
				const declaration = fieldOf(site, Field.declaration, node);
				if (declaration !== 0) this.lowerStatement(declaration, steps);
				return;
			}
			case NodeType.ExportDefaultDeclaration: {
				const declaration = fieldOf(site, Field.declaration, node);
				if (!isNameless(site, declaration)) {
					this.lowerStatement(declaration, steps);
				} else if (site.type(declaration) !== NodeType.FunctionDeclaration) {
					const name = this.program.string("default");
					steps.push(
						this.writeDefault(
							site.type(declaration) === NodeType.ClassDeclaration
								? this.lowerClass(declaration, name)
								: this.lowerNamed(declaration, name, "default")
						)
					);
				}
				return;
			}
			case NodeType.VariableDeclaration:
				this.lowerDeclaration(node, steps);
				return;
			case NodeType.FunctionDeclaration: {
				const id = fieldOf(site, Field.id, node);
				const reference = this.referenceOf(id);
				const { variable } = reference;
				if (variable !== null && isCopied(variable)) {
					let body = /** @type {Scope} */ (variable.scope.parent);
					const owner = variable.scope.owner.body;
					while (body !== owner && body.parent !== null) body = body.parent;
					const outerVariable = body.variables.get(variable.name);
					this.escape(variable);
					const value = this.readVariable(variable, this.scope);
					steps.push(
						this.isDeclaredAround(body)
							? this.writeAround(variable.name, value)
							: this.file.unit.goal === "script" &&
								  variable.scope.owner.kind === "program"
								? this.writeReference(
										{ ...reference, variable: null, objects: [] },
										value
									)
								: this.writeVariable(
										/** @type {Variable} */ (outerVariable),
										this.scope,
										value
									)
					);
				}
				return;
			}
			case NodeType.ClassDeclaration: {
				const id = fieldOf(site, Field.id, node);
				steps.push(
					this.writeReference(
						this.referenceOf(id),
						this.lowerClass(node, this.program.string(site.name(id))),
						true
					)
				);
				return;
			}
			case NodeType.ReturnStatement: {
				const argument = fieldOf(site, Field.argument, node);
				if (argument === 0) this.returnRaw(undefinedCode(), steps);
				else this.returnValue(this.lower(argument), steps);
				return;
			}
			case NodeType.ThrowStatement:
				steps.push(
					code("throw", {
						items: [this.lower(fieldOf(site, Field.argument, node))]
					})
				);
				return;
			case NodeType.BlockStatement: {
				const scope = /** @type {Scope} */ (
					this.file.analysis.scopes.get(node)
				);
				const outer = this.scope;
				steps.push(...this.enter(scope));
				this.lowerStatements(listOf(site, Field.body, node), steps);
				this.scope = outer;
				return;
			}
			case NodeType.IfStatement: {
				const links = this.elsesOf(node);
				const isLong = links.length > LONGEST_CHAIN;
				const done = isLong ? this.program.label("else") : "";
				/** @type {Code[]} */
				const parts = [];
				// Side by side rather than each in the last one's `else`.
				for (const link of isLong ? links.slice(0, -1) : []) {
					parts.push(
						...this.complete(undefinedCode()),
						when(
							truth(this.lower(fieldOf(site, Field.test, link))),
							seq([
								this.body(fieldOf(site, Field.consequent, link)),
								jump(done)
							])
						)
					);
				}
				if (isLong) {
					this.lowerStatement(links[links.length - 1], parts);
					steps.push(block(done, seq(parts)));
					return;
				}
				steps.push(...this.complete(undefinedCode()));
				const alternate = fieldOf(site, Field.alternate, node);
				const test = truth(this.lower(fieldOf(site, Field.test, node)));
				const then = this.body(fieldOf(site, Field.consequent, node));
				steps.push(
					alternate === 0
						? when(test, then)
						: when(test, then, this.body(alternate))
				);
				return;
			}
			case NodeType.LabeledStatement: {
				const name = site.name(fieldOf(site, Field.label, node));
				const body = fieldOf(site, Field.body, node);
				/** @type {Target} */
				const target = {
					kind: "block",
					label: this.program.label(name),
					names: new Set([name])
				};
				this.targets.push(target);
				this.labels = [...names, name];
				const inner = this.body(body);
				this.labels = [];
				this.targets.pop();
				steps.push(block(target.label, inner));
				return;
			}
			case NodeType.BreakStatement:
			case NodeType.ContinueStatement: {
				const label = fieldOf(site, Field.label, node);
				const name = label === 0 ? "" : site.name(label);
				const isBreak = type === NodeType.BreakStatement;
				for (let i = this.targets.length - 1; i >= 0; i--) {
					const target = this.targets[i];
					const fits = isBreak
						? name === ""
							? target.kind === "loop"
							: target.kind === "block" && target.names.has(name)
						: target.kind === "continue" &&
							(name === "" || target.names.has(name));
					if (fits) {
						this.leaveTo(target, steps);
						return;
					}
				}
				throw this.file.refusal("this jump", node);
			}
			case NodeType.ForStatement:
				steps.push(...this.complete(undefinedCode()));
				this.lowerFor(node, names, steps);
				return;
			case NodeType.WhileStatement: {
				steps.push(...this.complete(undefinedCode()));
				const again = this.program.label("again");
				steps.push(
					this.looping(names, (body, next) =>
						loop(
							again,
							when(
								truth(this.lower(fieldOf(site, Field.test, node))),
								seq([next(fieldOf(site, Field.body, node)), jump(again)])
							)
						)
					)
				);
				return;
			}
			case NodeType.DoWhileStatement: {
				steps.push(...this.complete(undefinedCode()));
				const again = this.program.label("again");
				steps.push(
					this.looping(names, (body, next) =>
						loop(
							again,
							seq([
								next(fieldOf(site, Field.body, node)),
								when(
									truth(this.lower(fieldOf(site, Field.test, node))),
									jump(again)
								)
							])
						)
					)
				);
				return;
			}
			case NodeType.ForInStatement:
				steps.push(...this.complete(undefinedCode()));
				this.lowerForIn(node, names, steps);
				return;
			case NodeType.ForOfStatement:
				steps.push(...this.complete(undefinedCode()));
				this.lowerForOf(node, names, steps);
				return;
			case NodeType.SwitchStatement:
				steps.push(...this.complete(undefinedCode()));
				this.lowerSwitch(node, steps);
				return;
			case NodeType.TryStatement:
				steps.push(...this.complete(undefinedCode()));
				this.lowerTry(node, steps);
				return;
			case NodeType.WithStatement: {
				steps.push(...this.complete(undefinedCode()));
				const scope = /** @type {Scope} */ (
					this.file.analysis.scopes.get(node)
				);
				const object = this.lower(fieldOf(site, Field.object, node));
				const held = this.local();
				const outer = this.scope;
				steps.push(
					setLocal(held, run("toObject", object)),
					...this.enter(scope),
					this.writeVariable(
						/** @type {Variable} */ (scope.variables.get("%object")),
						scope,
						local(held)
					),
					this.body(fieldOf(site, Field.body, node))
				);
				this.scope = outer;
				return;
			}
		}
		throw this.file.refusal(
			Object.keys(NodeType).find(
				(name) => NodeType[/** @type {keyof typeof NodeType} */ (name)] === type
			) || "this statement",
			node
		);
	}

	/**
	 * @param {number} node a declaration
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerDeclaration(node, steps) {
		const { site } = this;
		const kind = site.textOf(Part.kind, node);
		const isUsing = kind === "using" || kind === "await using";
		for (const declarator of listOf(site, Field.declarations, node)) {
			const id = fieldOf(site, Field.id, declarator);
			const init = fieldOf(site, Field.init, declarator);
			if (init === 0) {
				if (kind === "let") {
					this.bindPattern(id, undefinedCode(), true, steps);
				}
				continue;
			}
			if (site.type(id) === NodeType.Identifier) {
				const name = site.name(id);
				const given = this.file.unit.isLibrary
					? name.split(OWNER_MARK, 1)[0]
					: name;
				let value = this.lowerNamed(init, this.program.string(given), given);
				if (isUsing) {
					const resource = this.local();
					steps.push(
						setLocal(resource, value),
						this.addResource(local(resource), kind === "await using")
					);
					value = local(resource);
				}
				// A `var` inside `with` may be the object's property.
				steps.push(
					this.writeReference(this.referenceOf(id), value, kind !== "var")
				);
				continue;
			}
			const isBinding = kind !== "var";
			const tuple = isUsing ? null : this.bindTuple(id, init, isBinding);
			if (tuple === null) {
				const made = this.lower(init);
				this.patternSource = this.calleeText(init);
				this.bindPattern(id, made, isBinding, steps);
			} else {
				steps.push(...tuple.slice(0, -1));
			}
		}
	}

	/**
	 * A loop: where `break` and `continue` go in its body.
	 * @param {string[]} names the labels before it
	 * @param {(target: Target, body: (node: number) => Code) => Code} make makes the loop, given what lowers its body
	 * @returns {Code} the loop
	 */
	looping(names, make) {
		/** @type {Target} */
		const target = {
			kind: "loop",
			label: this.program.label("break"),
			names: new Set()
		};
		this.targets.push(target);
		const made = make(target, (node) => this.continuing(names, node));
		this.targets.pop();
		return block(target.label, made);
	}

	/**
	 * @param {string[]} names the labels before a loop
	 * @param {number} node the loop's body
	 * @returns {Code} what it does, up to where `continue` goes
	 */
	continuing(names, node) {
		/** @type {Target} */
		const target = {
			kind: "continue",
			label: this.program.label("continue"),
			names: new Set(names)
		};
		this.targets.push(target);
		const body = this.body(node);
		this.targets.pop();
		return block(target.label, body);
	}

	/**
	 * @param {number} node a `for` statement
	 * @param {string[]} names the labels before it
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerFor(node, names, steps) {
		const { site } = this;
		const scope = /** @type {Scope} */ (this.file.analysis.scopes.get(node));
		const outer = this.scope;
		steps.push(...this.enter(scope));
		const init = fieldOf(site, Field.init, node);
		this.lowerDisposing(init === 0 ? [] : [init], steps, (inner) => {
			this.lowerForSteps(node, scope, names, inner);
		});
		this.scope = outer;
	}

	/**
	 * @param {number} node a `for` statement
	 * @param {Scope} scope its scope, just entered
	 * @param {string[]} names the labels before it
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerForSteps(node, scope, names, steps) {
		const { site } = this;
		const init = fieldOf(site, Field.init, node);
		if (init !== 0) {
			if (site.type(init) === NodeType.VariableDeclaration) {
				this.lowerDeclaration(init, steps);
			} else {
				steps.push(drop(this.lower(init)));
			}
		}
		// Each iteration has variables of its own, when a closure may keep them.
		const renew =
			scope.captures > 0 &&
			[...scope.variables.values()].some(({ kind }) => kind === "let")
				? [setLocal(scope.local, run("nextScope", local(scope.local)))]
				: [];
		steps.push(...renew);
		const again = this.program.label("again");
		steps.push(
			this.looping(names, (target, body) => {
				const test = fieldOf(site, Field.test, node);
				const update = fieldOf(site, Field.update, node);
				/** @type {Code[]} */
				const once = [
					body(fieldOf(site, Field.body, node)),
					...renew,
					...(update === 0 ? [] : [drop(this.lower(update))]),
					jump(again)
				];
				return loop(
					again,
					test === 0 ? seq(once) : when(truth(this.lower(test)), seq(once))
				);
			})
		);
	}

	/**
	 * Gives a loop's variable an iteration's value.
	 * @param {number} node a `for…in` or `for…of` statement
	 * @param {Code} value the value
	 * @param {Code[]} steps where the code goes
	 * @returns {void}
	 */
	bindLoop(node, value, steps) {
		const { site } = this;
		const left = fieldOf(site, Field.left, node);
		if (site.type(left) !== NodeType.VariableDeclaration) {
			this.bindPattern(left, value, false, steps);
			return;
		}
		const kind = site.textOf(Part.kind, left);
		if (kind === "using" || kind === "await using") {
			steps.push(this.addResource(value, kind === "await using"));
		}
		this.bindPattern(
			fieldOf(site, Field.id, fieldOf(site, Field.declarations, left)),
			value,
			kind !== "var",
			steps
		);
	}

	/**
	 * @param {number} node a `for…in` or `for…of` statement
	 * @returns {Code} what it iterates, evaluated where the loop's names are not yet bound
	 */
	iterated(node) {
		const { site } = this;
		const before = this.file.analysis.scopes.get(
			fieldOf(site, Field.left, node)
		);
		const right = fieldOf(site, Field.right, node);
		if (before === undefined) return this.lower(right);
		const outer = this.scope;
		const steps = this.enter(before);
		steps.push(this.lower(right));
		this.scope = outer;
		return valueOf(...steps);
	}

	/**
	 * @param {number} node a `for…in` statement
	 * @param {string[]} names the labels before it
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerForIn(node, names, steps) {
		const { site } = this;
		const left = fieldOf(site, Field.left, node);
		const scope = /** @type {Scope} */ (this.file.analysis.scopes.get(node));
		if (site.type(left) === NodeType.VariableDeclaration) {
			// Annex B: `for (var a = 1 in object)`.
			const declarator = fieldOf(site, Field.declarations, left);
			if (fieldOf(site, Field.init, declarator) !== 0) {
				this.lowerDeclaration(left, steps);
			}
		}
		const object = this.local();
		const keys = this.local();
		const index = this.local();
		const key = this.local();
		const again = this.program.label("again");
		steps.push(
			setLocal(object, this.iterated(node)),
			setLocal(keys, library("ENUMERATE", local(object))),
			setLocal(index, number(0)),
			this.looping(names, (target, body) => {
				const outer = this.scope;
				/** @type {Code[]} */
				const once = this.enter(scope);
				this.bindLoop(node, local(key), once);
				once.push(body(fieldOf(site, Field.body, node)));
				this.scope = outer;
				return loop(
					again,
					when(
						code("less", {
							items: [local(index), this.member(local(keys), "length")]
						}),
						seq([
							setLocal(
								key,
								code("getIndex", { items: [local(keys), local(index)] })
							),
							setLocal(
								index,
								code("binary", {
									name: "+",
									items: [local(index), number(1)]
								})
							),
							// One deleted before its turn is left out.
							when(run("isStillIn", local(key), local(object)), seq(once)),
							jump(again)
						])
					)
				);
			})
		);
	}

	/**
	 * @param {number} node a `for…of` statement
	 * @param {string[]} names the labels before it
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerForOf(node, names, steps) {
		const { site } = this;
		const scope = /** @type {Scope} */ (this.file.analysis.scopes.get(node));
		const isAsync = site.flag(Flag.await, node);
		const iterator = this.local();
		const value = this.local();
		const again = this.program.label("again");
		// The names bound, where each step stands.
		let bound = fieldOf(site, Field.left, node);
		if (site.type(bound) === NodeType.VariableDeclaration) {
			const [declarator] = listOf(site, Field.declarations, bound);
			bound = fieldOf(site, Field.id, declarator);
		}
		steps.push(
			setLocal(
				iterator,
				standing(site.start(fieldOf(site, Field.right, node)), () =>
					isAsync
						? library(
								"START_ASYNC_ITERATOR",
								this.iterated(node),
								this.program.string(
									this.calleeText(fieldOf(site, Field.right, node))
								)
							)
						: run("startIterator", this.iterated(node))
				)
			),
			this.looping(names, (target, body) => {
				/** @type {Code[]} */
				const step = [];
				const before = position;
				position = site.start(bound);
				if (isAsync) {
					step.push(
						setLocal(
							value,
							this.await(
								this.call(
									run("iteratorMethod", local(iterator)),
									run("iteratorTarget", local(iterator)),
									[]
								)
							)
						),
						this.checkObject(local(value)),
						when(truth(this.member(local(value), "done")), jump(target.label)),
						setLocal(value, this.member(local(value), "value"))
					);
				} else {
					step.push(
						setLocal(value, run("stepIterator", local(iterator))),
						when(same(local(value), holeCode()), jump(target.label))
					);
				}
				position = before;
				step.push(
					this.closing(
						iterator,
						target,
						(inner) => {
							const outer = this.scope;
							inner.push(...this.enter(scope));
							this.lowerDisposing(
								[fieldOf(site, Field.left, node)],
								inner,
								(once) => {
									this.bindLoop(node, local(value), once);
									once.push(body(fieldOf(site, Field.body, node)));
								}
							);
							this.scope = outer;
						},
						false,
						isAsync
					),
					jump(again)
				);
				return loop(again, seq(step));
			})
		);
	}

	/**
	 * @param {number} node a `switch` statement
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerSwitch(node, steps) {
		const { site } = this;
		const value = this.local();
		steps.push(
			setLocal(value, this.lower(fieldOf(site, Field.discriminant, node)))
		);
		const scope = /** @type {Scope} */ (this.file.analysis.scopes.get(node));
		const outer = this.scope;
		steps.push(...this.enter(scope));
		const cases = listOf(site, Field.cases, node);
		for (const item of cases) {
			this.hoist(listOf(site, Field.consequent, item), steps);
		}
		/** @type {Target} */
		const target = {
			kind: "loop",
			label: this.program.label("switch"),
			names: new Set()
		};
		const labels = cases.map(() => this.program.label("case"));
		// One that runs nothing itself goes where the next one does.
		for (let i = cases.length - 2; i >= 0; i--) {
			if (site.fieldCount(Field.consequent, cases[i]) === 0) {
				labels[i] = labels[i + 1];
			}
		}
		const bodies = [...cases.entries()].filter(
			([i]) => labels[i] !== labels[i + 1]
		);
		// Each clause goes around those before it, so many take turns: the place of
		// the one to start at is found first.
		const isLong = bodies.length > LONGEST_CHAIN * 4;
		const start = isLong ? this.local() : -1;
		const found = this.program.label("found");
		const places = new Map(bodies.map(([i], place) => [labels[i], place]));
		places.set(target.label, bodies.length);
		const goTo = (/** @type {string} */ label) =>
			isLong
				? seq([
						setLocal(start, number(/** @type {number} */ (places.get(label)))),
						jump(found)
					])
				: jump(label);
		/** @type {Code[]} */
		const tests = [];
		let otherwise = target.label;
		for (const [i, item] of cases.entries()) {
			const test = fieldOf(site, Field.test, item);
			if (test === 0) {
				otherwise = labels[i];
				continue;
			}
			tests.push(
				when(
					code("equals", { items: [local(value), this.lower(test)] }),
					goTo(labels[i])
				)
			);
		}
		tests.push(goTo(otherwise));
		this.targets.push(target);
		const lowerBodies = (
			/** @type {[number, number][]} */ from,
			/** @type {Code} */ before
		) => {
			let made = before;
			for (const [i, item] of from) {
				/** @type {Code[]} */
				const body = [block(labels[i], made)];
				for (const statement of listOf(site, Field.consequent, item)) {
					this.lowerStatement(statement, body);
				}
				made = seq(body);
			}
			return made;
		};
		/** @type {Code} */
		let made;
		if (isLong) {
			const parts = [block(found, seq(tests))];
			for (let from = 0; from < bodies.length; from += LONGEST_CHAIN) {
				const turn = bodies.slice(from, from + LONGEST_CHAIN);
				const jumps = turn.map(([i], at) =>
					at === 0
						? jump(labels[i])
						: when(
								code("equals", { items: [local(start), number(from + at)] }),
								jump(labels[i])
							)
				);
				// Its first clause also follows the last turn's.
				jumps.push(/** @type {Code} */ (jumps.shift()));
				parts.push(
					when(
						code("less", {
							items: [local(start), number(from + turn.length)]
						}),
						lowerBodies(turn, seq(jumps))
					)
				);
			}
			made = seq(parts);
		} else {
			made = lowerBodies(bodies, seq(tests));
		}
		this.targets.pop();
		steps.push(block(target.label, made));
		this.scope = outer;
	}

	/**
	 * @param {number} node a `try` statement
	 * @param {Code[]} steps where its code goes
	 * @returns {void}
	 */
	lowerTry(node, steps) {
		const { site } = this;
		const handler = fieldOf(site, Field.handler, node);
		const finalizer = fieldOf(site, Field.finalizer, node);
		const guarded = (/** @type {Code[]} */ into) => {
			const body = this.statement(fieldOf(site, Field.block, node));
			if (handler === 0) {
				into.push(body);
				return;
			}
			const thrown = this.local();
			const scope = /** @type {Scope} */ (
				this.file.analysis.scopes.get(handler)
			);
			const outer = this.scope;
			const caught = this.enter(scope);
			const param = fieldOf(site, Field.param, handler);
			if (param !== 0) this.bindPattern(param, local(thrown), true, caught);
			caught.push(...this.complete(undefinedCode()));
			this.lowerStatement(fieldOf(site, Field.body, handler), caught);
			this.scope = outer;
			into.push(code("try", { index: thrown, items: [body, seq(caught)] }));
		};
		if (finalizer === 0) {
			guarded(steps);
			return;
		}
		steps.push(
			this.protect(guarded, (mode, after) => {
				// Its own value counts only where it leaves by itself.
				const held = this.completion === -1 ? -1 : this.local();
				if (held !== -1) {
					after.push(
						setLocal(held, local(this.completion)),
						...this.complete(undefinedCode())
					);
				}
				after.push(this.statement(finalizer));
				if (held !== -1) after.push(...this.complete(local(held)));
			})
		);
	}

	// Expressions

	/**
	 * @param {number} node an expression
	 * @returns {Code} its value
	 */
	lower(node) {
		// Not `standing`: code made at run time is lowered here too, each node of it.
		const before = position;
		position = this.site.start(node);
		const made = this.lowerExpression(node);
		position = before;
		return made;
	}

	/**
	 * @param {number} node an expression
	 * @returns {Code} its value
	 */
	lowerExpression(node) {
		const { site } = this;
		const type = site.type(node);
		switch (type) {
			case NodeType.Identifier:
				return this.readReference(this.referenceOf(node));
			case NodeType.Literal:
				return this.lowerLiteral(node);
			case NodeType.ThisExpression:
				return this.hidden("this");
			case NodeType.ParenthesizedExpression:
				return this.lower(fieldOf(site, Field.expression, node));
			case NodeType.TemplateLiteral:
				return this.lowerTemplate(node);
			case NodeType.TaggedTemplateExpression:
				return this.lowerCall(node);
			case NodeType.SequenceExpression: {
				const items = listOf(site, Field.expressions, node).map((item) =>
					this.lower(item)
				);
				const last = /** @type {Code} */ (items.pop());
				return valueOf(...items.map(drop), last);
			}
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				return this.lowerNamed(node, null, "");
			case NodeType.ClassExpression: {
				const id = fieldOf(site, Field.id, node);
				return this.lowerClass(
					node,
					this.program.string(id === 0 ? "" : site.name(id))
				);
			}
			case NodeType.UnaryExpression:
				return this.lowerUnary(node);
			case NodeType.UpdateExpression:
				return this.lowerUpdate(node);
			case NodeType.BinaryExpression:
				return this.lowerBinary(node);
			case NodeType.LogicalExpression:
				return this.lowerLinks(
					this.linksOf(node, Field.left),
					Field.left,
					(link, left) =>
						code("logical", {
							name: /** @type {string} */ (site.textOf(Part.operator, link)),
							items: [left, this.lower(fieldOf(site, Field.right, link))]
						})
				);
			case NodeType.ConditionalExpression:
				return this.lowerConditional(node);
			case NodeType.AssignmentExpression:
				return this.lowerAssignment(node);
			case NodeType.ArrayExpression:
				return this.lowerArray(listOf(site, Field.elements, node));
			case NodeType.ObjectExpression:
				return this.lowerObject(node);
			case NodeType.CallExpression:
			case NodeType.NewExpression: {
				const held = this.known.get(node);
				return held === undefined ? this.lowerCall(node) : local(held);
			}
			case NodeType.MemberExpression: {
				const object = fieldOf(site, Field.object, node);
				if (site.type(object) === NodeType.Super) {
					const place = this.place(node);
					const read = place.read();
					return valueOf(...place.before, read);
				}
				return this.lowerLinks(
					this.linksOf(node, Field.object),
					Field.object,
					(link, value) => this.readMember(link, this.optional(link, value))
				);
			}
			case NodeType.ChainExpression:
				return this.chained(undefinedCode(), () =>
					this.lower(fieldOf(site, Field.expression, node))
				);
			case NodeType.YieldExpression: {
				const argument = fieldOf(site, Field.argument, node);
				if (site.flag(Flag.delegate, node)) return this.delegate(argument);
				const value = argument === 0 ? undefinedCode() : this.lower(argument);
				return this.yield(
					this.info.isAsync ? this.await(value) : value,
					STOP_YIELD
				);
			}
			case NodeType.AwaitExpression:
				return this.await(this.lower(fieldOf(site, Field.argument, node)));
			case NodeType.MetaProperty:
				if (site.name(fieldOf(site, Field.meta, node)) === "new") {
					return this.hidden("new.target");
				}
				return code("static", {
					index: this.file.meta(),
					items: [this.lowerMeta()]
				});
			case NodeType.ImportExpression: {
				this.file.isImporting = true;
				const options = fieldOf(site, Field.options, node);
				return library(
					"IMPORT",
					this.lower(fieldOf(site, Field.source, node)),
					options === 0 ? undefinedCode() : this.lower(options),
					number(this.file.place),
					number(phaseOf(site, node))
				);
			}
		}
		throw this.file.refusal(
			Object.keys(NodeType).find(
				(name) => NodeType[/** @type {keyof typeof NodeType} */ (name)] === type
			) || "this expression",
			node
		);
	}

	/**
	 * Lowers an optional chain, which gives a value where a link is missing.
	 * @param {Code} missing that value
	 * @param {() => Code} make lowers what the chain holds
	 * @returns {Code} its value
	 */
	chained(missing, make) {
		const outer = this.chain;
		const label = this.program.label("chain");
		const result = this.local();
		this.chain = { label, result };
		const value = make();
		this.chain = outer;
		return valueOf(
			setLocal(result, missing),
			block(label, setLocal(result, value)),
			local(result)
		);
	}

	/**
	 * @param {number} node a link of a chain
	 * @param {Code} value what it reads or calls
	 * @returns {Code} it, leaving the chain when the link is optional and it is missing
	 */
	optional(node, value) {
		if (!this.site.flag(Flag.optional, node) || this.chain === null) {
			return value;
		}
		const held = this.local();
		return valueOf(
			setLocal(held, value),
			when(run("isNullish", local(held)), jump(this.chain.label)),
			local(held)
		);
	}

	/**
	 * @param {number} node a literal
	 * @returns {Code} its value
	 */
	lowerLiteral(node) {
		const { site } = this;
		const value = site.value(node);
		if (typeof value === "string") return this.program.string(value);
		if (typeof value === "boolean") return boolean(value);
		const raw = /** @type {string} */ (site.textOf(Part.raw, node));
		if (typeof value === "number") {
			// The parser adds up digits of another base, each time rounded.
			return number(
				value > Number.MAX_SAFE_INTEGER && /^0[box]/i.test(raw)
					? Number(raw.replace(/_/g, ""))
					: value
			);
		}
		if (raw === "null") return nullCode();
		if (raw.startsWith("/")) {
			const end = raw.lastIndexOf("/");
			const source = this.program.string(raw.slice(1, end));
			const flags = this.program.string(raw.slice(end + 1));
			return run(
				"newRegExp",
				source,
				flags,
				this.once(run("compilePattern", source, flags))
			);
		}
		return this.once(
			run(
				"bigIntOfText",
				this.program.string(raw.slice(0, -1).replace(/_/g, ""))
			)
		);
	}

	/**
	 * @param {Code} value what makes a value
	 * @returns {Code} that value, made the first time it is read and kept
	 */
	once(value) {
		return code("static", { index: this.program.statics++, items: [value] });
	}

	/**
	 * @param {number} node a template
	 * @returns {Code} the string
	 */
	lowerTemplate(node) {
		const { site } = this;
		const quasis = listOf(site, Field.quasis, node);
		const expressions = listOf(site, Field.expressions, node);
		const textAt = (/** @type {number} */ i) =>
			/** @type {{ cooked: string }} */ (site.value(quasis[i])).cooked;
		/** @type {Code} */
		let text = this.program.string(textAt(0));
		for (const [i, expression] of expressions.entries()) {
			// V8 has no place of its own for a variable.
			const place =
				site.type(expression) === NodeType.Identifier
					? position
					: site.start(expression);
			const value = standing(place, () =>
				run("toText", this.lower(expression))
			);
			text = run("join", text, value);
			if (textAt(i + 1) !== "") {
				text = run("join", text, this.program.string(textAt(i + 1)));
			}
		}
		return text;
	}

	/**
	 * @param {number} node a tagged template's template
	 * @returns {Code} the object its tag is called with first
	 */
	templateObject(node) {
		const { site } = this;
		const cooked = this.local();
		const raw = this.local();
		/** @type {Code[]} */
		const steps = [
			setLocal(cooked, run("newArray", int(0), int(0))),
			setLocal(raw, run("newArray", int(0), int(0)))
		];
		for (const quasi of listOf(site, Field.quasis, node)) {
			const value = /** @type {{ cooked: string | null, raw: string }} */ (
				site.value(quasi)
			);
			steps.push(
				run(
					"push",
					local(cooked),
					typeof value.cooked === "string"
						? this.program.string(value.cooked)
						: undefinedCode()
				),
				run("push", local(raw), this.program.string(value.raw))
			);
		}
		steps.push(library("NEW_TEMPLATE", local(cooked), local(raw)));
		return this.once(valueOf(...steps));
	}

	/**
	 * @param {number} node a unary expression
	 * @returns {Code} its value
	 */
	lowerUnary(node) {
		const { site } = this;
		const operator = site.textOf(Part.operator, node);
		const argument = fieldOf(site, Field.argument, node);
		if (operator === "delete") return this.lowerDelete(argument);
		if (operator === "typeof") {
			if (site.type(argument) === NodeType.Identifier) {
				const reference = this.referenceOf(argument);
				if (reference.variable === null && reference.name !== "undefined") {
					// A name nothing has is no error here.
					const global = code("global", {
						items: [this.program.string(reference.name)],
						isValue: false
					});
					if (reference.objects.length === 0) return run("typeOf", global);
					const { before, target } = this.resolveWith(reference);
					return valueOf(
						before,
						run("typeOf", this.readResolved(reference, target, global))
					);
				}
			}
			return run("typeOf", this.lower(argument));
		}
		const value = this.lower(argument);
		if (operator === "void") return valueOf(drop(value), undefinedCode());
		if (operator === "!") return code("not", { items: [truth(value)] });
		if (operator === "-" && value.op === "number") {
			return number(-(/** @type {number} */ (value.index)));
		}
		return code("unary", {
			name: /** @type {string} */ (operator),
			items: [value]
		});
	}

	/**
	 * @param {number} node what `delete` is given
	 * @returns {Code} whether it is gone
	 */
	lowerDelete(node) {
		const { site } = this;
		const type = site.type(node);
		if (type === NodeType.ParenthesizedExpression) {
			return this.lowerDelete(fieldOf(site, Field.expression, node));
		}
		if (type === NodeType.ChainExpression) {
			return this.chained(boolean(true), () =>
				this.lowerDelete(fieldOf(site, Field.expression, node))
			);
		}
		if (type === NodeType.Identifier) {
			const reference = this.referenceOf(node);
			let value = boolean(false);
			if (reference.variable === null) {
				value = run(
					"deleteProperty",
					run("intrinsic", int(8)),
					this.key(reference.name),
					int(0)
				);
			}
			for (let i = reference.objects.length - 1; i >= 0; i--) {
				const object = this.readVariable(reference.objects[i], this.scope);
				value = choose(
					truth(
						library("HAS_IN_WITH", object, this.program.string(reference.name))
					),
					run("deleteProperty", object, this.key(reference.name), int(0)),
					value
				);
			}
			return value;
		}
		if (type !== NodeType.MemberExpression) {
			return valueOf(drop(this.lower(node)), boolean(true));
		}
		const object = fieldOf(site, Field.object, node);
		const property = fieldOf(site, Field.property, node);
		if (site.type(object) === NodeType.Super) {
			return valueOf(
				drop(this.hidden("this")),
				...(site.flag(Flag.computed, node) ? [drop(this.lower(property))] : []),
				this.fail(FAIL_BAD_TARGET),
				undefinedCode()
			);
		}
		const strict = int(this.info.strict ? 1 : 0);
		const target = this.optional(node, this.lower(object));
		return site.flag(Flag.computed, node)
			? run("deleteValue", target, this.lower(property), strict)
			: run("deleteProperty", target, this.key(site.name(property)), strict);
	}

	/**
	 * @param {number} node `++` or `--`
	 * @returns {Code} its value
	 */
	lowerUpdate(node) {
		const { site } = this;
		const operator = site.textOf(Part.operator, node);
		const place = this.place(fieldOf(site, Field.argument, node));
		const read = place.read();
		const old = this.local();
		const step = code("unary", {
			name: /** @type {string} */ (operator),
			items: [local(old)]
		});
		if (site.flag(Flag.prefix, node)) {
			return valueOf(
				...place.before,
				setLocal(old, code("numeric", { items: [read] })),
				setLocal(old, step),
				place.write(local(old)),
				local(old)
			);
		}
		return valueOf(
			...place.before,
			setLocal(old, code("numeric", { items: [read] })),
			place.write(step),
			local(old)
		);
	}

	/**
	 * @param {number} node a binary expression
	 * @returns {Code} its value
	 */
	lowerBinary(node) {
		const { site } = this;
		const left = fieldOf(site, Field.left, node);
		if (site.type(left) === NodeType.PrivateIdentifier) {
			return run(
				"isPrivateIn",
				this.lower(fieldOf(site, Field.right, node)),
				this.readBound(this.referenceOf(left))
			);
		}
		return this.lowerLinks(
			this.linksOf(node, Field.left),
			Field.left,
			(link, value) =>
				standing(this.after(fieldOf(site, Field.left, link)), () =>
					code("binary", {
						name: /** @type {string} */ (site.textOf(Part.operator, link)),
						items: [value, this.lower(fieldOf(site, Field.right, link))]
					})
				)
		);
	}

	/**
	 * @param {number} node an operator or a member
	 * @param {number} field what holds its first operand
	 * @returns {number[]} it, then each like it down the first operands
	 */
	linksOf(node, field) {
		const { site } = this;
		const type = site.type(node);
		/** @type {number[]} */
		const links = [];
		let at = node;
		while (site.type(at) === type) {
			const first = fieldOf(site, field, at);
			// These are lowered with what they belong to.
			if (
				links.length > 0 &&
				(site.type(first) === NodeType.PrivateIdentifier ||
					site.type(first) === NodeType.Super)
			) {
				break;
			}
			links.push(at);
			at = first;
		}
		return links;
	}

	/**
	 * Lowers a chain of operators or members, whose parts are kept in locals in
	 * between where it is long: nothing that reads code may go too deep.
	 * @param {number[]} links what `linksOf` found
	 * @param {number} field what holds their first operands
	 * @param {(link: number, first: Code) => Code} make lowers one, given its first operand
	 * @returns {Code} the value
	 */
	lowerLinks(links, field, make) {
		/** @type {Code[]} */
		const steps = [];
		const last = links.length - 1;
		let value = this.lower(fieldOf(this.site, field, links[last]));
		for (let i = last; i >= 0; i--) {
			value = make(links[i], value);
			if (i > 0 && (last - i) % LONGEST_CHAIN === LONGEST_CHAIN - 1) {
				const held = this.local();
				steps.push(setLocal(held, value), hold(held));
				value = local(held);
			}
		}
		return valueOf(...steps, value);
	}

	/**
	 * Finds where a long chain of calls is cut in two, each on what the one before
	 * it returned.
	 * @param {number} node a call
	 * @returns {number} the call to make first, `0` when the chain is short
	 */
	farCall(node) {
		const { site } = this;
		let at = node;
		for (let left = LONGEST_CHAIN; left > 0;) {
			const type = site.type(at);
			if (this.known.has(at)) return 0;
			if (type === NodeType.CallExpression) {
				at = fieldOf(site, Field.callee, at);
				left--;
			} else if (type === NodeType.MemberExpression) {
				at = fieldOf(site, Field.object, at);
			} else {
				return 0;
			}
		}
		while (site.type(at) === NodeType.MemberExpression) {
			at = fieldOf(site, Field.object, at);
		}
		return site.type(at) === NodeType.CallExpression && !this.known.has(at)
			? at
			: 0;
	}

	/**
	 * @param {number} node a conditional or an `if`
	 * @returns {number[]} it, then each one that is the last one's `else`
	 */
	elsesOf(node) {
		const { site } = this;
		const type = site.type(node);
		/** @type {number[]} */
		const links = [];
		let at = node;
		while (at !== 0 && site.type(at) === type) {
			links.push(at);
			at = fieldOf(site, Field.alternate, at);
		}
		return links;
	}

	/**
	 * @param {number} node a conditional
	 * @returns {Code} its value
	 */
	lowerConditional(node) {
		const { site } = this;
		const links = this.elsesOf(node);
		const last = fieldOf(site, Field.alternate, links[links.length - 1]);
		if (links.length < LONGEST_CHAIN) {
			const parts = links.map((link) => [
				truth(this.lower(fieldOf(site, Field.test, link))),
				this.lower(fieldOf(site, Field.consequent, link))
			]);
			return parts.reduceRight(
				(otherwise, [test, then]) => choose(test, then, otherwise),
				this.lower(last)
			);
		}
		const result = this.local();
		const done = this.program.label("else");
		return valueOf(
			block(
				done,
				seq([
					...links.map((link) =>
						when(
							truth(this.lower(fieldOf(site, Field.test, link))),
							seq([
								setLocal(
									result,
									this.lower(fieldOf(site, Field.consequent, link))
								),
								jump(done)
							])
						)
					),
					setLocal(result, this.lower(last))
				])
			),
			local(result)
		);
	}

	/**
	 * @param {number} node an assignment
	 * @returns {Code} its value
	 */
	lowerAssignment(node) {
		const { site } = this;
		const operator = /** @type {string} */ (site.textOf(Part.operator, node));
		const left = fieldOf(site, Field.left, node);
		const right = fieldOf(site, Field.right, node);
		const type = site.type(left);
		const held = this.local();
		// `(name) = …` names no function: the parentheses start before the name.
		const name =
			type === NodeType.Identifier && site.start(node) === site.start(left)
				? site.name(left)
				: "";
		const named = () => {
			if (
				type === NodeType.MemberExpression &&
				isFunction(site, right) &&
				fieldOf(site, Field.id, right) === 0
			) {
				this.inferred = this.pathText(left);
			}
			return this.lowerNamed(
				right,
				name === "" ? null : this.program.string(name),
				name
			);
		};
		if (type === NodeType.ArrayPattern) {
			const steps = this.bindTuple(left, right, false);
			if (steps !== null) return valueOf(...steps);
		}
		if (type === NodeType.ArrayPattern || type === NodeType.ObjectPattern) {
			const steps = [setLocal(held, this.lower(right))];
			this.patternSource = this.calleeText(fieldOf(site, Field.right, node));
			this.bindPattern(left, local(held), false, steps);
			return valueOf(...steps, local(held));
		}
		const place = this.place(left);
		const write = () =>
			standing(this.after(left), () => place.write(local(held)));
		if (operator === "=") {
			const value = named();
			if (
				type === NodeType.Identifier &&
				this.info.strict &&
				!MAKES_NOTHING.has(value.op)
			) {
				const reference = this.referenceOf(left);
				if (reference.variable === null && reference.objects.length === 0) {
					// What the value runs may make the global, which strict code misses still.
					const known = this.local();
					return valueOf(
						setLocal(
							known,
							library("HAS_GLOBAL", this.program.string(reference.name))
						),
						setLocal(held, value),
						standing(this.after(left), () =>
							this.writeReference(reference, local(held), false, local(known))
						),
						local(held)
					);
				}
			}
			return valueOf(
				...place.before,
				setLocal(held, value),
				write(),
				local(held)
			);
		}
		const read = place.read();
		if (operator === "&&=" || operator === "||=" || operator === "??=") {
			const test =
				operator === "??="
					? run("isNullish", local(held))
					: operator === "&&="
						? truth(local(held))
						: not(truth(local(held)));
			return valueOf(
				...place.before,
				setLocal(held, read),
				when(test, seq([setLocal(held, named()), write()])),
				local(held)
			);
		}
		return valueOf(
			...place.before,
			setLocal(
				held,
				standing(this.after(left), () =>
					code("binary", {
						name: operator.slice(0, -1),
						items: [read, this.lower(right)]
					})
				)
			),
			write(),
			local(held)
		);
	}

	/**
	 * @param {number[]} items an array's elements or a call's arguments, `0` for a hole
	 * @returns {Code} an array of them
	 */
	lowerArray(items) {
		const { site } = this;
		const hasSpread = items.some(
			(item) => item !== 0 && site.type(item) === NodeType.SpreadElement
		);
		if (!hasSpread && items.length < 1000) {
			return code("array", {
				items: items.map((item) => (item === 0 ? holeCode() : this.lower(item)))
			});
		}
		const array = this.local();
		/** @type {Code[]} */
		const steps = [setLocal(array, run("newArray", int(0), int(0)))];
		for (const item of items) {
			if (item === 0) {
				steps.push(run("pushHole", local(array)));
			} else if (site.type(item) === NodeType.SpreadElement) {
				const spread = fieldOf(site, Field.argument, item);
				steps.push(
					standing(site.start(spread), () =>
						run("spread", local(array), this.lower(spread))
					)
				);
			} else {
				steps.push(run("push", local(array), this.lower(item)));
			}
		}
		steps.push(local(array));
		return valueOf(...steps);
	}

	/**
	 * @param {number} node an object literal
	 * @returns {Code | null} the object made at once, `null` unless each property is a name written once and a value
	 */
	lowerPlainObject(node) {
		const { site } = this;
		const properties = listOf(site, Field.properties, node);
		if (properties.length === 0 || properties.length > 64) return null;
		/** @type {Set<string>} */
		const names = new Set();
		for (const item of properties) {
			if (
				site.type(item) === NodeType.SpreadElement ||
				site.flag(Flag.computed, item) ||
				site.flag(Flag.method, item) ||
				site.textOf(Part.kind, item) !== "init"
			) {
				return null;
			}
			const name = this.keyText(fieldOf(site, Field.key, item));
			if (name === "__proto__" || this.key(name).op === "number") return null;
			names.add(name);
		}
		if (names.size !== properties.length) return null;
		const list = [...names];
		return code("object", {
			index: this.program.keyList(list),
			items: properties.map((item, i) =>
				this.lowerNamed(
					fieldOf(site, Field.value, item),
					this.program.string(list[i]),
					list[i],
					"Object"
				)
			)
		});
	}

	/**
	 * @param {number} node an object literal
	 * @returns {Code} the object
	 */
	lowerObject(node) {
		const { site } = this;
		// Code evaluated at run time is made of fewer operations.
		const plain = this.program.isEvaluated ? null : this.lowerPlainObject(node);
		if (plain !== null) return plain;
		const object = this.local();
		/** @type {Code[]} */
		const steps = [setLocal(object, run("newPlain"))];
		for (const item of listOf(site, Field.properties, node)) {
			if (site.type(item) === NodeType.SpreadElement) {
				steps.push(
					run(
						"copyProperties",
						local(object),
						this.lower(fieldOf(site, Field.argument, item)),
						undefinedCode()
					)
				);
				continue;
			}
			const key = fieldOf(site, Field.key, item);
			const value = fieldOf(site, Field.value, item);
			const kind = /** @type {string} */ (site.textOf(Part.kind, item));
			const isMethod = site.flag(Flag.method, item);
			if (isMethod || kind === "get" || kind === "set") {
				this.defineMethod(
					item,
					isMethod ? "method" : kind,
					value,
					local(object),
					PLAIN,
					steps
				);
				continue;
			}
			if (site.flag(Flag.computed, item)) {
				const name = this.local();
				steps.push(
					setLocal(name, run("toPropertyKey", this.lower(key))),
					drop(
						run(
							"defineData",
							local(object),
							local(name),
							this.lowerNamed(
								value,
								library(
									"SET_FUNCTION_NAME",
									local(name),
									this.program.string("")
								),
								""
							),
							int(PLAIN)
						)
					)
				);
				continue;
			}
			const text = this.keyText(key);
			if (text === "__proto__" && !site.flag(Flag.shorthand, item)) {
				steps.push(
					run("setLiteralPrototype", local(object), this.lower(value))
				);
				continue;
			}
			steps.push(
				code("defineMember", {
					items: [
						local(object),
						this.key(text),
						this.lowerNamed(value, this.program.string(text), text, "Object")
					]
				})
			);
		}
		steps.push(local(object));
		return valueOf(...steps);
	}

	/**
	 * @param {number} node what a function is given to
	 * @returns {string} how `error.stack` names the function, without `prototype`
	 */
	pathText(node) {
		const { site } = this;
		if (site.type(node) === NodeType.Identifier) return site.name(node);
		if (
			site.type(node) !== NodeType.MemberExpression ||
			site.flag(Flag.computed, node)
		) {
			return "";
		}
		const name = this.keyText(fieldOf(site, Field.property, node));
		const object = this.pathText(fieldOf(site, Field.object, node));
		if (name === "prototype") return object;
		return object === "" ? name : `${object}.${name}`;
	}

	/**
	 * @param {number} node an expression
	 * @param {number=} depth how many variables it was found by
	 * @returns {string} the class `error.stack` names for a call on it, `this` for the caller's own, `""` when the source does not tell
	 */
	classText(node, depth = 0) {
		const { site } = this;
		const type = site.type(node);
		if (type === NodeType.ParenthesizedExpression) {
			return this.classText(fieldOf(site, Field.expression, node), depth);
		}
		if (type === NodeType.NewExpression) {
			const name = this.pathText(fieldOf(site, Field.callee, node));
			return name.slice(name.lastIndexOf(".") + 1);
		}
		if (type === NodeType.ThisExpression) return "this";
		if (type === NodeType.ObjectExpression) return "Object";
		if (type === NodeType.ArrayExpression) return "Array";
		if (type !== NodeType.Identifier || depth === 4) return "";
		const { variable } = this.referenceOf(node);
		if (variable === null || variable.isAssigned || variable.init === 0) {
			return "";
		}
		const { init } = variable;
		// What is called on a function or a class has that one's own name.
		return isFunction(site, init) ||
			site.type(init) === NodeType.ClassDeclaration ||
			site.type(init) === NodeType.ClassExpression
			? variable.name
			: this.classText(init, depth + 1);
	}

	/**
	 * @param {number} node an expression
	 * @returns {number} where what follows it starts: an operator, or what opens arguments or a computed name
	 */
	after(node) {
		// The tree has no parentheses around it.
		const blank = /(?:[\s)]|\/\/.*|\/\*[^]*?\*\/)*/y;
		blank.lastIndex = this.site.end(node);
		blank.test(this.file.unit.code);
		return blank.lastIndex;
	}

	/**
	 * @param {number} callee what is called
	 * @returns {number} where the call stands for `error.stack`: at the name called, or at the arguments
	 */
	callPosition(callee) {
		const { site } = this;
		const type = site.type(callee);
		if (type === NodeType.Identifier) {
			return site.start(callee);
		}
		if (
			type === NodeType.MemberExpression &&
			!site.flag(Flag.computed, callee)
		) {
			const property = fieldOf(site, Field.property, callee);
			if (site.type(property) !== NodeType.PrivateIdentifier) {
				return site.start(property);
			}
		}
		return this.after(callee);
	}

	/**
	 * @param {number} node a callee
	 * @returns {string} how an error names it
	 */
	calleeText(node) {
		// An error names what a built-in function calls by its value alone.
		if (this.file.unit.isLibrary) return "";
		return new CalleePrinter(this.site, this.file.unit.code, this.known).print(
			node
		);
	}

	/**
	 * @param {number} node a call, a `new` or a tagged template
	 * @returns {Code} what it gives
	 */
	lowerCall(node) {
		const { site } = this;
		const type = site.type(node);
		if (type === NodeType.CallExpression) {
			const inner = this.farCall(node);
			if (inner !== 0) {
				const held = this.local();
				const before = setLocal(held, this.lower(inner));
				this.known.set(inner, held);
				return valueOf(before, hold(held), this.lowerCall(node));
			}
		}
		if (type === NodeType.TaggedTemplateExpression) {
			const quasi = fieldOf(site, Field.quasi, node);
			return this.callWith(node, fieldOf(site, Field.tag, node), () => [
				this.templateObject(quasi),
				...listOf(site, Field.expressions, quasi).map((item) =>
					this.lower(item)
				)
			]);
		}
		const items = listOf(site, Field.arguments, node);
		const hasSpread = items.some(
			(item) => site.type(item) === NodeType.SpreadElement
		);
		const callee = fieldOf(site, Field.callee, node);
		if (type === NodeType.NewExpression) {
			const held = this.local();
			const target = this.knownClass(callee);
			const name = this.calleeText(callee);
			this.program.string(name);
			return valueOf(
				setLocal(held, this.lower(callee)),
				hasSpread
					? run(
							"constructArray",
							local(held),
							local(held),
							this.lowerArray(items)
						)
					: code("construct", {
							items: [
								local(held),
								local(held),
								...items.map((item) => this.lower(item))
							],
							name,
							target
						})
			);
		}
		if (site.type(callee) === NodeType.Super) return this.lowerSuper(items);
		if (items.length === 1) {
			const required =
				this.lowerRequire(callee, items[0]) ||
				this.lowerResolve(callee, items[0]);
			if (required !== null) return required;
		}
		if (this.file.unit.isLibrary) {
			const direct = this.lowerIntrinsic(callee, items);
			if (direct !== null) return direct;
		}
		return this.callWith(
			node,
			callee,
			hasSpread ? null : () => items.map((item) => this.lower(item)),
			items
		);
	}

	/**
	 * @returns {Code} a new `import.meta`: where the module's file is, when that is known
	 */
	lowerMeta() {
		const { meta: known } = this.file.unit;
		const made = run("newObject", nullCode(), int(0));
		if (known === undefined) return made;
		const meta = this.local();
		return valueOf(
			setLocal(meta, made),
			...Object.keys(known).map((name) =>
				code("defineMember", {
					items: [local(meta), this.key(name), this.program.string(known[name])]
				})
			),
			local(meta)
		);
	}

	/**
	 * @param {number} callee what `new` is given
	 * @returns {LoweredFunction | undefined} the constructor it is known to be, of a class without a parent
	 */
	knownClass(callee) {
		const { site } = this;
		if (site.type(callee) !== NodeType.Identifier) return undefined;
		const { variable, checked, objects } = this.referenceOf(callee);
		if (
			variable === null ||
			checked ||
			objects.length > 0 ||
			variable.isAssigned ||
			variable.init === 0
		) {
			return undefined;
		}
		const type = site.type(variable.init);
		if (
			(type !== NodeType.ClassDeclaration &&
				type !== NodeType.ClassExpression) ||
			fieldOf(site, Field.superClass, variable.init) !== 0
		) {
			return undefined;
		}
		const constructor = listOf(
			site,
			Field.body,
			fieldOf(site, Field.body, variable.init)
		).find((element) => site.textOf(Part.kind, element) === "constructor");
		return constructor === undefined
			? undefined
			: this.file.knownFunction(fieldOf(site, Field.value, constructor));
	}

	/**
	 * @param {number} callee what is called
	 * @param {number} request what with
	 * @returns {Code | null} the file it requires, `null` when it requires none known
	 */
	lowerRequire(callee, request) {
		const { site } = this;
		const { requires, goal, keepsRequire } = this.file.unit;
		const isBridge = this.file.unit.isBridge === true || keepsRequire === true;
		if (
			requires === undefined ||
			(goal !== "commonjs" && !isBridge) ||
			site.type(callee) !== NodeType.Identifier ||
			site.name(callee) !== "require"
		) {
			return null;
		}
		// `require(test ? "a" : "b")` is a choice of files too.
		if (site.type(request) === NodeType.ConditionalExpression) {
			const first = fieldOf(site, Field.consequent, request);
			const second = fieldOf(site, Field.alternate, request);
			const one = this.lowerRequire(callee, first);
			const other = one && this.lowerRequire(callee, second);
			if (one === null || other === null) return null;
			return choose(
				truth(this.lower(fieldOf(site, Field.test, request))),
				one,
				other
			);
		}
		if (site.type(request) !== NodeType.Literal) return null;
		const { variable } = this.referenceOf(callee);
		const place = requires.get(String(site.value(request)));
		return (isBridge ||
			(variable !== null &&
				variable.scope === this.file.analysis.program.scope)) &&
			place !== undefined
			? library("REQUIRE", number(place))
			: null;
	}

	/**
	 * @param {number} callee what is called
	 * @param {number} request its first argument
	 * @returns {Code | null} the path, for a `require.resolve` of a file known by now
	 */
	lowerResolve(callee, request) {
		const { site } = this;
		const { resolves } = this.file.unit;
		if (
			resolves === undefined ||
			resolves.size === 0 ||
			site.type(callee) !== NodeType.MemberExpression ||
			site.type(request) !== NodeType.Literal
		) {
			return null;
		}
		const object = fieldOf(site, Field.object, callee);
		const property = fieldOf(site, Field.property, callee);
		if (
			site.type(object) !== NodeType.Identifier ||
			site.name(object) !== "require" ||
			site.type(property) !== NodeType.Identifier ||
			site.name(property) !== "resolve"
		) {
			return null;
		}
		const { variable } = this.referenceOf(object);
		const path = resolves.get(String(site.value(request)));
		return path !== undefined &&
			variable !== null &&
			variable.scope === this.file.analysis.program.scope
			? this.program.string(path)
			: null;
	}

	/**
	 * In the library, `runtime.name(…)` calls the runtime's function `name`, and
	 * `runtime.NAME` is an intrinsic's place.
	 * @param {number} callee what is called
	 * @param {number[]} items its arguments
	 * @returns {Code | null} that call, `null` for any other
	 */
	lowerIntrinsic(callee, items) {
		const { site } = this;
		if (
			site.type(callee) !== NodeType.MemberExpression ||
			site.type(fieldOf(site, Field.object, callee)) !== NodeType.Identifier ||
			site.name(fieldOf(site, Field.object, callee)) !== "runtime"
		) {
			return null;
		}
		const name = site.name(fieldOf(site, Field.property, callee));
		this.program.string("");
		return code("intrinsicCall", {
			name,
			items: items.map((item) => this.lower(item))
		});
	}

	/**
	 * @param {number} callee what is called
	 * @param {number[]} items its arguments, a spread among them
	 * @returns {Code} how an error names it, `null` for what V8 calls by `apply`
	 */
	spreadText(callee, items) {
		const { site } = this;
		const first = items.findIndex(
			(item) => site.type(item) === NodeType.SpreadElement
		);
		return first === items.length - 1
			? this.program.string(this.calleeText(callee))
			: nullCode();
	}

	/**
	 * @param {number} node the call, whose link may be optional
	 * @param {number} callee what is called
	 * @param {(() => Code[]) | null} makeArgs lowers its arguments, `null` with a spread among them
	 * @param {number[]=} items its arguments' nodes
	 * @returns {Code} the call
	 */
	callWith(node, callee, makeArgs, items = []) {
		const { site } = this;
		let inner = callee;
		while (site.type(inner) === NodeType.ParenthesizedExpression) {
			inner = fieldOf(site, Field.expression, inner);
		}
		const finish = (
			/** @type {Code} */ target,
			/** @type {Code} */ receiver
		) => {
			const made = standing(this.callPosition(callee), () =>
				this.file.analysis.evals.has(node)
					? this.directEval(node, target, receiver, items)
					: makeArgs === null
						? run(
								"callSpread",
								target,
								receiver,
								this.lowerArray(items),
								this.spreadText(callee, items)
							)
						: this.typedCall(
								inner,
								this.call(target, receiver, makeArgs(), this.calleeText(callee))
							)
			);
			if (site.type(inner) === NodeType.MemberExpression) {
				made.on = this.classText(fieldOf(site, Field.object, inner));
				if (!site.flag(Flag.computed, inner)) {
					made.method = this.keyText(fieldOf(site, Field.property, inner));
				}
			}
			return made;
		};
		if (site.type(inner) === NodeType.MemberExpression) {
			const object = fieldOf(site, Field.object, inner);
			if (site.type(object) === NodeType.Super) {
				const place = this.place(inner);
				const read = place.read();
				return valueOf(
					...place.before,
					finish(this.optional(node, read), this.hidden("this"))
				);
			}
			const receiver = this.local();
			const from = this.optional(inner, this.lower(object));
			const read = this.readMember(inner, local(receiver));
			return valueOf(
				setLocal(receiver, from),
				finish(
					// A global object like `Math` has its methods itself.
					this.optional(node, { ...read, isMethod: from.op !== "global" }),
					local(receiver)
				)
			);
		}
		if (
			site.type(inner) === NodeType.ChainExpression &&
			site.type(fieldOf(site, Field.expression, inner)) ===
				NodeType.MemberExpression
		) {
			// `(a?.b)()` keeps `a` as `this`.
			const member = fieldOf(site, Field.expression, inner);
			const receiver = this.local();
			const target = this.local();
			return valueOf(
				setLocal(receiver, undefinedCode()),
				setLocal(
					target,
					this.chained(undefinedCode(), () => {
						const object = fieldOf(site, Field.object, member);
						return valueOf(
							setLocal(receiver, this.optional(member, this.lower(object))),
							this.readMember(member, local(receiver))
						);
					})
				),
				finish(local(target), local(receiver))
			);
		}
		if (site.type(inner) === NodeType.Identifier) {
			const reference = this.referenceOf(inner);
			if (reference.objects.length > 0) {
				const { before, target } = this.resolveWith(reference);
				const held = this.local();
				/** @type {Code[]} */
				const steps = [
					before,
					setLocal(held, this.readResolved(reference, target))
				];
				for (const object of reference.objects) {
					// A `with`'s object is `this`, one with an `eval`'s names is not.
					if (object.name !== EVAL_VARIABLES) continue;
					steps.push(
						when(
							same(local(target), this.readVariable(object, this.scope)),
							setLocal(target, undefinedCode())
						)
					);
				}
				return valueOf(
					...steps,
					finish(this.optional(node, local(held)), local(target))
				);
			}
		}
		if (makeArgs !== null) {
			const known = this.knownCallee(inner);
			if (known !== null) {
				const { value, target } = known;
				return { ...finish(value, undefinedCode()), target };
			}
		}
		return finish(this.optional(node, this.lower(callee)), undefinedCode());
	}

	/**
	 * Adds to a call what the types say of it.
	 * @param {number} callee what is called
	 * @param {Code} made the call
	 * @returns {Code} it
	 */
	typedCall(callee, made) {
		const { site, file } = this;
		if (file.types === null) return made;
		if (site.type(callee) === NodeType.MemberExpression) {
			const type = file.typeOf(fieldOf(site, Field.object, callee));
			if (type !== undefined) made.type = type;
		}
		const type = file.types.typeOf(callee);
		if (type !== null && type.target !== undefined) {
			made.said = type.target;
			this.program.said.push(made);
		}
		return made;
	}

	/**
	 * A call of what `eval` names, which reads the scopes around when it is the
	 * global one.
	 * @param {number} node the call
	 * @param {Code} callee what is called
	 * @param {Code} receiver what `this` is, for any other function
	 * @param {number[]} items its arguments
	 * @returns {Code} what it gives
	 */
	directEval(node, callee, receiver, items) {
		const site = /** @type {EvalSite} */ (this.file.analysis.evals.get(node));
		/** @type {Code[]} */
		const namespaces = [];
		const { isEvaluated } = this.program;
		const given =
			items.length > 0 && this.site.type(items[0]) === NodeType.Literal
				? this.site.value(items[0])
				: "";
		if (typeof given === "string" && ASKS_OF_FUNCTION.test(given)) {
			this.program.recordsCalls = true;
		}
		// Its code may import what the file may.
		this.file.isImporting = true;
		const text = writeScopes(
			site,
			(variable) => {
				if (variable.namespaceOf !== -1 || variable.value !== undefined) {
					namespaces.push(
						this.program.string(variable.name),
						this.readVariable(variable, this.scope)
					);
					return -2;
				}
				return variable.slot === -1
					? -1
					: isEvaluated
						? variable.slot
						: variable.slot * 8;
			},
			this.file.place
		);
		return library(
			"DIRECT_EVAL",
			callee,
			receiver,
			this.lowerArray(items),
			this.cellAround(this.scope),
			this.program.string(text),
			isEvaluated ? number(0) : code("sharedAddress", { index: 0 }),
			code("array", { items: namespaces })
		);
	}

	/**
	 * `super(…)`.
	 * @param {number[]} items its arguments
	 * @returns {Code} the new `this`
	 */
	lowerSuper(items) {
		const { site } = this;
		const parent = this.local();
		const made = this.local();
		const { variable } = this.file.analysis.hidden("this", this.scope);
		return valueOf(
			setLocal(parent, run("getPrototype", this.hidden("%callee"))),
			setLocal(
				made,
				items.some((item) => site.type(item) === NodeType.SpreadElement)
					? run(
							"constructArray",
							local(parent),
							this.hidden("new.target"),
							this.lowerArray(items)
						)
					: code("construct", {
							items: [
								local(parent),
								this.hidden("new.target"),
								...items.map((item) => this.lower(item))
							]
						})
			),
			when(
				not(
					same(
						this.readVariable(/** @type {Variable} */ (variable), this.scope),
						holeCode()
					)
				),
				this.fail(FAIL_SUPER_TWICE)
			),
			this.setHidden("this", local(made)),
			this.setFields(local(made)),
			local(made)
		);
	}
}

/**
 * A file parsed, with what its names mean.
 * @typedef {object} ParsedUnit
 * @property {Unit} unit the file
 * @property {SyntaxTree} site its tree
 * @property {number} root its program's node
 * @property {string[]} parameters the names its function takes
 * @property {Analysis} analysis its scopes
 * @property {ModuleShape | null} shape what it imports and exports, `null` for one that is no module
 */

/**
 * @param {Unit} unit a file
 * @returns {ParsedUnit} it, parsed; what is wrong with it is thrown
 */
const parseUnit = (unit) => {
	const { goal } = unit;
	const { root, site } = parseSource(unit.code, {
		sourceType:
			unit.isConverted === true ? "module" : goal === "eval" ? "script" : goal,
		importPhases: true
	});
	const parameters =
		goal === "commonjs"
			? ["exports", "require", "module", "__filename", "__dirname"]
			: [];
	const shape = goal === "module" ? describeModule(site, root) : null;
	const analysis = analyze(site, root, {
		goal,
		parameters,
		shared: shape === null ? undefined : shape.shared
	});
	return { unit, site, root, parameters, analysis, shape };
};

/**
 * The function that tells the library of each module: how it is run, what it
 * imports, and where each name it exports is.
 * @param {ProgramLowering} program the program
 * @param {LinkedModules} linked its modules
 * @param {(FileLowering | null)[]} files its files, lowered
 * @param {number[]} entries each file's own function
 * @returns {number} its place, `-1` when there is nothing to tell
 */
const lowerLinker = (program, linked, files, entries) => {
	/** @type {Code[]} */
	const steps = [];
	const list = (/** @type {Code[]} */ items) => code("array", { items });
	const names = (/** @type {Iterable<string>} */ items) =>
		list(Array.from(items, (item) => program.string(item)));
	const places = (/** @type {Iterable<number>} */ items) =>
		list(Array.from(items, number));
	for (const [place, file] of files.entries()) {
		const module = linked.modules[place];
		if (module !== null) {
			const isBroken = module.failure !== null || file === null;
			const exported = isBroken ? [] : [...module.exports];
			steps.push(
				drop(
					library(
						"ADD_MODULE",
						number(place),
						isBroken
							? undefinedCode()
							: code("call", {
									name: "",
									items: [
										code("function", {
											target: program.functions[entries[place]],
											items: [code("noScope"), program.string("")]
										}),
										undefinedCode()
									]
								}),
						places(isBroken ? [] : module.requests),
						names(exported.map(([name]) => name)),
						list(
							exported.map(([, { slot, namespaceOf }]) =>
								namespaceOf === -1
									? code("sharedAddress", { index: slot })
									: number(
											namespaceOf < 0
												? 2 * (namespaceOf + 1)
												: -1 - 2 * namespaceOf
										)
							)
						),
						boolean(file !== null && file.hasAwait),
						module.failure === null
							? undefinedCode()
							: program.string(module.failure.message),
						module.failure === null
							? undefinedCode()
							: program.string(module.failure.name)
					)
				)
			);
		}
		if (file !== null && file.isImporting) {
			const imports = file.unit.imports || new Map();
			steps.push(
				drop(
					library(
						"ADD_IMPORTS",
						number(place),
						names(imports.keys()),
						places(imports.values())
					)
				)
			);
		}
	}
	if (steps.length === 0) return -1;
	program.functions.push({
		name: "modules",
		index: program.functions.length,
		length: 0,
		flags: 0,
		isResumable: false,
		starter: null,
		locals: 0,
		code: seq(steps),
		source: [0, 0],
		isEscaping: true
	});
	return program.functions.length - 1;
};

/**
 * The function that tells the library the source of each one, for `toString`.
 * @param {ProgramLowering} program the program
 * @param {Unit[]} units its files
 * @param {number[]} counts how many functions there are once each file is lowered
 * @returns {number} its place
 */
const lowerSources = (program, units, counts) => {
	const { functions } = program;
	const written = units.map(({ origin }) =>
		origin === undefined ? null : origin.readable()
	);
	let unit = 0;
	const places = functions.map(({ source: [from, to] }, index) => {
		while (unit < counts.length - 1 && index >= counts[unit]) unit++;
		const readable = written[unit];
		const [start, end] =
			readable && to > from ? readable.placeOf(from, to) : [from, to];
		return `${unit} ${start} ${end}`;
	});
	functions.push({
		name: "sources",
		index: functions.length,
		length: 0,
		flags: 0,
		isResumable: false,
		starter: null,
		locals: 0,
		code: drop(
			library(
				"KEEP_SOURCES",
				code("function", {
					target: functions[0],
					items: [code("noScope"), program.string("")]
				}),
				number(functions.length),
				code("array", {
					items: units.map((file, i) => {
						const readable = written[i];
						return program.string(readable ? readable.text : file.code);
					})
				}),
				program.string(places.join(" "))
			)
		),
		source: [0, 0],
		isEscaping: true
	});
	return functions.length - 1;
};

/**
 * @param {Unit[]} units a program's files, in the order they run
 * @param {string[]=} strings the literals that come first
 * @param {boolean=} keepSource whether functions give their source as a text
 * @param {((parsed: ParsedUnit[], program: LoweredProgram) => void) | null=} inspect is given the files that could be parsed too, before their trees go
 * @param {((parsed: (ParsedUnit | null)[]) => ProgramTypes) | null=} readTypes reads what the files' JSDoc says, `null` to leave it out
 * @returns {LoweredProgram} the program
 */
const lowerProgram = (
	units,
	strings = [],
	keepSource = false,
	inspect = null,
	readTypes = null
) => {
	const program = new ProgramLowering(strings);
	program.string("");
	for (const { code: text, file, goal, isLibrary } of units) {
		if (
			goal === "commonjs" &&
			(isLibrary ? file.startsWith("node:") : NAMES_FILE.test(text))
		) {
			program.string(file);
		}
	}
	/** @type {(ParsedUnit | null)[]} */
	const parsed = [];
	try {
		/** @type {(Error | null)[]} */
		const failures = [];
		for (const unit of units) {
			try {
				parsed.push(parseUnit(unit));
				failures.push(null);
			} catch (err) {
				if (unit.goal !== "module") throw err;
				parsed.push(null);
				failures.push(/** @type {Error} */ (err));
			}
		}
		const linked = linkModules(
			units,
			parsed.map((file) => file && file.shape),
			failures
		);
		for (const [place, unit] of units.entries()) {
			const module = linked.modules[place];
			if (module !== null && module.failure !== null && !unit.isImported) {
				throw module.failure;
			}
		}
		shareVariables(program, parsed, linked);
		for (const file of parsed) {
			if (file !== null && file.unit.runsOnce === true) {
				placeVariables(program, file.analysis.program.scope);
			}
		}
		const types = readTypes === null ? null : readTypes(parsed);
		/** @type {(FileLowering | null)[]} */
		const files = [];
		/** @type {number[]} */
		const counts = [];
		const entries = parsed.map((file, place) => {
			counts.push(program.functions.length);
			const module = linked.modules[place];
			if (file === null || (module !== null && module.failure !== null)) {
				files.push(null);
				return 0;
			}
			const { site, analysis, unit, root, parameters } = file;
			const lowering = new FileLowering(
				program,
				site,
				analysis,
				unit,
				place,
				null,
				types === null ? null : types.fileAt(place)
			);
			files.push(lowering);
			const { index } = lowering.lowerProgram(root, parameters);
			counts[place] = program.functions.length;
			return index;
		});
		for (const call of program.said) {
			const { place, node } = /** @type {NonNullable<Code["said"]>} */ (
				call.said
			);
			const file = files[place];
			const target = file === null ? undefined : file.known.get(node);
			if (target !== undefined && target.index !== -1) call.likely = target;
		}
		const linker = lowerLinker(program, linked, files, entries);
		const sources =
			keepSource && program.functions.length > 0
				? lowerSources(program, units, counts)
				: -1;
		/** @type {LoweredProgram} */
		const lowered = {
			functions: program.functions,
			entries,
			strings: [...program.strings.keys()],
			keys: program.keys,
			statics: program.statics,
			linker,
			sources,
			recordsCalls: program.recordsCalls
		};
		if (inspect !== null) {
			inspect(
				parsed.filter((file) => file !== null),
				lowered
			);
		}
		return lowered;
	} finally {
		for (const file of parsed) if (file !== null) file.site.release();
	}
};

/**
 * @param {boolean} tellsPlaces whether the operations made from here on say where they stand
 * @returns {void}
 */
const notePlaces = (tellsPlaces) => {
	isPlaced = tellsPlaces;
};

/**
 * Lowers evaluated code.
 * @param {string} text its source
 * @param {{ root: number, site: SyntaxTree, goal: "eval" | "script", outer: OuterScopes | null }} parsed its tree, how its names are bound, and the scopes around a direct `eval`
 * @returns {LoweredFunction} the function that runs it and gives its completion value
 */
const lowerEvaluated = (text, { root, site, goal, outer }) => {
	const program = new ProgramLowering([]);
	program.isEvaluated = true;
	const analysis = analyze(site, root, { goal, parameters: [], outer });
	return new FileLowering(
		program,
		site,
		analysis,
		{ code: text, file: "", goal },
		outer === null ? -1 : outer.place,
		{ outer }
	).lowerProgram(root, []);
};

/**
 * Lowers the function that `Function` makes of a source.
 * @param {string} text the source, a declaration
 * @param {SyntaxTree} site its tree
 * @param {number} root the program's node
 * @param {number} node the declaration
 * @returns {LoweredFunction} a function that returns it
 */
const lowerFunctionSource = (text, site, root, node) => {
	const program = new ProgramLowering([]);
	program.isEvaluated = true;
	const analysis = analyze(site, root, { goal: "eval", parameters: [] });
	const file = new FileLowering(
		program,
		site,
		analysis,
		{ code: text, file: "", goal: "eval" },
		-1,
		{ outer: null }
	);
	const lowering = new FunctionLowering(file, analysis.program, null);
	const name = "anonymous";
	return lowering.finish(
		"",
		0,
		0,
		code("return", {
			items: [
				lowering.closure(
					lowering.lowerFunction(node, name),
					program.string(name)
				)
			]
		})
	);
};

/**
 * @param {Unit} unit a file
 * @returns {Set<string>} the globals it names, `Function` only for more than to compare with it
 */
const globalsOf = (unit) => {
	/** @type {Set<string>} */
	const names = new Set();
	/** @type {ParsedUnit} */
	let parsed;
	try {
		parsed = parseUnit(unit);
	} catch (_err) {
		// Compiling the program says what is wrong with it.
		return names;
	}
	const { site, analysis, root } = parsed;
	// `Function.prototype` and `value instanceof Function` compile nothing.
	/** @type {Set<number>} */
	const passive = new Set();
	site.findNode(root, (node) => {
		if (site.type(node) === NodeType.MemberExpression) {
			const property = fieldOf(site, Field.property, node);
			if (
				!site.flag(Flag.computed, node) &&
				site.name(property) === "prototype"
			) {
				passive.add(fieldOf(site, Field.object, node));
			}
		} else if (
			site.type(node) === NodeType.BinaryExpression &&
			/^(?:[!=]==?|instanceof)$/.test(String(site.textOf(Part.operator, node)))
		) {
			passive.add(fieldOf(site, Field.left, node));
			passive.add(fieldOf(site, Field.right, node));
		}
		return undefined;
	});
	for (const [node, { name, variable }] of analysis.references) {
		if (variable === null && (name !== "Function" || !passive.has(node))) {
			names.add(name);
		}
	}
	site.release();
	return names;
};

/**
 * Places the variables modules share, and points each import at its own.
 * @param {ProgramLowering} program the program
 * @param {(ParsedUnit | null)[]} parsed its files
 * @param {LinkedModules} linked its modules
 * @returns {void}
 */
const shareVariables = (program, parsed, linked) => {
	const variablesOf = (/** @type {number} */ place) =>
		/** @type {ParsedUnit} */ (parsed[place]).analysis.program.scope.variables;
	/**
	 * @param {number} place a module's place
	 * @param {string} name one of its variables
	 * @returns {Variable} the variable, placed
	 */
	const sharedOf = (place, name) => {
		const variable = /** @type {Variable} */ (variablesOf(place).get(name));
		if (variable.slot === -1) variable.slot = program.statics++;
		return variable;
	};
	for (const [place, module] of linked.modules.entries()) {
		if (module === null || module.failure !== null) continue;
		for (const target of module.exports.values()) {
			if (target.namespaceOf === -1) {
				target.slot = sharedOf(target.place, target.name).slot;
			}
		}
		for (const [name, target] of module.imports) {
			const variable = /** @type {Variable} */ (variablesOf(place).get(name));
			variable.namespaceOf = target.namespaceOf;
			if (target.namespaceOf !== -1) continue;
			const source = sharedOf(target.place, target.name);
			variable.slot = source.slot;
			variable.isLate = source.isLexical;
		}
	}
};

/**
 * Gives the variables of a file that runs once, which its functions use, places
 * of the program's: there is one of each, so no scope in the heap needs to keep
 * them, and no function one.
 * @param {ProgramLowering} program the program
 * @param {Scope} scope the file's own scope
 * @returns {void}
 */
const placeVariables = (program, scope) => {
	const captured = [...scope.variables.values()].filter(
		(variable) => variable.captured
	);
	// What the language keeps, as `this`, stays where it is looked for.
	if (captured.some(({ kind, isOpen }) => isOpen || kind === "hidden")) return;
	for (const variable of captured) {
		variable.isShared = true;
		variable.slot = program.statics++;
	}
	scope.captures = 0;
};

module.exports = {
	ACCESSOR,
	FAIL_CLASS_CALL,
	FAIL_NOT_DEFINED,
	FAIL_NO_SUPER,
	FAIL_UNINITIALIZED,
	OWNER_MARK,
	globalsOf,
	lowerEvaluated,
	lowerFunctionSource,
	lowerProgram,
	notePlaces,
	parseUnit,
	readScopes
};
