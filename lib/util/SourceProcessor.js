/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

// Stands in the output for text only an asynchronous caller can supply, until
// {@link PrintContext.substitute} puts the answer in its place. A NUL delimits
// it because both the CSS and the HTML preprocessor turn one in the input into
// U+FFFD, so printed output never holds one of its own account.
const DEFERRED_MARKER = "\0";

// The infix this print marks its writes with, chosen so that `NUL infix` occurs
// nowhere in the input - a NUL the source carried then spells no write of ours.
let deferredInfix = "0:";

/** @import { CssParts, CssVisitorMap } from "../css/syntax-parser.js" */
/** @import { HtmlParts, HtmlVisitorMap } from "../html/syntax-parser.js" */
/** @import { MarkdownParts, MarkdownVisitorMap } from "../markdown/syntax-parser.js" */
/**
 * The text to print in place of a deferred write.
 * @param {number} id the write's index among this print's deferred writes
 * @returns {string} the marker to emit
 */
const deferredWrite = (id) =>
	`${DEFERRED_MARKER}${deferredInfix}${id}${DEFERRED_MARKER}`;

/**
 * An infix no NUL run in `input` already carries, so only this print can have
 * written one. An RCDATA element (`<textarea>`, `<title>`) and an attribute
 * value both keep the NUL they were written with, so the source can hold one,
 * and a character reference decoded after it can spell any infix it can read.
 * @param {string} input the source about to be printed
 * @returns {string} the infix to mark this print's writes with
 */
const chooseDeferredInfix = (input) => {
	// With no NUL in the source, every one in the output is a marker's own.
	if (!input.includes(DEFERRED_MARKER)) return "0:";

	// Taken from the input, so the input cannot spell it ahead of time.
	/** @type {string} */
	const digest = require("./createHash")("xxhash64")
		.update(input)
		.digest("hex");

	let n = 0;

	while (input.includes(`${DEFERRED_MARKER}${digest}${n}:`)) n++;

	return `${digest}${n}:`;
};

const DEFERRED_ID_RE = /^\d+$/;
// A character a stylesheet's bytes cannot spell without naming an encoding:
// past ASCII, or an ESC, which switches an ISO-2022-JP page's decoding.
// eslint-disable-next-line no-control-regex
const NON_ASCII_RE = /[^\0-\u001A\u001C-\u007F]/;

/**
 * Read the deferred write standing at `start`, if one does.
 * @param {string} text the text to read
 * @param {number} start offset of the marker's opening NUL
 * @param {(id: number) => string | undefined} resolve the write's final text, or undefined where it answers for no such write
 * @param {string} infix what this print marked its writes with
 * @returns {{ end: number, replacement: string } | null} where the write ends and what stands in for it, or null where none does
 */
const readDeferredWrite = (text, start, resolve, infix) => {
	const end = text.indexOf(DEFERRED_MARKER, start + 1);

	if (end === -1) return null;

	const body = text.slice(start + 1, end);

	if (!body.startsWith(infix)) return null;

	const id = body.slice(infix.length);

	if (!DEFERRED_ID_RE.test(id)) return null;

	const replacement = resolve(Number(id));

	return replacement === undefined ? null : { end, replacement };
};

/**
 * Stand the answers in for every write in one answer: a body offered whole
 * holds the markers of the bodies inside it.
 * @param {string} text one answer
 * @param {(id: number) => string | undefined} resolve the write's final text
 * @param {string} infix what this print marked its writes with
 * @returns {string} the answer with every write inside it resolved
 */
const expandDeferredWrites = (text, resolve, infix) => {
	let at = text.indexOf(DEFERRED_MARKER);

	if (at === -1) return text;

	let out = "";
	let from = 0;

	while (at !== -1) {
		const write = readDeferredWrite(text, at, resolve, infix);

		if (write === null) {
			at = text.indexOf(DEFERRED_MARKER, at + 1);
			continue;
		}

		out +=
			text.slice(from, at) +
			expandDeferredWrites(write.replacement, resolve, infix);
		from = write.end + 1;
		at = text.indexOf(DEFERRED_MARKER, from);
	}

	return out + text.slice(from);
};

/**
 * The text this print spells with every deferred write declined: each marker
 * replaced by what would stand there had no renderer answered. What a print
 * verifying itself by re-parsing has to read, since a marker otherwise parses
 * as text where its node stood. `build` rather than `source` so a write inside
 * an attribute comes back escaped for where it sits.
 * @param {string} text the printed output, holding this print's markers
 * @param {DeferredWrite[]} writes what the print deferred, indexed by id
 * @returns {string} the text with every marker put back
 */
const declineDeferredWrites = (text, writes) =>
	expandDeferredWrites(
		text,
		(id) => (id < writes.length ? writes[id].build(undefined) : undefined),
		deferredInfix
	);

/**
 * Visitor map keyed by a numeric node-type discriminator; a bucket
 * is a function (enter-only) or `{ enter?, exit? }`.
 *
 * A visitor receives a single `path` argument: the
 * language's AST accessor with the current position on it - `path.node`,
 * `path.parent` (null at a root) - plus `path.skipChildren()` (enter only)
 * to stop the walk descending, and every field-read method (which defaults
 * to the current node). The path is one reused object rebound before each callback:
 * it is only valid during the callback, and future per-node functionality
 * lands on it without changing any visitor signature.
 * @template TPath
 * @typedef {(path: TPath) => void} VisitorFn
 */
/**
 * The members every language's `path` has under the same name and meaning, so
 * a visitor written against it reads any grammar; see `docs/syntax.md`.
 * @template TNode
 * @template TValue
 * @typedef {NodePathReads<TNode, TValue> & NodePathFields<TNode>} NodePath
 */
/**
 * @template TNode
 * @template TValue
 * @typedef {object} NodePathReads
 * @property {TNode} node the current node
 * @property {TNode | null} parent the enclosing node (null at a root)
 * @property {number} index the current node's index among its siblings
 * @property {() => void} skipChildren stop the walk descending into the current node (enter only)
 * @property {() => void} stop end the walk: no visitor fires after the current one returns, and a print still completes
 * @property {(n?: TNode) => number} type the node's `NodeType`
 * @property {(n?: TNode) => number} ordinal the node's place in parse order, the same in every parse of the same input with the same options, so a node read in one run is found again in the next
 * @property {(n?: TNode) => [number, number]} range start and end offsets in the input
 * @property {(n?: TNode) => number} start where the node starts in the input
 * @property {(n?: TNode) => number} end where the node ends in the input
 * @property {(n?: TNode) => [number, number, number, number]} loc start line and column, end line and column (lines from 1, columns from 0)
 * @property {(n?: TNode | number, end?: number) => string} source the node's source text, or the input between two offsets
 * @property {(n?: TNode) => string} name the node's name as the language defines it, decoded ("" when it has none)
 * @property {(n?: TNode) => TValue} value the node's value as the language defines it, decoded
 * @property {(n?: TNode) => number} childCount number of children
 * @property {(i: number, n?: TNode) => TNode} child the i-th child
 * @property {(n?: TNode) => TNode[]} children every child as a new array
 */
/**
 * Structure read through a language's `Field`, `Flag` and `Part`. Declared as
 * methods so a language's path may accept only the parts each node type has.
 * @template TNode
 * @typedef {{
 * field(i: number, field: number, n?: TNode): TNode,
 * fieldCount(field: number, n?: TNode): number,
 * fieldNamed(field: number, name: string, n?: TNode): TNode,
 * flag(flag: number, n?: TNode): boolean,
 * rangeOf(part: number, n?: TNode): [number, number] | null,
 * startOf(part: number, n?: TNode): number,
 * endOf(part: number, n?: TNode): number,
 * textOf(part: number, n?: TNode): string | null,
 * within(type: number): boolean,
 * }} NodePathFields
 */
/**
 * The members every language's path edits its tree with, under the same name
 * and meaning; see `docs/syntax.md`. Each acts on the node passed last, the
 * current one by default, and the walk visits what an edit adds.
 * @template TNode
 * @template TValue
 * @typedef {object} NodePathEdits
 * @property {(name: string, n?: TNode) => void} setName set the node's name, which later reads return
 * @property {(value: TValue, n?: TNode) => void} setValue set the node's value, which later reads return
 * @property {(flag: number, on: boolean, n?: TNode) => void} setFlag set or clear a `Flag`
 * @property {(part: number, text: string, n?: TNode) => void} setText set a `Part`'s text, `""` leaving an optional part out
 * @property {(replacement: string | TNode | (string | TNode)[], n?: TNode) => TNode[]} replaceWith put nodes, or text parsed as what the field holding the node takes, in its place
 * @property {(where: "before" | "after" | number, nodes: string | TNode | (string | TNode)[], n?: TNode) => TNode[]} insert insert nodes before or after the node, or at the end of one of its `Field`s
 * @property {(n?: TNode) => void} remove take the node out of the tree
 * @property {(text: string, n?: TNode) => void} replaceText put text where the node is in a `mode: "copy"` run's output, leaving the tree as parsed
 * @property {(where: "before" | "after", text: string, n?: TNode) => void} insertText put text just before or after the node in a `mode: "copy"` run's output
 */
/**
 * A node that also says which `NodeType` it is, so reading a part that type
 * lacks fails to type-check; a plain `TNode` can be any node.
 * @template TNode
 * @template T
 * @typedef {TNode & { readonly __nodeType: T }} TypedNode
 */
/**
 * What part `M` gives the node type `R` says it is; every part `D` when `R`
 * says none (a plain node reads `number` there).
 * @template R
 * @template {Record<number, number>} M
 * @template D
 * @typedef {number extends (R & { readonly __nodeType: number })["__nodeType"] ? D : M[(R & { readonly __nodeType: number })["__nodeType"]]} PartOf
 */
/**
 * A language's parts, by node type: what its `Field`s and `Flag`s apply to.
 * @typedef {object} NodeParts
 * @property {number} types every `NodeType` member
 * @property {number} field every `Field`
 * @property {number} flag every `Flag`
 * @property {number} part every `Part` with a position
 * @property {number} text every `Part` `textOf` reads
 * @property {Record<number, number>} fields the `Field`s of each node type
 * @property {Record<number, number>} flags the `Flag`s of each node type
 * @property {Record<number, number>} parts the `Part`s with a position, by node type
 * @property {Record<number, number>} texts the `Part`s `textOf` reads, by node type
 * @property {Record<number, number>} items the node type of each `Field`'s items
 */
/**
 * The path a visitor of node type `T` receives: its structure reads take only
 * the parts that type has, and its `state` is the run's.
 * @template TPath
 * @template TNode
 * @template {NodeParts} P
 * @template T
 * @template [S=undefined]
 * @typedef {Omit<TPath, "node" | "state" | "within" | "field" | "fieldCount" | "fieldNamed" | "flag" | "rangeOf" | "startOf" | "endOf" | "textOf"> & {
 *   readonly node: TypedNode<TNode, T>,
 *   readonly state: S,
 *   within(type: P["types"]): boolean,
 *   field<R extends TNode = TypedNode<TNode, T>, F extends number = number>(i: number, field: F & PartOf<R, P["fields"], P["field"]>, n?: R): TypedNode<TNode, P["items"][F]>,
 *   fieldCount<R extends TNode = TypedNode<TNode, T>>(field: PartOf<R, P["fields"], P["field"]>, n?: R): number,
 *   fieldNamed<R extends TNode = TypedNode<TNode, T>, F extends number = number>(field: F & PartOf<R, P["fields"], P["field"]>, name: string, n?: R): TypedNode<TNode, P["items"][F]>,
 *   flag<R extends TNode = TypedNode<TNode, T>>(flag: PartOf<R, P["flags"], P["flag"]>, n?: R): boolean,
 *   rangeOf<R extends TNode = TypedNode<TNode, T>>(part: PartOf<R, P["parts"], P["part"]>, n?: R): [number, number] | null,
 *   startOf<R extends TNode = TypedNode<TNode, T>>(part: PartOf<R, P["parts"], P["part"]>, n?: R): number,
 *   endOf<R extends TNode = TypedNode<TNode, T>>(part: PartOf<R, P["parts"], P["part"]>, n?: R): number,
 *   textOf<R extends TNode = TypedNode<TNode, T>>(part: PartOf<R, P["texts"], P["text"]>, n?: R): string | null
 * }} TypedNodePath
 */
/**
 * The parts of a language that names none: every node type has every part.
 * @typedef {{
 * types: number,
 * field: number,
 * flag: number,
 * part: number,
 * text: number,
 * fields: Record<number, number>,
 * flags: Record<number, number>,
 * parts: Record<number, number>,
 * texts: Record<number, number>,
 * items: Record<number, number>,
 * }} AnyParts
 */
/**
 * @template S
 * @typedef {{ state?: S }} RunState what a run hands its visitors as `path.state`
 */

/**
 * @template TPath
 * @typedef {VisitorFn<TPath> | { enter?: VisitorFn<TPath>, exit?: VisitorFn<TPath> }} VisitorBucket
 */
/**
 * @template TPath
 * @typedef {{ [nodeType: number]: VisitorBucket<TPath> }} VisitorMap
 */
/**
 * @template TPath
 * @typedef {{ enter: VisitorFn<TPath>[], exit: VisitorFn<TPath>[] }} CompiledVisitorBucket
 */
/**
 * @template TPath
 * @typedef {CompiledVisitorBucket<TPath>[]} CompiledVisitorMap a sparse array indexed by node type
 */
/**
 * What `process` produces: `"walk"` fires the visitors alone, `"tree"` keeps the
 * parsed tree, `"copy"` returns the source as written with text edits, and a
 * print mode prints.
 * @typedef {"walk" | "tree" | "copy" | PrintOptions["mode"]} ProcessMode
 */
/**
 * What a plugin's `pre` and `post` hooks are handed, once per run.
 * @template TProcessOptions
 * @template TState
 * @typedef {object} PluginRun
 * @property {ProcessMode} mode what the run produces
 * @property {TProcessOptions} options the run's options
 * @property {TState} state the run's `state`, which every visitor reads as `path.state`
 */
/**
 * What one plugin keeps for one run, its hooks' `this`. Its entries are the
 * plugin's own, so the processor can name no type for them: `unknown`.
 * @typedef {Record<string, unknown>} PluginState
 */
/**
 * A run's hook: `pre` before the walk, `post` once it has finished. Either may
 * answer with a promise, which `processAsync` waits for and `processSync` refuses.
 * @template TProcessOptions
 * @template TState
 * @template [TPluginState=PluginState]
 * @typedef {(this: TPluginState, run: PluginRun<TProcessOptions, TState>) => void | Promise<void>} PluginHook
 */
/**
 * A named set of visitors with hooks around each run. Plugins run in `stage`
 * order, lower first, ties in registration order; registering a name again
 * replaces the plugin of that name.
 * @template TVisitors
 * @template [TProcessOptions=Record<never, never>]
 * @template [TState=undefined]
 * @template [TPluginState=PluginState]
 * @typedef {object} SourceProcessorPlugin
 * @property {string} name `<owner>/<plugin>`, e.g. `my-nickname/inline-images`
 * @property {number=} stage when it runs relative to other plugins, 0 by default
 * @property {TVisitors=} visitor its visitors, keyed by node type
 * @property {PluginHook<TProcessOptions, TState, TPluginState>=} pre called before each run's walk
 * @property {PluginHook<TProcessOptions, TState, TPluginState>=} post called after each run's walk finishes
 * @property {InheritedPlugin<TVisitors, TProcessOptions, TState, TPluginState>=} inherits a plugin whose visitors and hooks run first, as this one's, sharing its `this`
 */
/**
 * A plugin another one `inherits`: its object, its name optional, or a function
 * building it from the syntax API and the inheriting plugin's options.
 * @template TVisitors
 * @template TProcessOptions
 * @template TState
 * @template TPluginState
 * @typedef {Partial<SourceProcessorPlugin<TVisitors, TProcessOptions, TState, TPluginState>> | ((api: never, options: never) => Partial<SourceProcessorPlugin<TVisitors, TProcessOptions, TState, TPluginState>> | Promise<Partial<SourceProcessorPlugin<TVisitors, TProcessOptions, TState, TPluginState>>>)} InheritedPlugin
 */
/**
 * Builds a plugin from the language's syntax API (`webpack.css.syntax`, ...)
 * and the options it was registered with; it may answer with a promise.
 * @template TApi
 * @template TOptions
 * @template TVisitors
 * @template TProcessOptions
 * @template TState
 * @template [TPluginState=PluginState]
 * @typedef {(api: TApi, options: TOptions) => SourceProcessorPlugin<TVisitors, TProcessOptions, TState, TPluginState> | Promise<SourceProcessorPlugin<TVisitors, TProcessOptions, TState, TPluginState>>} SourceProcessorPluginFunction
 */
/**
 * One entry of a run's `plugins`: a plugin, a plugin function, or a function and
 * its options. Each function names its own options, which one list cannot
 * relate to it, so they are `unknown` here.
 * @template TApi
 * @template TVisitors
 * @template TProcessOptions
 * @template TState
 * @typedef {SourceProcessorPlugin<TVisitors, TProcessOptions, TState> | SourceProcessorPluginFunction<TApi, never, TVisitors, TProcessOptions, TState> | [SourceProcessorPluginFunction<TApi, never, TVisitors, TProcessOptions, TState>, unknown]} PluginItem
 */
/**
 * @template TApi
 * @template TVisitors
 * @template TProcessOptions
 * @template TState
 * @typedef {{ plugins?: PluginItem<TApi, TVisitors, TProcessOptions, TState>[] }} RunPlugins plugins for this run alone, after the registered ones of their stage
 */
/**
 * What a plugin function receives first.
 * @template TLanguage
 * @typedef {object} PluginApi
 * @property {TLanguage} language the language the processor runs
 * @property {string} version webpack's version
 */
