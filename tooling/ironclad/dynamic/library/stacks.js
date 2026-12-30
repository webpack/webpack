/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The calls an error was made in: `error.stack` as V8 writes it, and the call
 * sites it gives `Error.prepareStackTrace`. Only numbers are kept with an
 * error; they are looked up once something reads its `stack`.
 */

const { defineMethods } = require("./define");
const { headerOf, peek, peekText } = require("./headers");

const CLASS_ERROR = 3;
const CLASS_CALL_SITE = 114;
const ACCESSOR = 8;
const HAS_HOOKS = 16;
const IS_SLOPPY = 1024;
const FAIL_CALL_SITE = 45;
// The places among the intrinsics of the prototypes of generators, which not
// every program has.
const GENERATORS = 213;
const ASYNC_GENERATORS = 214;

// What an item of a stack is, in its last three bits: see `traces.js`.
const OF_PROGRAM = 0;
const OF_LIBRARY = 1;
const INTERPRETED = 2;
// Added to one that waits for a promise.
const IS_WAITING = 4;
// What `traceNumber` and `traceText` tell of the item of a call.
const PLACE = 0;
const LINE = 1;
const COLUMN = 2;
const FLAGS = 3;
const KIND = 4;
// And of the program, as item `-1`, beside its first function's place.
const RECORDS = 1;
const ASKS = 2;
const FILE = 0;
const NAME = 1;
const HOME = 2;
const ON = 3;
const METHOD = 4;
const FUNCTION_STRICT = 1;
const FUNCTION_ENTRY = 4;
// What the call at a site is of: see `emit.js`.
const SITE_OTHER = 0;
const SITE_PLAIN = 1;
const SITE_NEW = 2;
const SITE_METHOD = 3;
// Instead of an instruction: that what called the function does not tell how.
const UNKNOWN = -1;
// The numbers an error keeps for each call, and a record of `callRecords`.
const FRAME_SIZE = 4;
const RECORD_SIZE = 3;
// The calls of an error where none are asked for.
const NONE = [];
// What evaluates code, and the built-in functions it does that by.
const FRAMES_OF_ORIGIN = 3;
// More frames than a stack holds.
const MOST_FRAMES = 1048576;
// How many of the library's own are likely among those asked for.
const MOST_INNER = 22;

// The globals that are neither functions nor the program's, whose methods are
// built-in too.
const NAMESPACES = {
	__proto__: null,
	Atomics: true,
	Intl: true,
	JSON: true,
	Math: true,
	Reflect: true,
	Temporal: true,
	console: true
};
const CLASS_PROXY = 40;

// How V8 names each built-in function, by its place in the table, and whether
// it is a constructor.
let builtins;

/**
 * @param {unknown} value what may be a built-in function
 * @param {string} type the class it is a method of, `""` for none
 * @returns {void}
 */
const nameBuiltin = (value, type) => {
	if (typeof value !== "function") return;
	const place = runtime.tablePlace(value);
	if (
		place >= runtime.traceNumber(-1, PLACE) ||
		builtins[place] !== undefined
	) {
		return;
	}
	builtins[place] = { type, name: peekText(value, "name") };
};

/**
 * @param {unknown} object an object, or none
 * @param {string} type the class its functions are methods of
 * @returns {void}
 */
const nameMethods = (object, type) => {
	// A proxy's keys are for the program to give.
	if (!runtime.isObject(object) || runtime.classOf(object) === CLASS_PROXY) {
		return;
	}
	const keys = runtime.ownKeys(object);
	for (let i = 0; i < keys.length; i++) {
		runtime.getOwn(object, runtime.toKey(keys[i]));
		const value = runtime.foundValue();
		if ((runtime.foundFlags() & ACCESSOR) === 0) {
			nameBuiltin(value, type);
		} else {
			nameBuiltin(runtime.getterOf(value), type);
			nameBuiltin(runtime.setterOf(value), type);
		}
	}
};

/**
 * @param {number} place the place in the table of a function of the library
 * @returns {{ type: string, name: string } | undefined} how it is named, `undefined` for one no program calls
 */
