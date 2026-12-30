/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Runs a dynamic program: gives it what it imports, and carries values over
 * the boundary, plain data copied and functions wrapped.
 */

const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const { INTRINSICS } = require("./intrinsics");
const { hasSites } = require("./sites");
const { traceImports } = require("./traces");
const { zoneData } = require("./zones");

/** @import { DynamicModule } from "./index.js" */

/** @typedef {(...args: (number | bigint)[]) => EXPECTED_ANY} WasmFunction */

/**
 * @typedef {object} HostOptions
 * @property {number=} collectsEvery at every how many chances the collector runs, to find a value nothing kept alive: `1` for what misses a root, a few for what misses `touch`
 * @property {((text: string) => void)=} print where `print` and `console.log` write
 * @property {((descriptor: number, bytes: Uint8Array) => void)=} write where `process.stdout` (`1`) and `process.stderr` (`2`) write
 * @property {Record<string, string | undefined>=} env the program's `process.env`
 * @property {string[]=} args the program's `process.argv`
 * @property {((code: number) => void)=} exit what `process.exit` does
 */

/**
 * @typedef {object} DynamicInstance
 * @property {unknown} exports what its first file exports, a promise of it when that is a module still waiting
 * @property {() => number} liveCells how many values its collector keeps, after a collection
 * @property {() => number} liveBlocks how many blocks its heap holds
 */

const SHIFT = BigInt(48);
const UNDEFINED = BigInt("0x7ff4000000000001");
const NULL = BigInt("0x7ff4000000000002");
const FALSE = BigInt("0x7ff3000000000000");
const BIGINT_TAG = 0x7ff2;
const STRING_TAG = 0x7ff6;
const OBJECT_TAG = 0x7ff7;
const SYMBOL_TAG = 0x7ff5;
const CLASS_ARRAY = 1;
const CLASS_FUNCTION = 2;
const CLASS_ERROR = 3;
const CLASS_PROMISE = 70;
const CLASS_ARRAY_BUFFER = 90;
const CLASS_SHARED_ARRAY_BUFFER = 91;
const CLASS_DATA_VIEW = 92;
// How a promise settled, which its second slot says.
const FULFILLED = 1;
const REJECTED = 2;
const PLAIN = 7;

/** @type {Record<string, ErrorConstructor>} */
const ERRORS = {
	Error,
	EvalError,
	RangeError,
	ReferenceError,
	SyntaxError,
	TypeError,
	URIError
};

/**
 * A class of views of a buffer.
 * @typedef {{ new (buffer: ArrayBufferLike, offset: number, length: number): ArrayBufferView, BYTES_PER_ELEMENT: number }} ViewClass
 */

// By their class in the program, from `CLASS_DATA_VIEW` on; Node.js may lack a `Float16Array`.
const VIEWS = /** @type {(ViewClass | undefined)[]} */ (
	/** @type {unknown} */ ([
		DataView,
		Int8Array,
		Uint8Array,
		Uint8ClampedArray,
		Int16Array,
		Uint16Array,
		/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (globalThis))
			.Float16Array,
		Int32Array,
		Uint32Array,
		Float32Array,
		Float64Array,
		BigInt64Array,
		BigUint64Array
	])
);

/**
 * @param {number} time milliseconds since 1970 started, in UTC
 * @returns {number} how many minutes local time is ahead of UTC then
 */
const zoneOffset = (time) => {
	const date = new Date(time);
	if (Number.isNaN(date.getTime())) return 0;
	const behind = date.getTimezoneOffset();
	// Which leaves out the seconds that old offsets have.
	const seconds = date.getSeconds() - date.getUTCSeconds();
	const past = behind > 0 ? (60 - seconds) % 60 : (60 + seconds) % 60;
	return behind > 0 ? -behind - past / 60 : -behind + past / 60;
};

/**
 * @param {number} time milliseconds since 1970 started, in UTC
 * @returns {string} what the local zone is called then
 */
const zoneName = (time) => {
	const name = /\((.*)\)/.exec(new Date(time).toString());
	return name === null ? "" : name[1];
};

/**
 * What a program that requires `process` or `fs` asks of the system, by the
 * numbers of `library/node/system.js`. An answer is bytes, a list's items
 * ended by a zero; what fails throws an error with a `code`.
 * @param {Required<Pick<HostOptions, "env" | "args" | "write" | "exit">>} options what the host gives the program
 * @param {() => ArrayBuffer} memoryOf its memory
 * @returns {Record<string, (...args: number[]) => number | void>} the functions it imports
 */