/**
 * @template TPath
 * @template TProcessOptions
 * @template TState
 * @typedef {object} RegisteredPlugin
 * @property {string | undefined} name the plugin's name, none for a plain visitor map
 * @property {number} stage when it runs
 * @property {number} order when it was registered, which breaks a tie of stages
 * @property {VisitorMap<TPath>[]} visitors its visitor maps, inherited ones first
 * @property {PluginHook<TProcessOptions, TState>[]} pre its hooks before each walk
 * @property {PluginHook<TProcessOptions, TState>[]} post its hooks after each walk
 */
/**
 * The plugins, merged for a run: every visitor of a node type in one bucket,
 * and the hooks of each plugin that has some, in plugin order.
 * @template TPath
 * @template TProcessOptions
 * @template TState
 * @typedef {object} CompiledPlugins
 * @property {CompiledVisitorMap<TPath>} visitors the visitors, by node type
 * @property {{ pre: PluginHook<TProcessOptions, TState>[], post: PluginHook<TProcessOptions, TState>[] }[]} hooked the hooks, one entry per plugin, which shares one `this`
 */
/**
 * A language a `SourceProcessor` runs. A member may be a getter that loads it
 * on first read: `printer` is read on the first print only, and a promise there
 * only `processAsync` waits for.
 * @template TPath
 * @template TNode
 * @template [TValue=unknown] what the language's `path.value` reads a node as
 * @template [TProcessOptions=Record<never, never>] the parser's own process options
 * @template [TPrintOptions=PrintOptions]
 * @template {NodeParts} [TParts=AnyParts] the language's parts, which type each visitor's path by node type
 * @template {Record<string, number>} [TNodeType=Record<string, number>] its node types, by name
 * @typedef {object} Language
 * @property {string} name the language's name, such as `"css"`
 * @property {TNodeType} NodeType the node types a visitor map is keyed by, by name
 * @property {Grammar<TPath, TNode, TProcessOptions, TPrintOptions>} parser reads the source and fires the visitors, and the printer where a run prints
 * @property {NodePrinter<TPath, TNode, TPrintOptions> | Promise<NodePrinter<TPath, TNode, TPrintOptions>>=} printer writes a node back out
 * @property {TPath & NodePath<TNode, TValue>} path the path the visitors receive, which each processor's own path reads through
 */
/**
 * `T`, or `D` where a plain object names no type and `T` reads as `unknown`.
 * @template T
 * @template D
 * @typedef {unknown extends T ? D : T} Declared
 */
/**
 * @template TLanguage
 * @typedef {TLanguage extends Language<infer P, infer N, infer V, infer O, infer PO, infer PA, infer _T> ? P : never} LanguagePath
 */
/**
 * @template TLanguage
 * @typedef {TLanguage extends Language<infer P, infer N, infer V, infer O, infer PO, infer PA, infer _T> ? N : never} LanguageNode
 */
/**
 * @template TLanguage
 * @typedef {TLanguage extends Language<infer P, infer N, infer V, infer O, infer PO, infer PA, infer _T> ? V : never} LanguageValue
 */
/**
 * @template TLanguage
 * @typedef {TLanguage extends Language<infer P, infer N, infer V, infer O, infer PO, infer PA, infer _T> ? O : never} LanguageProcessOptions
 */
/**
 * @template TLanguage
 * @typedef {TLanguage extends Language<infer P, infer N, infer V, infer O, infer PO, infer PA, infer _T> ? PO : never} LanguagePrintOptions
 */
/**
 * @template TLanguage
 * @typedef {TLanguage extends Language<infer P, infer N, infer V, infer O, infer PO, infer PA, infer _T> ? PA : never} LanguageParts
 */
/**
 * A language's visitor map: each visitor's path typed by its node type for
 * webpack's own languages, by the language's path for any other.
 * @template TPath
 * @template TParts
 * @template TState
 * @typedef {TParts extends CssParts ? CssVisitorMap<TState> : TParts extends HtmlParts ? HtmlVisitorMap<TState> : TParts extends MarkdownParts ? MarkdownVisitorMap<TState> : VisitorMap<TPath & { readonly state: TState }>} LanguageVisitorMap
 */
/**
 * What every language's print options carry, read by the node printer via
 * `writer.options`. Layout settings are shared; other options are the
 * language's own business, named by instantiating
 * {@link PrintContext} with its own type - nothing CSS reads belongs in a
 * typedef HTML also depends on.
 * @typedef {object} PrintOptions
 * @property {"minify" | "beautify"} mode the print mode
 * @property {number=} printWidth preferred beautify line width (default 80)
 * @property {number=} tabWidth spaces per beautify indentation level (default 2)
 */
/**
 * What names one offer whatever print made it: every field but the functions,
 * so the second print of `processAsync` finds the first one's answer by it.
 * @param {Omit<DeferredWrite, "build">} offer an offer, `build` and all or without it
 * @returns {string} its key
 */
const deferredKey = (offer) => {
	let key = "";
	for (const name of Object.keys(offer).sort()) {
		const value =
			/** @type {Record<string, DeferredWrite[keyof DeferredWrite]>} */ (offer)[
				name
			];
		if (typeof value !== "function") key += `${name}\0${value}\0`;
	}
	return key;
};

/**
 * One write the print left a marker for, collected into the `deferEmbeddedSource`
 * print option by whichever grammar offered it - the other half of
 * {@link deferredWrite}. `source` is the text offered, `build` spells what is
 * printed around the answer (an untapped run's spelling where there is none), and
 * `decides` says whether the answer overturns a choice the print made without it.
 * A grammar carries whatever else describes the offer (`type`, `hostType`, `as`,
 * ...) on the same object.
 * @typedef {{ source: string, build: (answer: string | undefined) => string, decides?: (answer: string | undefined) => boolean }} DeferredWrite
 */
/** @import { DeferredEmbeddedSource } from "./dataURL.js" */
/**
 * A version-3 source map. Written structurally (with the `3` literal) so it
 * satisfies both `webpack-sources` and the minimizer plugin's map types without
 * depending on either.
 * @typedef {{ version: 3, file: string, sources: string[], sourcesContent?: string[], names: string[], mappings: string }} SourceMap
 */
/**
 * The `process` source-map option: turns map collection on and names the input
 * (`sources[0]` / optional `sourcesContent[0]`). Present => `process` returns
 * `{ code, map }` instead of a bare string.
 * @typedef {{ source: string, content?: string }} SourceMapOptions
 */

/**
 * @param {SourceMapOptions} options the input's name / content
 * @param {string} mappings the VLQ `mappings` field
 * @param {string[]} names the names the mappings give
 * @returns {SourceMap} a version-3 source map
 */
const _makeMap = (options, mappings, names) => ({
	version: 3,
	file: options.source,
	sources: [options.source],
	sourcesContent: options.content === undefined ? undefined : [options.content],
	names,
	mappings
});

// How much output accumulates before it is cut off and forced flat (see
// `PrintContext._emit`). Large enough that the flattening copy is amortized away,
// small enough that the un-flattened fragments behind it stay bounded.
const FLATTEN_BLOCK = 64 * 1024;

// Most prints do not ask for a source map. Sharing their permanently empty
// mapping column avoids allocating an array for every inline CSS/HTML body.
/** @type {number[]} */
const EMPTY_MAPPINGS = [];

// Base64 VLQ, the source-map `mappings` encoding. Hand-rolled so producing a map
// pulls in no dependency (`source-map` is not a webpack dep).
const _B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/**
 * Writes one Base64 VLQ without allocating an intermediate string.
 * @param {Buffer} buffer the output, with room for seven bytes
 * @param {number} at the next output offset
 * @param {number} n the value
 * @returns {number} the next output offset
 */
const _writeVlq = (buffer, at, n) => {
	let v = n < 0 ? (-n << 1) | 1 : n << 1;
	do {
		let digit = v & 31;
		v >>>= 5;
		if (v > 0) digit |= 32;
		buffer[at++] = _B64.charCodeAt(digit);
	} while (v > 0);
	return at;
};
/** @type {TextEdits | null} the copy run whose visitors are firing, `null` in any other run */
let activeTextEdits = null;

/**
 * The text edits a `mode: "copy"` run collects, each addressed by a node's
 * range, and the input with them applied. The tree is never changed, so an
 * edit works anywhere a walk reaches, a streamed CSS or HTML block included.
 */
class TextEdits {
	constructor() {
		/** @type {number[]} start, end and index into `texts`, per edit, in the order made */
		this.ranges = [];
		/** @type {string[]} */
		this.texts = [];
		/** @type {number[]} ordinal and index into `ranges`, per edit waiting on its node's end */
		this.pending = [];
	}

	/**
	 * Records an edit for the copy run whose visitors are firing.
	 * @param {string} language the language, which opens an error
	 * @param {string} member the `path` member making the edit, for an error
	 * @param {number} start where the replaced text starts in the input
	 * @param {number} end where it ends, `start` for an insertion
	 * @param {string} text the text put there
	 * @returns {void}
	 */
	static record(language, member, start, end, text) {
		if (activeTextEdits === null) {
			throw new Error(
				`${language} syntax: path.${member}() edits only in a \`mode: "copy"\` run`
			);
		}
		activeTextEdits.ranges.push(start, end, activeTextEdits.texts.length);
		activeTextEdits.texts.push(text);
	}

	/**
	 * Refuses a tree edit in a copy run, which keeps the tree as parsed so each
	 * node's range still names its text in the input.
	 * @param {string} language the language, which opens the error
	 * @param {string} member the `path` member making the edit
	 * @returns {void}
	 */
	static refuseTreeEdit(language, member) {
		if (activeTextEdits !== null) {
			throw new Error(
				`${language} syntax: path.${member}() edits the tree, which a \`mode: "copy"\` run keeps as parsed; use replaceText() or insertText()`
			);
		}
	}

	/**
	 * Records an edit on a node a streamed walk has entered but not yet closed,
	 * so its end is unknown until {@link TextEdits.settle} gives it.
	 * @param {string} language the language, which opens an error
	 * @param {string} member the `path` member making the edit, for an error
	 * @param {number} ordinal the node's ordinal
	 * @param {number} start where the replaced text starts, `-1` for the node's end
	 * @param {string} text the text put there
	 * @returns {void}
	 */
	static recordOpen(language, member, ordinal, start, text) {
		TextEdits.record(language, member, start, -1, text);
		const edits = /** @type {TextEdits} */ (activeTextEdits);
		edits.pending.push(ordinal, edits.ranges.length - 3);
	}

	/**
	 * Gives a node that just closed its end, for the edits that waited on it.
	 * @param {number} ordinal the node's ordinal
	 * @param {number} end where the node ends
	 * @returns {void}
	 */
	static settle(ordinal, end) {
		if (activeTextEdits === null) return;
		const { pending, ranges } = activeTextEdits;
		for (let i = 0; i < pending.length; i += 2) {
			if (pending[i] !== ordinal) continue;
			const at = pending[i + 1];
			if (ranges[at] === -1) ranges[at] = end;
			ranges[at + 1] = end;
			pending.splice(i, 2);
			i -= 2;
		}
	}

	/**
	 * Applies the edits to the input: unedited text is copied as written, and
	 * the map points each copied line, and each edit, at where it came from.
	 * @param {string} input the source the run walked
	 * @param {SourceMapOptions=} name the input's name, which asks for a map
	 * @returns {{ code: string, map: SourceMap | undefined }} the output and, where asked for, its map
	 */
	apply(input, name) {
		const ranges = this.ranges;
		/** @type {number[]} */
		const order = [];
		for (let i = 0; i < ranges.length; i += 3) order.push(i);
		// An insertion sorts before a replacement starting where it does, and
		// edits at one place keep the order they were made in.
		order.sort(
			(a, b) => ranges[a] - ranges[b] || ranges[a + 1] - ranges[b + 1] || a - b
		);
		/** @type {number[]} generated line, generated column, source offset, per mapping */
		const mappings = [];
		let code = "";
		let line = 0;
		let column = 0;
		/**
		 * @param {string} text output text
		 * @param {number} from where it maps to in the input
		 * @param {boolean} copied whether it is the input's own text, mapped line by line
		 * @returns {void}
		 */
		const write = (text, from, copied) => {
			if (name === undefined) {
				code += text;
				return;
			}
			if (text.length === 0) return;
			mappings.push(line, column, from);
			let lineStart = text.indexOf("\n");
			let last = -1;
			while (lineStart !== -1) {
				line++;
				last = lineStart;
				if (lineStart + 1 < text.length) {
					mappings.push(line, 0, copied ? from + lineStart + 1 : from);
				}
				lineStart = text.indexOf("\n", lineStart + 1);
			}
			column = last === -1 ? column + text.length : text.length - last - 1;
			code += text;
		};
		let at = 0;
		for (const edit of order) {
			const start = ranges[edit];
			if (start < at) {
				throw new Error(
					`SourceProcessor: a copy edit at ${start}-${
						ranges[edit + 1]
					} overlaps one ending at ${at}`
				);
			}
			write(input.slice(at, start), at, true);
			write(this.texts[ranges[edit + 2]], start, false);
			at = ranges[edit + 1];
		}
		write(input.slice(at), at, true);
		return {
			code,
			map: name === undefined ? undefined : textMap(input, name, mappings)
		};
	}
}

/**
 * The map of a copy: each mapping's input offset read as a line and column.
 * @param {string} input the source
 * @param {SourceMapOptions} name the input's name
 * @param {number[]} mappings generated line, generated column, input offset, in output order
 * @returns {SourceMap} the map
 */
const textMap = (input, name, mappings) => {
	/** @type {number[]} */
	const lineStarts = [0];
	for (let i = input.indexOf("\n"); i !== -1; i = input.indexOf("\n", i + 1)) {
		lineStarts.push(i + 1);
	}
	const buffer = Buffer.allocUnsafe(mappings.length * 7 + 16);
	let written = 0;
	let generatedLine = 0;
	let previousColumn = 0;
	let previousLine = 0;
	let previousSourceColumn = 0;
	let lineIndex = 0;
	let first = true;
	for (let i = 0; i < mappings.length; i += 3) {
		const offset = mappings[i + 2];
		// Offsets only grow along the output, except back to an edit's start.
		while (lineIndex > 0 && lineStarts[lineIndex] > offset) lineIndex--;
		while (
			lineIndex + 1 < lineStarts.length &&
			lineStarts[lineIndex + 1] <= offset
		) {
			lineIndex++;
		}
		if (mappings[i] !== generatedLine) {
			while (generatedLine < mappings[i]) {
				buffer[written++] = 59;
				generatedLine++;
			}
			previousColumn = 0;
			first = true;
		}
		if (!first) buffer[written++] = 44;
		first = false;
		written = _writeVlq(buffer, written, mappings[i + 1] - previousColumn);
		previousColumn = mappings[i + 1];
		written = _writeVlq(buffer, written, 0);
		written = _writeVlq(buffer, written, lineIndex - previousLine);
		previousLine = lineIndex;
		const sourceColumn = offset - lineStarts[lineIndex];
		written = _writeVlq(buffer, written, sourceColumn - previousSourceColumn);
		previousSourceColumn = sourceColumn;
	}
	return _makeMap(name, buffer.toString("latin1", 0, written), []);
};

/**
 * A language node printer, fired for one node once all its visitors have run and
 * its children are printed. It takes the same `path` a visitor gets plus the
 * print context as its `writer`; it switches on `path.type()` and **returns** the
 * node's serialized text, reading its children's text from `writer.get` - knowing
 * nothing of the walk. Returning (rather than writing to a buffer) is what lets a
 * parent compose / transform its text from its finished children.
 * @template TPath
 * @template TNode
 * @template [TPrintOptions=PrintOptions]
 * @typedef {(path: TPath, writer: PrintContext<TPath, TNode, TPrintOptions>) => string} NodePrinter
 */
/**
 * A language grammar: parse `input` once and fire the compiled visitors in
 * source order. When `writer` is given it is also printing - after each node's
 * visitors have run and its children are printed, the grammar fires the node
 * printer into `writer`; a single parse with no re-tokenizing. `path` is the
 * processor's own path, the one its visitors are handed with the run's `state`.
 * @template TPath
 * @template TNode
 * @template TProcessOptions
 * @template [TPrintOptions=PrintOptions]
 * @typedef {(input: string | KeptTree, visitors: CompiledVisitorBucket<TPath>[], writer: PrintContext<TPath, TNode, TPrintOptions> | undefined, options: TProcessOptions, path?: TPath) => KeptTree | undefined | void} Grammar
 */

/**
 * A whole parsed tree `process` kept for `mode: "tree"`, which a later `process`
 * walks or prints in place of the source; its caller releases it.
 * @typedef {object} KeptTree
 * @property {() => void} release hand the tree's storage back
 */

/**
 * The per-node output store handed to a language node printer as its `writer`. It
 * carries the print `options` (today just `mode`) and one map: a finished node ->
 * its printed text. A printer *returns* its text (`printNode` stores it) and reads
 * a child's with `get`, so a parent composes its own text from its children's -
 * the map is what makes that composition (and the CSS value transforms built on
 * it) possible. `take` flushes a finished top-level node into the output and drops
 * the map, so a streaming grammar never holds more than one top-level subtree.
 * @template TPath
 * @template TNode
 * @template [TPrintOptions=PrintOptions]
 */