const builtinAt = (place) => {
	if (builtins === undefined) {
		builtins = runtime.newObject(null, 0);
		const root = runtime.GLOBAL_OBJECT();
		const names = runtime.ownKeys(root);
		for (let i = 0; i < names.length; i++) {
			const name = names[i];
			const value = typeof name === "string" ? peek(root, name) : undefined;
			if (value === root || !runtime.isObject(value)) continue;
			nameBuiltin(value, "");
			if (typeof value === "function") {
				if (runtime.tablePlace(value) >= runtime.traceNumber(-1, PLACE)) {
					continue;
				}
				nameMethods(value, "Function");
				nameMethods(peek(value, "prototype"), name);
			} else if (name in NAMESPACES) {
				nameMethods(value, name);
			}
		}
		nameMethods(runtime.intrinsic(GENERATORS), "Generator");
		nameMethods(runtime.intrinsic(ASYNC_GENERATORS), "AsyncGenerator");
	}
	return builtins[place];
};

/**
 * @param {{ type: string, name: string }} builtin a built-in function
 * @returns {boolean} whether V8 has it leave the stack to what it calls
 */
const isTransparent = ({ type, name }) =>
	(name === "call" || name === "apply" || name === "construct") &&
	(type === "Function" || type === "Reflect");

/**
 * What an error keeps of the calls it was made in: for each the item, then its
 * function, what that was called on and the instruction it is at where a
 * record says so.
 * @typedef {(number | unknown)[]} Frames
 */

/**
 * Finds the function that goes on once the current job is done, and those
 * that wait for it.
 * @param {Frames} frames where they go
 * @param {number} limit how many frames there may be
 * @returns {void}
 */
const addWaiting = (frames, limit) => {
	let reaction = runtime.RUNNING();
	let isFirst = true;
	while (reaction !== undefined && frames.length < limit * FRAME_SIZE) {
		const { activity } = reaction;
		let { promise } = reaction;
		if (activity !== undefined) {
			const { state } = activity;
			if (state === undefined) return;
			({ promise } = activity);
			if (promise === undefined) {
				if (activity.first === undefined) return;
				({ promise } = activity.first);
			}
			if (!isFirst) {
				const callee = runtime.calleeOf(state);
				const isInterpreted = runtime.interpretedCode(callee) !== undefined;
				const item = isInterpreted
					? INTERPRETED
					: runtime.traceStop(
							runtime.tablePlace(callee),
							runtime.placeOfStop(state)
						);
				if (item === -1) return;
				runtime.push(frames, item + IS_WAITING);
				runtime.push(frames, callee);
				runtime.push(frames, undefined);
				runtime.push(
					frames,
					isInterpreted ? runtime.placeOfWait(state) : undefined
				);
			}
		}
		isFirst = false;
		// Only what one thing alone waits for goes on there.
		if (promise === undefined || runtime.extraOf(promise) !== 0) return;
		reaction = runtime.dataOf(promise);
		if (reaction !== undefined && reaction.next !== undefined) return;
	}
};

/**
 * @param {number} item an item among them
 * @returns {boolean} whether it is of a call that leaves a record
 */
const isRecorded = (item) =>
	(item & 7) === INTERPRETED ||
	((item & 7) === OF_PROGRAM && runtime.traceNumber(-1, RECORDS) === 1);

/**
 * What `takeFrame` goes by.
 * @typedef {object} Taking
 * @property {Frames} frames the calls taken
 * @property {number} most how many places those may take
 * @property {Function | undefined} until the function whose callers are wanted, `undefined` once it is found
 * @property {number} place its place in the table
 * @property {boolean} isInterpreted whether it was made from a string
 * @property {unknown[] | undefined} records the records of calls, the last call's at the end
 * @property {number} record where the next one's ends
 * @property {number} skipped how many of the calls have none
 */

/**
 * Reads the records of the calls among those given.
 * @param {Taking} taking what is taken
 * @param {number} from the first item with one
 * @param {number} given how many items there are
 * @param {boolean} isOverflow whether the last call found no room for its frame
 * @returns {void}
 */
const readRecords = (taking, from, given, isOverflow) => {
	const records = runtime.callRecords();
	taking.records = records;
	taking.record = records.length;
	if (!isOverflow) return;
	let recorded = 0;
	for (let i = from; i < given; i++) {
		if (isRecorded(runtime.traceAt(i))) recorded++;
	}
	taking.skipped = recorded - records.length / RECORD_SIZE;
};

/**
 * Notes one call, when it is one of those wanted.
 * @param {Taking} taking what is taken
 * @param {number} i which item it is
 * @param {number} given how many there are
 * @param {boolean} isOverflow whether the last call found no room for its frame
 * @returns {void}
 */