const systemImports = ({ env, args, write, exit }, memoryOf) => {
	/** @type {Uint8Array} */
	let answer = Buffer.alloc(0);
	const list = (/** @type {string[]} */ items) =>
		Buffer.from(items.map((item) => `${item}\0`).join(""));
	/** @type {((name: string) => Uint8Array)[]} */
	const questions = [
		(name) => fs.readFileSync(name),
		(name) => list(fs.readdirSync(name)),
		(name) => {
			const stat = fs.statSync(name);
			return list(
				[
					stat.mode,
					stat.size,
					stat.mtimeMs,
					stat.atimeMs,
					stat.ctimeMs,
					stat.birthtimeMs
				].map(String)
			);
		},
		() =>
			list(
				Object.entries(env).map(([name, value]) => `${name}=${String(value)}`)
			),
		() => list(args),
		() => list([process.cwd()]),
		() => list([process.platform, process.arch, String(process.pid)]),
		(descriptor) =>
			list([
				String(
					Number(
						Boolean(
							(descriptor === "1" ? process.stdout : process.stderr).isTTY
						)
					)
				)
			]),
		(count) => crypto.randomBytes(Number(count)),
		(name) => list([fs.realpathSync(name)])
	];
	/**
	 * @param {() => number} run asks the system
	 * @returns {number} what it returned, below `0` the number of the error it threw
	 */
	const attempt = (run) => {
		try {
			return run();
		} catch (err) {
			const { code } = /** @type {NodeJS.ErrnoException} */ (err);
			const number = Object.entries(os.constants.errno).find(
				([name]) => name === code
			);
			return number === undefined ? -os.constants.errno.EIO : -number[1];
		}
	};
	const bytesAt = (/** @type {number} */ at, /** @type {number} */ length) =>
		Buffer.from(memoryOf(), at, length);
	return {
		ask: (what, at, length) =>
			attempt(() => {
				answer = questions[what](bytesAt(at, length).toString());
				return answer.length;
			}),
		takeAnswer: (at) => {
			new Uint8Array(memoryOf()).set(answer, at);
			answer = Buffer.alloc(0);
		},
		give: (what, nameAt, nameLength, at, length) =>
			attempt(() => {
				// A copy: the memory may move before the bytes are written.
				const bytes = Buffer.from(bytesAt(at, length));
				if (what < 3) {
					write(what, bytes);
				} else {
					const name = bytesAt(nameAt, nameLength).toString();
					if (what === 3) fs.writeFileSync(name, bytes);
					else fs.appendFileSync(name, bytes);
				}
				return length;
			}),
		exit
	};
};

/** @type {WeakMap<Uint8Array, WebAssembly.Module>} */
const modules = new WeakMap();

/**
 * @param {Uint8Array<ArrayBuffer>} binary a module's binary
 * @returns {WebAssembly.Module} the module, compiled once
 */
const moduleOf = (binary) => {
	let module = modules.get(binary);
	if (module === undefined) {
		module = new WebAssembly.Module(binary);
		modules.set(binary, module);
	}
	return module;
};

/**
 * @param {DynamicModule} compiled a compiled program
 * @param {HostOptions=} options what the host gives it
 * @returns {DynamicInstance} the program, once its files have run
 */