class PrintContext {
	/**
	 * @param {PrintOptions & TPrintOptions} options the print options
	 * @param {NodePrinter<TPath, TNode, TPrintOptions>} printer the node printer
	 */
	constructor(options, printer) {
		/** @type {PrintOptions & TPrintOptions} */
		this.options = options;
		/** @type {NodePrinter<TPath, TNode, TPrintOptions>} */
		this._printer = printer;
		// Printed text by node handle, in two columns rather than one `Map`: the
		// handles are dense integers, and `_moveEpoch` keeps the live set small.
		/** @type {(string | null)[]} each finished node's printed text */
		this._storeText = [];
		/** @type {Map<TNode, { text: string, document: import("./printDoc").Doc }> | null} documents for the current store epoch */
		this._documents = null;
		/** @type {Int32Array} the epoch each slot was written in */
		this._storeGen = new Int32Array(0);
		// A slot holding `null` prints as its source, read only once asked for.
		/** @type {((node: TNode) => string) | undefined} reads a `null` slot's text */
		this._sourceText = undefined;
		/** @type {number} current epoch; a slot from an older one reads as absent */
		this._gen = 1;
		/** @type {number} lowest slot written since the epoch last moved */
		this._storeLow = 0x7fffffff;
		/** @type {number} highest slot written since the epoch last moved */
		this._storeHigh = -1;
		/** @type {Map<number, string> | null} the text a node prints as in place of its printer's, until it prints */
		this._replacements = null;
		// Output is `_chunks` joined, then `_tail`. Printing that never takes
		// anything back only appends to `_tail`; a piece is cut off into `_chunks`
		// for retractable text alone, so no other emit pays for that ability.
		/** @type {string[]} pieces already cut off, in output order */
		this._chunks = [];
		/** @type {Map<number, { readonly text: string }> | null} pieces whose text is read only once the output is */
		this._deferred = null;
		/** @type {string} output after the last cut piece */
		this._tail = "";
		/** @type {number} characters in `_tail`, so its length is not read off a rope */
		this._tailLength = 0;
		/** @type {number} scratch for the flattening read in {@link _cutTail} */
		this._flattened = 0;
		// A map is built only for a caller that named the input, and that is known
		// before printing - so a print nobody asks a map of collects none.
		/** @type {boolean} whether {@link sourceMap} can still be asked for one */
		this.mapWanted =
			/** @type {{ source?: string }} */ (options).source !== undefined;
		// Flat rather than one array per mapping: a stylesheet anchors every rule,
		// and those arrays live as long as the print does.
		/** @type {number[]} `chunkIndex, offsetInChunk, srcLine, srcCol` per mapping, output-ordered; a `srcLine` of -1 is one {@link retract} took back with its piece */
		this._mappings = this.mapWanted ? [] : EMPTY_MAPPINGS;
		/** @type {number[] | null} by retractable piece index, the index in `_mappings` of the mapping anchored to it, so taking the piece back takes its mapping too */
		this._retractableMappings = null;
		/** @type {number[] | null} `offset, srcLine, srcCol, name` per mapping inside the text the next {@link take} writes, see {@link anchorWithin} */
		this._within = null;
		/** @type {string[] | undefined} the names {@link _within} gives */
		this._withinNames = undefined;
		/** @type {string[]} the names mappings give, by index */
		this._names = [];
		/** @type {Map<number, number> | null} by index in `_mappings`, the index in `_names` of the name that mapping gives */
		this._mappingNames = null;
		/** @type {[number, string][]} source-anchored literals to keep (comments), source-ordered */
		this._inserts = [];
		/** @type {number} next `_inserts` entry not yet flushed */
		this._insertIdx = 0;
		// Openers of the nodes printed in pieces, innermost last, held back until
		// one has content - which is what lets a node whose children all print to
		// nothing still be dropped whole.
		/** @type {string[]} openers not yet emitted, outermost first */
		this._pending = [];
		/** @type {[number | undefined, number | undefined, number | undefined] | null} anchor for the first pending opener */
		this._pendingAnchor = null;
	}

	/**
	 * Hold `text` back as the opener of a node being printed in pieces. Nothing
	 * reaches the output until {@link flushPending}, so {@link dropPending} can
	 * still take it back if the node turns out to be empty.
	 * @param {string} text the node's opener
	 * @returns {number} the opener's depth, for {@link isPending}
	 */
	pushPending(text) {
		return this._pending.push(text) - 1;
	}

	/**
	 * Rewrite a held-back opener - an opener whose text depends on what turns out
	 * to follow it can only be settled once something does.
	 * @param {number} depth the opener's depth, from {@link pushPending}
	 * @param {string} text its opener
	 */
	setPending(depth, text) {
		this._pending[depth] = text;
	}

	/**
	 * Emit every held-back opener, outermost first - something inside the
	 * innermost one has content, so all of them do.
	 * @returns {void}
	 */
	flushPending() {
		const pending = this._pending;
		if (pending.length === 0) return;
		const anchor = this._pendingAnchor;
		if (anchor !== null) {
			this._pendingAnchor = null;
			this.anchor(anchor[0], anchor[1], anchor[2]);
		}
		for (let i = 0; i < pending.length; i++) this._emit(pending[i]);
		pending.length = 0;
	}

	/**
	 * Anchor the outermost held-back opener, applied when it is flushed. Openers
	 * are flushed together, so only the outermost carries one.
	 * @param {number=} srcOffset the node's source offset (kept-comment flush boundary)
	 * @param {number=} srcLine 0-based source line of the node's start
	 * @param {number=} srcCol 0-based source column of the node's start
	 */
	anchorPending(srcOffset, srcLine, srcCol) {
		this._pendingAnchor = [srcOffset, srcLine, srcCol];
	}

	/**
	 * @param {number} depth an opener's depth, from {@link pushPending}
	 * @returns {boolean} whether it is still held back (nothing inside it printed)
	 */
	isPending(depth) {
		return this._pending.length > depth;
	}

	/**
	 * Drop the innermost held-back opener - its node printed to nothing.
	 * @returns {void}
	 */
	dropPending() {
		this._pending.pop();
		const anchor = this._pendingAnchor;
		if (this._pending.length !== 0 || anchor === null) return;
		// The node printed to nothing, but it was still a node here: {@link take}
		// anchors before it can know the text is empty, and the map has to read the
		// same either way. The kept comments before it are due for the same reason.
		this._pendingAnchor = null;
		this.anchor(anchor[0], anchor[1], anchor[2]);
	}

	/**
	 * Close off what has been emitted so far and return the index the next piece
	 * will take. Cutting is the point: a caller bounding a later edit by this
	 * (see {@link dropTrailing}) must not be able to reach output from before it,
	 * which a mark taken while the tail was still open would sit in the middle of.
	 * @returns {number} the index the next emitted piece will get
	 */
	markCut() {
		this._cutTail();
		return this._chunks.length;
	}

	/**
	 * Append a piece of a node that is being printed in pieces. Nothing takes it
	 * back, so it only extends the output.
	 * @param {string} text output text
	 */
	emitStreamed(text) {
		this._emit(text);
	}

	/**
	 * Make room for the handles below `count` before anything is printed, for a
	 * grammar that knows how many nodes it prints, so the columns grow once.
	 * @param {number} count how many handles
	 */
	reserve(count) {
		// Filled at once: pushed slot by slot, the column is reallocated as it grows.
		// eslint-disable-next-line unicorn/no-new-array
		this._storeText = /** @type {string[]} */ (new Array(count)).fill("");
		this._storeGen = new Int32Array(count);
	}

	/**
	 * Widen both columns to hold `need` handles, keeping what they already hold.
	 * @param {number} need required capacity
	 */
	_growStore(need) {
		// From empty: a context that prints one inline `style=""` must not pay for
		// a stylesheet's worth of columns.
		const text = this._storeText;
		const size = Math.max(need, text.length * 2, 16);
		// Appended in place: `push` keeps the column packed for the read every
		// composed child makes, and what it already holds never moves - where
		// filling a second array would copy every slot again at each growth.
		for (let i = text.length; i < size; i++) text.push("");
		const gen = new Int32Array(size);
		gen.set(this._storeGen);
		this._storeGen = gen;
	}

	/**
	 * Forget every node's printed text. A node printed in pieces does this once
	 * each child is emitted, so the store never holds more than one of them -
	 * which is also what keeps a recycled node id from reading as an earlier
	 * node's text.
	 */
	dropStore() {
		this._moveEpoch();
	}

	/**
	 * Move the epoch on and release the text every slot written under the old one
	 * holds. Only the range actually written is walked, so the drop stays O(1)
	 * per node.
	 * @returns {void}
	 */
	_moveEpoch() {
		if (this._documents !== null) this._documents.clear();
		const high = this._storeHigh;
		if (high !== -1) {
			// `""` rather than a hole: the column is packed, and a hole in it would
			// cost every read after this one.
			const text = this._storeText;
			for (let i = this._storeLow; i <= high; i++) text[i] = "";
			this._storeLow = 0x7fffffff;
			this._storeHigh = -1;
		}
		this._gen++;
	}

	/**
	 * Keep a structured beautify document alongside a node's serialized text.
	 * @param {TNode} node the node
	 * @param {string} text the serialized text the layout belongs to
	 * @param {import("./printDoc").Doc} document its layout
	 */
	printedDocument(node, text, document) {
		if (this._documents === null) this._documents = new Map();
		this._documents.set(node, { text, document });
	}

	/**
	 * Read a node's layout, preserving opaque text for nodes without one.
	 * @param {TNode} node the node
	 * @returns {import("./printDoc").Doc} its layout
	 */
	getDocument(node) {
		const entry =
			this._documents === null ? undefined : this._documents.get(node);
		const text = this.get(node);
		return entry === undefined || entry.text !== text ? text : entry.document;
	}

	/**
	 * Drop trailing `charCode`s from the end of the output at or after `from` -
	 * the separator the piece before a terminator no longer needs. Walks back over
	 * pieces emptied by {@link retract}, so it sees what the output reads as.
	 * @param {number} from earliest piece index this may touch
	 * @param {number} charCode the character to drop
	 */
	dropTrailing(from, charCode) {
		this._settleDeferred();
		const chunks = this._chunks;
		for (let i = chunks.length; i >= from; i--) {
			let text = i === chunks.length ? this._tail : chunks[i];
			if (text.length === 0) continue;
			while (
				text.length !== 0 &&
				text.charCodeAt(text.length - 1) === charCode
			) {
				text = text.slice(0, -1);
			}
			if (i === chunks.length) {
				this._tail = text;
				this._tailLength = text.length;
			} else {
				chunks[i] = text;
			}
			if (text.length !== 0) return;
		}
	}

	/**
	 * Stand `text` in place of the output's end, where that is `printed` followed
	 * only by `closer`s - what the printer wrote after a value the input ran out in.
	 * @param {string} printed the text the output must end with, before the closers
	 * @param {string} text what to write in place of it and them
	 * @param {number} closer the character that may follow `printed`
	 * @returns {boolean} true when the output ended that way and was rewritten
	 */
	replaceEnd(printed, text, closer) {
		this._settleDeferred();
		this._cutTail();
		const chunks = this._chunks;
		// Joined once: this runs only where a value ran into the end of the input.
		const output = chunks.join("");
		let end = output.length;
		while (end > 0 && output.charCodeAt(end - 1) === closer) end--;
		// The closers the printed text wrote itself are its own, not the blocks'.
		let own = printed.length;
		while (own > 0 && printed.charCodeAt(own - 1) === closer) own--;
		end += printed.length - own;
		if (end > output.length || !output.slice(0, end).endsWith(printed)) {
			return false;
		}
		let remove = output.length - end + printed.length;
		for (let i = chunks.length - 1; remove > 0; i--) {
			const kept = Math.max(0, chunks[i].length - remove);
			remove -= chunks[i].length - kept;
			chunks[i] = chunks[i].slice(0, kept);
			// A mapping into what went would point past its piece.
			const mappings = this._mappings;
			let to = 0;
			for (let at = 0; at < mappings.length; at += 4) {
				if (mappings[at] === i && mappings[at + 1] > kept) continue;
				for (let k = 0; k < 4; k++) mappings[to + k] = mappings[at + k];
				to += 4;
			}
			mappings.length = to;
		}
		this._emit(text);
		return true;
	}

	/**
	 * Run the node printer for `node` and store what it returns (the grammar calls
	 * this once the node's visitors and children are done). `path` is on `node`.
	 * @param {TNode} node the finished node
	 * @param {TPath} path the language accessor, positioned on `node`
	 * @returns {boolean} whether it stored the text {@link replace} gave instead
	 */
	printNode(node, path) {
		const text = this._printer(path, this);
		const replacements = this._replacements;
		if (replacements !== null) {
			const n = /** @type {number} */ (node);
			const replacement = replacements.get(n);
			if (replacement !== undefined) {
				replacements.delete(n);
				this.printedAs(node, replacement);
				return true;
			}
		}
		this.printedAs(node, text);
		return false;
	}

	/**
	 * Have `node` print as `text` in place of what its printer returns, from its
	 * next {@link printNode}. The printer still runs, for what it records.
	 * @param {TNode} node a node not yet printed
	 * @param {string} text what it prints as
	 * @returns {void}
	 */
	replace(node, text) {
		if (this._replacements === null) this._replacements = new Map();
		this._replacements.set(/** @type {number} */ (node), text);
	}

	/**
	 * Drop what {@link replace} gave `node`, for a node the grammar writes out
	 * without {@link printNode}.
	 * @param {TNode} node the node
	 * @returns {void}
	 */
	discardReplacement(node) {
		if (this._replacements !== null) {
			this._replacements.delete(/** @type {number} */ (node));
		}
	}

	/**
	 * Store `text` as what `node` printed, where the grammar already knows what
	 * the node printer would return and so does not call it.
	 * @param {TNode} node the finished node
	 * @param {string} text its printed text
	 */
	printedAs(node, text) {
		const n = /** @type {number} */ (node);
		if (n >= this._storeText.length) this._growStore(n + 1);
		this._storeText[n] = text;
		this._storeGen[n] = this._gen;
		if (n < this._storeLow) this._storeLow = n;
		if (n > this._storeHigh) this._storeHigh = n;
	}

	/**
	 * Store that `node` printed as its source, which `sourceText` reads only once
	 * something asks for its text.
	 * @param {TNode} node the finished node
	 * @param {(node: TNode) => string} sourceText reads a node's source
	 */
	printedSource(node, sourceText) {
		const n = /** @type {number} */ (node);
		if (n >= this._storeText.length) this._growStore(n + 1);
		this._sourceText = sourceText;
		this._storeText[n] = null;
		this._storeGen[n] = this._gen;
		if (n < this._storeLow) this._storeLow = n;
		if (n > this._storeHigh) this._storeHigh = n;
	}

	/**
	 * Print one node and hand its text straight back - for a node inside one being
	 * printed in pieces, whose text is emitted as it is printed, so the store
	 * would only ever be written and read once.
	 * @param {TPath} path path positioned on the node
	 * @returns {string} its printed text
	 */
	printPiece(path) {
		return this._printer(path, this);
	}

	/**
	 * @param {TNode} node a child node whose printer already ran
	 * @returns {string} its printed text, or `""` when it has not printed since the store was last dropped
	 */
	get(node) {
		const text = this.lookup(node);
		return text === undefined ? "" : text;
	}

	/**
	 * @param {TNode} node a node that may not have printed since the store was last dropped
	 * @returns {string | undefined} its printed text, or `undefined` when it has not printed since the store was last dropped
	 */
	lookup(node) {
		const n = /** @type {number} */ (node);
		if (this._storeGen[n] !== this._gen) return undefined;
		const text = this._storeText[n];
		if (text !== null) return text;
		const source = /** @type {(node: TNode) => string} */ (this._sourceText)(
			node
		);
		this._storeText[n] = source;
		return source;
	}

	/**
	 * Read a child's text for the one time anything reads it: the slot lets go
	 * of it, so a printer composing a large output from its children's text
	 * holds each piece only until it is composed. Read again, it is empty.
	 * @param {TNode} node a child node whose printer already ran
	 * @returns {string} its printed text
	 */
	consume(node) {
		const text = this.get(node);
		this._storeText[/** @type {number} */ (node)] = "";
		return text;
	}

	/**
	 * Append `text` to the output. Where in the output that lands is worked out
	 * only if a source map is asked for (see {@link sourceMap}), so printing
	 * without one never walks the text looking for newlines.
	 * @param {string} text output text
	 */
	_emit(text) {
		this._tail += text;
		this._tailLength += text.length;
		// WHY: A printer returns a rope of its children's pieces, and appending a
		// rope onto a rope keeps every fragment reachable until the output is
		// flattened - a second copy of a large stylesheet. Cutting the tail once it
		// passes a block forces that block flat and drops the fragments behind it.
		// Per block rather than per piece: the copy is one the result pays anyway,
		// while per piece it would be an allocation each, and the pieces are small.
		if (this._tailLength >= FLATTEN_BLOCK) this._cutTail();
	}

	/**
	 * Move the accumulated tail into the finished pieces, flattened.
	 */
	_cutTail() {
		// A run of retractable pieces cuts after each; an empty piece would only pad
		// the output, and an anchor into an empty tail already points past it.
		if (this._tailLength === 0) return;
		// Reading a character is what forces it flat; the value is not wanted, and
		// it is kept only so the read cannot be optimized away.
		this._flattened = this._tail.charCodeAt(0);
		this._chunks.push(this._tail);
		this._tail = "";
		this._tailLength = 0;
	}

	/**
	 * Append `text` as a piece of its own, so {@link retract} can still take it
	 * back once a later sibling turns out to override it. Cuts the accumulating
	 * tail off in front of it, so it is for the text that may actually be taken
	 * back and not for output at large.
	 * @param {string} text output text
	 * @returns {number} the piece's index, for {@link retract}
	 */
	emitRetractable(text) {
		this._cutTail();
		return this._chunks.push(text) - 1;
	}

	/**
	 * Take back an already-emitted piece - the printer has since found that a
	 * later one overrides it. Pieces after it keep their place. A piece emitted by
	 * {@link takeRetractable} takes the mapping anchored to it back as well; any
	 * other anchor into the piece would be left pointing at what follows it, so
	 * this must not be used on one (see {@link take}).
	 * @param {number} index the piece's index, from {@link emitRetractable}
	 */
	retract(index) {
		if (this._deferred !== null) this._deferred.delete(index);
		this._chunks[index] = "";
		if (this._retractableMappings === null) return;
		const mapping = this._retractableMappings[index];
		if (mapping === undefined) return;
		// Each mapping {@link anchorWithin} placed in the piece follows its first.
		const mappings = this._mappings;
		const chunk = mappings[mapping];
		for (let at = mapping; at < mappings.length; at += 4) {
			if (mappings[at] !== chunk) break;
			mappings[at + 2] = -1;
		}
	}