const takeFrame = (taking, i, given, isOverflow) => {
	const { frames, until } = taking;
	const item = runtime.traceAt(i);
	const kind = item & 7;
	let callee;
	let receiver;
	let at;
	if (isRecorded(item)) {
		if (taking.records === undefined) readRecords(taking, i, given, isOverflow);
		const { records, record } = taking;
		if (taking.skipped > 0) {
			taking.skipped--;
		} else if (record > 0) {
			taking.record = record - RECORD_SIZE;
			callee = records[record - 3];
			receiver = records[record - 2];
			at = records[record - 1];
		}
		if (kind === INTERPRETED && callee === undefined) return;
	}
	if (until !== undefined) {
		if (
			taking.isInterpreted
				? callee === until
				: kind !== INTERPRETED &&
					runtime.traceNumber(item, PLACE) === taking.place
		) {
			taking.until = undefined;
		}
		return;
	}
	if (frames.length === taking.most) return;
	if (
		kind === INTERPRETED &&
		runtime.tailOfCode(runtime.interpretedCode(callee), 1) === undefined
	) {
		// Compiled before anything asked where it stands.
		if (frames.length > 0) frames[frames.length - 1] = UNKNOWN;
		return;
	}
	if (kind === OF_PROGRAM && runtime.traceNumber(item, LINE) === 0) {
		// It called the last one, and nothing tells where.
		if (frames.length > 0) frames[frames.length - 1] = UNKNOWN;
		return;
	}
	if (kind === OF_LIBRARY) {
		const builtin = builtinAt(runtime.traceNumber(item, PLACE));
		if (
			builtin === undefined ||
			// V8 makes an array without a frame.
			builtin.name === "Array" ||
			builtin.name === "captureStackTrace" ||
			// Nor is there one for what its own errors read `stack` by.
			builtin.name === "get stack"
		) {
			return;
		}
		if (isTransparent(builtin)) {
			if (frames.length > 0) frames[frames.length - 1] = UNKNOWN;
			return;
		}
	}
	runtime.push(frames, item);
	runtime.push(frames, callee);
	runtime.push(frames, receiver);
	runtime.push(frames, at);
};

/**
 * Notes the calls that have not returned.
 * @param {number} limit how many frames at most
 * @param {Function | undefined} until the function whose callers are wanted
 * @param {boolean} isOverflow whether the last call found no room for its frame
 * @returns {Frames} them, none when that function was not called
 */
const takeFrames = (limit, until, isOverflow) => {
	const most = limit * FRAME_SIZE;
	for (let count = limit + MOST_INNER; ; count *= 4) {
		const frames = [];
		const taking = {
			frames,
			most,
			until,
			place: until === undefined ? -1 : runtime.tablePlace(until),
			isInterpreted:
				until !== undefined && runtime.interpretedCode(until) !== undefined,
			records: undefined,
			record: 0,
			skipped: 0
		};
		const given = runtime.trace(isOverflow ? MOST_FRAMES : count);
		for (let i = 0; i < given; i++) takeFrame(taking, i, given, isOverflow);
		const isWhole = isOverflow || given < count;
		if (isWhole && taking.until === undefined) addWaiting(frames, limit);
		if (isWhole || frames.length === most) return frames;
	}
};

// Whether anything so far can ask for the calls of an error, which nothing else
// pays for: the program's own source, or a text it evaluated.
let isAsked;

/**
 * @returns {boolean} whether that is so
 */
const isWanted = () => {
	if (isAsked === undefined) {
		isAsked = runtime.trace(0) !== -1 && runtime.traceNumber(-1, ASKS) === 1;
	}
	return isAsked;
};

/**
 * Notes what evaluates some texts, where that is asked for.
 * @param {unknown[]} texts them, among other values
 * @returns {Frames | undefined} the last calls, `undefined` when nothing asks for any
 */
const takeOrigin = (texts) => {
	if (runtime.trace(0) === -1) return undefined;
	for (let i = 0; i < texts.length && !isWanted(); i++) {
		const text = texts[i];
		if (typeof text !== "string") continue;
		isAsked =
			runtime.findText(text, "stack", 0) !== -1 ||
			runtime.findText(text, "StackTrace", 0) !== -1;
	}
	return isAsked ? takeFrames(FRAMES_OF_ORIGIN, undefined, false) : undefined;
};