const instantiate = (
	{ binary, library },
	{
		print = console.log,
		collectsEvery = 0,
		write: writeOut = fs.writeSync,
		env = process.env,
		args = process.argv,
		exit = process.exit
	} = {}
) => {
	const program = moduleOf(binary);
	const scratch = new DataView(new ArrayBuffer(8));
	/** @type {Record<string, WasmFunction>} */
	let run = {};
	/** @type {WebAssembly.Memory} */
	let memory;
	/** @type {WebAssembly.Tag} */
	let tag;
	// The program's promises it was given, by what settles their copies.
	/** @type {{ value: bigint, resolve: (value: unknown) => void, reject: (reason: unknown) => void }[]} */
	const waiting = [];
	// An array of the program's functions Node.js has, which keeps them alive, how
	// many places it has and which of them are free.
	/** @type {bigint} */
	let held;
	let places = 0;
	/** @type {number[]} */
	const free = [];
	const { FinalizationRegistry } =
		/** @type {{ FinalizationRegistry: new (callback: (place: number) => void) => { register: (target: (...args: unknown[]) => unknown, place: number) => void } }} */ (
			/** @type {unknown} */ (globalThis)
		);
	const dropped = new FinalizationRegistry((place) => {
		run.defineData(held, keyOf(String(place)), UNDEFINED, PLAIN);
		free.push(place);
	});

	/**
	 * @param {bigint} value a string's value
	 * @returns {string} the string
	 */
	const readString = (value) => {
		const text = run.textOf(value);
		const view = new DataView(memory.buffer);
		const length = view.getInt32(text + 4, true);
		const isWide = view.getUint8(text + 8) === 2;
		const bytes = Buffer.from(
			memory.buffer,
			text + 12,
			isWide ? length * 2 : length
		);
		return bytes.toString(isWide ? "utf16le" : "latin1");
	};

	/**
	 * @param {string} value a string
	 * @returns {bigint} it as the program's
	 */
	const writeString = (value) => {
		let isWide = false;
		for (let i = 0; i < value.length; i++) {
			if (value.charCodeAt(i) > 255) isWide = true;
		}
		const text = run["ironclad.stringNew"](value.length, isWide ? 2 : 1);
		Buffer.from(memory.buffer).write(
			value,
			text + 12,
			isWide ? "utf16le" : "latin1"
		);
		return run.fromText(text);
	};

	/**
	 * @param {string} name a property's name
	 * @returns {bigint} its key
	 */
	const keyOf = (name) => run.toKey(writeString(name));

	/**
	 * @param {bigint} value a value of the program
	 * @param {Map<bigint, unknown>=} seen the objects copied already
	 * @returns {unknown} it on Node.js
	 */
	const read = (value, seen = new Map()) => {
		const bits = BigInt.asUintN(64, value);
		const kind = Number(bits >> SHIFT);
		if (kind < 0x7ff1 || kind > OBJECT_TAG) {
			scratch.setBigUint64(0, bits);
			return scratch.getFloat64(0);
		}
		if (bits === UNDEFINED) return undefined;
		if (bits === NULL) return null;
		if (bits >> SHIFT === FALSE >> SHIFT) return bits !== FALSE;
		if (kind === STRING_TAG) return readString(bits);
		if (kind === BIGINT_TAG) return BigInt(readString(run.toText(bits)));
		if (kind === SYMBOL_TAG) return Symbol("symbol");
		if (kind !== OBJECT_TAG) return undefined;
		const known = seen.get(bits);
		if (known !== undefined) return known;
		const type = run.classOf(bits);
		if (type === CLASS_FUNCTION) {
			/**
			 * @param {...unknown} args its arguments
			 * @returns {unknown} what it returned
			 */
			const wrapper = (...args) => guarded(() => callValue(bits, args));
			const place = free.pop();
			const at = place === undefined ? places++ : place;
			run.defineData(held, keyOf(String(at)), bits, PLAIN);
			dropped.register(wrapper, at);
			seen.set(bits, wrapper);
			return wrapper;
		}
		if (type === CLASS_ERROR) {
			const name = String(read(run.get(bits, keyOf("name")), seen));
			const message = String(read(run.get(bits, keyOf("message")), seen));
			const error = new (ERRORS[name] || Error)(message);
			if (error.name !== name) error.name = name;
			seen.set(bits, error);
			if (hasSites(program)) {
				const top = run.protect(bits);
				try {
					const stack = read(run.get(bits, keyOf("stack")), seen);
					if (typeof stack === "string") error.stack = stack;
				} catch (_err) {
					// What the program makes it by threw: the error itself counts.
				} finally {
					run.unprotect(top);
				}
			}
			return error;
		}
		if (type === CLASS_PROMISE) {
			/** @type {Promise<unknown>} */
			const promise = new Promise((resolve, reject) => {
				waiting.push({ value: bits, resolve, reject });
			});
			run.watch(bits);
			seen.set(bits, promise);
			return promise;
		}
		if (type === CLASS_ARRAY_BUFFER || type === CLASS_SHARED_ARRAY_BUFFER) {
			const length = Math.max(run.bufferLength(bits), 0);
			const buffer =
				type === CLASS_ARRAY_BUFFER
					? new ArrayBuffer(length)
					: new SharedArrayBuffer(length);
			new Uint8Array(buffer).set(
				new Uint8Array(memory.buffer, run.bytesOf(bits), length)
			);
			seen.set(bits, buffer);
			return buffer;
		}
		const View = VIEWS[type - CLASS_DATA_VIEW];
		if (View !== undefined) {
			const buffer = /** @type {ArrayBufferLike} */ (
				read(run.dataOf(bits), seen)
			);
			const view = new View(
				buffer,
				run.viewOffset(bits),
				Math.max(run.viewLength(bits), 0)
			);
			seen.set(bits, view);
			return view;
		}
		/** @type {Record<string, unknown> | unknown[]} */
		const copy = type === CLASS_ARRAY ? [] : {};
		seen.set(bits, copy);
		// A getter runs the program, which may collect.
		const top = run.protect(bits);
		const keys = run.ownKeys(bits);
		run.protect(keys);
		const count = Number(read(run.dataOf(keys)));
		for (let i = 0; i < count; i++) {
			const key = run.get(keys, keyOf(String(i)));
			if (Number(BigInt.asUintN(64, key) >> SHIFT) !== STRING_TAG) continue;
			const name = readString(key);
			const item = read(run.get(bits, run.toKey(key)), seen);
			// Defined, or it would change what the copy inherits.
			if (name === "__proto__") {
				Object.defineProperty(copy, name, {
					value: item,
					configurable: true,
					enumerable: true,
					writable: true
				});
			} else {
				/** @type {Record<string, unknown>} */ (copy)[name] = item;
			}
		}
		run.unprotect(top);
		return copy;
	};

	/**
	 * @param {number} place an intrinsic
	 * @param {string} name the global it comes with
	 * @returns {bigint} its value; throws when the program was compiled without it
	 */
	const intrinsicOf = (place, name) => {
		const value = run.intrinsic(place);
		if (BigInt.asUintN(64, value) !== UNDEFINED) return value;
		throw new TypeError(
			`the program names no built-in that brings ${name}: compile it with ${name} among \`globals\``
		);
	};

	/**
	 * @param {ArrayBufferLike} buffer a buffer
	 * @returns {bigint} a copy of it, the program's
	 */
	const writeBuffer = (buffer) => {
		const isShared = !(buffer instanceof ArrayBuffer);
		const made = run.newObject(
			intrinsicOf(
				isShared
					? INTRINSICS.SHARED_ARRAY_BUFFER_PROTOTYPE
					: INTRINSICS.ARRAY_BUFFER_PROTOTYPE,
				isShared ? "SharedArrayBuffer" : "ArrayBuffer"
			),
			isShared ? CLASS_SHARED_ARRAY_BUFFER : CLASS_ARRAY_BUFFER
		);
		const bytes = run.newBytes(buffer.byteLength, -1);
		if (bytes === UNDEFINED) throw new RangeError("the program has no room");
		run.setData(made, bytes);
		new Uint8Array(memory.buffer, run.bytesOf(made)).set(
			new Uint8Array(buffer)
		);
		return made;
	};

	/**
	 * @param {ArrayBufferView} view a typed array or a `DataView`
	 * @returns {bigint} a copy of it, the program's, with its whole buffer
	 */
	const writeView = (view) => {
		const place = VIEWS.findIndex(
			(View) => View !== undefined && view instanceof View
		);
		const { BYTES_PER_ELEMENT: size = 1 } = /** @type {ViewClass} */ (
			VIEWS[place]
		);
		const made = run.newObject(
			intrinsicOf(
				place === 0
					? INTRINSICS.DATA_VIEW_PROTOTYPE
					: INTRINSICS.INT8_ARRAY_PROTOTYPE + place - 1,
				/** @type {ViewClass & { name: string }} */ (VIEWS[place]).name
			),
			CLASS_DATA_VIEW + place
		);
		run.setView(
			made,
			writeBuffer(view.buffer),
			view.byteOffset,
			view.byteLength / size
		);
		return made;
	};

	/**
	 * @param {unknown} value a value of Node.js: a primitive but a symbol, an array, a buffer, a view of one or a plain object
	 * @returns {bigint} it as the program's
	 */
	const write = (value) => {
		if (typeof value === "number") {
			scratch.setFloat64(0, value);
			return Number.isNaN(value)
				? BigInt("0x7ff8000000000000")
				: scratch.getBigInt64(0);
		}
		if (value === undefined) return UNDEFINED;
		if (value === null) return NULL;
		if (typeof value === "boolean") return FALSE + BigInt(value ? 1 : 0);
		if (typeof value === "string") return writeString(value);
		if (typeof value === "bigint") {
			return run.bigIntOfText(writeString(String(value)));
		}
		if (Array.isArray(value)) {
			const array = run.newArray(0, 0);
			for (const item of value) run.push(array, write(item));
			return array;
		}
		if (ArrayBuffer.isView(value)) return writeView(value);
		if (value instanceof ArrayBuffer || value instanceof SharedArrayBuffer) {
			return writeBuffer(value);
		}
		if (typeof value === "object") {
			const object = run.newPlain();
			for (const [name, item] of Object.entries(value)) {
				run.defineData(object, keyOf(name), write(item), PLAIN);
			}
			return object;
		}
		throw new TypeError(`a ${typeof value} does not enter a dynamic program`);
	};

	/**
	 * Settles the promises given out that the program's own have settled.
	 * @returns {void}
	 */
	const settle = () => {
		for (let i = 0; i < waiting.length; i++) {
			const { value, resolve, reject } = waiting[i];
			const status = read(run.extraOf(value));
			if (status !== FULFILLED && status !== REJECTED) continue;
			waiting.splice(i--, 1);
			(status === FULFILLED ? resolve : reject)(read(run.dataOf(value)));
			run.watch(value);
		}
	};

	/** @type {NodeJS.Timeout | undefined} */
	let timer;

	/**
	 * Has the program's next timer run when it is due.
	 * @param {bigint} isDue `true` as a value of the program to run those due now first
	 * @returns {void}
	 */
	const schedule = (isDue) => {
		const wait = /** @type {number} */ (
			read(/** @type {bigint} */ (guarded(() => run.runTimers(isDue))))
		);
		settle();
		clearTimeout(timer);
		if (wait !== -1) {
			timer = setTimeout(schedule, wait, FALSE + BigInt(1));
		}
	};

	/**
	 * @param {bigint} callee a function of the program
	 * @param {unknown[]} args its arguments
	 * @returns {unknown} what it returned
	 */
	const callValue = (callee, args) => {
		const top = run.protect(callee);
		try {
			const result = run.callArray(callee, UNDEFINED, write(args));
			run.protect(result);
			run.runJobs(UNDEFINED);
			const copied = read(result);
			schedule(FALSE);
			return copied;
		} finally {
			run.unprotect(top);
		}
	};

	/**
	 * @template T
	 * @param {() => T} call runs the program
	 * @returns {T} what it returned; what the program throws is thrown as Node.js's
	 */
	const guarded = (call) => {
		try {
			return call();
		} catch (err) {
			const { Exception } =
				/** @type {{ Exception: new () => { is: (tag: WebAssembly.Tag) => boolean, getArg: (tag: WebAssembly.Tag, index: number) => bigint } }} */ (
					/** @type {unknown} */ (WebAssembly)
				);
			if (err instanceof Exception && err.is(tag)) {
				throw read(err.getArg(tag, 0));
			}
			throw err;
		}
	};

	const linked = library === undefined ? undefined : moduleOf(library);
	let isStarting = false;
	const instance = new WebAssembly.Instance(linked || program, {
		host: {
			print: (/** @type {bigint} */ value) => print(String(read(value))),
			now: () => Date.now(),
			random: () => Math.random(),
			zoneOffset,
			zoneUnit: (/** @type {number} */ time, /** @type {number} */ index) =>
				index < zoneName(time).length ? zoneName(time).charCodeAt(index) : 0,
			...systemImports(
				{ env, args, write: writeOut, exit },
				() => memory.buffer
			),
			...traceImports(program, linked, {
				isStarting: () => isStarting,
				writeString
			}),
			zoneData: (
				/** @type {number} */ what,
				/** @type {bigint} */ name,
				/** @type {number} */ at
			) => zoneData(what, readString(name), at)
		}
	});
	const { exports } = instance;
	run = /** @type {Record<string, WasmFunction>} */ (
		/** @type {unknown} */ (exports)
	);
	({ memory, thrown: tag } =
		/** @type {{ memory: WebAssembly.Memory, thrown: WebAssembly.Tag }} */ (
			/** @type {unknown} */ (exports)
		));
	guarded(() => run.startLibrary());
	held = run.newArray(0, 0);
	run.protect(held);
	if (collectsEvery > 0) run.stress(collectsEvery);
	const { startProgram } =
		library === undefined
			? run
			: /** @type {{ startProgram: WasmFunction }} */ (
					/** @type {unknown} */ (
						new WebAssembly.Instance(program, {
							library: exports
						}).exports
					)
				);
	isStarting = true;
	guarded(() => startProgram());
	isStarting = false;
	guarded(() => run.runJobs(UNDEFINED));
	schedule(FALSE);
	const copied = read(run.intrinsic(INTRINSICS.PROGRAM_EXPORTS));
	settle();
	return {
		exports: copied,
		liveCells: () => {
			run.collectAll();
			return run.liveCells();
		},
		liveBlocks: () => run["ironclad.liveBlocks"]()
	};
};

module.exports = { instantiate };