	/**
	 * Follow a cut out of a retractable piece's text with its mappings: those
	 * into what went are dropped, those past it move back by its length.
	 * @param {number} index the piece's index, from {@link emitRetractable}
	 * @param {number} from where the cut starts in the piece
	 * @param {number} length how many characters went
	 */
	cutMappings(index, from, length) {
		if (this._retractableMappings === null) return;
		const mapping = this._retractableMappings[index];
		if (mapping === undefined) return;
		const mappings = this._mappings;
		const chunk = mappings[mapping];
		const end = from + length;
		for (let at = mapping; at < mappings.length; at += 4) {
			if (mappings[at] !== chunk) break;
			const offset = mappings[at + 1];
			if (offset >= end) mappings[at + 1] = offset - length;
			else if (offset >= from) mappings[at + 2] = -1;
		}
	}

	/**
	 * Whether the output after a piece holds a character outside ASCII, the
	 * comments still waiting to be placed included.
	 * @param {number} index the piece's index, from {@link emitRetractable}
	 * @returns {boolean} true when it does
	 */
	writesNonAscii(index) {
		this._settleDeferred();
		const chunks = this._chunks;
		for (let i = index + 1; i < chunks.length; i++) {
			if (NON_ASCII_RE.test(chunks[i])) return true;
		}
		const inserts = this._inserts;
		for (let i = this._insertIdx; i < inserts.length; i++) {
			if (NON_ASCII_RE.test(inserts[i][1])) return true;
		}
		return NON_ASCII_RE.test(this._tail);
	}

	/**
	 * The start of what has been emitted so far, held-back openers left out:
	 * what a reader of the output's first bytes, such as a browser's encoding
	 * prescan, finds there once the print is done, unless it is replaced.
	 * @param {number} length how many characters at most
	 * @returns {string} up to `length` characters of the output's start
	 */
	emittedStart(length) {
		this._settleDeferred();
		const chunks = this._chunks;
		let text = "";
		for (let i = 0; i < chunks.length && text.length < length; i++) {
			text += chunks[i];
		}
		if (text.length < length) text += this._tail;
		return text.length > length ? text.slice(0, length) : text;
	}

	/**
	 * Fold `text` into an already-emitted piece, in front of the character it ends
	 * with - a later sibling whose body belongs inside that piece, as a repeated
	 * named `@layer` block's does. Mappings are piece-relative and this only grows
	 * the piece past everything already anchored in it, so they keep their
	 * positions; the folded text carries none of its own.
	 * @param {number} index the piece's index, from {@link emitRetractable}
	 * @param {string} text what to fold in, its own closer included
	 */
	foldIntoRetractable(index, text) {
		this._settleDeferred();
		const piece = this._chunks[index];
		this._chunks[index] = `${piece.slice(0, -1)}${text}`;
	}

	/**
	 * Write an already-emitted piece again, shorter - a rule inside it a later
	 * copy makes dead. Mappings anchored in the piece keep the offsets they were
	 * given, so one inside what was cut names what now follows it.
	 * @param {number} index the piece's index, from {@link emitRetractable}
	 * @param {string} text what the piece says now
	 */
	rewriteRetractable(index, text) {
		if (this._deferred !== null) this._deferred.delete(index);
		this._chunks[index] = text;
	}

	/**
	 * {@link rewriteRetractable} with text that is asked for only once the output
	 * is read: a piece rewritten many times over is then built once, not each time.
	 * @param {number} index the piece's index, from {@link emitRetractable}
	 * @param {{ readonly text: string }} source what holds the piece's text
	 */
	deferRetractable(index, source) {
		if (this._deferred === null) this._deferred = new Map();
		this._deferred.set(index, source);
	}

	/**
	 * Write every deferred piece's text in, before anything reads the pieces.
	 */
	_settleDeferred() {
		const deferred = this._deferred;
		if (deferred === null) return;
		this._deferred = null;
		for (const [index, source] of deferred) this._chunks[index] = source.text;
	}

	/**
	 * {@link take} for a top-level node a later sibling may still make dead - the
	 * unprefixed twin of a vendor-prefixed rule, which can stand anywhere after
	 * it. The node is emitted as a piece of its own, with its mapping recorded
	 * against that piece, so {@link retract} takes both back.
	 * @param {TNode} node the top-level node
	 * @param {number=} srcOffset the node's source offset (kept-comment flush boundary)
	 * @param {number=} srcLine 0-based source line of the node's start
	 * @param {number=} srcCol 0-based source column of the node's start
	 * @param {string=} text what to emit instead of the node's own printed text
	 * @returns {number} the piece's index, for {@link retract}
	 */
	takeRetractable(node, srcOffset, srcLine, srcCol, text) {
		const before = this._mappings.length;
		if (srcOffset !== undefined && this._insertIdx < this._inserts.length) {
			this._flushBefore(srcOffset);
		}
		// Cut first, so every anchor lands in the piece itself: a later cut out of
		// the piece moves its anchors by offsets into the piece.
		this._cutTail();
		if (this._within === null) {
			this.anchor(srcOffset, srcLine, srcCol);
		} else {
			this._anchorWithin();
		}
		const mapping = this._mappings.length > before ? before : -1;
		const at = this.emitRetractable(text === undefined ? this.get(node) : text);
		this._moveEpoch();
		if (mapping !== -1) {
			// Indexed by piece rather than a `Map`: pieces are dense integers, and
			// nearly every rule minifying goes out as one.
			if (this._retractableMappings === null) this._retractableMappings = [];
			this._retractableMappings[at] = mapping;
		}
		return at;
	}

	/**
	 * Emit one finished top-level node: first any kept comments that precede it,
	 * then a source mapping anchoring its output start to `[srcLine, srcCol]`, then
	 * its text - and drop the per-node store so the next top-level node starts
	 * clean. `srcOffset` / `srcLine` / `srcCol` are the node's source position; a
	 * grammar that doesn't map positions (e.g. HTML) omits them (no comments, no
	 * mapping - the map ends up empty).
	 * @param {TNode | undefined} node the top-level node, or undefined where `text` is given and no node is the whole of it
	 * @param {number=} srcOffset the node's source offset (kept-comment flush boundary)
	 * @param {number=} srcLine 0-based source line of the node's start
	 * @param {number=} srcCol 0-based source column of the node's start
	 * @param {string=} text what to emit instead of the node's own printed text,
	 * for a printer that folded a later node into this one
	 */
	take(node, srcOffset, srcLine, srcCol, text) {
		if (this._within === null) {
			this.anchor(srcOffset, srcLine, srcCol);
		} else {
			this._anchorWithin();
		}
		this._emit(
			text === undefined ? this.get(/** @type {TNode} */ (node)) : text
		);
		this._moveEpoch();
	}

	/**
	 * Anchor the text the next {@link take} writes at many places rather than at
	 * its start alone: a grammar printing a whole program as one node maps each
	 * piece inside it. Nothing is kept where no map is wanted.
	 * @param {number[]} mappings `offset, srcLine, srcCol, name` per mapping, `offset` into that text and ascending, `name` an index into `names` or -1 for none
	 * @param {string[]} names the names the mappings give
	 */
	anchorWithin(mappings, names) {
		if (!this.mapWanted) return;
		this._within = mappings;
		this._withinNames = names;
	}

	/**
	 * Record the mappings {@link anchorWithin} held, against where the next
	 * emitted text starts.
	 * @returns {void}
	 */
	_anchorWithin() {
		const within = /** @type {number[]} */ (this._within);
		const names = /** @type {string[]} */ (this._withinNames);
		this._within = null;
		this._withinNames = undefined;
		const chunk = this._chunks.length;
		const base = this._tailLength;
		/** @type {Map<string, number> | undefined} */
		let indexOf;
		/** @type {Uint32Array | undefined} */
		let knownNames;
		for (let i = 0; i < within.length; i += 4) {
			const name = within[i + 3];
			if (name !== -1) {
				if (this._mappingNames === null) this._mappingNames = new Map();
				if (indexOf === undefined) {
					indexOf = new Map(this._names.map((given, at) => [given, at]));
					knownNames = new Uint32Array(names.length);
				}
				const known = /** @type {Uint32Array} */ (knownNames);
				let index = known[name];
				if (index === 0) {
					const given = indexOf.get(names[name]);
					if (given === undefined) {
						index = this._names.push(names[name]);
						indexOf.set(names[name], index - 1);
					} else {
						index = given + 1;
					}
					known[name] = index;
				}
				this._mappingNames.set(this._mappings.length, index - 1);
			}
			this._mappings.push(
				chunk,
				base + within[i],
				within[i + 1],
				within[i + 2]
			);
		}
	}

	/**
	 * Tie whatever is emitted next to a source position: flush the kept comments
	 * that precede it, then record the mapping. Split out of {@link take} for a
	 * node printed in pieces, whose first piece is emitted well after the printer
	 * for it began.
	 * @param {number=} srcOffset the node's source offset (kept-comment flush boundary)
	 * @param {number=} srcLine 0-based source line of the node's start
	 * @param {number=} srcCol 0-based source column of the node's start
	 */
	anchor(srcOffset, srcLine, srcCol) {
		if (srcOffset !== undefined && this._insertIdx < this._inserts.length) {
			this._flushBefore(srcOffset);
		}
		if (srcLine !== undefined && this.mapWanted) {
			// `_chunks.length` is where the tail will land once it is cut off, so
			// this stays right whether or not a piece is cut after it.
			this._mappings.push(
				this._chunks.length,
				this._tailLength,
				srcLine,
				/** @type {number} */ (srcCol)
			);
		}
	}

	/**
	 * Whether a kept literal is queued to land before `pos`. A printer folding two
	 * top-level nodes together asks first: the literal belongs between them, so
	 * the fold would move it past what it was written above.
	 * @param {number} pos source offset
	 * @returns {boolean} true if a kept literal lands before `pos`
	 */
	hasInsertBefore(pos) {
		return (
			this._insertIdx < this._inserts.length &&
			this._inserts[this._insertIdx][0] < pos
		);
	}

	/**
	 * Emit the kept literals landing before `pos`. A printer holding a node back
	 * calls this at hold time, so what was written above it is still emitted
	 * above it - and {@link hasInsertBefore} then answers about the gap to the
	 * next node rather than the whole span since the last node taken.
	 * @param {number} pos source offset to flush up to
	 * @returns {void}
	 */
	flushInsertsBefore(pos) {
		if (this._insertIdx < this._inserts.length) this._flushBefore(pos);
	}

	/**
	 * Queue a literal to carry through to the output at source offset `pos` - a
	 * comment the printer chose to keep (e.g. a `/*!` license banner). Calls
	 * arrive in source order; each lands just before the first top-level node
	 * starting after `pos` (or at the end, via {@link result}).
	 * @param {number} pos source offset the literal sits before
	 * @param {string} text the literal text
	 */
	insert(pos, text) {
		this._inserts.push([pos, text]);
	}

	/**
	 * Take the queued inserts sitting in `[start, end)` - a printer that writes
	 * that source range out itself places them, so the writer must not flush
	 * them ahead of the next top-level node as well.
	 * @param {number} start first source offset of the range
	 * @param {number} end offset past its last
	 * @returns {string} their text, in source order
	 */
	takeInserts(start, end) {
		const inserts = this._inserts;
		// `_insertIdx` only moves on a flush, so walking from it would scan every
		// insert the enclosing rule queued before this range again - quadratic over
		// a rule's declarations. They arrive in source order, so binary search in.
		let low = this._insertIdx;
		let high = inserts.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (inserts[middle][0] < start) low = middle + 1;
			else high = middle;
		}
		let out = "";
		for (let i = low; i < inserts.length && inserts[i][0] < end; i++) {
			out += inserts[i][1];
			inserts[i][1] = "";
		}
		return out;
	}

	/**
	 * Emit every queued insert positioned before source offset `pos` (all of them
	 * for `Infinity`), in source order, so kept comments keep their place relative
	 * to the rules.
	 * @param {number} pos source offset to flush up to
	 */
	_flushBefore(pos) {
		const inserts = this._inserts;
		let i = this._insertIdx;
		while (i < inserts.length && inserts[i][0] < pos) {
			if (inserts[i][1] !== "") this._emit(inserts[i][1]);
			i++;
		}
		this._insertIdx = i;
	}

	/**
	 * @param {SourceMapOptions} options the input's name / content
	 * @param {string=} code the output {@link result} built, walked for its line breaks
	 * @returns {SourceMap} the input->output source map
	 */
	sourceMap(options, code) {
		this._settleDeferred();
		const mappings = this._mappings;
		let buffer = Buffer.allocUnsafe(Math.max(64, mappings.length * 2));
		let written = 0;
		let genLine = 0;
		let genCol = 0;
		let srcLine = 0;
		let srcCol = 0;
		let nameIndex = 0;
		const mappingNames = this._mappingNames;
		let atLineStart = true;
		// Walked over the flat output rather than piece by piece: a piece is a rope
		// until something reads it, and reading each one flattens each one.
		const text = code === undefined ? this.result() : code;
		const chunks = this._chunks;
		let atChunk = 0;
		let chunkStart = 0;
		let atOffset = 0;
		let atLine = 0;
		let atCol = 0;
		// Offset of the next newline at or after the cursor, `-1` for none left.
		// Carried rather than searched for per mapping: `indexOf` has no end bound.
		let nextNewline = text.indexOf("\n");
		for (let at = 0; at < mappings.length; at += 4) {
			const chunkIndex = mappings[at];
			const chunkOffset = mappings[at + 1];
			const sl = mappings[at + 2];
			const sc = mappings[at + 3];
			// Its piece was taken back, so there is no output left to anchor; one
			// past the end of a piece rewritten shorter would anchor what follows.
			if (sl === -1) continue;
			if (
				chunkIndex < chunks.length &&
				chunkOffset > chunks[chunkIndex].length
			) {
				continue;
			}
			// A piece's length is stored, so summing them costs nothing per byte.
			while (atChunk < chunkIndex) chunkStart += chunks[atChunk++].length;
			const to = chunkStart + chunkOffset;
			if (to > atOffset) {
				while (nextNewline !== -1 && nextNewline < to) {
					atLine++;
					atCol = 0;
					atOffset = nextNewline + 1;
					nextNewline = text.indexOf("\n", atOffset);
				}
				atCol += to - atOffset;
				atOffset = to;
			}
			const gl = atLine;
			const gc = atCol;
			// Five 32-bit VLQs, a separator, and every skipped generated line.
			const required = written + gl - genLine + 36;
			if (required > buffer.length) {
				const wider = Buffer.allocUnsafe(Math.max(required, buffer.length * 2));
				buffer.copy(wider, 0, 0, written);
				buffer = wider;
			}
			while (genLine < gl) {
				buffer[written++] = 59;
				genLine++;
				genCol = 0;
				atLineStart = true;
			}
			if (!atLineStart) buffer[written++] = 44;
			atLineStart = false;
			written = _writeVlq(buffer, written, gc - genCol);
			// Single source: its source-index delta is always zero.
			buffer[written++] = 65;
			written = _writeVlq(buffer, written, sl - srcLine);
			written = _writeVlq(buffer, written, sc - srcCol);
			if (mappingNames !== null) {
				const name = mappingNames.get(at);
				if (name !== undefined) {
					written = _writeVlq(buffer, written, name - nameIndex);
					nameIndex = name;
				}
			}
			genCol = gc;
			srcLine = sl;
			srcCol = sc;
		}
		return _makeMap(options, buffer.toString("ascii", 0, written), this._names);
	}

	/**
	 * Stand the text `resolve` gives back in place of every deferred write left
	 * in the output, and move the mappings that follow one in the same piece by
	 * what its text changed in length. Runs before {@link result} and
	 * {@link sourceMap}, so both read the substituted output rather than
	 * correcting for it.
	 *
	 * The marker is `NUL id NUL`. A NUL mostly cannot reach printed output on its
	 * own account - both preprocessors turn one into U+FFFD - but an RCDATA
	 * element and an attribute value keep the one they were written with, so a
	 * pair of them is read as a write only where what stands between spells an id
	 * this answers for. Anything else is the source's own text and is left alone.
	 * @param {(id: number) => string | undefined} resolve the final text for a deferred write, or undefined where it answers for no such write
	 * @param {string} infix what this print marked its writes with
	 * @returns {void}
	 */
	substitute(resolve, infix) {
		this._settleDeferred();
		const chunks = this._chunks;
		const mappings = this._mappings;
		// Both pieces and mappings are output-ordered, so one cursor walks them
		// together rather than searching the mappings per piece.
		let at = 0;
		for (let i = 0; i <= chunks.length; i++) {
			const text = i === chunks.length ? this._tail : chunks[i];
			while (at < mappings.length && mappings[at] < i) at += 4;
			let start = text.indexOf(DEFERRED_MARKER);
			if (start === -1) continue;
			let out = "";
			let read = 0;
			let delta = 0;
			/** @type {[number, number][]} `[offset past the marker, delta so far]` */
			const shifts = [];
			while (start !== -1) {
				const write = readDeferredWrite(text, start, resolve, infix);

				// Not a write of ours - a NUL the source carried. Left where it is,
				// and the scan goes on past it so a real write behind it still lands.
				if (write === null) {
					start = text.indexOf(DEFERRED_MARKER, start + 1);
					continue;
				}

				const { end } = write;
				const replacement = expandDeferredWrites(
					write.replacement,
					resolve,
					infix
				);

				out += text.slice(read, start) + replacement;
				read = end + 1;
				delta += replacement.length - (read - start);
				shifts.push([read, delta]);
				start = text.indexOf(DEFERRED_MARKER, read);
			}
			out += text.slice(read);
			if (i === chunks.length) {
				this._tail = out;
				this._tailLength = out.length;
			} else {
				chunks[i] = out;
			}
			let s = 0;
			for (let k = at; k < mappings.length && mappings[k] === i; k += 4) {
				while (s < shifts.length && shifts[s][0] <= mappings[k + 1]) s++;
				if (s !== 0) mappings[k + 1] += shifts[s - 1][1];
			}
		}
	}

	/**
	 * @returns {string} the printed output
	 */
	/**
	 * Throw away everything printed and stand `text` in its place. For the one
	 * caller that can only tell its output is wrong once it has all of it.
	 * @param {string} text the output to keep instead
	 */
	replaceAll(text) {
		this._deferred = null;
		this._chunks.length = 0;
		this._tail = text;
		this._tailLength = text.length;
		this._mappings.length = 0;
		this._inserts.length = 0;
		this._insertIdx = 0;
		this._pending.length = 0;
		this._pendingAnchor = null;
	}

	result() {
		this._settleDeferred();
		// Trailing kept comments (after the last top-level node) flush here.
		if (this._insertIdx < this._inserts.length) this._flushBefore(Infinity);
		// Nothing was ever cut into its own piece, so there is nothing to join.
		const chunks = this._chunks;
		if (chunks.length === 0) return this._tail;
		// The tail joins as a piece of its own, so the output comes back flat
		// rather than as a rope over the join that every reader flattens again.
		this._cutTail();
		return chunks.join("");
	}
}