/**
 * @param {Function | undefined} ErrorClass the class `Error`, `undefined` for what evaluates some code
 * @param {Function | unknown[] | undefined} until the function whose callers are wanted, or the texts evaluated
 * @param {boolean} isOverflow whether the last call found no room for its frame
 * @returns {Frames | undefined} the calls that have not returned, `undefined` when `Error.stackTraceLimit` is no number
 */
const takeStack = (ErrorClass, until, isOverflow) => {
	if (ErrorClass === undefined) return takeOrigin(until);
	let limit = 10;
	if (runtime.getOwn(ErrorClass, runtime.toKey("stackTraceLimit"))) {
		limit =
			(runtime.foundFlags() & ACCESSOR) === 0
				? runtime.foundValue()
				: undefined;
	}
	if (typeof limit !== "number") return undefined;
	// `NaN` is none.
	if (!(limit >= 1) || !isWanted()) return NONE;
	return takeFrames(
		limit > MOST_FRAMES ? MOST_FRAMES : limit - (limit % 1),
		until,
		isOverflow
	);
};
runtime.HOOK_TRACE(takeStack);

/**
 * A call, looked up.
 * @typedef {object} Call
 * @property {string} name the function's name, `""` for none
 * @property {string} type the class of what it was called on, `""` when that is nothing or not known
 * @property {string} home the class it is written as a method of, `""` for none
 * @property {string} method the name it was called by, `""` when that is not known
 * @property {boolean} isNew whether by `new`
 * @property {boolean} isWaiting whether it waits for a promise
 * @property {boolean} isBuiltin whether it is a function of the library
 * @property {boolean} isOnThis whether what calls it is a method of the same object
 * @property {boolean} isStrict whether that, or one it called, is in strict mode
 * @property {string} file its file's name, `""` for none
 * @property {number} line the line, `0` when not known
 * @property {number} column the column
 * @property {{ frames: Frames, ahead: number } | undefined} origin for evaluated code, what evaluated it and how much was put before the source
 * @property {Function | undefined} callee the function where that is known
 * @property {unknown} receiver what it was called on where that is known
 */

/**
 * @param {unknown} value what a function was called on
 * @returns {string} what V8 calls its class
 */
const typeOfReceiver = (value) => {
	switch (typeof value) {
		case "undefined":
			return "";
		case "boolean":
			return "Boolean";
		case "number":
			return "Number";
		case "string":
			return "String";
		case "symbol":
			return "Symbol";
		case "bigint":
			return "BigInt";
	}
	if (value === null) return "";
	if (value === runtime.GLOBAL_OBJECT()) return "";
	if ((runtime.objectFlags(value) & HAS_HOOKS) !== 0) return "Proxy";
	if (typeof value === "function") {
		return peekText(value, "name") || "Function";
	}
	const constructor = peek(value, "constructor");
	return (
		(typeof constructor === "function" && peekText(constructor, "name")) ||
		"Object"
	);
};

/**
 * @param {string} text a source
 * @returns {string} the name a comment in it gives, `""` for none
 */
const sourceName = (text) => {
	let at = runtime.findText(text, "//# sourceURL=", 0);
	if (at === -1) at = runtime.findText(text, "//@ sourceURL=", 0);
	if (at === -1) return "";
	const from = at + 14;
	let to = from;
	while (to < text.length && runtime.unitAt(text, to) > 32) to++;
	return runtime.sliceText(text, from, to);
};

/**
 * Finds where in evaluated code an instruction stands.
 * @param {Call} call the call, which is told
 * @param {number} at the instruction, by its distance from the first one
 * @returns {number} the kind of the call it makes
 */
const locate = (call, at) => {
	const code = runtime.interpretedCode(call.callee);
	const text = runtime.sourceOfCode(code);
	const rows = runtime.tailOfCode(code, 1)[0];
	call.origin = runtime.tailOfCode(code, 0);
	call.file = sourceName(text);
	let place = 0;
	let found = 0;
	let row = 0;
	for (let i = 0; i < rows.length; i += 3) {
		place += runtime.unitAt(rows, i);
		if (place > at) break;
		row = runtime.unitAt(rows, i + 1) * 65536 + runtime.unitAt(rows, i + 2);
		found = (row - (row % 4)) / 4;
	}
	let line = 1;
	let start = 0;
	for (let i = 0; i < found; i++) {
		const unit = runtime.unitAt(text, i);
		if (
			unit === 10 ||
			unit === 8232 ||
			unit === 8233 ||
			(unit === 13 && runtime.unitAt(text, i + 1) !== 10)
		) {
			line++;
			start = i + 1;
		}
	}
	const ahead = call.origin === undefined ? 0 : call.origin.ahead;
	call.line = line;
	call.column = found - start + 1 - (line === 1 ? ahead : 0);
	return row % 4;
};

/**
 * @param {string} name a function's name
 * @returns {boolean} whether V8 puts a class before it: no accessor's, private or symbol's one, or path of names
 */
const takesType = (name) =>
	!runtime.isTextAt(name, "#", 0) &&
	!runtime.isTextAt(name, "[", 0) &&
	!runtime.isTextAt(name, "get ", 0) &&
	!runtime.isTextAt(name, "set ", 0) &&
	(runtime.isTextAt(name, "<", 0) || runtime.findText(name, ".", 0) === -1);

/**
 * @param {Frames} frames the calls of an error
 * @param {number} i where one of them is
 * @returns {number} the kind of the call it makes, one of `SITE_*`
 */
const kindOf = (frames, i) => {
	const item = frames[i];
	const kind = item & 3;
	if (kind === OF_PROGRAM) {
		return runtime.traceNumber(item - (item & IS_WAITING), KIND);
	}
	if (kind === OF_LIBRARY) return SITE_PLAIN;
	return locate({ callee: frames[i + 1] }, frames[i + 3]);
};

/**
 * Tells what a function of the library is.
 * @param {Call} call the call, which is told
 * @param {number} item its item
 * @param {number} caller the kind of the call at the site that made it
 * @param {string} on the class the source says it was called on
 * @param {Call | undefined} above what it called
 * @returns {void}
 */
const readBuiltin = (call, item, caller, on, above) => {
	const builtin = builtinAt(runtime.traceNumber(item, PLACE));
	call.name = builtin.name;
	call.home = builtin.type;
	call.isBuiltin = true;
	call.isStrict = true;
	// A generator's methods are said to be of its function.
	if (
		call.home === "Generator" &&
		above !== undefined &&
		above.name !== "" &&
		above.type === "" &&
		takesType(above.name)
	) {
		call.home = above.name;
	}
	if (caller !== SITE_PLAIN) call.type = on || call.home;
};

/**
 * Tells what a function made from a string is.
 * @param {Call} call the call, which is told
 * @param {number} at the instruction it is at
 * @returns {void}
 */
const readInterpreted = (call, at) => {
	locate(call, at);
	call.name = peekText(call.callee, "name");
	if (call.name === "" || call.name === "anonymous") {
		call.name = call.origin === undefined ? "" : "eval";
	}
	call.isStrict = (runtime.objectFlags(call.callee) & IS_SLOPPY) === 0;
	call.type = typeOfReceiver(call.receiver);
};

/**
 * Tells what a function of the program is.
 * @param {Call} call the call, which is told
 * @param {number} item its item
 * @param {number} caller the kind of the call at the site that made it
 * @param {string} on the class the source says it was called on
 * @returns {void}
 */
const readCompiled = (call, item, caller, on) => {
	const flags = runtime.traceNumber(item, FLAGS);
	call.name = runtime.traceText(item, NAME);
	call.home = runtime.traceText(item, HOME);
	call.file = runtime.traceText(item, FILE);
	call.line = runtime.traceNumber(item, LINE);
	call.column = runtime.traceNumber(item, COLUMN);
	call.isStrict = (flags & FUNCTION_STRICT) !== 0;
	if (call.callee !== undefined && !call.isWaiting) {
		call.type = typeOfReceiver(call.receiver);
	} else if ((flags & FUNCTION_ENTRY) !== 0) {
		call.type = call.home;
	} else if (caller !== SITE_PLAIN) {
		// Called on something else than it was written for, or by the runtime.
		call.type = on || call.home || (caller === SITE_METHOD ? "Object" : "");
	}
	// No program calls a file's own function again.
	if ((flags & FUNCTION_ENTRY) !== 0) call.callee = undefined;
};