// Where an edited walk is with each node: not reached, inside it, inside it
// and owing it children an edit added, done with it, or out of the tree.
const MARK_NONE = 0;
const MARK_ENTERED = 1;
const MARK_GREW = 2;
const MARK_DONE = 3;
const MARK_REMOVED = 4;

/**
 * Where an edit puts nodes: in a node's place, before or after it, or at
 * the end of one of its fields.
 * @typedef {"replace" | "before" | "after" | "end"} EditPlace
 */

/**
 * What a language's tree and walk give the edits {@link EditContext} makes:
 * where a node stands, its fields written, text parsed into nodes, and the
 * walk's steps, which the context takes over once a visitor edits.
 * @typedef {object} EditableTree
 * @property {string} language the language, which opens every error
 * @property {boolean=} ordered whether the print writes children out as the walk reaches them, so nodes added just behind it are walked before it goes on
 * @property {() => number} root the node the walk started at
 * @property {() => number} size the highest node id, nodes counting from `1`
 * @property {(node: number) => boolean} isNode whether an id names a node of the tree
 * @property {(node: number) => number[]} childrenOf the node's children in walk order, as edits left them
 * @property {(node: number) => string} typeName the node's type, for an error
 * @property {(field: number) => string} fieldName a `Field`'s name, for an error
 * @property {(container: number, field: number) => boolean} isList whether the node's field holds a list, throwing where its type has no such field
 * @property {(container: number, field: number) => boolean} isOptional whether the field may hold no node
 * @property {(container: number, node: number) => { field: number, index: number } | undefined} locate where the node stands in the container: its field and index, `-1` in a single-node field
 * @property {(container: number, field: number) => number[]} itemsOf the field's items, `0` for a hole
 * @property {(container: number, field: number, index: number, removeCount: number, items: number[]) => void} write writes nodes in place of `removeCount` items from `index`, `-1` for a single-node field
 * @property {(container: number, field: number, text: string, offset: number) => number[]} parse parses text into nodes added to the tree, as what the field takes
 * @property {(container: number, field: number, added: number[], after: number[], emptied: boolean) => void} check throws where the field would not hold `after`, `added` being the nodes the edit brings in
 * @property {((container: number, field: number, near: number, place: EditPlace) => number)=} offsetOf where nodes an edit puts in a field stand in the input, for a language that orders children by it
 * @property {((nodes: number[], offset: number) => void)=} moved the moved nodes now stand at `offset`
 * @property {((node: number) => number)=} holderOf the node holding one the walk never visits, such as an HTML attribute
 * @property {((node: number, own: boolean) => string | null)=} written once the output holds the node, or with `own` some of its own text, until when it could be edited
 * @property {() => number} current the node whose visitors fire
 * @property {() => boolean} exiting whether they are `exit` visitors
 * @property {() => boolean} printing whether the walk prints
 * @property {() => boolean} halted whether the walk stopped and prints nothing
 * @property {() => void} began the first edit: the walk hands over to {@link EditContext.resume}
 * @property {(node: number, index: number, visits: boolean) => boolean} enter fires the node's `enter` visitors where it `visits`, returning whether the walk descends
 * @property {((node: number, descends: boolean) => void)=} entered the node's `enter` visitors are done and it is still in the tree
 * @property {((node: number) => boolean)=} opens whether a print walks what the node holds where its visitors do not descend into it
 * @property {(node: number, index: number, visits: boolean) => void} exit fires the node's `exit` visitors where it `visits`
 * @property {(node: number, index: number) => void} print prints the node, once the walk is done with it
 * @property {() => () => void} suspend keeps where the walk is for a nested walk of added nodes, returning what puts it back
 */

/**
 * @param {string} name a type's name
 * @returns {string} it after its indefinite article, for an error
 */
const withArticle = (name) =>
	`${/^(?:A|E|I|O|U)/.test(name) ? "an" : "a"} ${name}`;

/**
 * The edits a language's `path` makes, alike in every language: nodes put in
 * place of one, beside it or at the end of a field, or taken out, and the walk
 * taking each edit up as Babel's does. The language gives the tree's reads and
 * writes and its walk's steps as an {@link EditableTree}.
 */
class EditContext {
	/**
	 * @param {EditableTree} tree the language's tree and walk
	 * @param {number[]} parents the nodes the walk is inside, outermost first, which the language reads too
	 */
	constructor(tree, parents) {
		/** @type {EditableTree} */
		this.tree = tree;
		/** @type {number[]} */
		this.parents = parents;
		/** @type {Uint8Array | null} by node, where the walk is with it, made by the first edit */
		this.marks = null;
		/** @type {Int32Array | null} by node, the node holding it, `0` at the root and out of the tree */
		this.holders = null;
		// Where the first edit left the walk, which unwinds to take it up again.
		/** @type {{ node: number, exiting: boolean, descends: boolean }} */
		this._began = { node: 0, exiting: false, descends: false };
	}

	/**
	 * Forgets the walk's edits, at its start and end.
	 * @returns {void}
	 */
	reset() {
		this.marks = null;
		this.holders = null;
		this._began.node = 0;
	}

	/**
	 * @param {string} message what is wrong
	 * @returns {Error} the error, in the language's name
	 */
	error(message) {
		return new Error(`${this.tree.language} syntax: ${message}`);
	}

	/**
	 * @param {number} node a node
	 * @returns {string} its type after its article, for an error
	 */
	describe(node) {
		return withArticle(this.tree.typeName(node));
	}

	/**
	 * Reads where the walk is with every node, on its first edit: the nodes it
	 * left behind are done, the ones it is inside entered, and each node's
	 * holder read off the tree.
	 * @returns {void}
	 */
	start() {
		if (this.marks !== null) return;
		const tree = this.tree;
		const marks = new Uint8Array(tree.size() + 1);
		const holders = new Int32Array(tree.size() + 1);
		const current = tree.current();
		const exiting = tree.exiting();
		let reached = false;
		/**
		 * @param {number} node a node, the walk's order reaching it
		 * @param {boolean} done whether the walk is done with it
		 * @returns {void}
		 */
		const read = (node, done) => {
			const children = tree.childrenOf(node);
			for (let i = 0; i < children.length; i++) holders[children[i]] = node;
			if (done || reached) {
				if (done) marks[node] = MARK_DONE;
				for (let i = 0; i < children.length; i++) read(children[i], done);
				return;
			}
			marks[node] = MARK_ENTERED;
			if (node === current) {
				reached = true;
				// An `exit` visitor's node has its children walked already.
				for (let i = 0; i < children.length; i++) read(children[i], exiting);
				return;
			}
			for (let i = 0; i < children.length; i++) read(children[i], false);
			if (!reached) marks[node] = MARK_DONE;
		};
		read(tree.root(), false);
		this.marks = marks;
		this.holders = holders;
		const parents = this.parents;
		parents.length = 0;
		for (let n = holders[current]; n !== 0; n = holders[n]) parents.push(n);
		parents.reverse();
		tree.began();
	}

	/**
	 * @param {number} node a node
	 * @returns {number} the node holding it, `0` for the root and one out of the tree
	 */
	holderOf(node) {
		if (node < 0) {
			return /** @type {(node: number) => number} */ (this.tree.holderOf)(node);
		}
		return /** @type {Int32Array} */ (this.holders)[node];
	}

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether the walk printed it already
	 */
	isPrinted(node) {
		return (
			node > 0 &&
			this.tree.printing() &&
			/** @type {Uint8Array} */ (this.marks)[node] === MARK_DONE
		);
	}

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether the walk is inside it
	 */
	isWalking(node) {
		if (node < 0) return false;
		const mark = /** @type {Uint8Array} */ (this.marks)[node];
		return mark === MARK_ENTERED || mark === MARK_GREW;
	}

	/**
	 * @param {number} node a node the walk is inside
	 * @returns {boolean} whether an edit took it out of the tree or moved it, so the walk leaves it
	 */
	isLeft(node) {
		const mark = /** @type {Uint8Array} */ (this.marks)[node];
		return mark === MARK_REMOVED || mark === MARK_NONE;
	}

	/**
	 * Reads the nodes a parse added, ids `first` to `last`: the columns grow
	 * to hold them, and each one's children are its.
	 * @param {number} first the first node
	 * @param {number} last the last node
	 * @returns {void}
	 */
	added(first, last) {
		const tree = this.tree;
		let marks = /** @type {Uint8Array} */ (this.marks);
		if (last >= marks.length) {
			const size = Math.max(last + 1, marks.length * 2);
			marks = new Uint8Array(size);
			marks.set(/** @type {Uint8Array} */ (this.marks));
			const holders = new Int32Array(size);
			holders.set(/** @type {Int32Array} */ (this.holders));
			this.marks = marks;
			this.holders = holders;
		}
		const holders = /** @type {Int32Array} */ (this.holders);
		for (let node = first; node <= last; node++) {
			const children = tree.childrenOf(node);
			for (let i = 0; i < children.length; i++) holders[children[i]] = node;
		}
	}

	/**
	 * @param {number} node what an edit was given as a node
	 * @returns {void}
	 */
	checkNode(node) {
		if (!Number.isInteger(node) || node === 0 || !this.tree.isNode(node)) {
			throw this.error(`${node} is no node`);
		}
	}

	/**
	 * Throws where the output holds the node, or some of it, already.
	 * @param {number} node a node
	 * @param {boolean=} own whether only its own text counts, not what it holds: what goes in its place or before it
	 * @returns {void}
	 */
	checkWritable(node, own = false) {
		const until =
			!own && this.isPrinted(node)
				? "its exit visitors return"
				: this.tree.written === undefined
					? null
					: this.tree.written(node, own);
		if (until !== null) {
			throw this.error(
				`${this.describe(
					node
				)} the walk printed already can no longer be edited; edit it before ${until}`
			);
		}
	}

	/**
	 * @param {number} node a node in the tree
	 * @returns {{ container: number, field: number, index: number }} the node holding it, the field it is in, and its index there, `-1` in a single-node field
	 */
	locate(node) {
		const tree = this.tree;
		if (node === tree.root()) {
			throw this.error(`the ${tree.typeName(node)} is in no field`);
		}
		const container = this.holderOf(node);
		const at = container === 0 ? undefined : tree.locate(container, node);
		if (at === undefined) {
			throw this.error(`the ${tree.typeName(node)} is not in the tree`);
		}
		return { container, field: at.field, index: at.index };
	}

	/**
	 * Sets a node and everything under it as not reached, to be walked where
	 * an edit moved it.
	 * @param {number} node the node
	 * @returns {void}
	 */
	_resetMarks(node) {
		const marks = /** @type {Uint8Array} */ (this.marks);
		if (node < 0 || marks[node] === MARK_NONE) return;
		marks[node] = MARK_NONE;
		const children = this.tree.childrenOf(node);
		for (let i = 0; i < children.length; i++) this._resetMarks(children[i]);
	}

	/**
	 * The nodes now stand in the container: the walk reads its children again
	 * where it is inside it, or walks them where it is done with it and prints
	 * nothing.
	 * @param {number} container the node
	 * @param {number[]} items the nodes, `0` for a hole
	 * @returns {void}
	 */
	_attached(container, items) {
		const marks = /** @type {Uint8Array} */ (this.marks);
		const holders = /** @type {Int32Array} */ (this.holders);
		for (let i = 0; i < items.length; i++) {
			if (items[i] <= 0) continue;
			holders[items[i]] = container;
			this._resetMarks(items[i]);
		}
		if (container < 0) return;
		const mark = marks[container];
		if (mark === MARK_ENTERED) {
			marks[container] = MARK_GREW;
		} else if (mark === MARK_DONE && !this.tree.printing()) {
			this._walkAdded(container, items);
		}
	}

	/**
	 * The node left the container, to stand elsewhere where `moving`.
	 * @param {number} node the node
	 * @param {number} container the node that held it
	 * @param {boolean} moving whether it moves rather than leaves the tree
	 * @returns {void}
	 */
	_detached(node, container, moving) {
		if (node < 0) return;
		const marks = /** @type {Uint8Array} */ (this.marks);
		/** @type {Int32Array} */ (this.holders)[node] = 0;
		// Taken out while the walk is inside it, the nodes it holds go with it.
		if (marks[node] === MARK_ENTERED || marks[node] === MARK_GREW) {
			const at = this.parents.indexOf(node);
			if (at !== -1) {
				for (let i = at + 1; i < this.parents.length; i++) {
					marks[this.parents[i]] = MARK_REMOVED;
				}
				marks[this.tree.current()] = MARK_REMOVED;
			}
		}
		marks[node] = MARK_REMOVED;
		// Moved, it is walked anew: the walk inside the container must not find it there.
		if (moving && container > 0 && marks[container] === MARK_ENTERED) {
			marks[container] = MARK_GREW;
		}
	}

	/**
	 * What a field holds once `removeCount` items from `index` give way to
	 * `items`, those of them it held moving.
	 * @param {number} container the node
	 * @param {number} field the `Field`
	 * @param {number} index the first item replaced, `-1` for a single-node field
	 * @param {number} removeCount how many items go
	 * @param {number[]} items what takes their place
	 * @returns {number[]} the field's items after
	 */
	_after(container, field, index, removeCount, items) {
		if (index === -1) return items;
		const current = this.tree.itemsOf(container, field);
		/** @type {number[]} */
		const after = [];
		let at = 0;
		for (let i = 0; i < current.length; i++) {
			if (i === index) at = after.length;
			if (i >= index && i < index + removeCount) continue;
			if (current[i] !== 0 && items.includes(current[i])) continue;
			after.push(current[i]);
		}
		if (index >= current.length) at = after.length;
		after.splice(at, 0, ...items);
		return after;
	}

	/**
	 * Reads what an edit puts in a field: text parsed for it, and nodes moved
	 * from where they stand, checked before anything is changed.
	 * @param {string | number | (string | number)[]} input text or nodes
	 * @param {number} container the node the field is of
	 * @param {number} field the `Field`
	 * @param {number} offset where parsed nodes stand in the input
	 * @returns {{ items: number[], moved: number[] }} what stands in the field, and which of it moves from elsewhere
	 */
	_readItems(input, container, field, offset) {
		const tree = this.tree;
		const entries = Array.isArray(input) ? input : [input];
		/** @type {number[]} */
		const items = [];
		/** @type {number[]} */
		const moved = [];
		for (const entry of entries) {
			if (typeof entry === "string") {
				const first = tree.size() + 1;
				for (const item of tree.parse(container, field, entry, offset)) {
					items.push(item);
				}
				if (tree.size() >= first) this.added(first, tree.size());
				continue;
			}
			if (entry === 0) {
				items.push(0);
				continue;
			}
			this.checkNode(entry);
			for (let n = container; n !== 0; n = this.holderOf(n)) {
				if (n === entry) {
					throw this.error(
						`${this.describe(entry)} cannot be put inside itself`
					);
				}
			}
			if (entry !== tree.current() && this.isWalking(entry)) {
				throw this.error(
					`the walk is inside the ${tree.typeName(
						entry
					)}, which cannot move until it leaves it`
				);
			}
			if (this.holderOf(entry) !== 0) {
				const from = this.locate(entry);
				this.checkWritable(from.container);
				if (from.index === -1 && !tree.isOptional(from.container, from.field)) {
					throw this.error(
						`moving the ${tree.typeName(entry)} would leave ${this.describe(
							from.container
						)}'s ${tree.fieldName(from.field)} empty`
					);
				}
				moved.push(entry);
			}
			items.push(entry);
		}
		return { items, moved };
	}

	/**
	 * Takes nodes out of where they stand, to stand at `offset` elsewhere.
	 * @param {number[]} moved the nodes
	 * @param {number} offset where they go in the input
	 * @returns {void}
	 */
	_takeOut(moved, offset) {
		for (const node of moved) {
			const from = this.locate(node);
			this.tree.write(from.container, from.field, from.index, 1, []);
			this._detached(node, from.container, true);
		}
		if (moved.length !== 0 && this.tree.moved !== undefined) {
			this.tree.moved(moved, offset);
		}
	}

	/**
	 * Writes nodes into a field in place of `removeCount` items from `index`.
	 * @param {number} container the node
	 * @param {number} field the `Field`
	 * @param {number} index where they go, `-1` for a single-node field
	 * @param {number} removeCount how many items they replace
	 * @param {number[]} items the nodes
	 * @returns {void}
	 */
	_write(container, field, index, removeCount, items) {
		this.tree.write(container, field, index, removeCount, items);
		this._attached(container, items);
	}