/**
 * @param {Frames} frames the calls of an error
 * @param {number} i where one of them is
 * @param {Call | undefined} above what it called
 * @returns {Call} it, looked up
 */
const callOf = (frames, i, above) => {
	const isWaiting = (frames[i] & IS_WAITING) !== 0;
	const item = isWaiting ? frames[i] - IS_WAITING : frames[i];
	const next = i + FRAME_SIZE;
	const below =
		isWaiting || next === frames.length || (frames[next] & IS_WAITING) !== 0
			? undefined
			: frames[next];
	// What called it, which says how.
	const caller =
		below === undefined || frames[i + 3] === UNKNOWN
			? SITE_OTHER
			: kindOf(frames, next);
	const call = {
		name: "",
		type: "",
		home: "",
		method: "",
		isNew: caller === SITE_NEW,
		isWaiting,
		isBuiltin: false,
		isOnThis: false,
		isStrict: false,
		file: "",
		line: 0,
		column: 0,
		origin: undefined,
		callee: frames[i + 1],
		receiver: frames[i + 2]
	};
	let on = "";
	if (caller === SITE_METHOD && (below & 7) === OF_PROGRAM) {
		call.method = runtime.traceText(below, METHOD);
		on = runtime.traceText(below, ON);
		if (on === "this") {
			on = "";
			call.isOnThis = call.callee === undefined;
		}
	}
	const kind = item & 7;
	if (kind === OF_LIBRARY) readBuiltin(call, item, caller, on, above);
	else if (kind === INTERPRETED) readInterpreted(call, frames[i + 3]);
	else readCompiled(call, item, caller, on);
	if (call.isNew) call.type = "";
	if (above !== undefined && above.isStrict && !above.isBuiltin) {
		call.isStrict = true;
	}
	return call;
};

/**
 * @param {Frames} frames the calls of an error
 * @returns {Call[]} them, looked up
 */
const callsOf = (frames) => {
	const calls = [];
	let above;
	for (let i = 0; i < frames.length; i += FRAME_SIZE) {
		above = callOf(frames, i, above);
		runtime.push(calls, above);
	}
	// What a method calls on `this` is called on what that was.
	for (let i = calls.length - 2; i >= 0; i--) {
		if (calls[i].isOnThis && calls[i + 1].type !== "") {
			calls[i].type = calls[i + 1].type;
		}
	}
	return calls;
};

/**
 * @param {Call} call a call
 * @returns {string} where it is
 */
const locationOf = (call) => {
	const { file, line, column, origin, isBuiltin } = call;
	if (isBuiltin) return "<anonymous>";
	const place = line === 0 ? "" : `:${line}:${column}`;
	if (file !== "" || origin === undefined) {
		return `${file === "" ? "<anonymous>" : file}${place}`;
	}
	return `${originText(call)}, <anonymous>${place}`;
};

/**
 * @param {Call} call a call of evaluated code
 * @returns {string} what evaluated it, and where
 */
const originText = ({ origin }) => {
	const calls = callsOf(origin.frames);
	let first;
	for (let i = calls.length - 1; i >= 0; i--) {
		if (!calls[i].isBuiltin) first = calls[i];
	}
	if (first === undefined) return "eval at <anonymous> (<anonymous>)";
	const { name, file } = first;
	// V8 leaves out where in evaluated code that is.
	return `eval at ${name === "" ? "<anonymous>" : name} (${
		first.origin === undefined || file !== ""
			? locationOf(first)
			: originText(first)
	})`;
};

/**
 * @param {Call} call a call
 * @returns {string} it as a line of `error.stack` has it
 */
const lineOf = (call) => {
	const { name, type, method, isNew } = call;
	const location = locationOf(call);
	let text = "";
	if (isNew) {
		text = `new ${name === "" ? "<anonymous>" : name}`;
	} else if (name === "") {
		text =
			type === "" ? "" : `${type}.${method === "" ? "<anonymous>" : method}`;
	} else if (type === "" || !takesType(name)) {
		text = name;
	} else {
		text = `${type}.${name}`;
		if (method !== "" && method !== name && call.home === "") {
			text += ` [as ${method}]`;
		}
	}
	if (call.isWaiting) text = text === "" ? "async" : `async ${text}`;
	if (text === "") return location;
	return text === "async" ? `async ${location}` : `${text} (${location})`;
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);

/**
 * @param {object} site what a method of a call site was called on
 * @param {string} name the method
 * @returns {Call} its call
 */