	/**
	 * @param {number} container the node
	 * @param {number} field the `Field`
	 * @param {number} near the node the edit is made at
	 * @param {EditPlace} place where it puts nodes
	 * @returns {number} where they stand in the input
	 */
	_offsetOf(container, field, near, place) {
		return this.tree.offsetOf === undefined
			? 0
			: this.tree.offsetOf(container, field, near, place);
	}

	/**
	 * @param {string | number | (string | number)[]} replacement text or nodes
	 * @param {number} node the node replaced
	 * @returns {number[]} the nodes in its place
	 */
	replaceWith(replacement, node) {
		this.checkNode(node);
		const location = this.locate(node);
		this.checkWritable(location.container);
		this.checkWritable(node, true);
		const { container, field } = location;
		const offset = this._offsetOf(container, field, node, "replace");
		const { items, moved } = this._readItems(
			replacement,
			container,
			field,
			offset
		);
		this.tree.check(
			container,
			field,
			items,
			this._after(container, field, location.index, 1, items),
			location.index === -1 && items.length === 0
		);
		this._takeOut(
			moved.filter((item) => item !== node),
			offset
		);
		const at = this.locate(node);
		this._write(at.container, at.field, at.index, 1, items);
		if (!items.includes(node)) this._detached(node, at.container, false);
		return items;
	}

	/**
	 * @param {"before" | "after" | number} where before or after the node, or a `Field` of it
	 * @param {string | number | (string | number)[]} nodes text or nodes
	 * @param {number} node the node
	 * @returns {number[]} the nodes inserted
	 */
	insert(where, nodes, node) {
		this.checkNode(node);
		const tree = this.tree;
		if (where === "before" || where === "after") {
			const location = this.locate(node);
			const { container, field } = location;
			if (location.index === -1) {
				throw this.error(
					`${this.describe(container)}'s ${tree.fieldName(
						field
					)} holds one node; replace it instead`
				);
			}
			this.checkWritable(container);
			if (where === "before") this.checkWritable(node, true);
			const offset = this._offsetOf(container, field, node, where);
			const { items, moved } = this._readItems(nodes, container, field, offset);
			if (moved.includes(node)) {
				throw this.error(
					`${this.describe(node)} cannot be inserted ${where} itself`
				);
			}
			const index = where === "before" ? location.index : location.index + 1;
			tree.check(
				container,
				field,
				items,
				this._after(container, field, index, 0, items),
				false
			);
			this._takeOut(moved, offset);
			const at = this.locate(node);
			this._write(
				at.container,
				at.field,
				where === "before" ? at.index : at.index + 1,
				0,
				items
			);
			return items;
		}
		if (typeof where !== "number") {
			throw this.error(
				`insert() takes "before", "after" or a Field, not ${String(where)}`
			);
		}
		const list = tree.isList(node, where);
		this.checkWritable(node);
		const count = tree.itemsOf(node, where).length;
		if (!list && count !== 0) {
			throw this.error(
				`${this.describe(node)}'s ${tree.fieldName(
					where
				)} holds a node already; replace it instead`
			);
		}
		const offset = this._offsetOf(node, where, node, "end");
		const { items, moved } = this._readItems(nodes, node, where, offset);
		tree.check(
			node,
			where,
			items,
			this._after(node, where, list ? count : -1, 0, items),
			false
		);
		this._takeOut(moved, offset);
		this._write(
			node,
			where,
			list ? tree.itemsOf(node, where).length : -1,
			0,
			items
		);
		return items;
	}

	/**
	 * @param {number} node the node removed
	 * @returns {void}
	 */
	remove(node) {
		this.checkNode(node);
		const location = this.locate(node);
		const { container, field, index } = location;
		this.checkWritable(container);
		this.checkWritable(node, true);
		this.tree.check(
			container,
			field,
			[],
			this._after(container, field, index, 1, []),
			index === -1
		);
		this.tree.write(container, field, index, 1, []);
		this._detached(node, container, false);
	}

	/**
	 * Walks the items an edit left in a field that the walk has not reached,
	 * for a language whose own walk goes on once edits begin, reading the
	 * marks: the items are read again where an edit adds to the node meanwhile.
	 * @param {number} node the node
	 * @param {number} field the `Field`
	 * @param {(item: number, index: number) => void} walk walks one item and what it holds
	 * @returns {void}
	 */
	walkRest(node, field, walk) {
		const tree = this.tree;
		let items = tree.itemsOf(node, field);
		for (let i = 0; i < items.length; i++) {
			const item = items[i];
			// Read afresh: an edit inside `walk` grows `marks` past the ids it adds.
			let marks = /** @type {Uint8Array} */ (this.marks);
			if (item > 0 && marks[item] === MARK_NONE) {
				walk(item, i);
				if (tree.halted()) return;
				marks = /** @type {Uint8Array} */ (this.marks);
			}
			if (this.isLeft(node)) return;
			if (marks[node] === MARK_GREW) {
				marks[node] = MARK_ENTERED;
				items = tree.itemsOf(node, field);
				i = -1;
			}
		}
	}

	/**
	 * Marks a node the walk enters, or with `done` leaves, once edits begin.
	 * @param {number} node the node
	 * @param {boolean} done whether the walk is done with it
	 * @returns {void}
	 */
	mark(node, done) {
		/** @type {Uint8Array} */ (this.marks)[node] = done
			? MARK_DONE
			: MARK_ENTERED;
	}

	/**
	 * Where the first edit leaves the walk, thrown to unwind it so that
	 * {@link resume} takes it up again.
	 * @param {number} node the node whose visitor made the edit
	 * @param {boolean} exiting whether its `exit` visitors made it
	 * @param {boolean} descends whether the walk descends into it
	 * @returns {{ node: number, exiting: boolean, descends: boolean }} what to throw
	 */
	unwind(node, exiting, descends) {
		const began = this._began;
		began.node = node;
		began.exiting = exiting;
		began.descends = descends;
		return began;
	}

	/**
	 * @param {ThrownValue} thrown what a walk threw
	 * @returns {boolean} whether it is {@link unwind}'s
	 */
	isUnwind(thrown) {
		return thrown === this._began;
	}

	/**
	 * Takes the walk up again from the root, after {@link unwind}: the nodes it
	 * was inside are resumed past their `enter` visitors, as the marks read.
	 * @returns {void}
	 */
	resume() {
		this.parents.length = 0;
		this._resumeNode(this.tree.root(), 0, true);
	}

	/**
	 * @param {number} node a node the walk was inside
	 * @param {number} index its index among its siblings
	 * @param {boolean} visits whether its visitors fire
	 * @returns {void}
	 */
	_resumeNode(node, index, visits) {
		const began = this._began;
		if (node !== began.node) {
			this._resumeEdited(node, index, visits, true);
			return;
		}
		began.node = 0;
		if (began.exiting) {
			this._resumeExited(node, index, visits && began.descends);
		} else {
			this._entered(node, visits, began.descends);
			this._resumeEdited(node, index, visits, began.descends);
		}
	}

	/**
	 * Walks a node's children, skipping those the walk is done with. Where an
	 * edit adds children to the node meanwhile, they are read again and the
	 * ones not yet walked are.
	 * @param {number} node the node
	 * @param {boolean} visits whether their visitors fire
	 * @returns {void}
	 */
	_walkChildren(node, visits) {
		const tree = this.tree;
		let children = tree.childrenOf(node);
		/** @type {Uint8Array} */ (this.marks)[node] = MARK_ENTERED;
		this.parents.push(node);
		for (let i = 0; i < children.length; i++) {
			const mark = /** @type {Uint8Array} */ (this.marks)[children[i]];
			if (mark === MARK_NONE) {
				this._walkNode(children[i], i, visits);
				if (tree.halted()) break;
			} else if (
				this._began.node !== 0 &&
				(mark === MARK_ENTERED || mark === MARK_GREW)
			) {
				this._resumeNode(children[i], i, visits);
			}
			if (this.isLeft(node)) break;
			if (/** @type {Uint8Array} */ (this.marks)[node] === MARK_GREW) {
				/** @type {Uint8Array} */ (this.marks)[node] = MARK_ENTERED;
				children = tree.childrenOf(node);
				i = -1;
			}
		}
		this.parents.pop();
	}

	/**
	 * Walks a node and everything under it, as the language's walk does,
	 * reading where the walk is off the marks.
	 * @param {number} node the node
	 * @param {number} index its index among its siblings
	 * @param {boolean} visits whether its visitors fire
	 * @returns {void}
	 */
	_walkNode(node, index, visits) {
		/** @type {Uint8Array} */ (this.marks)[node] = MARK_ENTERED;
		const descends = this.tree.enter(node, index, visits);
		this._entered(node, visits, descends);
		this._resumeEdited(node, index, visits, descends);
	}

	/**
	 * A node's `enter` visitors are done: for a print that writes children as
	 * the walk reaches them, the nodes they put just before it are walked first.
	 * @param {number} node the node
	 * @param {boolean} visits whether its visitors fire
	 * @param {boolean} descends whether the walk descends into it
	 * @returns {void}
	 */
	_entered(node, visits, descends) {
		if (this.isLeft(node)) return;
		const tree = this.tree;
		const holder = this.holderOf(node);
		if (
			tree.ordered &&
			holder > 0 &&
			/** @type {Uint8Array} */ (this.marks)[holder] === MARK_GREW
		) {
			const siblings = tree.childrenOf(holder);
			for (let i = 0; i < siblings.length && siblings[i] !== node; i++) {
				// Read afresh: walking a sibling can grow `marks`.
				if (/** @type {Uint8Array} */ (this.marks)[siblings[i]] === MARK_NONE) {
					this._walkNode(siblings[i], i, visits);
				}
			}
		}
		if (!this.isLeft(node) && tree.entered !== undefined) {
			tree.entered(node, descends);
		}
	}

	/**
	 * Goes on with a node past its `enter` visitors: the children not yet
	 * walked, its `exit` visitors, its printer.
	 * @param {number} node the node
	 * @param {number} index its index among its siblings
	 * @param {boolean} visits whether its visitors fire
	 * @param {boolean} descends whether the walk descends into it
	 * @returns {void}
	 */
	_resumeEdited(node, index, visits, descends) {
		const tree = this.tree;
		if (tree.halted()) return;
		// An edit took it out of the tree, or moved it to be walked where it went.
		if (this.isLeft(node)) return;
		if (
			descends ||
			(tree.printing() && (tree.opens === undefined || tree.opens(node)))
		) {
			this._walkChildren(node, visits && descends);
			if (this.isLeft(node)) return;
		}
		tree.exit(node, index, visits);
		this._resumeExited(node, index, visits && descends);
	}

	/**
	 * Goes on with a node past its `exit` visitors: the children they added,
	 * then its printer.
	 * @param {number} node the node
	 * @param {number} index its index among its siblings
	 * @param {boolean} visits whether its children's visitors fire
	 * @returns {void}
	 */
	_resumeExited(node, index, visits) {
		if (/** @type {Uint8Array} */ (this.marks)[node] === MARK_GREW) {
			this._walkChildren(node, visits);
		}
		if (this.isLeft(node)) return;
		/** @type {Uint8Array} */ (this.marks)[node] = MARK_DONE;
		if (this.tree.printing()) this.tree.print(node, index);
	}

	/**
	 * Walks nodes an edit added to a node the walk is done with, where it
	 * prints nothing: as Babel's does, every node an edit adds is visited.
	 * @param {number} container the node they were added to
	 * @param {number[]} items the nodes
	 * @returns {void}
	 */
	_walkAdded(container, items) {
		const parents = this.parents;
		const saved = [...parents];
		const restore = this.tree.suspend();
		parents.length = 0;
		for (let n = container; n !== 0; n = this.holderOf(n)) parents.push(n);
		parents.reverse();
		try {
			const siblings = this.tree.childrenOf(container);
			for (let i = 0; i < items.length; i++) {
				if (
					items[i] <= 0 ||
					/** @type {Uint8Array} */ (this.marks)[items[i]] !== MARK_NONE
				) {
					continue;
				}
				this._walkNode(items[i], siblings.indexOf(items[i]), true);
			}
		} finally {
			parents.length = 0;
			for (let i = 0; i < saved.length; i++) parents.push(saved[i]);
			restore();
		}
	}
}

/**
 * @typedef {{ renderEmbeddedSource?: (source: string, hole: DeferredEmbeddedSource) => Promise<string | undefined> | string | undefined }} AsyncRenderer the grammar's renderer, as `processAsync` widens it: it may answer asynchronously, and is handed each {@link DeferredWrite} whole
 */

/**
 * Whether a value is a promise, which only `processAsync` waits for.
 * @template T
 * @param {T | Promise<T>} value the value
 * @returns {value is Promise<T>} whether it is one
 */
const isPromise = (value) =>
	value !== null &&
	typeof value === "object" &&
	typeof (/** @type {Promise<T>} */ (value).then) === "function";

/**
 * Leaves a rejection for whoever waits on the promise, so it is not unhandled.
 * @returns {void}
 */
const ignoreRejection = () => {};

/**
 * @param {ProcessMode} mode what a run produces
 * @returns {mode is PrintOptions["mode"]} whether it prints
 */
const isPrintMode = (mode) => mode === "minify" || mode === "beautify";

/**
 * The run's `mode`, refused when no run produces it.
 * @param {{ mode?: ProcessMode }} options the run's options
 * @param {string} method the method asked, for the message
 * @returns {ProcessMode} the mode, `"walk"` by default
 */
const checkedMode = (options, method) => {
	const { mode = "walk" } = options;
	if (
		mode !== "walk" &&
		mode !== "tree" &&
		mode !== "copy" &&
		!isPrintMode(mode)
	) {
		throw new TypeError(
			`SourceProcessor.${method}: mode is "walk", "tree", "copy", "minify" or "beautify", got ${JSON.stringify(mode)}`
		);
	}
	return mode;
};

/**
 * A plain visitor map as a plugin: no name, stage 0.
 * @template TPath
 * @template TProcessOptions
 * @template TState
 * @param {VisitorMap<TPath>} visitors the map
 * @returns {RegisteredPlugin<TPath, TProcessOptions, TState>} the plugin
 */
const plainPlugin = (visitors) => ({
	name: undefined,
	stage: 0,
	order: 0,
	visitors: [visitors],
	pre: [],
	post: []
});

/**
 * Insert a plugin after every one of a lower stage, or of the same stage and an
 * earlier turn, replacing a plugin of its name unless that one came later.
 * @template TPath
 * @template TProcessOptions
 * @template TState
 * @param {RegisteredPlugin<TPath, TProcessOptions, TState>[]} plugins the list, in run order
 * @param {RegisteredPlugin<TPath, TProcessOptions, TState>} plugin the plugin
 * @returns {boolean} whether the list changed
 */
const insertPlugin = (plugins, plugin) => {
	if (plugin.name !== undefined) {
		for (let i = 0; i < plugins.length; i++) {
			if (plugins[i].name !== plugin.name) continue;
			// A plugin function that answered late loses to a later registration.
			if (plugins[i].order > plugin.order) return false;
			plugins.splice(i, 1);
			break;
		}
	}
	let at = plugins.length;
	while (
		at > 0 &&
		(plugins[at - 1].stage > plugin.stage ||
			(plugins[at - 1].stage === plugin.stage &&
				plugins[at - 1].order > plugin.order))
	) {
		at--;
	}
	plugins.splice(at, 0, plugin);
	return true;
};

/**
 * Merge plugins, in order, into what a run dispatches from.
 * @template TPath
 * @template TProcessOptions
 * @template TState
 * @param {RegisteredPlugin<TPath, TProcessOptions, TState>[]} plugins the plugins, in run order
 * @returns {CompiledPlugins<TPath, TProcessOptions, TState>} the merged visitors and hooks
 */
const compilePlugins = (plugins) => {
	/** @type {CompiledPlugins<TPath, TProcessOptions, TState>} */
	const compiled = { visitors: [], hooked: [] };
	for (const plugin of plugins) {
		if (plugin.pre.length > 0 || plugin.post.length > 0) {
			compiled.hooked.push({ pre: plugin.pre, post: plugin.post });
		}
		for (const map of plugin.visitors) {
			// A map's keys are node-type enum members; `Object.keys` stringifies them,
			// so index the compiled array by the number to match the numeric `node.type`.
			for (const type of Object.keys(map)) {
				const key = Number(type);
				const visitor = map[key];
				let bucket = compiled.visitors[key];
				if (!bucket) {
					bucket = { enter: [], exit: [] };
					compiled.visitors[key] = bucket;
				}
				if (typeof visitor === "function") {
					bucket.enter.push(visitor);
				} else {
					if (visitor.enter) bucket.enter.push(visitor.enter);
					if (visitor.exit) bucket.exit.push(visitor.exit);
				}
			}
		}
	}
	return compiled;
};

/**
 * What a run's hooks are handed.
 * @template TProcessOptions
 * @template TState
 * @param {TProcessOptions} options the run's options
 * @param {ProcessMode} mode what the run produces
 * @param {TState} state the run's `state`
 * @returns {PluginRun<TProcessOptions, TState>} the run
 */
const pluginRun = (options, mode, state) => ({ mode, options, state });

/**
 * @returns {PluginState} a plugin's state for one run, its hooks' `this`
 */
const newPluginState = () => ({});

/**
 * Run each plugin's hooks of one kind, refusing one that answers with a promise.
 * @template TPath
 * @template TProcessOptions
 * @template TState
 * @param {CompiledPlugins<TPath, TProcessOptions, TState>["hooked"]} hooked each plugin's hooks
 * @param {"pre" | "post"} kind which hooks
 * @param {PluginRun<TProcessOptions, TState>} run the run
 * @param {PluginState[]} states each plugin's `this`
 * @returns {void}
 */