const callAt = (site, name) => {
	if (!runtime.isObject(site) || runtime.classOf(site) !== CLASS_CALL_SITE) {
		runtime.fail(FAIL_CALL_SITE, name, undefined);
	}
	return runtime.dataOf(site);
};

defineMethods(prototype, {
	getColumnNumber() {
		return callAt(this, "getColumnNumber").column || null;
	},
	getEvalOrigin() {
		const call = callAt(this, "getEvalOrigin");
		return call.origin === undefined ? undefined : originText(call);
	},
	getFileName() {
		return callAt(this, "getFileName").file || undefined;
	},
	getFunction() {
		const { callee, isStrict } = callAt(this, "getFunction");
		return isStrict ? undefined : callee;
	},
	getFunctionName() {
		return callAt(this, "getFunctionName").name || null;
	},
	getLineNumber() {
		return callAt(this, "getLineNumber").line || null;
	},
	getMethodName() {
		const { type, name, method } = callAt(this, "getMethodName");
		if (type === "") return null;
		if (method !== "") return method;
		return runtime.isTextAt(name, "get ", 0) ||
			runtime.isTextAt(name, "set ", 0)
			? runtime.sliceText(name, 4, name.length)
			: name || null;
	},
	getPromiseIndex() {
		callAt(this, "getPromiseIndex");
		return null;
	},
	getScriptNameOrSourceURL() {
		return callAt(this, "getScriptNameOrSourceURL").file || undefined;
	},
	getThis() {
		const { receiver, isStrict } = callAt(this, "getThis");
		if (isStrict) return undefined;
		return receiver === undefined || receiver === null
			? runtime.GLOBAL_OBJECT()
			: receiver;
	},
	getTypeName() {
		return callAt(this, "getTypeName").type || null;
	},
	isAsync() {
		return callAt(this, "isAsync").isWaiting;
	},
	isConstructor() {
		return callAt(this, "isConstructor").isNew;
	},
	isEval() {
		return callAt(this, "isEval").origin !== undefined;
	},
	isNative() {
		return callAt(this, "isNative").isBuiltin;
	},
	isPromiseAll() {
		callAt(this, "isPromiseAll");
		return false;
	},
	isToplevel() {
		const { type, isNew } = callAt(this, "isToplevel");
		return type === "" && !isNew;
	},
	toString() {
		return lineOf(callAt(this, "toString"));
	}
});

// Whether the program's own function is making a stack, whose errors get V8's text.
let isPreparing = false;

/**
 * @param {object} error what the stack is of
 * @param {Frames} frames its calls
 * @param {Function} ErrorClass the class `Error`
 * @returns {unknown} what its `stack` is: a text, or what `Error.prepareStackTrace` gives
 */
const formatStack = (error, frames, ErrorClass) => {
	const calls = callsOf(frames);
	const { prepareStackTrace: prepare } = ErrorClass;
	if (typeof prepare === "function" && !isPreparing) {
		const sites = [];
		for (let i = 0; i < calls.length; i++) {
			const site = runtime.newObject(prototype, CLASS_CALL_SITE);
			runtime.setData(site, calls[i]);
			runtime.push(sites, site);
		}
		isPreparing = true;
		try {
			return runtime.call(prepare, ErrorClass, error, sites);
		} finally {
			isPreparing = false;
		}
	}
	let text = headerOf(error);
	for (let i = 0; i < calls.length; i++) text += `\n    at ${lineOf(calls[i])}`;
	return text;
};

/**
 * @param {object} error an object
 * @param {Function} ErrorClass the class `Error`
 * @returns {unknown} what `stack` of it is, `undefined` for what is no error
 */
const readStack = (error, ErrorClass) => {
	if (runtime.classOf(error) !== CLASS_ERROR) return undefined;
	const frames = runtime.extraOf(error);
	if (frames === undefined) return undefined;
	if (runtime.isObject(frames)) {
		// Made once: what is thrown leaves it for the next one to ask.
		const made = formatStack(error, frames, ErrorClass);
		runtime.setData(error, made);
		runtime.setExtra(error, 0);
	}
	return runtime.dataOf(error);
};

runtime.HOOK_STACK((object, frames, ErrorClass) =>
	frames === undefined
		? readStack(object, ErrorClass)
		: formatStack(object, frames, ErrorClass)
);