const hooksSync = (hooked, kind, run, states) => {
	for (let i = 0; i < hooked.length; i++) {
		const hooks = hooked[i][kind];
		for (let j = 0; j < hooks.length; j++) {
			const answer = hooks[j].call(states[i], run);
			if (isPromise(answer)) {
				answer.catch(ignoreRejection);
				throw new Error(
					`SourceProcessor.processSync: a plugin's ${kind} hook answered with a promise; use processAsync`
				);
			}
		}
	}
};

/**
 * Run each plugin's hooks of one kind, one after another, waiting for each.
 * @template TPath
 * @template TProcessOptions
 * @template TState
 * @param {CompiledPlugins<TPath, TProcessOptions, TState>["hooked"]} hooked each plugin's hooks
 * @param {"pre" | "post"} kind which hooks
 * @param {PluginRun<TProcessOptions, TState>} run the run
 * @param {PluginState[]} states each plugin's `this`
 * @returns {Promise<void>} once every hook has finished
 */
const hooksAsync = async (hooked, kind, run, states) => {
	for (let i = 0; i < hooked.length; i++) {
		const hooks = hooked[i][kind];
		for (let j = 0; j < hooks.length; j++) {
			await hooks[j].call(states[i], run);
		}
	}
};

/**
 * Visitor coordinator: owns the visitor registry and drives a language
 * `grammar` over the source. Language-agnostic - each syntax (CSS, HTML, ...)
 * binds its own grammar, node-type enum and (optionally) node printer.
 * Usage:
 *
 * ```
 * processor.use({ [NodeType.X]: (path) => {}, [NodeType.Y]: { enter, exit } });
 * processor.processSync(source);
 * ```
 * @template TLanguage the language it runs, such as `webpack.css.language`
 * @template [TState=undefined] what `process` hands every visitor as `path.state`, none by default
 * @template [TPath=LanguagePath<TLanguage>] the path its visitors receive
 * @template [TNode=LanguageNode<TLanguage>]
 * @template [TValue=LanguageValue<TLanguage>] what the language's `path.value` reads a node as
 * @template [TProcessOptions=Declared<LanguageProcessOptions<TLanguage>, Record<never, never>>] the parser's own process options
 * @template [TPrintOptions=Declared<LanguagePrintOptions<TLanguage>, PrintOptions>]
 * @template {NodeParts} [TParts=Declared<LanguageParts<TLanguage>, AnyParts>] the language's parts, which type each visitor's path by node type
 * @template [TVisitors=LanguageVisitorMap<TPath, TParts, TState>] the language's visitor map, each path typed by its key and with `TState`
 */
class SourceProcessor {
	/**
	 * @param {TLanguage & Language<TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts>} language the language it runs
	 */
	constructor(language) {
		/** @type {TLanguage & Language<TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts>} */
		this._language = language;
		/** @type {Grammar<TPath, TNode, TProcessOptions, TPrintOptions>} */
		this._grammar = language.parser;
		// Built on the first plugin function, so a processor that has none never
		// reads webpack's version.
		/** @type {PluginApi<TLanguage> | undefined} */
		this._api = undefined;
		/** @type {RegisteredPlugin<TPath, TProcessOptions, TState>[]} */
		this._plugins = [];
		// Counts registrations, so a plugin function answering later keeps its turn.
		this._order = 0;
		// Plugin functions that answered with a promise, which `processAsync` awaits.
		/** @type {Promise<void>[]} */
		this._pending = [];
		// Merged from `_plugins` on the next run, kept until a plugin changes.
		/** @type {CompiledPlugins<TPath, TProcessOptions, TState> | undefined} */
		this._compiled = undefined;
		/** @type {NodePrinter<TPath, TNode, TPrintOptions> | undefined} */
		this._printer = undefined;
		// Its own path, reading through the language's, so `state` is only ever
		// this processor's: a run sets it for its visitors and puts it back after.
		/** @type {(TPath & { state?: TState }) | undefined} */
		this._path = Object.create(language.path);
		// Set for the one print {@link processDeferred} holds open, so a run
		// hands it the context instead of building the output straight away.
		/** @type {((ctx: PrintContext<TPath, TNode, TPrintOptions>, build: () => { code: string, map: SourceMap | undefined }) => void) | null} */
		this._deferred = null;
	}

	/**
	 * @returns {PluginApi<TLanguage>} what a plugin function receives first
	 */
	_pluginApi() {
		if (this._api === undefined) {
			this._api = {
				language: this._language,
				version: require("../../package.json").version
			};
		}
		return this._api;
	}

	/**
	 * Register one bucket for several node types, as a map naming each would;
	 * its path takes only the parts those types have.
	 * @template {number} T
	 * @overload
	 * @param {T[]} types the node types the bucket visits
	 * @param {VisitorBucket<TypedNodePath<TPath, TNode, TParts, T, TState>>} bucket the visitor
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	/**
	 * Register a plugin function: called once, here, with the language's syntax
	 * API and `options`, it returns the plugin.
	 * @template TOptions
	 * @overload
	 * @param {SourceProcessorPluginFunction<PluginApi<TLanguage>, TOptions, TVisitors, TProcessOptions, TState>} plugin builds the plugin
	 * @param {TOptions=} options the plugin's own options, its function's second argument
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	/**
	 * Register a plugin: a named set of visitors and run hooks, run in `stage`
	 * order, which replaces an earlier plugin of the same name.
	 * @overload
	 * @param {SourceProcessorPlugin<TVisitors, TProcessOptions, TState>} plugin the plugin
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	/**
	 * Register a visitor map; calls accumulate per node type, and each
	 * visitor's path takes only its type's parts.
	 * A bucket is a function (= `{ enter }`) or `{ enter?, exit? }`.
	 * @overload
	 * @param {TVisitors} map visitor map keyed by node type
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	/**
	 * Register a visitor map built at runtime, keyed by any node type.
	 * @overload
	 * @param {VisitorMap<TPath>} map visitor map keyed by node type
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	/**
	 * Register a plugin function: called once, here, with the language's syntax
	 * API and `options`, it returns the plugin, or a promise of it that
	 * `processAsync` waits for.
	 * @template TOptions
	 * @overload
	 * @param {SourceProcessorPluginFunction<PluginApi<TLanguage>, TOptions, TVisitors, TProcessOptions, TState>} plugin builds the plugin
	 * @param {TOptions=} options the plugin's own options, its function's second argument
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	/**
	 * Register a plugin: a named set of visitors and run hooks, run in `stage`
	 * order, which replaces an earlier plugin of the same name.
	 * @overload
	 * @param {SourceProcessorPlugin<TVisitors, TProcessOptions, TState>} plugin the plugin
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	/**
	 * @template TOptions
	 * @param {number[] | TVisitors | VisitorMap<TPath> | SourceProcessorPlugin<TVisitors, TProcessOptions, TState> | SourceProcessorPluginFunction<PluginApi<TLanguage>, TOptions, TVisitors, TProcessOptions, TState>} map visitor map, plugin, plugin function, or the node types `bucket` visits
	 * @param {VisitorBucket<TypedNodePath<TPath, TNode, TParts, number, TState>> | TOptions=} bucket the visitor, with an array of types; the options, with a plugin function
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	use(map, bucket) {
		if (Array.isArray(map)) {
			if (bucket === undefined) {
				throw new TypeError(
					"SourceProcessor.use(types, bucket): a visitor is required"
				);
			}
			/** @type {VisitorMap<TPath>} */
			const visitors = {};
			for (let i = 0; i < map.length; i++) {
				visitors[map[i]] = /** @type {VisitorBucket<TPath>} */ (bucket);
			}
			this._add(plainPlugin(visitors), this._order++);
			return this;
		}
		const order = this._order++;
		const plugin = this._resolve(
			/** @type {Exclude<number[] | TVisitors | VisitorMap<TPath> | SourceProcessorPlugin<TVisitors, TProcessOptions, TState> | SourceProcessorPluginFunction<PluginApi<TLanguage>, TOptions, TVisitors, TProcessOptions, TState>, number[]>} */ (
				map
			),
			/** @type {TOptions} */ (bucket)
		);
		if (isPromise(plugin)) {
			const pending = plugin.then((resolved) => this._add(resolved, order));
			// Rejected, it fails the next `processAsync`; until then nothing waits.
			pending.catch(ignoreRejection);
			this._pending.push(pending);
		} else {
			this._add(plugin, order);
		}
		return this;
	}

	/**
	 * Remove the plugin of that name, when one is registered.
	 * @param {string} name the plugin's name
	 * @returns {SourceProcessor<TLanguage, TState, TPath, TNode, TValue, TProcessOptions, TPrintOptions, TParts, TVisitors>} `this`, for chaining
	 */
	unuse(name) {
		const plugins = this._plugins;
		for (let i = 0; i < plugins.length; i++) {
			if (plugins[i].name === name) {
				plugins.splice(i, 1);
				this._compiled = undefined;
				break;
			}
		}
		return this;
	}

	/**
	 * Register a resolved plugin at its turn `order`.
	 * @param {RegisteredPlugin<TPath, TProcessOptions, TState>} plugin the plugin
	 * @param {number} order when it was registered
	 * @returns {void}
	 */
	_add(plugin, order) {
		plugin.order = order;
		if (insertPlugin(this._plugins, plugin)) this._compiled = undefined;
	}

	/**
	 * A plugin as the registry holds it, from a plugin function, a plugin or a
	 * plain visitor map.
	 * @template TOptions
	 * @param {Exclude<number[] | TVisitors | VisitorMap<TPath> | SourceProcessorPlugin<TVisitors, TProcessOptions, TState> | SourceProcessorPluginFunction<PluginApi<TLanguage>, TOptions, TVisitors, TProcessOptions, TState>, number[]>} item what was registered
	 * @param {TOptions} options the options a plugin function and `inherits` get
	 * @returns {RegisteredPlugin<TPath, TProcessOptions, TState> | Promise<RegisteredPlugin<TPath, TProcessOptions, TState>>} the plugin, or a promise of it
	 */
	_resolve(item, options) {
		if (typeof item === "function") {
			const build =
				/** @type {SourceProcessorPluginFunction<PluginApi<TLanguage>, TOptions, TVisitors, TProcessOptions, TState>} */ (
					item
				);
			const plugin = build(this._pluginApi(), options);
			return isPromise(plugin)
				? plugin.then((built) => this._normalize(built, options, true))
				: this._normalize(plugin, options, true);
		}
		const plugin =
			/** @type {Partial<SourceProcessorPlugin<TVisitors, TProcessOptions, TState>>} */ (
				item
			);
		// A visitor map's keys are node types, so any of these marks a plugin.
		if (
			plugin.name === undefined &&
			plugin.visitor === undefined &&
			plugin.pre === undefined &&
			plugin.post === undefined &&
			plugin.stage === undefined &&
			plugin.inherits === undefined
		) {
			return plainPlugin(/** @type {VisitorMap<TPath>} */ (item));
		}
		return this._normalize(plugin, options, true);
	}

	/**
	 * Check a plugin and flatten what it inherits into it, inherited first.
	 * @template TOptions
	 * @param {Partial<SourceProcessorPlugin<TVisitors, TProcessOptions, TState>>} plugin the plugin
	 * @param {TOptions} options the options an `inherits` function gets
	 * @param {boolean} named whether it needs a name: an inherited one does not
	 * @returns {RegisteredPlugin<TPath, TProcessOptions, TState> | Promise<RegisteredPlugin<TPath, TProcessOptions, TState>>} the plugin, or a promise of it
	 */
	_normalize(plugin, options, named) {
		const { name, stage = 0, visitor, pre, post, inherits } = plugin;
		if (
			named &&
			(typeof name !== "string" || name.indexOf("/") <= 0 || name.endsWith("/"))
		) {
			throw new TypeError(
				`SourceProcessor.use: a plugin's name is "<owner>/<plugin>", e.g. "my-nickname/inline-images", got ${JSON.stringify(name)}`
			);
		}
		if (typeof stage !== "number" || !Number.isFinite(stage)) {
			throw new TypeError(
				`SourceProcessor.use: the stage of plugin "${name}" is a finite number, got ${JSON.stringify(stage)}`
			);
		}
		/** @type {RegisteredPlugin<TPath, TProcessOptions, TState>} */
		const own = {
			name,
			stage,
			order: 0,
			visitors:
				visitor === undefined
					? []
					: [/** @type {VisitorMap<TPath>} */ (visitor)],
			pre: pre === undefined ? [] : [pre],
			post: post === undefined ? [] : [post]
		};
		if (inherits === undefined) return own;
		const parent =
			typeof inherits === "function"
				? /** @type {(api: PluginApi<TLanguage>, options: TOptions) => Partial<SourceProcessorPlugin<TVisitors, TProcessOptions, TState>> | Promise<Partial<SourceProcessorPlugin<TVisitors, TProcessOptions, TState>>>} */ (
						inherits
					)(this._pluginApi(), options)
				: inherits;
		/**
		 * @param {Partial<SourceProcessorPlugin<TVisitors, TProcessOptions, TState>>} inherited the inherited plugin
		 * @returns {RegisteredPlugin<TPath, TProcessOptions, TState> | Promise<RegisteredPlugin<TPath, TProcessOptions, TState>>} this plugin with the inherited one's parts first
		 */
		const merge = (inherited) => {
			const base = this._normalize(inherited, options, false);
			return isPromise(base) ? base.then(join) : join(base);
		};
		/**
		 * @param {RegisteredPlugin<TPath, TProcessOptions, TState>} base the inherited plugin, normalized
		 * @returns {RegisteredPlugin<TPath, TProcessOptions, TState>} this plugin with the inherited one's parts first
		 */
		const join = (base) => {
			own.visitors = [...base.visitors, ...own.visitors];
			own.pre = [...base.pre, ...own.pre];
			own.post = [...base.post, ...own.post];
			return own;
		};
		return isPromise(parent) ? parent.then(merge) : merge(parent);
	}

	/**
	 * The plugins a run uses: the registered ones, merged once and kept, or with
	 * this run's `plugins` among them.
	 * @param {RegisteredPlugin<TPath, TProcessOptions, TState>[] | undefined} extra this run's own plugins, resolved
	 * @returns {CompiledPlugins<TPath, TProcessOptions, TState>} the merged visitors and hooks
	 */
	_plan(extra) {
		if (extra === undefined) {
			return this._compiled || (this._compiled = compilePlugins(this._plugins));
		}
		const plugins = [...this._plugins];
		for (let i = 0; i < extra.length; i++) {
			extra[i].order = this._order + i;
			insertPlugin(plugins, extra[i]);
		}
		return compilePlugins(plugins);
	}

	/**
	 * A run's `plugins`, each resolved as `use` resolves one.
	 * @param {PluginItem<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState>[] | undefined} items this run's plugins
	 * @returns {(RegisteredPlugin<TPath, TProcessOptions, TState> | Promise<RegisteredPlugin<TPath, TProcessOptions, TState>>)[] | undefined} each resolved, or a promise of it
	 */
	_runPlugins(items) {
		if (items === undefined || items.length === 0) return undefined;
		return items.map((item) =>
			Array.isArray(item)
				? this._resolve(item[0], /** @type {never} */ (item[1]))
				: this._resolve(item, /** @type {never} */ (undefined))
		);
	}

	/**
	 * Run the grammar with the path's `state` set to the run's, put back after so
	 * a run nested in a visitor leaves its caller's.
	 * @param {string | KeptTree} input the source, or a tree an earlier run kept
	 * @param {PrintContext<TPath, TNode, TPrintOptions> | undefined} ctx the print context, when printing
	 * @param {TProcessOptions} opts process options, as the grammar reads them
	 * @param {CompiledPlugins<TPath, TProcessOptions, TState>} compiled the run's plugins
	 * @param {TextEdits | null=} edits the copy's edits, which only its own visitors make
	 * @returns {KeptTree | undefined | void} the tree the grammar kept, where asked to
	 */
	_run(input, ctx, opts, compiled, edits = null) {
		// A run nested in a copy's visitor edits nothing of the copy's input.
		const outerEdits = activeTextEdits;
		activeTextEdits = edits;
		const path = this._path;
		const outer = path === undefined ? undefined : path.state;
		if (path !== undefined) {
			path.state = /** @type {RunState<TState>} */ (opts).state;
		}
		try {
			return path === undefined
				? this._grammar(input, compiled.visitors, ctx, opts)
				: this._grammar(input, compiled.visitors, ctx, opts, path);
		} finally {
			if (path !== undefined) path.state = outer;
			activeTextEdits = outerEdits;
		}
	}

	/**
	 * Walks the source, as a run asking for no output does, and returns it as
	 * written with the edits the visitors made through `replaceText` and `insertText`.
	 * @param {string} input the source
	 * @param {TProcessOptions} opts process options, naming the input where they ask for a map
	 * @param {CompiledPlugins<TPath, TProcessOptions, TState>} compiled the run's plugins
	 * @returns {{ code: string, map: SourceMap | undefined }} the output and, where asked for, its map
	 */
	_copy(input, opts, compiled) {
		const edits = new TextEdits();
		// The grammar walks as for no output, so it numbers nodes as a walk does.
		this._run(input, undefined, { ...opts, mode: undefined }, compiled, edits);
		const name = /** @type {{ source?: string, content?: string }} */ (opts);
		return edits.apply(
			input,
			name.source === undefined
				? undefined
				: { source: name.source, content: name.content }
		);
	}

	/**
	 * The run itself, once its plugins and printer are in hand: no hook runs and
	 * nothing is loaded here.
	 * @param {string | KeptTree} input source text, or a tree `mode: "tree"` kept
	 * @param {TProcessOptions} opts process options
	 * @param {CompiledPlugins<TPath, TProcessOptions, TState>} compiled the run's plugins
	 * @param {ProcessMode} mode what the run produces
	 * @returns {{ code: string, map: SourceMap | undefined } | { tree: KeptTree } | undefined} as {@link processSync} returns
	 */
	_process(input, opts, compiled, mode) {
		const { print } = /** @type {{ print?: PrintOptions["mode"] }} */ (opts);
		if (mode === "tree") {
			// The grammar reads which print the tree is kept for as `mode`.
			const tree = this._run(
				input,
				undefined,
				{ ...opts, mode: print, tree: true },
				compiled
			);
			if (!tree) {
				throw new Error("SourceProcessor: this grammar keeps no tree");
			}
			return { tree };
		}
		if (mode === "walk") {
			// A grammar reads a `mode` it is handed as a print it was asked for.
			this._run(
				input,
				undefined,
				/** @type {{ mode?: ProcessMode }} */ (opts).mode === undefined
					? opts
					: { ...opts, mode: undefined },
				compiled
			);
			return undefined;
		}
		if (mode === "copy") {
			// The copy overloads take a source alone.
			return this._copy(/** @type {string} */ (input), opts, compiled);
		}
		if (this._printer === undefined) {
			this._run(input, undefined, opts, compiled);
			return undefined;
		}
		// Handed over whole rather than copied entry by entry: which entries are
		// print options is the language's to say, and a grammar-only one riding
		// along is inert, since a printer reads only what its own type declares.
		const ctx = new PrintContext(
			/** @type {PrintOptions & TPrintOptions} */ (
				/** @type {typeof opts | (PrintOptions & TPrintOptions)} */ (opts)
			),
			this._printer
		);
		this._run(input, ctx, opts, compiled);
		const name = /** @type {{ source?: string, content?: string }} */ (opts);
		const build = () => {
			const code = ctx.result();
			return {
				code,
				// Built only for a caller that named the input: a map walks the whole
				// output, and an inline `style=""` asks for none thousands of times a page.
				map:
					name.source === undefined
						? undefined
						: ctx.sourceMap(
								{ source: name.source, content: name.content },
								code
							)
			};
		};
		if (this._deferred !== null) {
			const finish = this._deferred;

			this._deferred = null;
			finish(ctx, build);
			return undefined;
		}
		return build();
	}

	/**
	 * Parse `input` once and fire the visitors in source order. `mode` names what
	 * the run produces: `"walk"` (the default) only walks and returns `undefined`,
	 * `"tree"` keeps the parsed tree, `"copy"` returns the source as written with the
	 * visitors' text edits, and a print mode prints through the language's printer.
	 * A print returns `{ code, map }`, with the input->output source map for a caller
	 * that named its input with `source` / `content`. A single parse - printing
	 * never re-parses; all configuration is per-call. Anything that answers with a
	 * promise - the printer's loader, a plugin function, a hook - throws here: use
	 * {@link processAsync}.
	 * @overload
	 * @param {string} input the source
	 * @param {TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode: "tree", print?: PrintOptions["mode"] }} options process options asking to keep the whole tree, parsed as the print `print` names would parse it
	 * @returns {{ tree: KeptTree }} the tree, which a run takes in place of a source until it is released
	 */
	/**
	 * @overload
	 * @param {string} input the source
	 * @param {TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode: "copy" } & { source: string, content?: string }} options process options asking for the source as written, with the visitors' `replaceText` and `insertText` edits, and naming the input so a map is built
	 * @returns {{ code: string, map: SourceMap }} the output and its map
	 */
	/**
	 * @overload
	 * @param {string} input the source
	 * @param {TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode: "copy" }} options process options asking for the source as written, with the visitors' `replaceText` and `insertText` edits
	 * @returns {{ code: string, map: undefined }} the output alone
	 */
	/**
	 * @overload
	 * @param {string | KeptTree} input the source, or a tree `mode: "tree"` kept
	 * @param {(TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode?: "walk" })=} options process options, asking for no output
	 * @returns {undefined} nothing - the walk alone
	 */
	/**
	 * @overload
	 * @param {string | KeptTree} input the source, or a tree `mode: "tree"` kept
	 * @param {TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode: PrintOptions["mode"] } & { source: string, content?: string }} options process options, naming the input so a map is built
	 * @returns {{ code: string, map: SourceMap }} the output and its map
	 */
	/**
	 * @overload
	 * @param {string | KeptTree} input the source, or a tree `mode: "tree"` kept
	 * @param {TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode: PrintOptions["mode"] }} options process options, asking for output but no map
	 * @returns {{ code: string, map: undefined }} the output alone
	 */
	/**
	 * @param {string | KeptTree} input source text, or a tree `mode: "tree"` kept
	 * @param {(TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode?: ProcessMode, print?: PrintOptions["mode"] })=} options grammar-specific options (`skip`, ...) plus `mode`, for the map `source` / `content`, and the visitors' `state`
	 * @returns {{ code: string, map: SourceMap | undefined } | { tree: KeptTree } | undefined} `{ code, map }` when printing, `{ tree }` when keeping, else `undefined` - see the overloads
	 */
	processSync(input, options) {
		return this._sync(input, options);
	}

	/**
	 * The former name of {@link processSync}, which published packages still call.
	 * @deprecated use `processSync`, or `processAsync` for anything asynchronous
	 * @param {string | KeptTree} input source text, or a tree `mode: "tree"` kept
	 * @param {(TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode?: ProcessMode, print?: PrintOptions["mode"] })=} options grammar-specific options (`skip`, ...) plus `mode`, for the map `source` / `content`, and the visitors' `state`
	 * @returns {{ code: string, map: SourceMap | undefined } | { tree: KeptTree } | undefined} `{ code, map }` when printing, `{ tree }` when keeping, else `undefined` - see the overloads
	 */
	process(input, options) {
		// TODO in the next major release: remove `process`, which `processSync` replaced
		return this._sync(input, options);
	}

	/**
	 * {@link processSync}'s run, which its former name shares.
	 * @param {string | KeptTree} input source text, or a tree `mode: "tree"` kept
	 * @param {(TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode?: ProcessMode, print?: PrintOptions["mode"] })=} options grammar-specific options (`skip`, ...) plus `mode`, for the map `source` / `content`, and the visitors' `state`
	 * @returns {{ code: string, map: SourceMap | undefined } | { tree: KeptTree } | undefined} `{ code, map }` when printing, `{ tree }` when keeping, else `undefined` - see the overloads
	 */
	_sync(input, options) {
		const opts = options || /** @type {TProcessOptions} */ ({});
		const mode = checkedMode(
			/** @type {{ mode?: ProcessMode }} */ (opts),
			"processSync"
		);
		if (this._pending.length > 0) {
			throw new Error(
				"SourceProcessor.processSync: a plugin function answered with a promise; use processAsync"
			);
		}
		const extra = this._runPlugins(
			/** @type {RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState>} */ (
				opts
			).plugins
		);
		if (extra !== undefined && extra.some(isPromise)) {
			throw new Error(
				"SourceProcessor.processSync: a plugin function answered with a promise; use processAsync"
			);
		}
		const compiled = this._plan(
			/** @type {RegisteredPlugin<TPath, TProcessOptions, TState>[] | undefined} */ (
				extra
			)
		);
		if (isPrintMode(mode) && this._printer === undefined) {
			const printer = this._language.printer;
			if (isPromise(printer)) {
				printer.catch(ignoreRejection);
				throw new Error(
					"SourceProcessor.processSync: the printer loads asynchronously; use processAsync"
				);
			}
			this._printer = printer;
		}
		const { hooked } = compiled;
		if (hooked.length === 0) return this._process(input, opts, compiled, mode);
		const run = pluginRun(
			opts,
			mode,
			/** @type {TState} */ (/** @type {RunState<TState>} */ (opts).state)
		);
		/** @type {PluginState[]} */
		const states = hooked.map(newPluginState);
		hooksSync(hooked, "pre", run, states);
		const result = this._process(input, opts, compiled, mode);
		hooksSync(hooked, "post", run, states);
		return result;
	}

	/**
	 * {@link processSync}, waiting for whatever answers with a promise: a plugin
	 * function, a hook, the printer's loader and `renderEmbeddedSource`. Code
	 * generation stays synchronous, so a print leaves a marker where each
	 * embedded answer goes and puts them in place once all are in.
	 *
	 * Parse `input` once and fire the visitors in source order. `mode` names what
	 * the run produces: `"walk"` (the default) only walks and returns `undefined`,
	 * `"tree"` keeps the parsed tree, `"copy"` returns the source as written with the
	 * visitors' text edits, and a print mode prints through the language's printer.
	 * A print returns `{ code, map }`, with the input->output source map for a caller
	 * that named its input with `source` / `content`. A single parse - printing
	 * never re-parses; all configuration is per-call.
	 * @overload
	 * @param {string} input the source
	 * @param {TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode: "tree", print?: PrintOptions["mode"] }} options process options asking to keep the whole tree, parsed as the print `print` names would parse it
	 * @returns {Promise<{ tree: KeptTree }>} the tree, which a run takes in place of a source until it is released
	 */
	/**
	 * @overload
	 * @param {string} input the source
	 * @param {TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode: "copy" } & { source: string, content?: string }} options process options asking for the source as written, with the visitors' `replaceText` and `insertText` edits, and naming the input so a map is built
	 * @returns {Promise<{ code: string, map: SourceMap }>} the output and its map
	 */
	/**
	 * @overload
	 * @param {string} input the source
	 * @param {TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode: "copy" }} options process options asking for the source as written, with the visitors' `replaceText` and `insertText` edits
	 * @returns {Promise<{ code: string, map: undefined }>} the output alone
	 */
	/**
	 * @overload
	 * @param {string | KeptTree} input the source, or a tree `mode: "tree"` kept
	 * @param {(TProcessOptions & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & { mode?: "walk" })=} options process options, asking for no output
	 * @returns {Promise<undefined>} nothing - the walk alone
	 */
	/**
	 * @overload
	 * @param {string | KeptTree} input the source, or a tree `mode: "tree"` kept
	 * @param {Omit<TProcessOptions, "renderEmbeddedSource"> & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & AsyncRenderer & { mode: PrintOptions["mode"] } & { source: string, content?: string }} options process options, naming the input so a map is built
	 * @returns {Promise<{ code: string, map: SourceMap }>} the output and its map
	 */
	/**
	 * @overload
	 * @param {string | KeptTree} input the source, or a tree `mode: "tree"` kept
	 * @param {Omit<TProcessOptions, "renderEmbeddedSource"> & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & AsyncRenderer & { mode: PrintOptions["mode"] }} options process options, asking for output but no map
	 * @returns {Promise<{ code: string, map: undefined }>} the output alone
	 */
	/**
	 * @param {string | KeptTree} input source text, or a tree `mode: "tree"` kept
	 * @param {(Omit<TProcessOptions, "renderEmbeddedSource"> & RunState<TState> & RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState> & AsyncRenderer & { mode?: ProcessMode, print?: PrintOptions["mode"] })=} options grammar-specific options (`skip`, ...) plus `mode`, for the map `source` / `content`, and the visitors' `state`
	 * @returns {Promise<{ code: string, map: SourceMap | undefined } | { tree: KeptTree } | undefined>} `{ code, map }` when printing, `{ tree }` when keeping, else `undefined` - see the overloads
	 */
	async processAsync(input, options) {
		const opts =
			/** @type {TProcessOptions & AsyncRenderer} */
			(options || {});
		const mode = checkedMode(
			/** @type {{ mode?: ProcessMode }} */ (opts),
			"processAsync"
		);
		if (this._pending.length > 0) {
			const waiting = this._pending;
			this._pending = [];
			try {
				await Promise.all(waiting);
			} catch (err) {
				this._pending = [...waiting, ...this._pending];
				throw err;
			}
		}
		const extra = this._runPlugins(
			/** @type {RunPlugins<PluginApi<TLanguage>, TVisitors, TProcessOptions, TState>} */ (
				opts
			).plugins
		);
		const compiled = this._plan(
			extra === undefined ? undefined : await Promise.all(extra)
		);
		if (isPrintMode(mode) && this._printer === undefined) {
			this._printer = await this._language.printer;
		}
		const { hooked } = compiled;
		const run =
			hooked.length === 0
				? undefined
				: pluginRun(
						opts,
						mode,
						/** @type {TState} */ (/** @type {RunState<TState>} */ (opts).state)
					);
		/** @type {PluginState[]} */
		const states = hooked.map(newPluginState);
		if (run !== undefined) await hooksAsync(hooked, "pre", run, states);
		const render = opts.renderEmbeddedSource;
		if (
			render !== undefined &&
			isPrintMode(mode) &&
			typeof input !== "string"
		) {
			throw new TypeError(
				"SourceProcessor.processAsync: renderEmbeddedSource needs the source text, not a kept tree"
			);
		}
		const result =
			render !== undefined && isPrintMode(mode) && this._printer !== undefined
				? await this._printDeferred(
						/** @type {string} */ (input),
						/** @type {TProcessOptions & { mode: PrintOptions["mode"] }} */ (
							opts
						),
						compiled,
						render
					)
				: this._process(input, opts, compiled, mode);
		if (run !== undefined) await hooksAsync(hooked, "post", run, states);
		return result;
	}

	/**
	 * A print whose renderer may answer asynchronously: the walk leaves a marker
	 * where each answer goes, they are asked for together, and
	 * {@link PrintContext.substitute} stands each in its place before the output
	 * and its map are built.
	 * @param {string} input the source
	 * @param {TProcessOptions & { mode: PrintOptions["mode"] }} opts process options; a print
	 * @param {CompiledPlugins<TPath, TProcessOptions, TState>} compiled the run's plugins
	 * @param {NonNullable<AsyncRenderer["renderEmbeddedSource"]>} render the renderer
	 * @returns {Promise<{ code: string, map: SourceMap | undefined }>} the output and its map
	 */
	async _printDeferred(input, opts, compiled, render) {
		/** @type {DeferredEmbeddedSource[]} */
		const deferred = [];
		const { finish } = this._processDeferred(
			input,
			{
				...opts,
				// The grammar collects into this rather than asking, and it takes
				// precedence over a synchronous renderer - which is not passed on.
				renderEmbeddedSource: undefined,
				deferEmbeddedSource: deferred
			},
			compiled
		);
		// Asked together rather than one after another: they are independent, and
		// a renderer that goes out to a worker pool would otherwise serialize.
		const answers = await Promise.all(
			deferred.map((hole) => render(hole.source, hole))
		);

		if (
			deferred.every(
				(hole, id) => hole.decides === undefined || !hole.decides(answers[id])
			)
		) {
			return finish((id) => {
				const hole = deferred[id];

				return hole === undefined ? undefined : hole.build(answers[id]);
			});
		}

		// An answer overturned a choice the print made on the source, so it runs
		// again with every answer in hand. Nothing is asked twice: this print offers
		// a subset of the first's, and an offer it alone made is left as written.
		/** @type {Map<string, string | undefined>} */
		const known = new Map();
		for (let id = 0; id < deferred.length; id++) {
			known.set(deferredKey(deferred[id]), answers[id]);
		}
		/**
		 * @param {Omit<DeferredWrite, "build">} offer an offer, `build` and all or without it
		 * @returns {string | undefined} what the first print was answered for it
		 */
		const embeddedAnswers = (offer) => known.get(deferredKey(offer));
		/** @type {DeferredWrite[]} */
		const again = [];
		const reprint = this._processDeferred(
			input,
			{
				...opts,
				renderEmbeddedSource: undefined,
				deferEmbeddedSource: again,
				embeddedAnswers
			},
			compiled
		);
		return reprint.finish((id) => {
			const hole = again[id];

			return hole === undefined ? undefined : hole.build(embeddedAnswers(hole));
		});
	}

	/**
	 * Print `input` holding the deferred writes open: `finish` puts the answers
	 * in their place and only then builds the output and its map, so neither has
	 * to be corrected for what an answer changed in length. The one mechanism
	 * {@link processAsync} prints with, and private for that reason: a caller
	 * asks for an asynchronous print, not for the way one is arranged.
	 * @param {string} input the source
	 * @param {TProcessOptions & { mode: PrintOptions["mode"] } & { source?: string, content?: string }} options process options; a print, so `mode` names which one, and naming the input builds a map
	 * @param {CompiledPlugins<TPath, TProcessOptions, TState>} compiled the run's plugins
	 * @returns {{ finish: (resolve: (id: number) => string | undefined) => { code: string, map: SourceMap | undefined } }} the deferred print
	 */
	_processDeferred(input, options, compiled) {
		/** @type {PrintContext<TPath, TNode, TPrintOptions> | undefined} */
		let held;
		/** @type {(() => { code: string, map: SourceMap | undefined }) | undefined} */
		let heldBuild;

		/** @type {NonNullable<typeof this._deferred>} */
		const deferred = (ctx, build) => {
			held = ctx;
			heldBuild = build;
		};

		this._deferred = deferred;

		const infix = chooseDeferredInfix(input);
		// Restored rather than cleared: a nested print runs inside this one's
		// `finish`, and the writes it left are still marked with this infix.
		const outer = deferredInfix;

		deferredInfix = infix;

		try {
			this._process(input, options, compiled, options.mode);
		} finally {
			deferredInfix = outer;
			// A throw never reaches where `process` clears this, and the next print
			// on this processor would take it for its own. Only ours: a nested print
			// during the walk may have left a newer one.
			if (this._deferred === deferred) this._deferred = null;
		}

		return {
			finish: (resolve) => {
				/** @type {PrintContext<TPath, TNode, TPrintOptions>} */
				(held).substitute(resolve, infix);
				return /** @type {() => { code: string, map: SourceMap | undefined }} */ (
					heldBuild
				)();
			}
		};
	}
}

module.exports = SourceProcessor;
module.exports.EditContext = EditContext;
module.exports.PrintContext = PrintContext;
module.exports.TextEdits = TextEdits;
module.exports.declineDeferredWrites = declineDeferredWrites;
module.exports.deferredWrite = deferredWrite;
