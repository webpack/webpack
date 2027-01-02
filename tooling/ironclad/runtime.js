/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The runtime half of ironclad: every instrumented allocation registers here,
 * and what the garbage collector never reclaims is what survived.
 *
 * `register` is given an id and nothing else. A held value that reaches the
 * tracked object pins it forever, so every object would read as surviving.
 */

/**
 * @typedef {object} Site
 * @property {string} file file the allocation is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} kind the expression that allocates
 * @property {string | null} declared marker written on it, when there is one
 * @property {string | null} lifetime lifetime written on it (`'static`), when there is one
 * @property {number} allocated times it ran
 * @property {number} finalized times the collector reclaimed what it produced
 * @property {number} extraCalls calls past the first of an `FnOnce<F>` function made here
 * @property {number} loadAllocated objects made while a module's top-level code ran
 * @property {number} loadFinalized of those, the ones the collector reclaimed
 * @property {number} promoted objects made during a run that became `'static`, stored into a `'static` container
 * @property {number} promotedFinalized of those, the ones the collector reclaimed
 * @property {number} promotedTaken of those, the ones a parameter took by value first, reported as its move
 * @property {number} promotedTakenFinalized of those, the ones the collector reclaimed
 * @property {number} acknowledged objects made during a run stored into a container declared `'static`, held on purpose
 * @property {number} acknowledgedFinalized of those, the ones the collector reclaimed
 * @property {number} dropOf the drop of the class it makes, `-1` when it has none
 * @property {number} dropsMade instances made during a run that owe their drop
 * @property {number} dropsRan of those, the ones whose drop ran
 * @property {number} dropsMissed of those, the ones freed before it ran
 * @property {number} sharedWrites writes to an `Rc<T>` value made here, through an owner other than its declaration
 * @property {Set<RustCode>} sharedCodes E0594 for an assignment among them, E0596 for a `&mut self` method
 */

/**
 * @typedef {object} SiteDescriptor
 * @property {string} file file the allocation is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} kind the expression that allocates
 * @property {string | null} declared marker written on it
 * @property {string | null} lifetime lifetime written on it
 */

/**
 * A `const`, `let`, `var` or parameter without `Mutable<T>`: Rust's `let` or
 * `fn f(p: T)`, which may be neither written through nor reassigned.
 * @typedef {object} Binding
 * @property {string} file file it is declared in
 * @property {number} line 1-based line of its name
 * @property {number} column 1-based column of its name
 * @property {string} name the binding
 * @property {"const" | "let" | "var" | "parameter" | "self"} kind how it is declared; `self` is a method's `this`
 * @property {boolean} destructured bound by a pattern, among other names
 * @property {string | null} owner the function, when it is a parameter or `this`
 * @property {boolean} shared declared `Rc<T>`: its data is never written through it
 * @property {boolean} moduleLevel its module's own binding, Rust's `static`
 * @property {boolean} staticMut a module's own binding declared `Mutable<T>`, Rust's `static mut`
 * @property {number} writes writes made through it
 * @property {number} rebinds times it was reassigned
 * @property {Map<string, number>} mutableCalls calls through it of `&mut self` methods, by method
 * @property {number} writeSites places in the source that write through it, run or not
 * @property {number} rebindSites places in the source that reassign it, run or not
 */

/**
 * @typedef {object} BindingDescriptor
 * @property {string} file file it is declared in
 * @property {number} line 1-based line of its name
 * @property {number} column 1-based column of its name
 * @property {string} name the binding
 * @property {"const" | "let" | "var" | "parameter" | "self"} kind how it is declared; `self` is a method's `this`
 * @property {boolean} destructured bound by a pattern, among other names
 * @property {string | null} owner the function, when it is a parameter or `this`
 * @property {boolean=} shared declared `Rc<T>`
 * @property {boolean=} moduleLevel its module's own binding
 * @property {boolean=} staticMut a module's own binding declared `Mutable<T>`
 */

/**
 * A parameter a function's JSDoc declares borrowed or moved: Rust's `&T`,
 * `&mut T`, or `T` by value.
 * @typedef {object} Loan
 * @property {string} file file the function is written in
 * @property {number} line 1-based line of the parameter
 * @property {number} column 1-based column of the parameter
 * @property {string} callee the function's name
 * @property {string} parameter the borrowed parameter
 * @property {"borrow" | "borrowMut" | "move" | "once"} kind shared borrow, mutable borrow, ownership, or ownership of a function callable once
 * @property {boolean} implicit nothing was written, so it is a move by default, as in Rust
 * @property {string | null} lifetime lifetime written on the parameter
 * @property {boolean} outlivesCall the lifetime lets it outlive the call (`'static`, or one `@returns` names)
 * @property {boolean} holdsBorrow a constructor's parameter its lifetime lets the instance keep, Rust's `struct P<'a>`
 * @property {number} calls times the function was entered
 * @property {number} lent objects handed to it — behind a proxy, nested ones included, when borrowed
 * @property {number} released lent objects the collector reclaimed
 * @property {number} movedOut lent objects moved out of the borrow, already reported as such
 * @property {number} returned lent objects handed back to the caller, whose borrow they now are
 * @property {number} unchecked arguments a proxy cannot stand in for (`Map`, class instances)
 * @property {number} mutated calls that wrote through a shared borrow
 * @property {number} conflicts borrows taken while a conflicting one was live
 * @property {Set<RustCode>} conflictCodes rustc's code for each kind of conflict seen
 * @property {Set<RustCode>} mutatedCodes rustc's code for each kind of write through a shared borrow
 * @property {number} mutableOfImmutable mutable borrows of an immutable value
 * @property {Set<number>} immutableSources the immutable bindings those values were passed by
 * @property {number} extraCalls calls past the first of an `FnOnce<F>` argument
 */

/**
 * @typedef {object} LoanDescriptor
 * @property {string} file file the function is written in
 * @property {number} line 1-based line of the parameter
 * @property {number} column 1-based column of the parameter
 * @property {string} callee the function's name
 * @property {string} parameter the borrowed parameter
 * @property {"borrow" | "borrowMut" | "move" | "once"} kind shared borrow, mutable borrow, ownership, or ownership of a function callable once
 * @property {boolean} implicit nothing was written, so it is a move by default, as in Rust
 * @property {string | null} lifetime lifetime written on the parameter
 * @property {boolean} outlivesCall the lifetime lets it outlive the call
 * @property {boolean=} holdsBorrow a constructor's parameter the instance may keep
 */

/**
 * `FinalizationRegistry` is declared in an ES2021 lib this repository's
 * `tsconfig` does not include, so it is read off the global.
 * @template T
 * @typedef {object} Registry
 * @property {(target: EXPECTED_OBJECT, held: T, token?: EXPECTED_OBJECT) => void} register
 * @property {(token: EXPECTED_OBJECT) => void} unregister
 */

/** @typedef {"E0382" | "E0499" | "E0502" | "E0505" | "E0506" | "E0507" | "E0521" | "E0594" | "E0596" | "E0597" | "E0106" | "E0700" | "E0373" | "E0133" | "E0621" | "E0381" | "E0616" | "E0624" | "E0053" | "E0004"} RustCode the rustc error code a rule matches */

/** @typedef {"leak" | "kept borrow" | "mutated borrow" | "kept mutable borrow" | "conflicting borrow" | "mutable borrow of immutable" | "mutated immutable" | "mutable call on immutable" | "use after move" | "move out of reference" | "unreleased move" | "freed static" | "called more than once" | "mutated while iterated" | "owner changed while borrowed" | "returned borrow without lifetime" | "closure captures borrow" | "held by static" | "strings held by static" | "misplaced tag" | "removed marker" | "closure outlives borrowed" | "mutable static" | "missed drop" | "use after drop" | "dropped twice" | "read before assigned" | "private member" | "mutated shared" | "override signature" | "unused result" | "unused mut" | "non-exhaustive switch"} Rule */

/**
 * The borrows one call of an instrumented function holds, released on return.
 * @typedef {{ target: EXPECTED_OBJECT, mutable: boolean }[]} CallFrame
 */

/**
 * @typedef {object} Violation
 * @property {Site | null} site allocation site that breaks the rule
 * @property {Loan | null} loan borrowed parameter that breaks the rule
 * @property {Binding | null} binding immutable binding that breaks the rule
 * @property {(Movable | null)=} movable binding used after its value moved
 * @property {(FieldMove | null)=} fieldMove place a value is moved out of a reference
 * @property {(Iteration | null)=} iteration loop whose collection changed while it ran
 * @property {(Borrow | null)=} borrow `Borrowed<T>` binding whose owner was written while it lived
 * @property {(ReturnSite | null)=} returnSite function handing back a borrow it may not
 * @property {(RemovedMarker | null)=} removed ownership tag a type replaced
 * @property {(Closure | null)=} closure closure called after the function it borrows from returned
 * @property {(Drop | null)=} drop class whose `[Symbol.dispose]()` was missed, repeated or followed by a use
 * @property {(DropUse | null)=} dropUse where it was repeated or followed by a use
 * @property {(Override | null)=} override method whose signature differs from the one it overrides
 * @property {(IgnoredError | null)=} ignoredError callback's error parameter never read
 * @property {(Mutable | null)=} mutable binding declared `Mutable<T>` that nothing wrote
 * @property {(NonExhaustive | null)=} nonExhaustive `switch` missing a member of its union
 * @property {(Unassigned | null)=} unassigned `let` read before it was assigned
 * @property {(PrivateAccess | null)=} privateAccess `x._y` reached from outside the folder its class is declared in
 * @property {Rule} rule the Rust rule broken
 * @property {number=} characters for strings held by static, their total length
 * @property {number} objects how many objects break it
 */

/**
 * @typedef {object} Owner
 * @property {() => unknown} run does the work being audited
 * @property {(() => void)=} dispose releases what `run` handed to the owner
 */

/**
 * @typedef {object} Checkpoint
 * @property {number[]} sites allocations per site
 * @property {number[]} loans calls per loan
 * @property {number[]} writes writes per immutable binding
 * @property {number[]} extraCalls extra calls per `FnOnce<F>` site
 * @property {number[]} rebinds reassignments per immutable binding
 * @property {number[]} mutableCalls `&mut self` calls per immutable binding
 * @property {number[]} usesAfterMove uses after move per moved binding
 * @property {number[]} fromReference moves out of a reference per field move
 * @property {number[]} iterationChanges loop runs that changed their collection, per loop
 * @property {number[]} borrowConflicts writes to a borrowed path, per borrow
 * @property {number[]} unnamedReturns borrows handed back without a lifetime, per function
 * @property {number[]} capturingReturns closures handed back holding a borrow, per function
 * @property {number[]} lateCalls calls of each borrowing closure after its function returned
 * @property {number[]} dropsMissed per site, instances freed without their drop
 * @property {number[]} dropsMade per site, instances made during a run that owe one
 * @property {number[]} dropsRun per site, instances whose drop ran
 * @property {number[]} usesAfterDrop per use, methods called after the drop
 * @property {number[]} dropsRepeated per use, drops run again
 * @property {number[]} unassignedReads per `let x;`, reads before it was assigned
 * @property {number[]} privateReaches per `x._y`, reaches from outside its class's file
 * @property {number[]} heldStrings strings each module-level container holds
 * @property {number[]} heldCharacters their length, per container
 * @property {number[]} sharedWrites per site, writes to its `Rc<T>` values through another owner
 */

/**
 * @typedef {object} AuditResult
 * @property {Checkpoint} baseline `checkpoint()` before the run
 * @property {number[]} afterRun `alive()` once the run settled
 * @property {number[]} keptAfterRun objects per loan still alive once the run settled
 * @property {number[] | null} keptAfterDispose objects per loan still alive once the owner was disposed, if it was
 * @property {number[] | null} afterDispose `alive()` once the owner was disposed, if it was
 * @property {Violation[]} violations everything that broke a rule, at either stage
 */

const STATIC_LIFETIME = "'static";

/** @type {Site[]} */
const sites = [];
/** @type {Loan[]} */
const loans = [];

const Registry =
	/**
	 * @type {{ FinalizationRegistry: new <T>(onFinalize: (held: T) => void) => Registry<T> }}
	 */
	(/** @type {unknown} */ (globalThis)).FinalizationRegistry;

/** @typedef {{ deref: () => unknown }} WeakReference */
// Remembering an argument must not keep it alive, or the audit changes what it measures.
const WeakReference =
	/**
	 * @type {{ WeakRef: new (target: EXPECTED_OBJECT) => WeakReference }}
	 */
	(/** @type {unknown} */ (globalThis)).WeakRef;

// How many watched objects were reported freed, and how many probes are still to be.
let finalized = 0;
let probes = 0;
// Every registry, to ask each of them whether it is done.
/** @type {{ probe: () => void }[]} */
const registries = [];

/**
 * @template T
 * @param {(held: T) => void} onFinalize what to do for each object freed, given what it was registered with
 * @returns {Registry<T | null>} a registry `settle` waits for
 */
const createRegistry = (onFinalize) => {
	/** @type {Registry<T | null>} */
	const created = new Registry((/** @type {T | null} */ held) => {
		if (held === null) {
			probes--;
			return;
		}
		finalized++;
		onFinalize(held);
	});
	registries.push({
		probe: () => {
			probes++;
			created.register({}, null);
		}
	});
	return created;
};

const registry = createRegistry((/** @type {number} */ id) => {
	sites[id].finalized++;
});
// What a module allocates while it loads, counted apart from what a run does.
const loadRegistry = createRegistry((/** @type {number} */ id) => {
	sites[id].loadFinalized++;
});
// How many modules are running their top-level code right now.
let evaluating = 0;
// Told apart from one handed back by what it holds, as unregistering takes a
// second table of every object watched.
/** @typedef {{ loan: number, isGivenBack: boolean }} Watched a borrow or a moved value, without what it is */
const loanRegistry = createRegistry((/** @type {Watched} */ watched) => {
	if (!watched.isGivenBack) loans[watched.loan].released++;
});
// What became `'static` by storage and was freed anyway, once its container let go.
const promotedRegistry = createRegistry((/** @type {number} */ id) => {
	sites[id].promotedFinalized++;
});
const promotedTakenRegistry = createRegistry((/** @type {number} */ id) => {
	sites[id].promotedTakenFinalized++;
});
const acknowledgedRegistry = createRegistry((/** @type {number} */ id) => {
	sites[id].acknowledgedFinalized++;
});

/** @typedef {{ shared: number, mutable: number, reference: WeakReference | null }} LiveBorrows */
/** @type {WeakMap<EXPECTED_OBJECT, LiveBorrows>} live borrows per original object */
const liveBorrows = new WeakMap();

/**
 * What a proxy stands in for, all in one place: a borrow makes one for each
 * proxy it hands out, and each table of its own would cost as much as the proxy.
 * @typedef {object} StandIn
 * @property {EXPECTED_OBJECT} target the object, so identity sees through the proxy, as `&T`'s does
 * @property {number} loan the loan it belongs to, `-1` for an `Rc<T>` value's, which is none
 * @property {EXPECTED_OBJECT | undefined} source the borrow it was taken from, which lives as long as it does
 * @property {LoanHandler | null} handler who knows the argument it was reached from, and is told of a write through it
 * @property {Watched | null} watched what its release is counted by
 * @property {WeakReference | null} reference to the proxy itself, once one is asked for
 */

// The proxies handed out, by themselves.
/** @type {WeakMap<EXPECTED_OBJECT, StandIn>} */
const standIns = new WeakMap();

/**
 * @param {EXPECTED_OBJECT} value a value
 * @returns {StandIn | undefined} what is known of the borrow it is, `undefined` when it is none
 */
const borrowOf = (value) => {
	const standIn = standIns.get(value);
	return standIn === undefined || standIn.loan === -1 ? undefined : standIn;
};
// Objects a parameter took by value: their release is that parameter's to report.
/** @type {WeakSet<EXPECTED_OBJECT>} */
const takenByCallee = new WeakSet();

/**
 * A value as identity sees it: a borrow is the object it borrows.
 * @template T
 * @param {T} value what is compared or looked up
 * @returns {T} the borrowed object, through any reborrow, else `value`
 */
const unwrap = (value) => {
	/** @type {unknown} */
	let current = value;
	while (
		current !== null &&
		(typeof current === "object" || typeof current === "function")
	) {
		const standIn = standIns.get(current);
		if (standIn === undefined) break;
		current = standIn.target;
	}
	return /** @type {T} */ (current);
};

// The argument each borrow a function handed back was reached from.
/** @type {WeakMap<EXPECTED_OBJECT, WeakReference>} */
const handedBackFrom = new WeakMap();
// What each instance of a class holding a borrow keeps borrowed, Rust's `struct P<'a>`.
/** @type {WeakMap<EXPECTED_OBJECT, WeakReference[]>} */
const heldBorrows = new WeakMap();

/**
 * @param {SiteDescriptor} descriptor where and what
 * @returns {number} the id the instrumented code passes back
 */
const defineSite = (descriptor) => {
	sites.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		kind: descriptor.kind,
		declared: descriptor.declared,
		lifetime: descriptor.lifetime,
		allocated: 0,
		finalized: 0,
		extraCalls: 0,
		loadAllocated: 0,
		loadFinalized: 0,
		promoted: 0,
		promotedFinalized: 0,
		promotedTaken: 0,
		promotedTakenFinalized: 0,
		acknowledged: 0,
		acknowledgedFinalized: 0,
		dropOf: -1,
		dropsMade: 0,
		dropsRan: 0,
		dropsMissed: 0,
		sharedWrites: 0,
		sharedCodes: new Set()
	});
	return sites.length - 1;
};

/**
 * @param {LoanDescriptor} descriptor which parameter of which function
 * @returns {number} the id the instrumented function passes to `borrow`
 */
const defineLoan = (descriptor) => {
	loans.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		callee: descriptor.callee,
		parameter: descriptor.parameter,
		kind: descriptor.kind,
		implicit: descriptor.implicit,
		lifetime: descriptor.lifetime,
		outlivesCall: descriptor.outlivesCall,
		holdsBorrow: Boolean(descriptor.holdsBorrow),
		calls: 0,
		lent: 0,
		released: 0,
		movedOut: 0,
		returned: 0,
		unchecked: 0,
		mutated: 0,
		conflicts: 0,
		conflictCodes: new Set(),
		mutatedCodes: new Set(),
		mutableOfImmutable: 0,
		immutableSources: new Set(),
		extraCalls: 0
	});
	return loans.length - 1;
};

/**
 * @typedef {object} RemovedMarker
 * @property {string} file file the comment is written in
 * @property {number} line 1-based line of the marker
 * @property {number} column 1-based column of the marker
 * @property {string} marker the marker as written
 * @property {string | null} hint the type that replaced it, `null` when the marker is the whole message
 */

/** @type {RemovedMarker[]} */
const removedMarkers = [];

/**
 * An ownership tag a type replaced, found while instrumenting.
 * @param {RemovedMarker} descriptor where it is and what replaced it
 */
const defineRemoved = (descriptor) => {
	removedMarkers.push(descriptor);
};

/**
 * Wraps an allocation. On the hot path of every instrumented expression, so it
 * does one array index and one `register` call and nothing else.
 * @template T
 * @param {T} value the freshly allocated object
 * @param {number} id its site
 * @returns {T} `value`, untouched
 */
const track = (value, id) => {
	const site = sites[id];
	const object = /** @type {EXPECTED_OBJECT} */ (value);
	site.allocated++;
	if (site.declared === "shared") sharedValues.add(object);
	if (evaluating === 0 && typeof value === "object") watchDrop(object, id);
	registry.register(object, id);
	siteOf.set(object, id);
	if (evaluating > 0) {
		site.loadAllocated++;
		loadRegistry.register(object, id);
		if (typeof value === "object" && site.lifetime !== STATIC_LIFETIME) {
			holders.push(new WeakReference(object));
			loading.push(object);
		}
	}
	// What a module makes while it loads is `'static`; `RefCell<T, "static">` says so on purpose.
	if (evaluating > 0 || site.lifetime === STATIC_LIFETIME) {
		staticObjects.add(object);
		if (site.lifetime === STATIC_LIFETIME) acknowledgedObjects.add(object);
		guardStatic(object);
	}
	if (site.declared !== "shared" || typeof value !== "object") return value;
	// Every owner of an `Rc` reaches the same data, so all are handed the proxy.
	const handler = new SharedHandler(site);
	const proxy = new Proxy(object, handler);
	handler.adopt(proxy, object);
	return /** @type {T} */ (proxy);
};

/**
 * All `--leaks` asks of an allocation.
 * @template T
 * @param {T} value the freshly allocated object
 * @param {number} id its site
 * @returns {T} `value`, untouched
 */
const count = (value, id) => {
	sites[id].allocated++;
	registry.register(/** @type {EXPECTED_OBJECT} */ (value), id);
	return value;
};

/**
 * The object of `other.#x`: a private field is read off the real object, as
 * JavaScript's brand check demands; written through a shared borrow or a
 * `Rc<T>` value, it is E0594.
 * @template T
 * @param {T} object what `#x` is read off, maybe a proxy
 * @param {boolean} written whether `#x` is assigned
 * @returns {T} the real object
 */
const privateField = (object, written) => {
	const target = unwrap(object);
	if (!written || target === object) return target;
	const proxy = /** @type {EXPECTED_OBJECT} */ (
		/** @type {unknown} */ (object)
	);
	const borrowed = borrowOf(proxy);
	if (borrowed !== undefined && loans[borrowed.loan].kind === "borrow") {
		loans[borrowed.loan].mutatedCodes.add("E0594");
		loans[borrowed.loan].mutated++;
	}
	const site = siteOf.get(
		/** @type {EXPECTED_OBJECT} */ (/** @type {unknown} */ (target))
	);
	if (sharedValues.has(proxy) && site !== undefined) {
		sites[site].sharedWrites++;
		sites[site].sharedCodes.add("E0594");
	}
	return target;
};

// Set by a write through an `Rc<T>` value's own declaration, already counted there.
let ownerWrite = false;

// The `'static` objects held on purpose: declared `RefCell<T, "static">`, or stored into one.
/** @type {WeakSet<EXPECTED_OBJECT>} */
const acknowledgedObjects = new WeakSet();

// What a binding moved to the top of its block holds until its declaration runs.
const uninitialized = Symbol("uninitialized");

/**
 * A read that may run before the binding's declaration, which JavaScript
 * refuses: the binding was moved to the top of its block to be dropped.
 * @template T
 * @param {T} value the binding's value
 * @param {string} name its name
 * @returns {T} `value` itself
 */
const initialized = (value, name) => {
	if (value === /** @type {unknown} */ (uninitialized)) {
		throw new ReferenceError(`Cannot access '${name}' before initialization`);
	}
	return value;
};

const NATIVE_CODE_REGEXP = /\{\s*\[native code\]\s*\}$/;

/**
 * `list.map(callback)`: a built-in calls its callback before it returns and
 * keeps none, so what the callback captures may be dropped with its scope.
 * Any other `map` may keep it, and then the scope keeps it too.
 * @template T
 * @param {T} value the receiver
 * @param {string} name the method called on it
 * @param {{ escaped: boolean }} scope the flag of the scope whose bindings the callback captures
 * @returns {T} `value` itself
 */
const receiver = (value, name, scope) => {
	const method =
		value === null || value === undefined
			? undefined
			: /** @type {Record<string, unknown>} */ (value)[name];
	if (
		typeof method !== "function" ||
		method.name !== name ||
		!NATIVE_CODE_REGEXP.test(Function.prototype.toString.call(method))
	) {
		scope.escaped = true;
	}
	return value;
};

/**
 * `dropped(value, binding = void 0)`: the binding is dropped once `value` is read.
 * @template T
 * @param {T} value what the expression evaluated to
 * @returns {T} `value` itself
 */
const dropped = (value) => value;

/**
 * A value stored into a `'static` container: an object becomes `'static` too.
 * @param {EXPECTED_OBJECT} container the `'static` container
 * @param {unknown} value what was stored
 */
const store = (container, value) => {
	promote(value, acknowledgedObjects.has(container));
};

// `'static` objects not declared so, whose strings no registry can watch.
/** @type {WeakReference[]} */
const holders = [];
// The source's string literals: holding one makes no new string.
/** @type {Set<string>} */
const literals = new Set();

/**
 * @param {string} value a string literal of instrumented source
 */
const literal = (value) => {
	literals.add(value);
};

// What a container held when its module finished loading, or when it was promoted.
/** @type {WeakMap<EXPECTED_OBJECT, [number, number]>} */
const heldBefore = new WeakMap();
// Containers made by the modules loading now, until the outermost one finishes.
/** @type {EXPECTED_OBJECT[]} */
const loading = [];

/**
 * @param {EXPECTED_OBJECT} holder an object
 * @returns {unknown[]} what it holds: a collection's entries, or what the data properties of any other are, as a getter could run code
 */
const heldBy = (holder) => {
	/** @type {unknown[]} */
	const held = [];
	if (types.isMap(holder)) {
		for (const [key, value] of Map.prototype.entries.call(holder)) {
			held.push(key, value);
		}
	} else if (types.isSet(holder)) {
		for (const value of Set.prototype.values.call(holder)) held.push(value);
	} else {
		for (const name of Object.getOwnPropertyNames(holder)) {
			const descriptor = /** @type {PropertyDescriptor} */ (
				Reflect.getOwnPropertyDescriptor(holder, name)
			);
			held.push(descriptor.value);
		}
	}
	return held;
};

/**
 * @param {unknown[]} held what a container holds
 * @returns {[number, number]} the non-literal strings among it and their length
 */
const countStrings = (held) => {
	let strings = 0;
	let characters = 0;
	for (const value of held) {
		if (typeof value !== "string" || literals.has(value)) continue;
		strings++;
		characters += value.length;
	}
	return [strings, characters];
};

/**
 * What each `'static` container holds now, so rewrites count once and deletions not at all.
 * @returns {{ strings: number[], characters: number[] }} strings and their length, per site
 */
const heldStrings = () => {
	const strings = sites.map(() => 0);
	const characters = sites.map(() => 0);
	for (const reference of holders) {
		const holder = /** @type {EXPECTED_OBJECT | undefined} */ (
			reference.deref()
		);
		if (holder === undefined || acknowledgedObjects.has(holder)) continue;
		const id = /** @type {number} */ (siteOf.get(holder));
		const [count, length] = countStrings(heldBy(holder));
		const [before, lengthBefore] = heldBefore.get(holder) || [0, 0];
		strings[id] += Math.max(0, count - before);
		characters[id] += Math.max(0, length - lengthBefore);
	}
	return { strings, characters };
};

// Every `'static` object: made while a module loaded, or stored into one since.
/** @type {WeakSet<EXPECTED_OBJECT>} */
const staticObjects = new WeakSet();
// The allocation site of each tracked object.
/** @type {WeakMap<EXPECTED_OBJECT, number>} */
const siteOf = new WeakMap();

/**
 * @param {unknown} value a value
 * @returns {value is EXPECTED_OBJECT} whether it is an object or function
 */
const isObject = (value) =>
	value !== null && (typeof value === "object" || typeof value === "function");

/**
 * @param {EXPECTED_OBJECT} value a value
 * @returns {boolean} whether it is a borrow whose parameter's lifetime is `'static`
 */
const isStaticBorrow = (value) => {
	const borrowed = borrowOf(value);
	return (
		borrowed !== undefined && loans[borrowed.loan].lifetime === STATIC_LIFETIME
	);
};

/**
 * Stored into a `'static` container, a value is `'static` too, as inserting
 * into a Rust `static` demands — and so is everything it holds.
 * @param {unknown} value what was stored
 * @param {boolean} acknowledged whether its container was declared `'static`
 */
const promote = (value, acknowledged) => {
	/** @type {unknown[]} */
	const pending = [value];
	while (pending.length > 0) {
		const current = pending.pop();
		if (!isObject(current) || staticObjects.has(current)) continue;
		const borrowed = borrowOf(current);
		if (borrowed !== undefined) {
			// A `'static` borrow may be kept for good: what it stands for is, when
			// each borrow it was taken from is `'static` too.
			/** @type {EXPECTED_OBJECT | undefined} */
			let source = current;
			while (source !== undefined && isStaticBorrow(source)) {
				const standIn = /** @type {StandIn} */ (standIns.get(source));
				({ source } = standIn);
			}
			if (source === undefined) pending.push(borrowed.target);
			// Any other borrow stored away is a kept borrow, reported as such.
			continue;
		}
		staticObjects.add(current);
		// What a `WeakMap` or a function has as its properties keeps nothing alive here.
		const held =
			typeof current === "object" && !types.isWeakMap(current)
				? heldBy(current)
				: [];
		const id = siteOf.get(current);
		if (acknowledged) {
			acknowledgedObjects.add(current);
			if (id !== undefined) {
				sites[id].acknowledged++;
				acknowledgedRegistry.register(current, id);
			}
		} else if (id !== undefined) {
			sites[id].promoted++;
			promotedRegistry.register(current, id);
			if (takenByCallee.has(current)) {
				sites[id].promotedTaken++;
				promotedTakenRegistry.register(current, id);
			}
			if (typeof current === "object") {
				// What it holds already is reported with it as held by static.
				heldBefore.set(current, countStrings(held));
				holders.push(new WeakReference(current));
			}
		}
		guardStatic(current);
		for (const inner of held) pending.push(inner);
	}
};

/**
 * Makes a `'static` container promote what is stored into it from now on.
 * @param {EXPECTED_OBJECT} container a `'static` object
 */
const guardStatic = (container) => {
	/**
	 * @param {string} name the method to shadow on this one object
	 * @param {(original: (...args: EXPECTED_ANY[]) => EXPECTED_ANY) => (...args: EXPECTED_ANY[]) => EXPECTED_ANY} wrap what it becomes
	 */
	const shadow = (name, wrap) => {
		const original =
			/** @type {Record<string, (...args: EXPECTED_ANY[]) => EXPECTED_ANY>} */ (
				container
			)[name];
		try {
			Object.defineProperty(container, name, {
				value: wrap(original),
				writable: true,
				configurable: true,
				enumerable: false
			});
		} catch (_err) {
			// A frozen container stores nothing.
		}
	};
	if (types.isMap(container)) {
		shadow(
			"set",
			(original) =>
				function set(key, value) {
					store(container, key);
					store(container, value);
					return original.call(container, key, value);
				}
		);
	} else if (types.isWeakMap(container)) {
		// A weak entry lives as long as its key: `'static` only with a `'static` key.
		shadow(
			"set",
			(original) =>
				function set(key, value) {
					if (staticObjects.has(key)) store(container, value);
					return original.call(container, key, value);
				}
		);
	} else if (types.isSet(container)) {
		shadow(
			"add",
			(original) =>
				function add(value) {
					store(container, value);
					return original.call(container, value);
				}
		);
	} else if (Array.isArray(container)) {
		for (const name of ["push", "unshift"]) {
			shadow(
				name,
				(original) =>
					function insert(...items) {
						for (const item of items) store(container, item);
						return original.apply(container, items);
					}
			);
		}
		shadow(
			"splice",
			(original) =>
				function splice(...args) {
					for (const item of args.slice(2)) store(container, item);
					return original.apply(container, args);
				}
		);
	}
};

/**
 * `x.f = value` or `x[k] = value`: into a `'static` object, `value` becomes
 * `'static` too.
 * @template T
 * @param {unknown} container what is written to
 * @param {T} value what is stored
 * @returns {T} `value` itself
 */
const storedIn = (container, value) => {
	// A constructor keeping a borrow its lifetime names, Rust's `struct P<'a>`:
	// the instance borrows the caller's value for as long as it is used.
	const borrowed = isObject(value) ? borrowOf(value) : undefined;
	if (borrowed !== undefined && isObject(container)) {
		const { handler, loan } = borrowed;
		if (loans[loan].holdsBorrow && handler !== null) {
			const argument = handler.argumentReference();
			const held = heldBorrows.get(container);
			if (held === undefined) heldBorrows.set(container, [argument]);
			else held.push(argument);
		}
	}
	if (isStatic(container)) {
		store(/** @type {EXPECTED_OBJECT} */ (container), value);
	}
	return value;
};

/**
 * @param {unknown} value a value
 * @returns {boolean} whether it is `'static`: made at load, stored into a `'static` container, or the prototype of a class no run made
 */
const isStatic = (value) => {
	if (!isObject(value)) return false;
	if (staticObjects.has(value)) return true;
	const owner = Object.prototype.hasOwnProperty.call(value, "constructor")
		? /** @type {{ constructor: unknown }} */ (value).constructor
		: undefined;
	// A class is a type: `'static` unless a run made it.
	return (
		typeof owner === "function" &&
		owner.prototype === value &&
		(!siteOf.has(owner) || staticObjects.has(owner))
	);
};

/** @typedef {Pick<Checkpoint, "writes" | "rebinds" | "mutableCalls">} BindingCounts */

/** @type {BindingCounts | null} what the run being audited started from */
let runBaseline = null;

/**
 * Counts what a module does to a binding as it loads with what was there before the run.
 * @param {keyof BindingCounts} kind what is done to it
 * @param {number} id the binding
 * @returns {void}
 */
const excludeLoading = (kind, id) => {
	if (evaluating === 0 || runBaseline === null) return;
	const counts = runBaseline[kind];
	counts[id] = (counts[id] || 0) + 1;
};

/**
 * Says that a module's top-level code begins, as an ES module's own first statement does.
 * @returns {void}
 */
const startModule = () => {
	// A file the run requires lazily still builds its own state as it loads.
	evaluating++;
};

/**
 * Says that a module's top-level code has run, as an ES module's own last statement does.
 * @returns {void}
 */
const endModule = () => {
	evaluating--;
	if (evaluating !== 0) return;
	// A module's load-time contents are the module cache's, not the run's.
	for (const holder of loading) {
		heldBefore.set(holder, countStrings(heldBy(holder)));
	}
	loading.length = 0;
};

/**
 * Runs a module's top-level code. What it allocates — directly, or in what it
 * calls — belongs to the module cache: an implicit `'static`, never a leak.
 * @template T
 * @param {() => T} evaluateModule runs the module
 * @returns {T} what that returns
 */
const evaluate = (evaluateModule) => {
	startModule();
	try {
		return evaluateModule();
	} finally {
		endModule();
	}
};

// Brand checks, unlike `instanceof`, hold for objects made in another realm.
const { types } = require("util");
const { placesOf, withTags } = require("./tags");

/** @typedef {"plain" | "map" | "set" | "weakMap" | "weakSet" | "date" | "typedArray" | "instance"} LendKind */

// What writes to each built-in's internal slots, per the spec; writes to a plain
// object or array are caught by the traps instead.
/** @type {Record<Exclude<LendKind, "plain">, Set<string | symbol>>} */
const MUTATING_METHODS = {
	map: new Set(["set", "delete", "clear"]),
	set: new Set(["add", "delete", "clear"]),
	weakMap: new Set(["set", "delete"]),
	weakSet: new Set(["add", "delete"]),
	date: new Set(
		Object.getOwnPropertyNames(Date.prototype).filter((name) =>
			name.startsWith("set")
		)
	),
	typedArray: new Set(["copyWithin", "fill", "reverse", "set", "sort"]),
	// A class's methods that write `this`, which take `&mut self`.
	instance: new Set()
};

// The prototypes whose instances no built-in makes, asked once for each.
/** @type {WeakMap<EXPECTED_OBJECT, boolean>} */
const ownClasses = new WeakMap();

/**
 * @param {EXPECTED_OBJECT} prototype what an object inherits from
 * @returns {boolean} whether nothing it inherits from is a built-in's but `Object`'s, so no instance has a built-in's internal slots
 */
const isOwnClass = (prototype) => {
	const known = ownClasses.get(prototype);
	if (known !== undefined) return known;
	let isOwn = true;
	for (
		let at = prototype, next = Object.getPrototypeOf(at);
		next !== null && isOwn;
		at = next, next = Object.getPrototypeOf(at)
	) {
		const descriptor = Reflect.getOwnPropertyDescriptor(at, "constructor");
		const constructor = descriptor === undefined ? undefined : descriptor.value;
		isOwn =
			typeof constructor === "function" &&
			!NATIVE_CODE_REGEXP.test(Function.prototype.toString.call(constructor));
	}
	ownClasses.set(prototype, isOwn);
	return isOwn;
};

/**
 * @param {unknown} value candidate
 * @returns {LendKind | null} how a `Proxy` can stand in for it, or null for no object
 */
const lendKind = (value) => {
	if (value === null || typeof value !== "object") return null;
	if (Array.isArray(value)) return "plain";
	const prototype = Object.getPrototypeOf(value);
	if (prototype === null || Object.getPrototypeOf(prototype) === null) {
		return "plain";
	}
	if (isOwnClass(prototype)) return "instance";
	if (types.isMap(value)) return "map";
	if (types.isSet(value)) return "set";
	if (types.isWeakMap(value)) return "weakMap";
	if (types.isWeakSet(value)) return "weakSet";
	if (types.isDate(value)) return "date";
	if (types.isTypedArray(value)) return "typedArray";
	return "instance";
};

// The array methods that write to their receiver, per the spec.
const ARRAY_MUTATORS = new Set([
	"copyWithin",
	"fill",
	"pop",
	"push",
	"reverse",
	"shift",
	"sort",
	"splice",
	"unshift"
]);

/** @typedef {(...args: unknown[]) => unknown} Method */

/**
 * A proxy handler that sees every write — assignment, `delete`, prototype
 * change, or a built-in's writing method — at any depth: what is reached
 * through the proxy comes back behind a proxy of the same handler.
 * @abstract
 * @implements {ProxyHandler<EXPECTED_OBJECT>}
 */
class RecordingHandler {
	constructor() {
		// Made on first use, as most borrows hand out neither.
		/** @type {WeakMap<EXPECTED_OBJECT, EXPECTED_OBJECT> | null} */
		this.children = null;
		/** @type {WeakMap<EXPECTED_OBJECT, Map<string | symbol, unknown>> | null} */
		this.methods = null;
	}

	/**
	 * @abstract
	 * @param {EXPECTED_OBJECT} target written to
	 * @param {boolean} isMethod whether a method wrote it
	 * @returns {void}
	 */
	recordWrite(target, isMethod) {
		throw new Error(`No write of a ${typeof target} is recorded, ${isMethod}`);
	}

	/**
	 * @abstract
	 * @param {EXPECTED_OBJECT} proxy a proxy it is the handler of
	 * @param {EXPECTED_OBJECT} target what that stands in for
	 * @returns {void}
	 */
	adopt(proxy, target) {
		throw new Error(`No ${typeof proxy} stands in for a ${typeof target}`);
	}

	/**
	 * Runs a class instance's method on the real object.
	 * @param {EXPECTED_OBJECT} target the object
	 * @param {Method} method its method
	 * @param {unknown[]} args what it is given
	 * @returns {unknown} what that returns
	 */
	callMethod(target, method, args) {
		// A `&mut self` method entered meanwhile writes through this.
		sharedReceivers.push({ target, handler: this });
		try {
			return method.apply(target, args);
		} finally {
			sharedReceivers.pop();
		}
	}

	/**
	 * @template T
	 * @param {T} value something reached through the borrow
	 * @returns {T} it, lent under the same borrow when a proxy can stand in for it
	 */
	lendChild(value) {
		if (lendKind(value) === null) return value;
		const object = /** @type {EXPECTED_OBJECT} */ (
			/** @type {unknown} */ (value)
		);
		if (this.children === null) this.children = new WeakMap();
		let child = this.children.get(object);
		if (child === undefined) {
			child = new Proxy(object, this);
			this.children.set(object, child);
			this.adopt(child, object);
		}
		return /** @type {T} */ (child);
	}

	/**
	 * A built-in's methods need the real object as `this`, so they are bound to
	 * it; mutating ones record the write, and a `Map`'s values come back lent.
	 * @param {EXPECTED_OBJECT} target the collection
	 * @param {Exclude<LendKind, "plain">} kind which built-in it is
	 * @param {string | symbol} key method name
	 * @param {Method} method the method
	 * @param {EXPECTED_OBJECT} receiver the proxy
	 * @returns {Method} what the borrower calls instead
	 */
	bindMethod(target, kind, key, method, receiver) {
		const map = /** @type {Map<unknown, unknown>} */ (target);
		if (MUTATING_METHODS[kind].has(key)) {
			return (...args) => {
				this.recordWrite(target, true);
				return method.apply(target, args);
			};
		}
		if ((kind === "map" || kind === "weakMap") && key === "get") {
			return (mapKey) => this.lendChild(map.get(mapKey));
		}
		if (kind === "map") {
			if (key === "forEach") {
				return (callback, thisArg) => {
					const visit =
						/** @type {(value: unknown, key: unknown, map: EXPECTED_OBJECT) => void} */ (
							callback
						);
					for (const [entryKey, value] of map) {
						visit.call(thisArg, this.lendChild(value), entryKey, receiver);
					}
				};
			}
			if (key === "values") {
				return () => this.values(map);
			}
			if (key === "entries" || key === Symbol.iterator) {
				return () => this.entries(map);
			}
		}
		return (...args) => method.apply(target, args);
	}

	/**
	 * @param {Map<unknown, unknown>} map a map reached through the borrow
	 * @returns {Generator<unknown>} each of its values, lent
	 */
	*values(map) {
		for (const value of map.values()) yield this.lendChild(value);
	}

	/**
	 * @param {Map<unknown, unknown>} map a map reached through the borrow
	 * @returns {Generator<[unknown, unknown]>} each of its entries, with the value lent
	 */
	*entries(map) {
		for (const [key, value] of map) yield [key, this.lendChild(value)];
	}

	/**
	 * @param {EXPECTED_OBJECT} target what is read
	 * @param {string | symbol} key the property
	 * @param {EXPECTED_OBJECT} receiver the proxy
	 * @returns {unknown} its value, lent when it is an object
	 */
	get(target, key, receiver) {
		// A value's class is no part of it, and `new` takes no wrapper for one.
		if (
			key === "constructor" &&
			!Object.prototype.hasOwnProperty.call(target, key)
		) {
			return Reflect.get(target, key, target);
		}
		const kind = lendKind(target);
		if (kind === "instance") {
			// Methods and accessors run on the real object, so private fields work.
			const value = Reflect.get(target, key, target);
			if (
				typeof value === "function" &&
				!Object.prototype.hasOwnProperty.call(target, key)
			) {
				/** @type {(...args: unknown[]) => unknown} */
				const method = value;
				return (/** @type {unknown[]} */ ...args) =>
					this.callMethod(target, method, args);
			}
			if (lendKind(value) === null) return value;
			// A `RefCell<T>` field is Rust's `RefCell`: written through `&self` freely.
			if (typeof key === "string" && declaresCell(target, key)) return value;
			const descriptor = Reflect.getOwnPropertyDescriptor(target, key);
			if (descriptor && !descriptor.configurable && !descriptor.writable) {
				return value;
			}
			return this.lendChild(value);
		}
		if (kind !== null && kind !== "plain") {
			// Accessors such as `size` need the real object as `this` too.
			const value = Reflect.get(target, key, target);
			if (typeof value !== "function") return value;
			if (this.methods === null) this.methods = new WeakMap();
			let methods = this.methods.get(target);
			if (methods === undefined) {
				methods = new Map();
				this.methods.set(target, methods);
			}
			let bound = methods.get(key);
			if (bound === undefined) {
				bound = this.bindMethod(
					target,
					kind,
					key,
					/** @type {(...args: unknown[]) => unknown} */ (value),
					receiver
				);
				methods.set(key, bound);
			}
			return bound;
		}
		const value = Reflect.get(target, key, receiver);
		// `push`, `sort` and the rest take `&mut self`: one write by a method.
		if (
			typeof value === "function" &&
			typeof key === "string" &&
			Array.isArray(target) &&
			ARRAY_MUTATORS.has(key)
		) {
			return (/** @type {unknown[]} */ ...args) => {
				this.recordWrite(target, true);
				return Reflect.apply(
					/** @type {(...args: unknown[]) => unknown} */ (value),
					target,
					args
				);
			};
		}
		if (lendKind(value) === null) return value;
		if (typeof key === "string" && declaresCell(target, key)) return value;
		// A proxy may not change what a frozen data property reads as.
		const descriptor = Reflect.getOwnPropertyDescriptor(target, key);
		if (descriptor && !descriptor.configurable && !descriptor.writable) {
			return value;
		}
		return this.lendChild(value);
	}

	/**
	 * @param {EXPECTED_OBJECT} target what is written to
	 * @param {string | symbol} key the property
	 * @param {unknown} value its new value
	 * @param {EXPECTED_OBJECT} receiver the proxy
	 * @returns {boolean} whether it was written
	 */
	set(target, key, value, receiver) {
		// A class's setter runs on the real object; anything else assigns as usual.
		if (lendKind(target) !== "instance") {
			return Reflect.set(target, key, value, receiver);
		}
		if (typeof key !== "string" || !declaresCell(target, key)) {
			this.recordWrite(target, false);
		}
		return Reflect.set(target, key, value, target);
	}

	/**
	 * @param {EXPECTED_OBJECT} target what is written to
	 * @param {string | symbol} key the property
	 * @param {PropertyDescriptor} descriptor what it becomes
	 * @returns {boolean} whether it was defined
	 */
	defineProperty(target, key, descriptor) {
		if (typeof key !== "string" || !declaresCell(target, key)) {
			this.recordWrite(target, false);
		}
		return Reflect.defineProperty(target, key, descriptor);
	}

	/**
	 * @param {EXPECTED_OBJECT} target what is written to
	 * @param {string | symbol} key the property
	 * @returns {boolean} whether it was deleted
	 */
	deleteProperty(target, key) {
		this.recordWrite(target, false);
		return Reflect.deleteProperty(target, key);
	}

	/**
	 * @param {EXPECTED_OBJECT} target what is written to
	 * @param {EXPECTED_OBJECT | null} prototype its new prototype
	 * @returns {boolean} whether it was set
	 */
	setPrototypeOf(target, prototype) {
		this.recordWrite(target, false);
		return Reflect.setPrototypeOf(target, prototype);
	}
}

/**
 * Rust's `Rc`: no owner may change its data, so a write through any of them,
 * or through anything reached from it, is seen, unless through a `RefCell<T>`.
 */
class SharedHandler extends RecordingHandler {
	/**
	 * @param {Site} site where the value was made
	 */
	constructor(site) {
		super();
		/** @type {Site} */
		this.site = site;
	}

	/**
	 * @override
	 * @param {EXPECTED_OBJECT} target written to
	 * @param {boolean} isMethod whether a method wrote it
	 * @returns {void}
	 */
	recordWrite(target, isMethod) {
		if (!isMethod && ownerWrite) {
			ownerWrite = false;
			return;
		}
		// A method called through the declaration is counted there.
		if (
			isMethod &&
			callArguments.some(
				(entry) =>
					entry.kind === "receiver" &&
					bindings[entry.id].shared &&
					unwrap(entry.value) === target
			)
		) {
			return;
		}
		this.site.sharedWrites++;
		this.site.sharedCodes.add(isMethod ? "E0596" : "E0594");
	}

	/**
	 * @override
	 * @param {EXPECTED_OBJECT} proxy a proxy it is the handler of
	 * @param {EXPECTED_OBJECT} target what that stands in for
	 * @returns {void}
	 */
	adopt(proxy, target) {
		sharedValues.add(proxy);
		standIns.set(proxy, {
			target,
			loan: -1,
			source: undefined,
			handler: null,
			watched: null,
			reference: null
		});
	}
}

/**
 * One handler per call, shared by the argument and everything reached through
 * it, so a borrow is as deep as Rust's.
 */
class LoanHandler extends RecordingHandler {
	/**
	 * @param {number} id the loan
	 * @param {EXPECTED_OBJECT} argument what the caller passed
	 * @param {LoanHandler | null} outer who records a write through the borrow it was taken from
	 */
	constructor(id, argument, outer) {
		super();
		/** @type {number} */
		this.id = id;
		/** @type {LoanHandler | null} */
		this.outer = outer;
		/** @type {boolean} */
		this.isReadOnly = loans[id].kind === "borrow";
		/** @type {boolean} */
		this.hasWritten = false;
		// The argument itself until something but its own proxy has this handler,
		// then only a reference: what was reached from it must not keep it.
		/** @type {EXPECTED_OBJECT | null} */
		this.argument = argument;
		/** @type {WeakReference | null} */
		this.reference = null;
	}

	/**
	 * @returns {WeakReference} the argument it was made for
	 */
	argumentReference() {
		if (this.reference === null) {
			this.reference = referenceTo(
				/** @type {EXPECTED_OBJECT} */ (this.argument)
			);
			this.argument = null;
		}
		return this.reference;
	}

	/**
	 * @returns {LoanHandler | null} who is told of a write through a borrow taken from this one
	 */
	recorder() {
		return this.isReadOnly ? this : this.outer;
	}

	/**
	 * @override
	 * @param {EXPECTED_OBJECT} target written to
	 * @param {boolean} isMethod whether a method wrote it
	 * @returns {void}
	 */
	recordWrite(target, isMethod) {
		if (this.outer !== null) this.outer.recordWrite(target, isMethod);
		if (!this.isReadOnly) return;
		const loan = loans[this.id];
		// A `&self` method's `&mut self` call, or a field's assignment.
		loan.mutatedCodes.add(isMethod ? "E0596" : "E0594");
		if (this.hasWritten) return;
		this.hasWritten = true;
		loan.mutated++;
	}

	/**
	 * @override
	 * @param {EXPECTED_OBJECT} target the object
	 * @param {Method} method its method
	 * @param {unknown[]} args what it is given
	 * @returns {unknown} what that returns
	 */
	callMethod(target, method, args) {
		return this.isReadOnly || this.outer !== null
			? super.callMethod(target, method, args)
			: method.apply(target, args);
	}

	/**
	 * @override
	 * @param {EXPECTED_OBJECT} proxy a proxy it is the handler of
	 * @param {EXPECTED_OBJECT} target what that stands in for
	 * @returns {void}
	 */
	adopt(proxy, target) {
		const argument = /** @type {EXPECTED_OBJECT | undefined} */ (
			this.argumentReference().deref()
		);
		this.lend(
			proxy,
			target,
			argument !== undefined && borrowOf(argument) !== undefined
				? argument
				: undefined
		);
	}

	/**
	 * @param {EXPECTED_OBJECT} proxy a proxy it is the handler of
	 * @param {EXPECTED_OBJECT} target what that stands in for
	 * @param {EXPECTED_OBJECT | undefined} source the borrow it is taken from
	 * @returns {void}
	 */
	lend(proxy, target, source) {
		const watched = { loan: this.id, isGivenBack: false };
		standIns.set(proxy, {
			target,
			loan: this.id,
			source,
			handler: this,
			watched,
			reference: null
		});
		loans[this.id].lent++;
		loanRegistry.register(proxy, watched);
	}
}

/** @type {{ target: EXPECTED_OBJECT, handler: RecordingHandler }[]} the objects a method is running on through a shared borrow */
const sharedReceivers = [];

/**
 * A binding a value is moved out of — Rust's `let b = a;` — which may not be
 * used afterwards.
 * @typedef {object} Movable
 * @property {string} file file it is declared in
 * @property {number} line 1-based line of its name
 * @property {number} column 1-based column of its name
 * @property {string} name the binding
 * @property {number} moves values moved out of it
 * @property {number} usesAfterMove reads, and moves, of a value it no longer owns
 * @property {Set<string>} destinations the bindings its values moved to
 * @property {StaticUse | null} staticUse the first use a move reaches on some path, read off the source
 */

/**
 * A use of a moved binding the source shows a move reaching, run or not.
 * @typedef {object} StaticUse
 * @property {number} line 1-based line of the use
 * @property {number} column 1-based column of the use
 * @property {string} destination where the value moved
 */

/** @type {Movable[]} */
const movables = [];
// Which binding owns each value, so a move is judged per value and a function
// called again starts afresh.
// Either the binding, or a description of where the value went.
/** @type {WeakMap<EXPECTED_OBJECT, Movable | string>} */
const owners = new WeakMap();
// Where a value went into a callee, which the callee's own binding then claims.
/** @type {WeakMap<EXPECTED_OBJECT, string>} */
const movedInto = new WeakMap();

/**
 * @param {{ file: string, line: number, column: number, name: string }} descriptor which binding
 * @returns {number} the id the instrumented code passes back
 */
const defineMovable = (descriptor) => {
	movables.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		name: descriptor.name,
		moves: 0,
		usesAfterMove: 0,
		destinations: new Set(),
		staticUse: null
	});
	return movables.length - 1;
};

/**
 * @param {number} id the binding, as `defineMovable` returned it
 * @param {StaticUse} use the first use a move reaches on some path
 * @returns {void}
 */
const defineStaticMove = (id, use) => {
	movables[id].staticUse = use;
};

/**
 * @param {unknown} value a value
 * @returns {value is EXPECTED_OBJECT} whether Rust would move it: primitives and functions are `Copy`
 */
const isMoved = (value) =>
	value !== null && typeof value === "object" && !sharedValues.has(value);

// Values declared `Rc<T>`: handing one on clones it, never moves it.
/** @type {WeakSet<EXPECTED_OBJECT>} */
const sharedValues = new WeakSet();

/**
 * The value now belongs to the binding: its declaration, a parameter on entry,
 * or a reassignment.
 * @template T
 * @param {T} value the binding's new value
 * @param {number} id the binding
 * @returns {T} `value` itself
 */
const claim = (value, id) => {
	if (isMoved(value)) owners.set(value, movables[id]);
	return value;
};

/**
 * A read of a binding something was moved out of: still its own value, or a
 * use after move.
 * @template T
 * @param {T} value what the binding holds
 * @param {number} id the binding
 * @returns {T} `value` itself
 */
const use = (value, id) => {
	if (isMoved(value)) {
		const owner = owners.get(value);
		if (owner !== undefined && owner !== movables[id]) {
			movables[id].usesAfterMove++;
			movables[id].destinations.add(
				typeof owner === "string"
					? owner
					: movedInto.get(value) || `its value moved to \`${owner.name}\``
			);
		}
	}
	return value;
};

/**
 * `b = a`: the value leaves `a` for `b`.
 * @template T
 * @param {T} value what `a` holds
 * @param {number} id the binding `a`
 * @param {string} destination the name of `b`
 * @returns {T} `value` itself
 */
const moveOut = (value, id, destination) => {
	use(value, id);
	if (isMoved(value)) {
		const movable = movables[id];
		movable.moves++;
		const description = `its value moved to \`${destination}\``;
		movable.destinations.add(description);
		owners.set(value, description);
	}
	return value;
};

/**
 * `f(a)`: `a`'s value moves into `f` if `f` takes that parameter by value,
 * which `take` settles once `f` is entered.
 * @template T
 * @param {T} value what `a` holds
 * @param {number} id the binding `a`
 * @returns {T} `value` itself
 */
const pass = (value, id) => {
	use(value, id);
	if (isMoved(value)) pushArgument({ value, id, kind: "pass", what: "" });
	return value;
};

// The methods of each collection that keep the argument they are given.
/** @type {Record<"array" | "map" | "set", Set<string>>} */
const STORING_METHODS = {
	array: new Set(["push", "unshift", "splice"]),
	map: new Set(["set"]),
	set: new Set(["add"])
};

/**
 * `list.push(a)`, `set.add(a)`, `map.set(key, a)`: a collection owns what it
 * keeps, as Rust's `Vec::push` does, so `a`'s value moves into it. A method of
 * anything else is left to the callee, as `take` settles it.
 * @template T
 * @param {T} value what `a` holds, already passed
 * @param {number} id the binding `a`
 * @param {string} method the method it is handed to
 * @returns {T} `value` itself
 */
const into = (value, id, method) => {
	if (!isMoved(value)) return value;
	let receiver;
	for (let index = callArguments.length - 1; index >= 0; index--) {
		const { kind } = callArguments[index];
		if (kind === "receiver" || kind === "mutableReceiver") {
			receiver = callArguments[index];
			break;
		}
	}
	if (receiver === undefined || receiver.what !== method) return value;
	const target = unwrap(receiver.value);
	const kind = Array.isArray(target) ? "array" : lendKind(target);
	if (kind !== "array" && kind !== "map" && kind !== "set") return value;
	if (!STORING_METHODS[kind].has(method)) return value;
	for (let index = callArguments.length - 1; index >= 0; index--) {
		const entry = callArguments[index];
		if (entry.kind !== "pass" || entry.value !== value) continue;
		forgetArgument(index);
		break;
	}
	const object = /** @type {EXPECTED_OBJECT} */ (
		/** @type {unknown} */ (value)
	);
	movables[id].moves++;
	const description = `its value moved into \`${method}\``;
	owners.set(object, description);
	movedInto.set(object, description);
	return value;
};

/**
 * A place a value is moved out of a field: `const b = x.path`.
 * @typedef {object} FieldMove
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} text the moved expression, as written
 * @property {string} destination where the value goes
 * @property {boolean} fromThis whether it is moved out of `this`
 * @property {number} fromReference objects moved out of what is only a reference
 */

/** @type {FieldMove[]} */
const fieldMoves = [];
// The member paths moved out of each value, and where each went.
/** @type {WeakMap<EXPECTED_OBJECT, Map<string, string>>} */
const movedPaths = new WeakMap();

/**
 * @param {{ file: string, line: number, column: number, text: string, destination: string, fromThis: boolean }} descriptor which move
 * @returns {number} the id the instrumented code passes back
 */
const defineFieldMove = (descriptor) => {
	fieldMoves.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		text: descriptor.text,
		destination: descriptor.destination,
		fromThis: descriptor.fromThis,
		fromReference: 0
	});
	return fieldMoves.length - 1;
};

/**
 * `const b = this.path`: `this` is a reference — Rust's `&self` or `&mut self`
 * — and a value cannot be moved out from behind one.
 * @template T
 * @param {T} value the field's value
 * @param {number} id the move
 * @returns {T} `value` itself
 */
const moveFromThis = (value, id) => {
	if (isMoved(value)) fieldMoves[id].fromReference++;
	return value;
};

/**
 * `const b = x.path`: a partial move out of `x` — or, when `x` is only
 * borrowed, a move out from behind a reference.
 * @template T
 * @param {unknown} base the binding's value
 * @param {number} baseId the binding
 * @param {number} id the move
 * @param {string} path the path moved
 * @param {T} value the path's value
 * @returns {T} `value` itself
 */
const moveField = (base, baseId, id, path, value) => {
	if (!isMoved(value)) return value;
	if (isMoved(base) && borrowOf(base) !== undefined) {
		fieldMoves[id].fromReference++;
		return value;
	}
	usePath(base, baseId, path, false);
	if (isMoved(base)) {
		let paths = movedPaths.get(base);
		if (paths === undefined) {
			paths = new Map();
			movedPaths.set(base, paths);
		}
		const move = fieldMoves[id];
		paths.set(path, `\`${move.text}\` moved to \`${move.destination}\``);
	}
	movables[baseId].moves++;
	return value;
};

/**
 * A read — or, with `write`, an assignment — of a path of a binding something
 * was moved out of. Writing a moved path gives it a value again.
 * @template T
 * @param {T} value what the binding holds
 * @param {number} id the binding
 * @param {string} path the member path used, empty for the binding itself
 * @param {boolean} write whether the path is assigned or deleted
 * @returns {T} `value` itself
 */
const usePath = (value, id, path, write) => {
	use(value, id);
	if (!isMoved(value)) return value;
	const paths = movedPaths.get(value);
	if (paths === undefined) return value;
	for (const [moved, description] of paths) {
		if (write) {
			if (path.startsWith(`${moved}.`)) {
				recordUseAfterMove(id, description);
			} else if (moved === path || moved.startsWith(`${path}.`)) {
				paths.delete(moved);
			}
		} else if (
			path === "" ||
			moved === path ||
			moved.startsWith(`${path}.`) ||
			path.startsWith(`${moved}.`)
		) {
			recordUseAfterMove(id, description);
			break;
		}
	}
	return value;
};

/**
 * @param {number} id the binding
 * @param {string} description what was moved, and where
 */
const recordUseAfterMove = (id, description) => {
	const movable = movables[id];
	movable.usesAfterMove++;
	movable.destinations.add(description);
};

/**
 * A `for…of` loop: Rust's `for x in &v` borrows `v` until the loop ends.
 * @typedef {object} Iteration
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column of the collection
 * @property {string} text the collection, as written
 * @property {number} changes loop runs whose collection changed while they ran
 */

/** @type {Iteration[]} */
const iterations = [];

/**
 * @param {{ file: string, line: number, column: number, text: string }} descriptor which loop
 * @returns {number} the id the instrumented code passes back
 */
const defineIteration = (descriptor) => {
	iterations.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		text: descriptor.text,
		changes: 0
	});
	return iterations.length - 1;
};

/**
 * Steps the collection's own iterator, so the loop sees what it always saw,
 * and between steps checks that the loop body left the collection alone.
 * @template T
 * @param {Iterator<T>} iterator the collection's native iterator
 * @param {(last: T | undefined, steps: number) => boolean} changed whether the collection differs from when the loop began
 * @param {number} id the loop
 * @returns {Generator<T, void, undefined>} what the loop iterates instead
 */
function* watch(iterator, changed, id) {
	/** @type {T | undefined} */
	let last;
	let steps = 0;
	let reported = false;
	/**
	 * Records the first change of this loop run.
	 */
	const check = () => {
		if (reported) return;
		if (!changed(last, steps)) return;
		reported = true;
		iterations[id].changes++;
	};
	try {
		for (;;) {
			const step = iterator.next();
			if (step.done) return;
			last = step.value;
			steps++;
			yield step.value;
			check();
		}
	} finally {
		// A `break`, `return` or throw ends the loop at a `yield`.
		check();
	}
}

/**
 * `for (x of collection)`: an array, `Map` or `Set` is borrowed until the loop
 * ends, so changing it inside the loop, an element assigned in place included
 * (`Vec`'s `IndexMut`), is Rust's E0502. Any other iterable is left as it is.
 * @template T
 * @param {T} collection what the loop iterates
 * @param {number} id the loop
 * @returns {T} the collection, or a stand-in stepping its own iterator
 */
const iterate = (collection, id) => {
	if (Array.isArray(collection)) {
		const array = /** @type {unknown[]} */ (
			/** @type {unknown} */ (collection)
		);
		// A subclass's own iterator is its business; `values` is the native one in any realm.
		if (array[Symbol.iterator] !== Reflect.get(array, "values")) {
			return collection;
		}
		const { length } = array;
		return /** @type {T} */ (
			/** @type {unknown} */ (
				watch(
					array[Symbol.iterator](),
					(last, steps) =>
						array.length !== length || (steps > 0 && array[steps - 1] !== last),
					id
				)
			)
		);
	}
	if (types.isMap(collection) || types.isSet(collection)) {
		const keyed = /** @type {Map<unknown, unknown> | Set<unknown>} */ (
			/** @type {unknown} */ (collection)
		);
		const native = types.isMap(keyed) ? keyed.entries : keyed.values;
		if (keyed[Symbol.iterator] !== native) return collection;
		const { size } = keyed;
		return /** @type {T} */ (
			/** @type {unknown} */ (
				watch(
					keyed[Symbol.iterator](),
					// `set` on a key already there is an `insert`, a method too.
					(last, steps) => {
						if (keyed.size !== size) return true;
						if (steps === 0 || !types.isMap(keyed)) return false;
						const [key, value] = /** @type {[unknown, unknown]} */ (last);
						return keyed.get(key) !== value;
					},
					id
				)
			)
		);
	}
	return collection;
};

/**
 * `const b = x.path` typed `Borrowed<T>`, Rust's `let b = &x.path;` — or `b = f(x)` when
 * `f` hands back a borrow of `x` — which lives until the last use of `b`.
 * @typedef {object} Borrow
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column of the binding
 * @property {string} name the binding
 * @property {string} owner the binding it borrows from
 * @property {string} text the borrowed expression, as written
 * @property {boolean} result whether it is a call's result, a borrow only when the call hands one back
 * @property {boolean} mutable whether it is `MutablyBorrowed<T>`, Rust's `&mut`, which no other use may overlap
 * @property {WeakReference | undefined} active for a call's result, the owner it borrows right now
 * @property {number} conflicts writes to the borrowed path while it lived
 * @property {Set<RustCode>} codes rustc's code for each kind of write seen
 * @property {Set<string>} by what wrote it, as `x.path` or `x.method()`
 */

/** @type {Borrow[]} */
const borrows = [];

/**
 * @param {{ file: string, line: number, column: number, name: string, owner: string, text: string, result: boolean, mutable: boolean }} descriptor which borrow
 * @returns {number} the id the instrumented code passes back
 */
const defineBorrow = (descriptor) => {
	borrows.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		name: descriptor.name,
		owner: descriptor.owner,
		text: descriptor.text,
		result: descriptor.result,
		mutable: descriptor.mutable,
		active: undefined,
		conflicts: 0,
		codes: new Set(),
		by: new Set()
	});
	return borrows.length - 1;
};

/**
 * @param {number} id the borrow
 * @param {RustCode} code rustc's code for the write
 * @param {string} what what wrote it
 */
const recordBorrowConflict = (id, code, what) => {
	const borrow = borrows[id];
	borrow.conflicts++;
	borrow.codes.add(code);
	borrow.by.add(what);
};

/**
 * @param {number} id the borrow
 * @param {unknown} owner what the owner holds now
 * @returns {boolean} whether the borrow holds that owner right now
 */
const isLive = (id, owner) => {
	const borrow = borrows[id];
	return (
		!borrow.result ||
		(borrow.active !== undefined && borrow.active.deref() === owner)
	);
};

/**
 * `b = f(x, …)`: the result borrows the argument `f` handed back a borrow of,
 * until the last use of `b`; any other result borrows nothing.
 * @template T
 * @param {T} value the call's result
 * @param {number[]} ids the borrow of each identifier argument
 * @param {unknown[]} owners those arguments
 * @returns {T} `value` itself
 */
const bindResult = (value, ids, owners) => {
	const object = isObject(value) ? value : undefined;
	const reference =
		object === undefined ? undefined : handedBackFrom.get(object);
	const from = reference === undefined ? undefined : reference.deref();
	// `new P(x)` whose constructor kept `x`: the instance borrows it.
	const held = (object !== undefined && heldBorrows.get(object)) || [];
	for (const [index, id] of ids.entries()) {
		const kept = held.find((entry) => entry.deref() === owners[index]);
		borrows[id].active =
			kept !== undefined
				? kept
				: from !== undefined && from === owners[index]
					? reference
					: undefined;
	}
	return value;
};

/**
 * A read of what a live `&mut` borrow covers: "cannot borrow as immutable
 * because it is also borrowed as mutable".
 * @template T
 * @param {T} owner what the owner holds
 * @param {number} id the borrow
 * @param {string} what what was read, as written
 * @returns {T} `owner` itself
 */
const borrowedRead = (owner, id, what) => {
	if (isLive(id, owner)) {
		recordBorrowConflict(id, "E0502", `\`${what}\` was read`);
	}
	return owner;
};

/**
 * `x` moved while borrowed: "cannot move out of `x` because it is borrowed".
 * @template T
 * @param {T} owner what `x` holds
 * @param {number} id the borrow
 * @param {string} name the owner's binding
 * @returns {T} `owner` itself
 */
const borrowedMove = (owner, id, name) => {
	if (isMoved(owner) && isLive(id, owner)) {
		recordBorrowConflict(id, "E0505", `\`${name}\` was moved`);
	}
	return owner;
};

/**
 * `f(x)` while `x` is borrowed: a move if `f` takes it by value, which `take`
 * settles once `f` is entered.
 * @template T
 * @param {T} owner what `x` holds
 * @param {number} id the borrow
 * @param {string} name the owner's binding
 * @returns {T} `owner` itself
 */
const borrowedPass = (owner, id, name) => {
	if (isMoved(owner) && isLive(id, owner)) {
		pushArgument({ value: owner, id, kind: "borrowedOwner", what: name });
	}
	return owner;
};

/**
 * A use of a binding after the owner it borrows went out of scope: "`x` does
 * not live long enough".
 * @template T
 * @param {T} value what the binding holds
 * @param {number[]} ids the borrows whose owner is gone
 * @returns {T} `value` itself
 */
const outlived = (value, ids) => {
	for (const id of ids) {
		if (borrows[id].active !== undefined) {
			recordBorrowConflict(
				id,
				"E0597",
				`\`${borrows[id].owner}\` went out of scope`
			);
		}
	}
	return value;
};

/**
 * `x.path = …` while `x.path` is borrowed: "cannot assign to `x.path` because
 * it is borrowed".
 * @template T
 * @param {T} owner the owner, about to be written through
 * @param {number} id the borrow
 * @param {string} what the path written, as written
 * @returns {T} `owner` itself
 */
const borrowedWrite = (owner, id, what) => {
	if (isLive(id, owner)) {
		recordBorrowConflict(id, "E0506", `\`${what}\` was assigned`);
	}
	return owner;
};

/**
 * `x.path.method()` while a path it overlaps is borrowed: a built-in's writing
 * method is a `&mut self` call, decided here; a `&mut self` method decides it
 * itself on entry, through `mutableSelf`.
 * @template T
 * @param {T} owner the owner the call is made through
 * @param {number} id the borrow
 * @param {string} name the owner's binding
 * @param {string} path the receiver's path off the owner, empty for the owner
 * @param {string} method the method about to be called
 * @returns {T} `owner` itself
 */
const borrowedCall = (owner, id, name, path, method) => {
	if (!isLive(id, owner)) return owner;
	/** @type {unknown} */
	let receiver = owner;
	for (const key of path === "" ? [] : path.split(".")) {
		if (!isMoved(receiver) && typeof receiver !== "function") return owner;
		receiver = /** @type {Record<string, unknown>} */ (receiver)[key];
	}
	const called = `\`${[name, path, method].filter(Boolean).join(".")}()\``;
	const mutable = borrows[id].mutable;
	if (!isMoved(receiver) && typeof receiver !== "function") {
		if (mutable) recordBorrowConflict(id, "E0502", `${called} used it`);
		return owner;
	}
	const kind = Array.isArray(receiver) ? null : lendKind(receiver);
	if (
		Array.isArray(receiver)
			? ARRAY_MUTATORS.has(method)
			: kind !== null && kind !== "plain" && MUTATING_METHODS[kind].has(method)
	) {
		// A second `&mut` beside `&mut` is E0499; beside `&`, E0502.
		recordBorrowConflict(
			id,
			mutable ? "E0499" : "E0502",
			`${called} wrote to it`
		);
	} else {
		// Settled once the call returns: whether a `&mut self` method ran.
		pushArgument({
			value: receiver,
			id,
			kind: mutable ? "borrowedUse" : "borrowed",
			what: called
		});
	}
	return owner;
};

/**
 * A function that borrows: what it hands back may carry a borrow only through
 * a lifetime its `@returns` names, or the one Rust's elision gives it.
 * @typedef {object} ReturnSite
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} callee the function's name
 * @property {Set<number>} loans its borrowed parameters
 * @property {Set<number>} allowed those whose borrow it may hand back
 * @property {RustCode | null} code rustc's code for handing back another, none for a method's
 * @property {string | null} hint what to write, when a lifetime is named but does not cover it
 * @property {number} unnamed borrows handed back without a lifetime
 * @property {number} captures closures handed back holding a borrow they do not name
 */

/** @type {ReturnSite[]} */
const returnSites = [];

/**
 * A closure that borrows locals of the function it is made in: Rust rejects
 * it outliving that function (E0373) unless it is a `move` closure.
 * @typedef {object} Closure
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} owner the function it borrows from
 * @property {string[]} captures the locals it borrows
 * @property {number} lateCalls calls after that function returned
 */

/** @type {Closure[]} */
const closures = [];

/**
 * @param {{ file: string, line: number, column: number, owner: string, captures: string[] }} descriptor which closure
 * @returns {number} the id its calls report under
 */
const defineClosure = (descriptor) => {
	closures.push({ ...descriptor, lateCalls: 0 });
	return closures.length - 1;
};

/**
 * A class with a `[Symbol.dispose]()` method, Rust's `impl Drop`.
 * @typedef {object} Drop
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} className the class
 * @property {string} method its drop method as written, `[Symbol.dispose]`
 * @property {number} ran instances whose drop ran
 */

/**
 * Where an instance was used after its drop ran, or dropped again: Rust's
 * E0382 at that use.
 * @typedef {object} DropUse
 * @property {Drop} drop the class's drop
 * @property {string} file file the use is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} method the method it called
 * @property {number} usedAfter calls of another method after the drop
 * @property {number} repeated calls of the drop again
 */

/** @type {DropUse[]} */
const dropUses = [];

/** @type {Map<string, DropUse>} by drop, place and method */
const dropUseByKey = new Map();

/** @type {Drop[]} */
const drops = [];
// The drop of each class registered with one, by its prototype.
/** @type {WeakMap<EXPECTED_OBJECT, number>} */
const dropTypes = new WeakMap();
// Instances whose drop ran.
/** @type {WeakSet<EXPECTED_OBJECT>} */
const droppedObjects = new WeakSet();
const dropRegistry = createRegistry((/** @type {number} */ id) => {
	sites[id].dropsMissed++;
});
// Instances made during a run that owe their drop.
/** @type {WeakSet<EXPECTED_OBJECT>} */
const owingDrop = new WeakSet();

/**
 * @param {{ file: string, line: number, column: number, className: string, method: string }} descriptor which class
 * @returns {number} the id its methods report under
 */
const defineDrop = (descriptor) => {
	drops.push({ ...descriptor, ran: 0 });
	return drops.length - 1;
};

/**
 * @template T
 * @param {T} type a class with a `[Symbol.dispose]()` method, once it exists
 * @param {number} id its drop
 * @returns {T} `type` itself
 */
const dropType = (type, id) => {
	dropTypes.set(
		/** @type {{ prototype: EXPECTED_OBJECT }} */ (
			/** @type {unknown} */ (type)
		).prototype,
		id
	);
	return type;
};

/**
 * An instance made during a run of a class with a `[Symbol.dispose]()` method owes its drop.
 * @param {EXPECTED_OBJECT} object a fresh object
 * @param {number} site where it was made
 */
const watchDrop = (object, site) => {
	for (
		let prototype = Object.getPrototypeOf(object);
		prototype !== null && prototype !== Object.prototype;
		prototype = Object.getPrototypeOf(prototype)
	) {
		const id = dropTypes.get(prototype);
		if (id !== undefined) {
			sites[site].dropOf = id;
			sites[site].dropsMade++;
			owingDrop.add(object);
			dropRegistry.register(object, site, object);
			return;
		}
	}
};

/**
 * On entry to a `[Symbol.dispose]()` method.
 * @param {EXPECTED_OBJECT} instance `this`
 * @param {number} id its class's drop
 */
const dropRan = (instance, id) => {
	if (droppedObjects.has(instance)) {
		dropUseOf(id, drops[id].method, dropRan).repeated++;
		return;
	}
	droppedObjects.add(instance);
	drops[id].ran++;
	const site = siteOf.get(instance);
	if (owingDrop.has(instance) && site !== undefined) {
		sites[site].dropsRan++;
		dropRegistry.unregister(instance);
	}
};

/**
 * On entry to any other method of a class with a `[Symbol.dispose]()` method.
 * @param {EXPECTED_OBJECT} instance `this`
 * @param {number} id its class's drop
 * @param {string} method the method entered
 */
const notDropped = (instance, id, method) => {
	if (droppedObjects.has(instance)) {
		dropUseOf(id, method, notDropped).usedAfter++;
	}
};

/**
 * @param {number} id a class's drop
 * @param {string} method the method entered
 * @param {EXPECTED_FUNCTION} entry the runtime function the method's prologue called
 * @returns {DropUse} the use where the method was called from, else at the class
 */
const dropUseOf = (id, method, entry) => {
	const drop = drops[id];
	const location = callerLocation(entry) || drop;
	const key = `${id}:${location.file}:${location.line}:${location.column}:${method}`;
	let use = dropUseByKey.get(key);
	if (use === undefined) {
		use = {
			drop,
			file: location.file,
			line: location.line,
			column: location.column,
			method,
			usedAfter: 0,
			repeated: 0
		};
		dropUses.push(use);
		dropUseByKey.set(key, use);
	}
	return use;
};

/**
 * An instrumented file, to map a stack frame back to the source as written.
 * @typedef {object} Source
 * @property {string} file name sites are reported under
 * @property {ReturnType<typeof placesOf>} places where each offset before instrumenting is in the file as written
 * @property {number[]} instrumentedLineStarts the same, once instrumented
 * @property {number[]} positions where text was inserted, ascending
 * @property {number[]} shifts the length of all text inserted at or before each of `positions`
 */

/** @type {Map<string, Source>} by the file's path, as a stack frame names it */
const sources = new Map();

/**
 * @param {string} code a source
 * @returns {number[]} offset of each line's first character
 */
const lineStartsOf = (code) => {
	const starts = [0];
	for (
		let index = code.indexOf("\n");
		index !== -1;
		index = code.indexOf("\n", index + 1)
	) {
		starts.push(index + 1);
	}
	return starts;
};

/**
 * @param {string} filename the path a stack frame names it by
 * @param {string} file name sites are reported under
 * @param {string} code its source, as written or with types for its ownership tags
 * @param {string} instrumented its source, instrumented
 * @param {{ positions: number[], shifts: number[] }} inserted where text was inserted, and how much
 * @returns {void}
 */
const defineSource = (filename, file, code, instrumented, inserted) => {
	sources.set(filename, {
		file,
		places: placesOf(withTags(code)),
		instrumentedLineStarts: lineStartsOf(instrumented),
		positions: inserted.positions,
		shifts: inserted.shifts
	});
};

/**
 * @param {number[]} sorted ascending numbers
 * @param {(value: number, index: number) => boolean} fits whether one is at most what is looked for
 * @returns {number} the index of the last number that fits, `-1` for none
 */
const lastFitting = (sorted, fits) => {
	let low = 0;
	let high = sorted.length - 1;
	let found = -1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		if (fits(sorted[middle], middle)) {
			found = middle;
			low = middle + 1;
		} else {
			high = middle - 1;
		}
	}
	return found;
};

/**
 * @param {Source} source an instrumented file
 * @param {number} offset an offset into its instrumented code
 * @returns {number} the offset as written; inside inserted text, where that text was inserted
 */
const writtenOffset = (source, offset) => {
	const { positions, shifts } = source;
	// The last insertion whose text starts at or before `offset`.
	const index = lastFitting(
		positions,
		(position, at) => position + (at === 0 ? 0 : shifts[at - 1]) <= offset
	);
	if (index === -1) return offset;
	return offset < positions[index] + shifts[index]
		? positions[index]
		: offset - shifts[index];
};

/**
 * Where the method running now was called from, in the source as written.
 * @param {EXPECTED_FUNCTION} entry the runtime function its prologue called
 * @returns {{ file: string, line: number, column: number } | null} the first instrumented caller, if a stack frame names one
 */
const callerLocation = (entry) => {
	const holder = /** @type {{ stack: NodeJS.CallSite[] }} */ ({});
	const prepare = Error.prepareStackTrace;
	const limit = Error.stackTraceLimit;
	Error.prepareStackTrace = (_err, frames) => frames;
	Error.stackTraceLimit = 30;
	Error.captureStackTrace(holder, entry);
	const frames = holder.stack;
	Error.prepareStackTrace = prepare;
	Error.stackTraceLimit = limit;
	// The first frame is the method itself.
	for (const frame of frames.slice(1)) {
		const filename = frame.getFileName();
		const source = filename ? sources.get(filename) : undefined;
		const line = frame.getLineNumber();
		const column = frame.getColumnNumber();
		if (source === undefined || line === null || column === null) continue;
		const offset = writtenOffset(
			source,
			source.instrumentedLineStarts[line - 1] + column - 1
		);
		const written = source.places.get(offset);
		return {
			file: source.file,
			line: written.line,
			column: written.column + 1
		};
	}
	return null;
};

/**
 * A `let` declared without a value, Rust's `let x;`.
 * @typedef {object} Unassigned
 * @property {string} file file it is declared in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} name the binding
 * @property {number} reads reads before anything was assigned to it
 */

/** @type {Unassigned[]} */
const unassignedBindings = [];

// What a `let x;` holds until it is assigned; a read sees `undefined`.
const unassigned = Symbol("unassigned");

/**
 * @param {{ file: string, line: number, column: number, name: string }} descriptor which binding
 * @returns {number} the id its reads report under
 */
const defineUnassigned = (descriptor) => {
	unassignedBindings.push({ ...descriptor, reads: 0 });
	return unassignedBindings.length - 1;
};

/**
 * A read of a `let x;`: before any assignment it is E0381, and the program
 * still reads `undefined`, as JavaScript gives it.
 * @template T
 * @param {T} value the binding's value
 * @param {number} id the binding
 * @returns {T | undefined} `value`, or `undefined` while it is unassigned
 */
const assigned = (value, id) => {
	if (value !== /** @type {unknown} */ (unassigned)) return value;
	unassignedBindings[id].reads++;
	return undefined;
};

/**
 * A class declaring members named `_x`, private by webpack's convention, or
 * fields declared `RefCell<T>`.
 * @typedef {object} ClassFacts
 * @property {string} file file it is declared in, Rust's module
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} name the class
 * @property {Map<string, "field" | "method">} instance its instances' private members
 * @property {Map<string, "field" | "method">} statics its own private members
 * @property {Set<string>} cells its instances' fields declared `RefCell<T>`, Rust's `RefCell`
 * @property {Map<string, MethodSignature>} methods its instance methods' signatures
 */

/**
 * A method's signature as its JSDoc writes it, Rust's `fn` in an `impl`.
 * @typedef {object} MethodSignature
 * @property {string} name the method
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {"&self" | "&mut self"} self how it takes `this`
 * @property {("&T" | "&mut T" | "T")[]} parameters how it takes each parameter
 */

/**
 * An override whose signature differs from the method it overrides: Rust's
 * impl of a trait method with another signature (E0053).
 * @typedef {object} Override
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} className the class it is in
 * @property {MethodSignature} method its signature
 * @property {ClassFacts} base the class whose method it overrides
 * @property {MethodSignature} overridden that method's signature
 */

/** @type {Override[]} */
const overrides = [];

/**
 * A callback's error parameter never read: Rust's unused `Result` warning.
 * @typedef {object} IgnoredError
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} name the parameter
 */

/** @type {IgnoredError[]} */
const ignoredErrors = [];

/**
 * A `switch` over a union of string literals that misses a member and has
 * no `default`: Rust's non-exhaustive `match` (E0004).
 * @typedef {object} NonExhaustive
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} name what it switches on
 * @property {string} declared the type its JSDoc declares
 * @property {string[]} missing the members no case handles
 */

/** @type {NonExhaustive[]} */
const nonExhaustive = [];

/**
 * @param {NonExhaustive} descriptor which `switch`
 * @returns {void}
 */
const defineNonExhaustive = (descriptor) => {
	nonExhaustive.push(descriptor);
};

/**
 * A binding declared `Mutable<T>`, Rust's `let mut`: if nothing needed `mut`, rustc
 * warns (`unused_mut`).
 * @typedef {object} Mutable
 * @property {string} file file it is declared in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} name the binding
 * @property {boolean} needed whether the source writes it, passes it on or writes through it
 * @property {number} callSites methods called through it, in the source
 * @property {number} calls of those, calls that ran
 * @property {boolean} wrote whether one of them took `&mut self`
 */

/** @type {Mutable[]} */
const mutBindings = [];

/**
 * @param {{ file: string, line: number, column: number, name: string, needed: boolean, callSites: number }} descriptor which binding
 * @returns {number} the id its method calls report under
 */
const defineMutable = (descriptor) => {
	mutBindings.push({ ...descriptor, calls: 0, wrote: false });
	return mutBindings.length - 1;
};

/**
 * The receiver of a method called through a `Mutable<T>` binding: a built-in
 * mutator, or a `&mut self` method entered meanwhile, needed the `mut`.
 * @template T
 * @param {T} object the receiver
 * @param {number} id the binding
 * @param {string} method the method about to be called
 * @returns {T} `object` itself
 */
const mutableVia = (object, id, method) => {
	const mutable = mutBindings[id];
	mutable.calls++;
	if (
		object !== null &&
		(typeof object === "object" || typeof object === "function")
	) {
		pushArgument({
			value: object,
			id,
			kind: "mutableReceiver",
			what: method
		});
	}
	const kind = Array.isArray(object) ? null : lendKind(object);
	if (
		Array.isArray(object)
			? ARRAY_MUTATORS.has(method)
			: kind !== null && kind !== "plain" && MUTATING_METHODS[kind].has(method)
	) {
		mutable.wrote = true;
	}
	return object;
};

/**
 * @param {IgnoredError} descriptor which parameter
 * @returns {void}
 */
const defineIgnoredError = (descriptor) => {
	ignoredErrors.push(descriptor);
};

/** @type {ClassFacts[]} */
const declaredClasses = [];

/** @type {WeakMap<EXPECTED_FUNCTION, number>} */
const classFactsOf = new WeakMap();

/**
 * @param {{ file: string, line: number, column: number, name: string, instance: [string, "field" | "method"][], statics: [string, "field" | "method"][], cells: string[], methods: MethodSignature[] }} descriptor which class
 * @returns {number} the id it registers under
 */
const defineClass = (descriptor) => {
	declaredClasses.push({
		...descriptor,
		instance: new Map(descriptor.instance),
		statics: new Map(descriptor.statics),
		cells: new Set(descriptor.cells),
		methods: new Map(descriptor.methods.map((method) => [method.name, method]))
	});
	return declaredClasses.length - 1;
};

/**
 * Once a class declaring `_` members or `RefCell<T>` fields exists.
 * @template T
 * @param {T} value the class
 * @param {number} id its registration
 * @returns {T} `value` itself
 */
const registerClass = (value, id) => {
	if (typeof value !== "function") return value;
	classFactsOf.set(value, id);
	const facts = declaredClasses[id];
	for (const method of facts.methods.values()) {
		const overridden = inheritedMethod(value, method.name);
		if (
			overridden !== null &&
			(overridden.method.self !== method.self ||
				overridden.method.parameters.join(",") !== method.parameters.join(","))
		) {
			overrides.push({
				file: facts.file,
				line: method.line,
				column: method.column,
				className: facts.name,
				method,
				base: overridden.base,
				overridden: overridden.method
			});
		}
	}
	return value;
};

/**
 * @param {EXPECTED_FUNCTION} type a class
 * @param {string} name one of its methods
 * @returns {{ base: ClassFacts, method: MethodSignature } | null} the nearest class it extends that has the method too
 */
const inheritedMethod = (type, name) => {
	for (
		let base = Object.getPrototypeOf(type);
		typeof base === "function";
		base = Object.getPrototypeOf(base)
	) {
		const id = classFactsOf.get(base);
		const method =
			id === undefined ? undefined : declaredClasses[id].methods.get(name);
		if (method !== undefined) {
			return { base: declaredClasses[/** @type {number} */ (id)], method };
		}
	}
	return null;
};

/**
 * `x._y` reached through something other than `this`.
 * @typedef {object} PrivateAccess
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} name the member
 * @property {number} outside reaches into a class declared in another folder
 * @property {ClassFacts | null} owner that class, once one was reached
 * @property {"field" | "method"} kind what the member is there
 */

/** @type {PrivateAccess[]} */
const privateAccesses = [];

/**
 * @param {{ file: string, line: number, column: number, name: string }} descriptor which access
 * @returns {number} the id it reports under
 */
const definePrivateAccess = (descriptor) => {
	privateAccesses.push({
		...descriptor,
		outside: 0,
		owner: null,
		kind: "field"
	});
	return privateAccesses.length - 1;
};

/**
 * @param {unknown} value what a member is read off
 * @param {string} name the member
 * @returns {{ owner: ClassFacts, kind: "field" | "method" } | null} the class declaring it private, if any
 */
const declaredBy = (value, name) => {
	if (typeof value === "function") {
		for (
			let current = /** @type {unknown} */ (value);
			typeof current === "function";
			current = Object.getPrototypeOf(current)
		) {
			const id = classFactsOf.get(current);
			const kind =
				id === undefined ? undefined : declaredClasses[id].statics.get(name);
			if (kind !== undefined) {
				return { owner: declaredClasses[/** @type {number} */ (id)], kind };
			}
		}
		return null;
	}
	if (value === null || typeof value !== "object") return null;
	for (
		let prototype = Object.getPrototypeOf(value);
		prototype !== null;
		prototype = Object.getPrototypeOf(prototype)
	) {
		if (!Object.prototype.hasOwnProperty.call(prototype, "constructor")) {
			continue;
		}
		const id = classFactsOf.get(prototype.constructor);
		const kind =
			id === undefined ? undefined : declaredClasses[id].instance.get(name);
		if (kind !== undefined) {
			return { owner: declaredClasses[/** @type {number} */ (id)], kind };
		}
	}
	return null;
};

// Each object type with `Cell<T>` or `RefCell<T>` fields, by its fields: types
// tell records apart by shape alone.
/** @type {{ fields: Set<string>, required: string[], cells: Set<string> }[]} */
const cellRecords = [];

/**
 * @param {{ fields: string[], optional: string[], cells: string[] }} record an object type: its fields, those that may be left out, and those typed `Cell<T>` or `RefCell<T>`
 * @returns {void}
 */
const defineCellRecord = ({ fields, optional, cells }) => {
	cellRecords.push({
		fields: new Set(fields),
		required: fields.filter((field) => !optional.includes(field)),
		cells: new Set(cells)
	});
};

/**
 * @param {unknown} value an instance or a record
 * @param {string} field one of its fields
 * @returns {boolean} whether its class, or one it extends, or its object type declares the field `RefCell<T>`
 */
const declaresCell = (value, field) => {
	if (value === null || typeof value !== "object") return false;
	const own = Object.getPrototypeOf(value);
	// `Object.prototype`, of whatever realm made it.
	if (own === null || Object.getPrototypeOf(own) === null) {
		const keys = Object.keys(value);
		return cellRecords.some(
			({ fields, required, cells }) =>
				cells.has(field) &&
				keys.every((key) => fields.has(key)) &&
				required.every((key) => keys.includes(key))
		);
	}
	for (
		let prototype = Object.getPrototypeOf(value);
		prototype !== null;
		prototype = Object.getPrototypeOf(prototype)
	) {
		if (!Object.prototype.hasOwnProperty.call(prototype, "constructor")) {
			continue;
		}
		const id = classFactsOf.get(prototype.constructor);
		if (id !== undefined && declaredClasses[id].cells.has(field)) return true;
	}
	return false;
};

/**
 * @param {string} file a file's reported name
 * @returns {string} its folder, a module as Rust's `css/mod.rs` is: its files, and folders in it, share what is private
 */
const moduleOf = (file) => file.slice(0, file.lastIndexOf("/") + 1);

/**
 * The object of `x._y`: whether its class is declared in another folder.
 * @template T
 * @param {T} value the object
 * @param {number} id the access
 * @returns {T} `value` itself
 */
const reach = (value, id) => {
	const access = privateAccesses[id];
	const declared = declaredBy(value, access.name);
	if (
		declared !== null &&
		!access.file.startsWith(moduleOf(declared.owner.file))
	) {
		access.outside++;
		access.owner = declared.owner;
		access.kind = declared.kind;
	}
	return value;
};

/** @typedef {{ ended: boolean }} Frame one call of a function whose locals a closure borrows */

/**
 * @returns {Frame} the call just entered, until it returns
 */
const frame = () => ({ ended: false });

/**
 * @param {Frame} call the call that returned, threw or settled
 */
const endFrame = (call) => {
	call.ended = true;
};

/**
 * On entry to a borrowing closure: called after its function returned, it
 * outlived what it borrows.
 * @param {Frame} call the call of the function it borrows from
 * @param {number} id the closure
 */
const closureCalled = (call, id) => {
	if (call.ended) closures[id].lateCalls++;
};

/**
 * @param {{ file: string, line: number, column: number, callee: string, loans: number[], allowed: number[], code: RustCode | null, hint?: string | null }} descriptor which function
 * @returns {number} the id the instrumented code passes back
 */
const defineReturn = (descriptor) => {
	returnSites.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		callee: descriptor.callee,
		loans: new Set(descriptor.loans),
		allowed: new Set(descriptor.allowed),
		code: descriptor.code,
		hint: descriptor.hint === undefined ? null : descriptor.hint,
		unnamed: 0,
		captures: 0
	});
	return returnSites.length - 1;
};

/**
 * @param {Loan} loan a borrow or move
 * @returns {number} its objects still alive and still the borrower's
 */
const keptOf = (loan) =>
	loan.lent - loan.released - loan.movedOut - loan.returned;

/**
 * @param {unknown} value a value
 * @param {ReturnSite} returnSite the function returning
 * @returns {number} the loan whose borrow `value` is, among the function's own, or -1
 */
const ownLoanOf = (value, returnSite) => {
	if (
		value === null ||
		(typeof value !== "object" && typeof value !== "function")
	) {
		return -1;
	}
	const borrowed = borrowOf(value);
	return borrowed !== undefined && returnSite.loans.has(borrowed.loan)
		? borrowed.loan
		: -1;
};

/**
 * Leaves a borrow's release uncounted, as it is the borrower's no longer.
 * @param {EXPECTED_OBJECT} proxy the borrow
 * @returns {void}
 */
const giveBack = (proxy) => {
	const borrowed = borrowOf(proxy);
	if (borrowed !== undefined && borrowed.watched !== null) {
		borrowed.watched.isGivenBack = true;
	}
};

/**
 * @param {EXPECTED_OBJECT} proxy a borrow handed back
 * @param {number} id its loan
 */
const handBack = (proxy, id) => {
	loans[id].returned++;
	giveBack(proxy);
};

/**
 * A borrowing function returns: a borrow it hands back becomes the caller's,
 * but only through a lifetime it named or elided — else E0106 — and a closure
 * holding a borrow it does not name is E0700.
 * @template T
 * @param {T} value what is returned
 * @param {number} id the function
 * @param {unknown[]} captured the borrowed parameters a returned closure holds without naming them
 * @returns {T} `value` itself
 */
const returned = (value, id, captured) => {
	const returnSite = returnSites[id];
	const loan = ownLoanOf(value, returnSite);
	if (loan !== -1) {
		const proxy = /** @type {EXPECTED_OBJECT} */ (
			/** @type {unknown} */ (value)
		);
		handBack(proxy, loan);
		if (returnSite.allowed.has(loan)) {
			const { handler } = /** @type {StandIn} */ (standIns.get(proxy));
			if (handler !== null) {
				handedBackFrom.set(proxy, handler.argumentReference());
			}
		} else {
			returnSite.unnamed++;
		}
	}
	let captures = false;
	for (const parameter of captured) {
		const held = ownLoanOf(parameter, returnSite);
		if (held === -1) continue;
		captures = true;
		handBack(/** @type {EXPECTED_OBJECT} */ (parameter), held);
	}
	if (captures) returnSite.captures++;
	return value;
};

/** @type {Binding[]} */
const bindings = [];

/**
 * @param {Map<string, number>} counts counts by name
 * @returns {number} their total
 */
const sum = (counts) => {
	let total = 0;
	for (const count of counts.values()) total += count;
	return total;
};

/**
 * @param {BindingDescriptor} descriptor which binding
 * @returns {number} the id the instrumented code passes back
 */
const defineBinding = (descriptor) => {
	bindings.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		name: descriptor.name,
		kind: descriptor.kind,
		destructured: descriptor.destructured,
		owner: descriptor.owner,
		shared: Boolean(descriptor.shared),
		moduleLevel: Boolean(descriptor.moduleLevel),
		staticMut: Boolean(descriptor.staticMut),
		writes: 0,
		rebinds: 0,
		mutableCalls: new Map(),
		writeSites: 0,
		rebindSites: 0
	});
	return bindings.length - 1;
};

/**
 * A place in the source that writes through, or reassigns, an immutable
 * binding: rustc rejects it whether or not it ever runs.
 * @param {number} id the binding
 * @param {boolean} rebind whether it reassigns the binding rather than writes through it
 */
const noteWriteSite = (id, rebind) => {
	if (rebind) bindings[id].rebindSites++;
	else bindings[id].writeSites++;
};

/**
 * Called before an assignment, update or `delete` through an immutable binding.
 * @param {number} id the binding
 * @param {string=} field the field right after it, which may be a `RefCell<T>`
 * @param {unknown=} base the object the field is read off, whose class says
 */
const wrote = (id, field, base) => {
	if (field !== undefined && declaresCell(base, field)) return;
	if (bindings[id].shared) ownerWrite = true;
	if (bindings[id].staticMut && evaluating > 0) return;
	bindings[id].writes++;
	excludeLoading("writes", id);
};

// Names of fields declared `RefCell<T>`: a write through one may be lifted, so it
// is left to the run rather than counted where it is written.
/** @type {Set<string>} */
const cellFields = new Set();

/**
 * @param {string} name a field typed `Cell<T>` or `RefCell<T>`
 */
const defineCell = (name) => {
	cellFields.add(name);
};

/**
 * @param {string} name a field
 * @returns {boolean} whether it was declared `RefCell<T>`
 */
const isCell = (name) => cellFields.has(name);

/**
 * @param {number} id a binding
 * @returns {boolean} whether it is a module's own binding declared `Mutable<T>`, Rust's `static mut`
 */
const isStaticMut = (id) => bindings[id].staticMut;

/**
 * Called before an immutable `let` or `var` is reassigned.
 * @param {number} id the binding
 * @param {unknown=} value its value so far, for a `let x;`: its first assignment is none
 */
const rebound = (id, value) => {
	if (value === unassigned) return;
	if (bindings[id].staticMut && evaluating > 0) return;
	bindings[id].rebinds++;
	excludeLoading("rebinds", id);
};

/**
 * Wraps the receiver of a method call made through an immutable binding:
 * whether `method` writes is the receiver's to say, so it is asked here.
 * Whatever no list covers — a class instance's methods — is not counted.
 * @template T
 * @param {T} object the receiver
 * @param {number} id the binding it was reached through
 * @param {string} method the method about to be called
 * @param {string=} field the field the receiver was reached through, which may be a `RefCell<T>`
 * @param {unknown=} base the object that field is read off, whose class says
 * @returns {T} `object` itself
 */
const via = (object, id, method, field, base) => {
	if (field !== undefined && declaresCell(base, field)) return object;
	if (bindings[id].staticMut && evaluating > 0) return object;
	if (
		object !== null &&
		(typeof object === "object" || typeof object === "function")
	) {
		pushArgument({ value: object, id, kind: "receiver", what: method });
	}
	const kind = Array.isArray(object) ? null : lendKind(object);
	if (
		Array.isArray(object)
			? ARRAY_MUTATORS.has(method)
			: kind !== null && kind !== "plain" && MUTATING_METHODS[kind].has(method)
	) {
		const calls = bindings[id].mutableCalls;
		calls.set(method, (calls.get(method) || 0) + 1);
		excludeLoading("mutableCalls", id);
	}
	return object;
};

/**
 * An argument or receiver of a call still running: `lent` by an immutable
 * binding, the `receiver` of a method called through one, or passed by a
 * binding whose value moves if the callee takes it by value.
 * @typedef {{ value: unknown, id: number, kind: "lent" | "receiver" | "pass" | "borrowed" | "borrowedOwner" | "borrowedUse" | "borrowedUseMutable" | "taken" | "mutableReceiver", what: string }} CallArgument
 */

/** @type {CallArgument[]} arguments and receivers of the calls running, until each returns */
const callArguments = [];
/** @type {Map<unknown, number>} how many of them each value is, as a deep call holds too many to search for every argument */
const argumentCounts = new Map();

let clearsArguments = false;

/**
 * No call is running when a microtask is, so what one that threw left goes.
 */
const clearArguments = () => {
	clearsArguments = false;
	callArguments.length = 0;
	argumentCounts.clear();
};

/**
 * @param {CallArgument} argument an argument or receiver of the call about to run
 */
const pushArgument = (argument) => {
	if (!clearsArguments) {
		clearsArguments = true;
		queueMicrotask(clearArguments);
	}
	callArguments.push(argument);
	const { value } = argument;
	argumentCounts.set(value, (argumentCounts.get(value) || 0) + 1);
};

/**
 * @param {CallArgument} argument one that left `callArguments`
 */
const uncountArgument = ({ value }) => {
	const count = /** @type {number} */ (argumentCounts.get(value));
	if (count === 1) argumentCounts.delete(value);
	else argumentCounts.set(value, count - 1);
};

/**
 * @param {number} index which one the callee took over
 */
const forgetArgument = (index) => {
	uncountArgument(callArguments[index]);
	callArguments.splice(index, 1);
};

/**
 * Called on entry to a `&mut self` method: reached through an immutable
 * binding — or `this` of a `&self` method — it is Rust's "cannot borrow as
 * mutable".
 * @param {unknown} self the method's `this`
 * @param {string} method the method's name
 */
const mutableSelf = (self, method) => {
	for (const receiver of sharedReceivers) {
		if (receiver.target === self) {
			receiver.handler.recordWrite(receiver.target, true);
		}
	}
	if (!argumentCounts.has(self)) return;
	let counted = false;
	for (let index = callArguments.length - 1; index >= 0; index--) {
		const entry = callArguments[index];
		if (entry.value !== self) continue;
		if (entry.kind === "borrowedUse") {
			entry.kind = "borrowedUseMutable";
		} else if (entry.kind === "borrowed") {
			// `&mut self` while a path of `self` is borrowed.
			recordBorrowConflict(entry.id, "E0502", `${entry.what} wrote to it`);
		} else if (entry.kind === "mutableReceiver") {
			mutBindings[entry.id].wrote = true;
		} else if (entry.kind === "receiver" && !counted) {
			counted = true;
			const calls = bindings[entry.id].mutableCalls;
			calls.set(method, (calls.get(method) || 0) + 1);
			excludeLoading("mutableCalls", entry.id);
		}
	}
};

/**
 * @returns {number} where the arguments of the call about to run start
 */
const mark = () => callArguments.length;

/**
 * Tags an argument passed by an immutable binding, so a `MutablyBorrowed<T>` parameter
 * receiving it is Rust's "cannot borrow as mutable".
 * @template T
 * @param {T} value the argument
 * @param {number} id the binding it is passed by
 * @returns {T} `value` itself
 */
const lent = (value, id) => {
	if (value !== null && typeof value === "object") {
		pushArgument({ value, id, kind: "lent", what: "" });
	}
	return value;
};

/**
 * Drops the tags of a call's arguments once it returns.
 * @template T
 * @param {number} start what `mark` returned before the arguments were tagged
 * @param {T} result the call's result
 * @returns {T} `result` itself
 */
const called = (start, result) => {
	for (let index = start; index < callArguments.length; index++) {
		const entry = callArguments[index];
		uncountArgument(entry);
		if (entry.kind === "borrowedUseMutable") {
			recordBorrowConflict(entry.id, "E0499", `${entry.what} wrote to it`);
		} else if (entry.kind === "borrowedUse") {
			recordBorrowConflict(entry.id, "E0502", `${entry.what} used it`);
		} else if (entry.kind === "borrowedOwner" && borrows[entry.id].mutable) {
			// Lent to a callee that did not take it: a second borrow.
			recordBorrowConflict(
				entry.id,
				"E0502",
				`\`${entry.what}\` was passed on`
			);
		}
	}
	// Never grows it: a call that threw may have left it shorter than `start`.
	if (start < callArguments.length) callArguments.length = start;
	return result;
};

/**
 * Drops the arguments of the calls that threw, so none is kept for good.
 * @param {number} start what `mark` returned where the `try` began
 */
const caught = (start) => {
	for (let index = start; index < callArguments.length; index++) {
		uncountArgument(callArguments[index]);
	}
	if (start < callArguments.length) callArguments.length = start;
};

/**
 * @returns {CallFrame} the borrows a call is about to take
 */
const enter = () => [];

/**
 * Ends every borrow the call took; runs on return, throw, or a settled promise.
 * @param {CallFrame} frame what `enter` returned
 */
const leave = (frame) => {
	for (const { target, mutable } of frame) {
		const live = /** @type {LiveBorrows} */ (liveBorrows.get(target));
		if (mutable) live.mutable--;
		else live.shared--;
	}
};

/**
 * Rust's aliasing rule: an object borrowed mutably is borrowed by no one else,
 * and one borrowed shared is borrowed mutably by no one. Passing on a proxy one
 * already holds is a reborrow, which only a mutable holder may make mutable.
 * @param {EXPECTED_OBJECT} value the argument
 * @param {Loan} loan the borrow being taken
 * @param {CallFrame} frame the call taking it
 */
const checkAliasing = (value, loan, frame) => {
	const mutable = loan.kind === "borrowMut";
	// Rust's "cannot borrow as mutable": the value was never declared `Mutable<T>`.
	if (mutable && argumentCounts.has(value)) {
		const argument = callArguments.find(
			(candidate) => candidate.kind === "lent" && candidate.value === value
		);
		if (argument !== undefined) {
			loan.mutableOfImmutable++;
			loan.immutableSources.add(argument.id);
		}
	}
	const origin = borrowOf(value);
	if (origin !== undefined) {
		// A reborrow of `&T` as `&mut T` is "cannot borrow as mutable".
		if (mutable && loans[origin.loan].kind === "borrow") {
			recordConflict(loan, "E0596");
		}
		return;
	}
	let live = liveBorrows.get(value);
	if (live === undefined) {
		live = { shared: 0, mutable: 0, reference: null };
		liveBorrows.set(value, live);
	}
	if (live.mutable > 0 && mutable) {
		recordConflict(loan, "E0499");
	} else if (live.mutable > 0 || (mutable && live.shared > 0)) {
		recordConflict(loan, "E0502");
	}
	if (mutable) live.mutable++;
	else live.shared++;
	frame.push({ target: value, mutable });
};

/**
 * @param {EXPECTED_OBJECT} value an argument lent to a call
 * @returns {WeakReference} the one reference to it every borrow of it shares
 */
const referenceTo = (value) => {
	const held = borrowOf(value) || liveBorrows.get(value);
	if (held === undefined) return new WeakReference(value);
	if (held.reference === null) held.reference = new WeakReference(value);
	return held.reference;
};

/**
 * @param {Loan} loan the borrow or move that conflicts
 * @param {RustCode} code rustc's code for the conflict
 */
const recordConflict = (loan, code) => {
	loan.conflicts++;
	loan.conflictCodes.add(code);
};

/**
 * Called on entry to a function whose JSDoc borrows `value`'s parameter: the
 * function gets a fresh proxy while the caller keeps the original, so a proxy
 * that outlives the call was kept by the borrower.
 * @template T
 * @param {T} value the argument
 * @param {number} id the loan
 * @param {CallFrame} frame the call borrowing it, from `enter`
 * @returns {T} a stand-in that records what the borrower does with it
 */
const borrow = (value, id, frame) => {
	const loan = loans[id];
	loan.calls++;
	if (value === null) return value;
	if (typeof value !== "object" && typeof value !== "function") return value;
	const object = /** @type {EXPECTED_OBJECT} */ (
		/** @type {unknown} */ (value)
	);
	checkAliasing(object, loan, frame);
	// Calling through a proxy needs no internal slot, so callbacks can be lent.
	if (typeof value !== "function" && lendKind(value) === null) {
		loan.unchecked++;
		return value;
	}
	// A borrow of a borrow stands in for the object itself: recursion would
	// otherwise read each field through as many proxies as it is deep.
	const outer = borrowOf(object);
	const source = outer === undefined ? object : outer.target;
	const handler = new LoanHandler(
		id,
		object,
		outer === undefined || outer.handler === null
			? null
			: outer.handler.recorder()
	);
	const lent = new Proxy(source, handler);
	handler.lend(lent, source, outer === undefined ? undefined : object);
	return /** @type {T} */ (lent);
};

/**
 * Called on entry to a function whose JSDoc moves `value`'s parameter into it:
 * the function now owns the original, so it must be gone once that owner is
 * disposed. Moving what someone is borrowing is a conflict, as in Rust.
 * @template T
 * @param {T} value the argument
 * @param {number} id the loan
 * @returns {T} `value`, untouched
 */
const take = (value, id) => {
	const loan = loans[id];
	loan.calls++;
	if (value === null) return value;
	if (typeof value !== "object" && typeof value !== "function") return value;
	const object = /** @type {EXPECTED_OBJECT} */ (
		/** @type {unknown} */ (value)
	);
	// `Rc::clone`: the callee gets an owner of its own, and nothing moves.
	if (sharedValues.has(object)) return value;
	const live = liveBorrows.get(object);
	// Out from behind a reference, or while a borrow of it is live.
	const borrowed = borrowOf(object);
	if (borrowed !== undefined) {
		recordConflict(loan, "E0507");
		// Refused, so it cannot also be kept.
		loans[borrowed.loan].movedOut++;
		giveBack(object);
	} else if (live !== undefined && live.shared + live.mutable > 0) {
		recordConflict(loan, "E0505");
	}
	if (argumentCounts.has(object)) {
		// A borrowed owner passed by value: "cannot move out because it is borrowed".
		for (const entry of callArguments) {
			if (entry.kind === "borrowedOwner" && entry.value === object) {
				recordBorrowConflict(
					entry.id,
					"E0505",
					`\`${entry.what}\` was moved into \`${loan.callee}\``
				);
				entry.kind = "taken";
			}
		}
		// The argument a caller passed by a binding is now the callee's.
		for (let index = callArguments.length - 1; index >= 0; index--) {
			const entry = callArguments[index];
			if (entry.kind !== "pass" || entry.value !== object) continue;
			forgetArgument(index);
			movables[entry.id].moves++;
			const description = `its value moved into \`${loan.callee}\` as \`${loan.parameter}\``;
			owners.set(object, description);
			movedInto.set(object, description);
			break;
		}
	}
	loan.lent++;
	loanRegistry.register(object, { loan: id, isGivenBack: false });
	takenByCallee.add(object);
	return value;
};

/**
 * @param {(...args: EXPECTED_ANY[]) => EXPECTED_ANY} fn the function to hand out
 * @param {() => void} recordExtraCall called for every call past the first
 * @returns {(...args: EXPECTED_ANY[]) => EXPECTED_ANY} a stand-in that counts its calls
 */
const countCalls = (fn, recordExtraCall) => {
	let calls = 0;
	return new Proxy(fn, {
		apply(target, thisArg, args) {
			if (++calls > 1) recordExtraCall();
			return Reflect.apply(target, thisArg, args);
		}
	});
};

/**
 * Called on entry to a function whose JSDoc says `FnOnce<F>` of a parameter: Rust's
 * `F: FnOnce`, which may be called at most once.
 * @template T
 * @param {T} value the argument, already taken
 * @param {number} id the loan
 * @returns {T} a stand-in that counts its calls, when it is a function
 */
const once = (value, id) => {
	if (typeof value !== "function") return value;
	return /** @type {T} */ (
		/** @type {unknown} */ (
			countCalls(
				/** @type {(...args: EXPECTED_ANY[]) => EXPECTED_ANY} */ (value),
				() => {
					loans[id].extraCalls++;
				}
			)
		)
	);
};

/**
 * `track` for a function marked `FnOnce<F>`: it may be called once.
 * @template T
 * @param {T} fn the freshly made function
 * @param {number} id its site
 * @returns {T} a stand-in that counts its calls
 */
const onceSite = (fn, id) =>
	track(
		/** @type {T} */ (
			/** @type {unknown} */ (
				countCalls(
					/** @type {(...args: EXPECTED_ANY[]) => EXPECTED_ANY} */ (
						/** @type {unknown} */ (fn)
					),
					() => {
						sites[id].extraCalls++;
					}
				)
			)
		),
		id
	);

// How many passes `settle` makes at most, and how often each looks for its probes.
const SETTLE_PASSES = 10;
const PROBE_TURNS = 100;
// How long V8 gets to finish compiling in the background, which holds what a function last ran on.
const COMPILE_TIME = 50;

/**
 * @returns {Promise<void>} resolves in a later task, once this one and its microtasks are over
 */
const nextTask = () =>
	new Promise((resolve) => {
		setImmediate(resolve);
	});

/**
 * Collects until nothing more is freed. A collection only queues its callbacks,
 * each registry's in a task of its own, so an object made right before it is
 * left in every one: once that is reported, all that was freed with it is too.
 * @returns {Promise<void>} resolves once every callback has run
 */
const settle = async () => {
	// File reads still running hold their callers; let them finish first.
	const deadline = Date.now() + 2000;
	while (
		typeof process.getActiveResourcesInfo === "function" &&
		Date.now() < deadline &&
		process
			.getActiveResourcesInfo()
			.some(
				(resource) =>
					resource === "FSReqCallback" || resource === "FSReqPromise"
			)
	) {
		await new Promise((resolve) => {
			setTimeout(resolve, 10);
		});
	}
	/** @type {() => void} */
	let collect;
	if (typeof globalThis.gc === "function") {
		collect = globalThis.gc;
	} else {
		// Turning the flag on late still lets a fresh context hand out `gc`.
		require("v8").setFlagsFromString("--expose-gc");
		collect = require("vm").runInNewContext("gc");
	}
	let isQuiet = false;
	for (let pass = 0; pass < SETTLE_PASSES; pass++) {
		// What a `WeakRef` was made for, or read from, stays until its task is over.
		await nextTask();
		const before = finalized;
		for (const { probe } of registries) probe();
		collect();
		for (let turn = 0; turn < PROBE_TURNS; turn++) {
			if (probes === 0) break;
			await nextTask();
		}
		// What a callback let go of is freed by the next pass.
		const wasQuiet = isQuiet;
		isQuiet = probes === 0 && finalized === before;
		if (isQuiet) {
			if (wasQuiet) break;
			await new Promise((resolve) => {
				setTimeout(resolve, COMPILE_TIME);
			});
		}
	}
};

/**
 * @returns {Checkpoint} counts so far, to tell a run's work apart from the load's
 */
const checkpoint = () => {
	const held = heldStrings();
	return {
		sites: sites.map((site) => site.allocated),
		extraCalls: sites.map((site) => site.extraCalls),
		loans: loans.map((loan) => loan.calls),
		writes: bindings.map((binding) => binding.writes),
		rebinds: bindings.map((binding) => binding.rebinds),
		mutableCalls: bindings.map((binding) => sum(binding.mutableCalls)),
		usesAfterMove: movables.map((movable) => movable.usesAfterMove),
		fromReference: fieldMoves.map((move) => move.fromReference),
		iterationChanges: iterations.map((iteration) => iteration.changes),
		borrowConflicts: borrows.map((borrow) => borrow.conflicts),
		unnamedReturns: returnSites.map((returnSite) => returnSite.unnamed),
		capturingReturns: returnSites.map((returnSite) => returnSite.captures),
		lateCalls: closures.map((closure) => closure.lateCalls),
		dropsMissed: sites.map((site) => site.dropsMissed),
		dropsMade: sites.map((site) => site.dropsMade),
		dropsRun: sites.map((site) => site.dropsRan),
		usesAfterDrop: dropUses.map((use) => use.usedAfter),
		dropsRepeated: dropUses.map((use) => use.repeated),
		unassignedReads: unassignedBindings.map((binding) => binding.reads),
		privateReaches: privateAccesses.map((access) => access.outside),
		heldStrings: held.strings,
		heldCharacters: held.characters,
		sharedWrites: sites.map((site) => site.sharedWrites)
	};
};

/**
 * @returns {number[]} objects per site the collector has not reclaimed yet
 */
const alive = () => sites.map((site) => site.allocated - site.finalized);

/**
 * Rust's rules over what ran after `baseline`. Right after the run every
 * borrow has ended: no lent proxy may survive, unless its lifetime says so, and
 * a shared one must not have been written through. At the end — after the
 * owner's dispose, when it has one — nothing unmarked may survive, `'static`
 * must, and a moved value must have been released.
 * @param {Checkpoint} baseline `checkpoint()` taken before the run
 * @param {"run" | "end" | "disposed"} stage right after the run, at the end with no dispose, or after dispose
 * @returns {Violation[]} everything that breaks a rule
 */
const violations = (baseline, stage) => {
	/** @type {Violation[]} */
	const found = [];
	if (stage === "run") {
		for (const [id, loan] of loans.entries()) {
			// The module itself keeps what it lent while loading.
			if (baseline.loans[id] > 0 || loan.calls === 0) continue;
			if (loan.kind === "borrow" && loan.mutated > 0) {
				found.push({
					site: null,
					binding: null,
					loan,
					rule: "mutated borrow",
					objects: loan.mutated
				});
			}
			if (loan.extraCalls > 0) {
				found.push({
					site: null,
					binding: null,
					loan,
					rule: "called more than once",
					objects: loan.extraCalls
				});
			}
			if (loan.mutableOfImmutable > 0) {
				found.push({
					site: null,
					binding: null,
					loan,
					rule: "mutable borrow of immutable",
					objects: loan.mutableOfImmutable
				});
			}
			if (loan.conflicts > 0) {
				found.push({
					site: null,
					binding: null,
					loan,
					rule: "conflicting borrow",
					objects: loan.conflicts
				});
			}
			const kept = keptOf(loan);
			if (
				loan.kind !== "move" &&
				loan.kind !== "once" &&
				kept > 0 &&
				!loan.outlivesCall
			) {
				found.push({
					site: null,
					binding: null,
					loan,
					rule: loan.kind === "borrow" ? "kept borrow" : "kept mutable borrow",
					objects: kept
				});
			}
		}
		for (const [id, site] of sites.entries()) {
			const extraCalls = site.extraCalls - (baseline.extraCalls[id] || 0);
			if (extraCalls > 0) {
				found.push({
					site,
					binding: null,
					loan: null,
					rule: "called more than once",
					objects: extraCalls
				});
			}
		}
		for (const [id, fieldMove] of fieldMoves.entries()) {
			const moved = fieldMove.fromReference - (baseline.fromReference[id] || 0);
			if (moved > 0) {
				found.push({
					site: null,
					binding: null,
					loan: null,
					fieldMove,
					rule: "move out of reference",
					objects: moved
				});
			}
		}
		for (const [id, iteration] of iterations.entries()) {
			const changes = iteration.changes - (baseline.iterationChanges[id] || 0);
			if (changes > 0) {
				found.push({
					site: null,
					binding: null,
					loan: null,
					iteration,
					rule: "mutated while iterated",
					objects: changes
				});
			}
		}
		for (const [id, returnSite] of returnSites.entries()) {
			const unnamed = returnSite.unnamed - (baseline.unnamedReturns[id] || 0);
			if (unnamed > 0) {
				found.push({
					site: null,
					binding: null,
					loan: null,
					returnSite,
					rule: "returned borrow without lifetime",
					objects: unnamed
				});
			}
			const captures =
				returnSite.captures - (baseline.capturingReturns[id] || 0);
			if (captures > 0) {
				found.push({
					site: null,
					binding: null,
					loan: null,
					returnSite,
					rule: "closure captures borrow",
					objects: captures
				});
			}
		}
		for (const [id, borrow] of borrows.entries()) {
			const conflicts = borrow.conflicts - (baseline.borrowConflicts[id] || 0);
			if (conflicts > 0) {
				found.push({
					site: null,
					binding: null,
					loan: null,
					borrow,
					rule: "owner changed while borrowed",
					objects: conflicts
				});
			}
		}
		for (const [id, movable] of movables.entries()) {
			const uses = movable.usesAfterMove - (baseline.usesAfterMove[id] || 0);
			// What no run caught the source still shows, as Rust checks every path.
			if (uses > 0 || (movable.usesAfterMove === 0 && movable.staticUse)) {
				found.push({
					site: null,
					binding: null,
					loan: null,
					movable,
					rule: "use after move",
					objects: uses
				});
			}
		}
		// Where it is written is known before anything runs.
		for (const marker of removedMarkers) {
			found.push({
				site: null,
				binding: null,
				loan: null,
				removed: marker,
				rule: marker.hint === null ? "misplaced tag" : "removed marker",
				objects: 1
			});
		}
		// Writes count even through a binding a module made while loading.
		for (const [id, binding] of bindings.entries()) {
			if (binding.staticMut) {
				const changes =
					binding.writes -
					(baseline.writes[id] || 0) +
					sum(binding.mutableCalls) -
					(baseline.mutableCalls[id] || 0) +
					binding.rebinds -
					(baseline.rebinds[id] || 0);
				const neverRun =
					binding.writes === 0 &&
					binding.rebinds === 0 &&
					binding.writeSites + binding.rebindSites > 0;
				if (changes > 0 || neverRun) {
					found.push({
						site: null,
						binding,
						loan: null,
						rule: "mutable static",
						objects: changes
					});
				}
				continue;
			}
			const writes = binding.writes - (baseline.writes[id] || 0);
			// A write no run reached is still one, as rustc checks every path.
			if (writes > 0 || (binding.writes === 0 && binding.writeSites > 0)) {
				found.push({
					site: null,
					binding,
					loan: null,
					rule: "mutated immutable",
					objects: writes
				});
			}
			const mutableCalls =
				sum(binding.mutableCalls) - (baseline.mutableCalls[id] || 0);
			if (mutableCalls > 0) {
				found.push({
					site: null,
					binding,
					loan: null,
					rule: "mutable call on immutable",
					objects: mutableCalls
				});
			}
		}
		return found;
	}
	if (stage === "disposed") {
		for (const [id, loan] of loans.entries()) {
			if ((loan.kind !== "move" && loan.kind !== "once") || loan.outlivesCall) {
				continue;
			}
			if (baseline.loans[id] > 0 || loan.calls === 0) continue;
			const kept = keptOf(loan);
			if (kept > 0) {
				found.push({
					site: null,
					binding: null,
					loan,
					rule: "unreleased move",
					objects: kept
				});
			}
		}
	}
	for (const [id, site] of sites.entries()) {
		if (site.dropOf === -1) continue;
		const made = site.dropsMade - (baseline.dropsMade[id] || 0);
		const ran = site.dropsRan - (baseline.dropsRun[id] || 0);
		const missed = site.dropsMissed - (baseline.dropsMissed[id] || 0);
		// After `dispose()`, what is still alive and was never dropped was missed too.
		const unreleased =
			stage === "disposed" ? Math.max(0, made - ran - missed) : 0;
		if (missed + unreleased > 0) {
			found.push({
				site,
				binding: null,
				loan: null,
				drop: drops[site.dropOf],
				rule: "missed drop",
				objects: missed + unreleased
			});
		}
	}
	for (const [id, site] of sites.entries()) {
		const writes = site.sharedWrites - (baseline.sharedWrites[id] || 0);
		if (writes > 0) {
			found.push({
				site,
				binding: null,
				loan: null,
				rule: "mutated shared",
				objects: writes
			});
		}
	}
	for (const [id, access] of privateAccesses.entries()) {
		const reaches = access.outside - (baseline.privateReaches[id] || 0);
		if (reaches > 0) {
			found.push({
				site: null,
				binding: null,
				loan: null,
				privateAccess: access,
				rule: "private member",
				objects: reaches
			});
		}
	}
	for (const [id, binding] of unassignedBindings.entries()) {
		const reads = binding.reads - (baseline.unassignedReads[id] || 0);
		if (reads > 0) {
			found.push({
				site: null,
				binding: null,
				loan: null,
				unassigned: binding,
				rule: "read before assigned",
				objects: reads
			});
		}
	}
	// What no write needed: certain from the source, else once a call ran.
	for (const mutable of mutBindings) {
		if (
			mutable.needed ||
			mutable.wrote ||
			(mutable.callSites > 0 && mutable.calls === 0)
		) {
			continue;
		}
		found.push({
			site: null,
			binding: null,
			loan: null,
			mutable,
			rule: "unused mut",
			objects: 1
		});
	}
	// Exhaustiveness is the source's to say, whether the `switch` ran or not.
	for (const entry of nonExhaustive) {
		found.push({
			site: null,
			binding: null,
			loan: null,
			nonExhaustive: entry,
			rule: "non-exhaustive switch",
			objects: 1
		});
	}
	// A lint is the source's to say, whether the callback ran or not.
	for (const ignoredError of ignoredErrors) {
		found.push({
			site: null,
			binding: null,
			loan: null,
			ignoredError,
			rule: "unused result",
			objects: 1
		});
	}
	// A signature is the source's to say, whether the method ran or not.
	for (const override of overrides) {
		found.push({
			site: null,
			binding: null,
			loan: null,
			override,
			rule: "override signature",
			objects: 1
		});
	}
	for (const [id, use] of dropUses.entries()) {
		for (const [rule, objects] of /** @type {[Rule, number][]} */ ([
			["use after drop", use.usedAfter - (baseline.usesAfterDrop[id] || 0)],
			["dropped twice", use.repeated - (baseline.dropsRepeated[id] || 0)]
		])) {
			if (objects > 0) {
				found.push({
					site: null,
					binding: null,
					loan: null,
					drop: use.drop,
					dropUse: use,
					rule,
					objects
				});
			}
		}
	}
	for (const [id, closure] of closures.entries()) {
		const late = closure.lateCalls - (baseline.lateCalls[id] || 0);
		if (late > 0) {
			found.push({
				site: null,
				binding: null,
				loan: null,
				closure,
				rule: "closure outlives borrowed",
				objects: late
			});
		}
	}
	const held = heldStrings();
	for (const [id, site] of sites.entries()) {
		// Strings a module-level container gained over the run.
		const strings = held.strings[id] - (baseline.heldStrings[id] || 0);
		if (strings > 0) {
			found.push({
				site,
				binding: null,
				loan: null,
				rule: "strings held by static",
				objects: strings,
				characters: held.characters[id] - (baseline.heldCharacters[id] || 0)
			});
		}
		if (baseline.sites[id] > 0 || site.allocated === 0) continue;
		// What a module made while loading is the module cache's.
		// What a `'static` container holds is no leak in Rust: a warning, to keep it visible.
		const heldByStatic = site.promoted - site.promotedFinalized;
		const heldOnPurpose = site.acknowledged - site.acknowledgedFinalized;
		const survived =
			site.allocated -
			site.finalized -
			heldByStatic -
			heldOnPurpose -
			(site.loadAllocated - site.loadFinalized);
		// `push`, `set` and `add` take their value by value, as Rust's
		// `Vec::push(T)` does: once the owner is disposed, it must let go of it.
		// After dispose, what a parameter took is reported as that parameter's move.
		const unreleased =
			heldByStatic - (site.promotedTaken - site.promotedTakenFinalized);
		if (stage === "disposed") {
			if (unreleased > 0 && site.lifetime !== STATIC_LIFETIME) {
				found.push({
					site,
					binding: null,
					loan: null,
					rule: "unreleased move",
					objects: unreleased
				});
			}
		} else if (heldByStatic > 0 && site.lifetime !== STATIC_LIFETIME) {
			found.push({
				site,
				binding: null,
				loan: null,
				rule: "held by static",
				objects: heldByStatic
			});
		}
		const declaredStatic = site.lifetime === STATIC_LIFETIME;
		const objects = declaredStatic ? site.finalized : survived;
		if (objects > 0) {
			found.push({
				site,
				binding: null,
				loan: null,
				rule: declaredStatic ? "freed static" : "leak",
				objects
			});
		}
	}
	return found;
};

/** @typedef {Site | Loan | Binding | Movable | FieldMove | Iteration | Borrow | ReturnSite | RemovedMarker | Closure | Drop | Unassigned | PrivateAccess | DropUse | Override | IgnoredError | Mutable | NonExhaustive} Entry */

/**
 * @param {Violation} violation what broke
 * @returns {Entry | null | undefined} the site, loan, binding or loop it is about
 */
const entryOf = (violation) =>
	violation.site ||
	violation.loan ||
	violation.binding ||
	violation.movable ||
	violation.fieldMove ||
	violation.iteration ||
	violation.borrow ||
	violation.returnSite ||
	violation.removed ||
	violation.closure ||
	violation.nonExhaustive ||
	violation.mutable ||
	violation.ignoredError ||
	violation.override ||
	violation.dropUse ||
	violation.drop ||
	violation.unassigned ||
	violation.privateAccess;

/**
 * Runs `owner` and judges what it did: `run`, collect, the borrow rules, then
 * `dispose` when there is one, collect, and the end-of-life rules.
 * @param {Owner} owner what to audit
 * @returns {Promise<AuditResult>} counts at each stage and the violations
 */
const audit = async (owner) => {
	const baseline = checkpoint();
	runBaseline = baseline;
	try {
		await owner.run();
	} catch (err) {
		if (owner.dispose) owner.dispose();
		throw err;
	} finally {
		runBaseline = null;
	}
	await settle();
	const afterRun = alive();
	const keptAfterRun = loans.map(keptOf);
	const found = violations(baseline, "run");
	/** @type {number[] | null} */
	let afterDispose = null;
	/** @type {number[] | null} */
	let keptAfterDispose = null;
	if (owner.dispose) {
		owner.dispose();
		await settle();
		afterDispose = alive();
		keptAfterDispose = loans.map(keptOf);
		found.push(...violations(baseline, "disposed"));
	} else {
		found.push(...violations(baseline, "end"));
	}
	return {
		baseline,
		afterRun,
		keptAfterRun,
		afterDispose,
		keptAfterDispose,
		violations: found
	};
};

/**
 * What one allocation gained each time the same work ran again.
 * @typedef {object} Growth
 * @property {string} file file it is made in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} kind what makes it
 * @property {number[]} gained how many more were left after each run than before it
 */

/**
 * Runs the same work again and again: what loads and caches on first use is
 * there after the first run, so only a leak leaves more behind each time after.
 * @param {Owner} owner what to run
 * @param {number} rounds how many runs to compare, after the first
 * @returns {Promise<Growth[]>} each allocation every one of them left more of
 */
const auditGrowth = async (owner, rounds) => {
	/** @type {number[][]} */
	const gains = [];
	/** @type {number[]} */
	let before = [];
	for (let round = 0; round <= rounds; round++) {
		const previous = before;
		await owner.run();
		await settle();
		const now = alive();
		if (round > 0) {
			gains.push(now.map((count, id) => count - (previous[id] || 0)));
		}
		before = now;
	}
	if (owner.dispose) owner.dispose();
	return sites
		.map(({ file, line, column, kind }, id) => ({
			file,
			line,
			column,
			kind,
			gained: gains.map((gain) => gain[id] || 0)
		}))
		.filter(({ gained }) => gained.every((count) => count > 0))
		.sort(bySource);
};

/**
 * @param {Growth[]} growth what `auditGrowth` found
 * @returns {string} one line for each, empty when nothing leaks
 */
const formatGrowth = (growth) => {
	if (growth.length === 0) return "";
	const rows = growth.map(({ file, line, column, kind, gained }) => [
		`${file}:${line}:${column}`,
		"error",
		`${kind}: ${gained.join(", ")} more left after each run of the same work; something keeps them`,
		"leak"
	]);
	return [
		...alignColumns(rows),
		"",
		`\u2716 ${plural(growth.length, "leak")}`
	].join("\n");
};

/**
 * @param {string[][]} rows header first
 * @returns {string[]} the rows as aligned columns
 */
const alignColumns = (rows) => {
	const widths = rows[0].map((title, column) =>
		Math.max(...rows.map((row) => row[column].length))
	);
	return rows.map((row) =>
		row
			.map((cell, column) => cell.padEnd(widths[column]))
			.join("  ")
			.trimEnd()
	);
};

/**
 * @param {{ file: string, line: number, column: number }} entry what to compare
 * @param {{ file: string, line: number, column: number }} other what to compare with
 * @returns {number} source order
 */
const bySource = (entry, other) =>
	entry.file.localeCompare(other.file) ||
	entry.line - other.line ||
	entry.column - other.column;

/**
 * @param {string | null} scope a file, a directory ending in `/`, or null for all
 * @param {string} file the file an entry is written in
 * @returns {boolean} whether the entry is in scope
 */
const inFileScope = (scope, file) =>
	scope === null ||
	file === scope ||
	(scope.endsWith("/") && file.startsWith(scope));

/**
 * @param {AuditResult & { file: string | null }} result what to print; `file` limits it to one file, or to a directory when it ends in `/`
 * @returns {string} the broken rules with their counts, then the borrows and the allocation sites
 */
const formatAudit = (result) => {
	/**
	 * @param {Entry} entry site, loan or binding
	 * @returns {boolean} whether it is in scope and ran during the audit
	 */
	const inScope = (entry) => inFileScope(result.file, entry.file);
	/** @type {Set<string>} */
	const files = new Set();
	/**
	 * @param {Entry} entry site, loan or binding
	 * @returns {string} where it is written — with its file when there is more than one
	 */
	const where = (entry) => {
		const scope = result.file;
		const file =
			scope !== null && scope.endsWith("/")
				? entry.file.slice(scope.length)
				: entry.file;
		const named = scope === null || files.size > 1;
		return `${named ? `${file}:` : ""}${entry.line}:${entry.column}`;
	};

	const shownLoans = loans
		.filter(
			(loan, id) =>
				inScope(loan) && loan.calls > 0 && !(result.baseline.loans[id] > 0)
		)
		.sort(bySource);
	const shownSites = sites
		.filter(
			(site, id) =>
				inScope(site) && site.allocated > 0 && !(result.baseline.sites[id] > 0)
		)
		.sort(bySource);

	/** @type {Map<Rule, { objects: number, entries: number, noun: string, codes: Set<RustCode> }>} */
	const totals = new Map();
	/** @type {Map<Entry, Rule[]>} */
	const rulesByEntry = new Map();
	for (const violation of result.violations) {
		const entry = entryOf(violation);
		if (!entry || !inScope(entry)) continue;
		const total = totals.get(violation.rule) || {
			objects: 0,
			entries: 0,
			noun: violation.loan
				? "parameter"
				: violation.binding || violation.movable
					? "binding"
					: violation.iteration
						? "loop"
						: violation.borrow
							? "borrow"
							: violation.returnSite
								? "function"
								: violation.removed
									? "comment"
									: violation.closure
										? "closure"
										: violation.nonExhaustive
											? "switch"
											: violation.mutable
												? "binding"
												: violation.ignoredError
													? "parameter"
													: violation.override
														? "method"
														: violation.dropUse
															? "use"
															: violation.drop
																? "class"
																: violation.unassigned
																	? "binding"
																	: violation.privateAccess
																		? "use"
																		: "site",
			codes: new Set()
		};
		for (const code of rustCodes(violation)) total.codes.add(code);
		total.objects += violation.objects;
		total.entries++;
		totals.set(violation.rule, total);
		const rules = rulesByEntry.get(entry) || [];
		rules.push(violation.rule);
		rulesByEntry.set(entry, rules);
	}
	for (const entry of [...shownLoans, ...shownSites, ...rulesByEntry.keys()]) {
		files.add(entry.file);
	}

	/** @type {string[]} */
	const lines = [];
	if (totals.size === 0) lines.push("no violations");
	for (const [rule, total] of totals) {
		const objects = plural(
			total.objects,
			rule === "strings held by static"
				? "string"
				: rule === "removed marker" || rule === "misplaced tag"
					? "marker"
					: "object"
		);
		const preposition = total.noun === "parameter" ? "in" : "at";
		const entries = plural(total.entries, total.noun);
		const codes = [...total.codes].sort().map((code) => `[${code}]`);
		lines.push(
			`${[rule, ...codes].join(" ")}: ${objects} ${preposition} ${entries}`
		);
	}

	if (shownLoans.length > 0) {
		lines.push("");
		lines.push(
			...alignColumns([
				[
					"function",
					"parameter",
					"kind",
					"calls",
					"passed",
					"unchecked",
					"mutated",
					"conflicts",
					"alive after run",
					"alive after dispose",
					"verdict"
				],
				...shownLoans.map((loan) => {
					const id = loans.indexOf(loan);
					const kept = result.keptAfterRun[id];
					const keptAtEnd =
						result.keptAfterDispose === null
							? kept
							: result.keptAfterDispose[id];
					const rules = rulesByEntry.get(loan);
					/** @type {string} */
					let verdict;
					if (rules) {
						verdict = rules.join(", ");
					} else if (loan.kind === "move" || loan.kind === "once") {
						verdict = keptAtEnd > 0 ? "owned" : "released";
					} else {
						verdict =
							kept > 0
								? "outlives call"
								: loan.returned > 0
									? "handed back"
									: loan.movedOut > 0
										? "moved out"
										: "ended";
					}
					return [
						`${where(loan)} ${loan.callee}`,
						loan.parameter,
						loan.implicit
							? "move (default)"
							: markerLabel(loan.kind, loan.lifetime),
						String(loan.calls),
						String(loan.lent),
						String(loan.unchecked),
						loan.kind === "borrow" ? String(loan.mutated) : "-",
						String(loan.conflicts),
						String(kept),
						result.keptAfterDispose === null ? "-" : String(keptAtEnd),
						verdict
					];
				})
			])
		);
	}

	const shownBindings = bindings.filter((binding) => rulesByEntry.has(binding));
	if (shownBindings.length > 0) {
		lines.push("");
		lines.push(
			...alignColumns([
				["binding", "kind", "writes", "reassigned", "verdict"],
				...shownBindings.map((binding) => {
					const id = bindings.indexOf(binding);
					return [
						`${where(binding)} ${binding.name}`,
						binding.kind,
						String(binding.writes - (result.baseline.writes[id] || 0)),
						String(binding.rebinds - (result.baseline.rebinds[id] || 0)),
						/** @type {Rule[]} */ (rulesByEntry.get(binding)).join(", ")
					];
				})
			])
		);
	}

	if (shownSites.length > 0) {
		lines.push("");
		lines.push(
			...alignColumns([
				[
					"site",
					"kind",
					"marker",
					"allocated",
					"alive after run",
					"alive after dispose",
					"verdict"
				],
				...shownSites.map((site) => {
					const id = sites.indexOf(site);
					const left =
						result.afterDispose === null
							? result.afterRun[id]
							: result.afterDispose[id];
					const rules = rulesByEntry.get(site);
					return [
						where(site),
						site.kind,
						markerLabel(site.declared, site.lifetime) || "-",
						String(site.allocated),
						String(result.afterRun[id]),
						result.afterDispose === null
							? "-"
							: String(result.afterDispose[id]),
						rules
							? rules.join(", ")
							: left === 0
								? "freed"
								: left <= site.loadAllocated - site.loadFinalized
									? "loaded"
									: "alive"
					];
				})
			])
		);
	}
	return lines.join("\n");
};

// What rustc reports for each rule; `leak` and `unreleased move` are no error in safe Rust.
/** @type {Partial<Record<Rule, RustCode>>} */
const RUST_CODES = {
	"use after move": "E0382",
	"called more than once": "E0382",
	"closure captures borrow": "E0700",
	"closure outlives borrowed": "E0373",
	"read before assigned": "E0381",
	"private member": "E0616",
	"override signature": "E0053",
	"non-exhaustive switch": "E0004",
	"mutable static": "E0133",
	"use after drop": "E0382",
	"dropped twice": "E0382",
	"move out of reference": "E0507",
	"mutated while iterated": "E0502",
	"kept borrow": "E0521",
	"kept mutable borrow": "E0521",
	"mutated immutable": "E0594",
	"mutated borrow": "E0594",
	"mutable borrow of immutable": "E0596",
	"mutable call on immutable": "E0596",
	"freed static": "E0597"
};

/**
 * @param {Violation} violation what broke
 * @returns {RustCode[]} rustc's codes for it, none when Rust has no error
 */
const rustCodes = (violation) => {
	if (violation.rule === "mutated shared" && violation.site) {
		return [...violation.site.sharedCodes].sort();
	}
	if (violation.privateAccess) {
		return [violation.privateAccess.kind === "method" ? "E0624" : "E0616"];
	}
	if (violation.rule === "conflicting borrow" && violation.loan) {
		return [...violation.loan.conflictCodes].sort();
	}
	if (
		violation.rule === "returned borrow without lifetime" &&
		violation.returnSite
	) {
		return violation.returnSite.code === null
			? []
			: [violation.returnSite.code];
	}
	if (violation.rule === "owner changed while borrowed" && violation.borrow) {
		return [...violation.borrow.codes].sort();
	}
	if (violation.rule === "mutated borrow" && violation.loan) {
		return [...violation.loan.mutatedCodes].sort();
	}
	const code = RUST_CODES[violation.rule];
	return code === undefined ? [] : [code];
};

/**
 * @param {AuditResult & { file: string | null }} result what to read; `file` limits it to one file, or to a directory when it ends in `/`
 * @returns {(RustCode | "uncoded")[]} every code rustc would report for its violations, sorted, with `uncoded` for an error it reports without one
 */
const rustCodesOf = (result) => {
	/** @type {Set<RustCode | "uncoded">} */
	const codes = new Set();
	for (const violation of result.violations) {
		const entry = entryOf(violation);
		if (!entry || !inFileScope(result.file, entry.file)) continue;
		for (const code of rustCodes(violation)) codes.add(code);
		// An error rustc gives without a code, unlike a leak, which is none.
		if (
			violation.rule === "returned borrow without lifetime" &&
			violation.returnSite &&
			violation.returnSite.code === null
		) {
			codes.add("uncoded");
		}
	}
	return [...codes].sort();
};

// The type each marker is written as, for the audit's tables.
/** @type {Map<string, string>} */
const MARKER_TYPES = new Map([
	["borrow", "Borrowed"],
	["borrowMut", "MutablyBorrowed"],
	["cell", "RefCell"],
	["move", "Owned"],
	["mut", "Mutable"],
	["once", "FnOnce"],
	["shared", "Rc"],
	["unsafe", "RawPointer"]
]);

/**
 * @param {string | null} kind a marker, as the tools spell it
 * @param {string | null} lifetime the lifetime written with it
 * @returns {string} the type it is written as and its lifetime, `Borrowed 'a`
 */
const markerLabel = (kind, lifetime) =>
	[kind && MARKER_TYPES.get(kind), lifetime].filter(Boolean).join(" ");

/**
 * @param {number} count how many
 * @param {string} noun what, singular
 * @returns {string} `1 object`, `3 objects`
 */
const plural = (count, noun) =>
	`${count} ${noun}${count === 1 ? "" : /(?:s|x|z|ch|sh)$/.test(noun) ? "es" : "s"}`;

/**
 * @param {Violation} violation what broke
 * @returns {string} what happened and how to fix it
 */
const describeViolation = ({
	nonExhaustive: switchStatement,
	mutable,
	ignoredError,
	override,
	dropUse,
	privateAccess,
	unassigned: unassignedBinding,
	removed,
	closure,
	drop,
	site,
	binding,
	loan,
	movable,
	fieldMove,
	iteration,
	borrow,
	returnSite,
	rule,
	objects,
	characters = 0
}) => {
	if (removed) {
		return removed.hint === null
			? removed.marker
			: `\`${removed.marker}\` is gone: ${removed.hint}`;
	}
	if (switchStatement) {
		const missing = switchStatement.missing
			.map((member) => `\`"${member}"\``)
			.join(", ");
		return `\`switch (${switchStatement.name})\` handles no case for ${missing} of the \`${switchStatement.declared}\` its JSDoc declares, and has no \`default\`; Rust's \`match\` must cover every value — add the cases, or a \`default\``;
	}
	if (mutable) {
		return `\`${mutable.name}\` is declared \`Mutable<T>\` but never needed it: nothing writes through it or calls a method through it that takes \`&mut self\`, which rustc warns about (\`unused_mut\`); drop the \`Mutable\``;
	}
	if (ignoredError) {
		return `\`${ignoredError.name}\` is never read: the error this callback is handed is dropped unseen, as an unused \`Result\` Rust warns about; handle it, or name it \`_${ignoredError.name}\` to ignore it on purpose`;
	}
	if (override) {
		const { method, overridden, base } = override;
		const index = method.parameters.findIndex(
			(parameter, at) => parameter !== overridden.parameters[at]
		);
		const difference =
			method.self === overridden.self
				? `takes parameter ${index + 1} as \`${
						method.parameters[index] || "nothing"
					}\` here but as \`${overridden.parameters[index] || "nothing"}\``
				: `takes \`${method.self}\` here but \`${overridden.self}\``;
		return `\`${method.name}\` ${difference} in \`${base.name}\` (${base.file}), the class it extends; an override keeps the signature it overrides, as an impl keeps its trait's`;
	}
	if (rule === "mutated shared" && site) {
		return `the \`Rc<T>\` value made here was changed ${times(
			objects
		)} through another of its owners — an alias, a parameter or something reached through it — but no owner may change an \`Rc\`'s data; put what changes in a \`RefCell<T>\` field`;
	}
	if (privateAccess) {
		const { name, kind } = privateAccess;
		const owner = /** @type {ClassFacts} */ (privateAccess.owner);
		return `\`${name}\` is a private ${kind} of \`${
			owner.name
		}\`, declared in ${owner.file}, and was reached from here ${times(
			objects
		)}, but Rust lets only its own module, here its folder, reach it; make it public — drop the \`_\` and document it — or move this use beside ${
			owner.file
		}`;
	}
	if (unassignedBinding) {
		const { name } = unassignedBinding;
		return `\`${name}\` was read ${times(
			objects
		)} before anything was assigned to it, but Rust reads a \`let\` only once every path has assigned it; assign it first, or declare \`let ${name} = undefined\` when it may stay unset, Rust's \`Option\``;
	}
	if (drop) {
		const what = `\`${drop.method}()\``;
		const isDispose = drop.method.startsWith("[");
		if (rule === "use after drop") {
			const called = dropUse ? `\`${dropUse.method}\` was called on ` : "";
			return `${called}an instance of \`${drop.className}\` ${
				dropUse ? "" : "was used "
			}${plural(objects, "time")} after its ${what} ran; a dropped value cannot be used`;
		}
		if (rule === "dropped twice") {
			return `${what} of \`${drop.className}\` ran again on the same instance ${plural(
				objects,
				"time"
			)}; a value is dropped once`;
		}
		return `${plural(objects, "instance")} of \`${
			drop.className
		}\` made during the run ${
			objects === 1 ? "was" : "were"
		} never dropped: ${what} did not run before ${
			objects === 1 ? "it was" : "they were"
		} let go of; call \`x${isDispose ? "" : "."}${drop.method}()\` when done with ${
			objects === 1 ? "it" : "them"
		}${
			isDispose
				? `, or declare ${objects === 1 ? "it" : "them"} with \`using\``
				: ""
		}`;
	}
	if (closure) {
		return `a closure made here was called ${plural(
			objects,
			"time"
		)} after \`${closure.owner}\` returned, but it borrows ${closure.captures
			.map((name) => `\`${name}\``)
			.join(", ")} from it; cast it \`/** @type {Move<F>} */ (…)\` to own ${
			closure.captures.length === 1 ? "it" : "them"
		}, as Rust's \`move ||\``;
	}
	if (returnSite) {
		const callee = `\`${returnSite.callee}\``;
		if (rule === "closure captures borrow") {
			return `${callee} returned a closure holding a parameter it only borrowed, ${plural(
				objects,
				"time"
			)}; name that parameter's lifetime on \`@returns\` (\`@param {Borrowed<T, "a">} p\`, \`@returns {Borrowed<U, "a">}\`) — Rust's \`impl Fn() + 'a\``;
		}
		if (returnSite.hint !== null) {
			return `${callee} handed back a borrowed parameter its \`@returns\` lifetime does not cover, ${plural(
				objects,
				"time"
			)}; ${returnSite.hint}`;
		}
		return returnSite.code === null
			? `${callee} handed back a parameter it only borrowed, ${plural(
					objects,
					"time"
				)}, but a method's result borrows from \`this\`; name the parameter's lifetime on \`@returns\` (\`@param {Borrowed<T, "a">} p\`, \`@returns {Borrowed<U, "a">}\`)`
			: `${callee} handed back one of its borrowed parameters, ${plural(
					objects,
					"time"
				)}, but with several none is implied; name the one it borrows from on \`@returns\` (\`@param {Borrowed<T, "a">} p\`, \`@returns {Borrowed<U, "a">}\`)`;
	}
	if (borrow) {
		const borrowed = borrow.result
			? `\`${borrow.owner}\` through \`${borrow.text}\``
			: `\`${borrow.text}\``;
		return `\`${borrow.name}\` borrows ${borrowed} until its last use, but ${[
			...borrow.by
		].join(", ")} meanwhile, ${plural(objects, "time")}; finish with \`${
			borrow.name
		}\` first, or copy what it needs`;
	}
	if (iteration) {
		return `\`${
			iteration.text
		}\` changed while a \`for…of\` loop over it was running, in ${plural(
			objects,
			"run"
		)}; the loop borrows it until it ends, as Rust's \`for x in &v\` does — collect the changes and apply them after the loop, or iterate a copy`;
	}
	if (fieldMove) {
		const from = fieldMove.fromThis
			? "`this` is only a reference (`&self`)"
			: "it is only borrowed";
		return `\`${fieldMove.destination}\` takes \`${
			fieldMove.text
		}\` by value ${plural(
			objects,
			"time"
		)}, but ${from}; borrow it instead — \`/** @type {Borrowed<T>} */ const ${
			fieldMove.destination
		}\` — as Rust's \`&${fieldMove.text.replace(/^this\./, "self.")}\``;
	}
	if (movable) {
		const advice =
			"a moved value cannot be used — use its new owner, or borrow with `/** @type {Borrowed<T>} */` instead of moving";
		if (objects === 0 && movable.staticUse) {
			const { line, column, destination } = movable.staticUse;
			return `\`${movable.name}\` is used at ${line}:${column} after its value moved to \`${destination}\`, on a path no run reached; ${advice}`;
		}
		const what = [...movable.destinations].join("; ");
		return `\`${movable.name}\` was used ${plural(
			objects,
			"time"
		)} after ${what}; ${advice}`;
	}
	if (binding) return describeBinding(binding, rule, objects);
	if (loan) {
		const callee = `\`${loan.callee}\``;
		const parameter = `\`${loan.parameter}\``;
		switch (rule) {
			case "mutated borrow":
				return `${callee} wrote through ${parameter} in ${plural(
					objects,
					"call"
				)}, but \`Borrowed<T>\` is read-only; type it \`MutablyBorrowed<T>\` or stop writing`;
			case "kept borrow":
			case "kept mutable borrow":
				return `${callee} kept ${plural(
					objects,
					"object"
				)} it only borrowed as ${parameter}; a borrow ends with the call — type it \`T\`, which takes it over, or let go of it`;
			case "called more than once":
				return `${callee} called ${parameter} ${plural(
					objects,
					"extra time"
				)}, but \`FnOnce<F>\` lets it run at most once per call`;
			case "mutable borrow of immutable": {
				// Rust's `&mut x` needs `let mut x` where `x` is declared.
				const sources = [...loan.immutableSources]
					.map((id) => {
						const binding = bindings[id];
						return `\`${binding.name}\` (${binding.file}:${binding.line})`;
					})
					.join(", ");
				return `${callee} borrowed ${parameter} mutably ${plural(
					objects,
					"time"
				)}, but the caller passes ${sources}, declared without \`Mutable<T>\`; type ${
					loan.immutableSources.size === 1 ? "it" : "them"
				} \`Mutable<T>\`, or borrow with \`Borrowed<T>\``;
			}
			case "conflicting borrow":
				return loan.kind === "move"
					? `${callee} took ownership of ${parameter} ${plural(
							objects,
							"time"
						)} while it was borrowed; a borrowed value cannot be moved`
					: `${callee} borrowed ${parameter} ${plural(
							objects,
							"time"
						)} while a conflicting borrow was live; \`MutablyBorrowed<T>\` must be the only borrow`;
			case "unreleased move":
				if (loan.implicit) {
					return `${plural(
						objects,
						"object"
					)} passed to ${callee} as ${parameter} ${
						objects === 1 ? "is" : "are"
					} still alive after dispose; an unannotated parameter takes ownership — type it \`@param {Borrowed<T>} ${
						loan.parameter
					}\` if ${callee} only uses it, or release ${
						objects === 1 ? "it" : "them"
					}`;
				}
				return `${plural(
					objects,
					"object"
				)} moved into ${callee} as ${parameter} ${
					objects === 1 ? "is" : "are"
				} still alive after dispose; the new owner must release ${
					objects === 1 ? "it" : "them"
				}, and the caller must not keep ${objects === 1 ? "it" : "them"}`;
		}
	}
	const where = site
		? `of ${site.allocated - site.loadAllocated} allocated here`
		: "";
	switch (rule) {
		case "strings held by static":
			return `the module-level container allocated here gained ${plural(
				objects,
				"string"
			)} (${plural(
				characters,
				"character"
			)}) during the run; Rust allows a \`static\` cache, but nothing ever lets them go — type it \`/** @type {Owned<T, "static">} */\` if that is intended`;
		case "held by static":
			return `${plural(objects, "object")} ${where} ${
				objects === 1 ? "is" : "are"
			} held by a module-level container after the run; Rust allows it (a \`static\` cache), but nothing ever lets ${
				objects === 1 ? "it" : "them"
			} go — type the container \`/** @type {Owned<T, "static">} */\` if that is intended`;
		case "leak":
			return `${plural(
				objects,
				"object"
			)} ${where} outlived the run, held by a closure, timer, listener or native code rather than a module-level container; release ${
				objects === 1 ? "it" : "them"
			}, declare what keeps ${
				objects === 1 ? "it" : "them"
			} \`/** @type {Owned<T, "static">} */\` if that is intended`;
		case "unreleased move":
			return `${plural(objects, "object")} ${where} ${
				objects === 1 ? "was" : "were"
			} moved but ${
				objects === 1 ? "is" : "are"
			} still alive after dispose; the new owner must release ${
				objects === 1 ? "it" : "them"
			}`;
		case "called more than once":
			return `a function ${where} was called ${plural(
				objects,
				"extra time"
			)}, but \`FnOnce<F>\` lets it run at most once`;
		case "freed static":
			return `${plural(objects, "object")} ${where} ${
				objects === 1 ? "was" : "were"
			} freed, but \`'static\` must live for the whole program`;
		default:
			return rule;
	}
};

/**
 * @param {number} count how often it ran
 * @returns {string} `3 times`, or where it never ran
 */
const times = (count) =>
	count === 0 ? "on a path no run reached" : plural(count, "time");

/**
 * @param {Binding} binding a binding written without the right to
 * @returns {string} why it may not be, as Rust would say
 */
const immutable = (binding) =>
	binding.moduleLevel
		? "a module's own binding is Rust's `static`, changed only behind `RefCell<T>`"
		: binding.kind === "parameter"
			? "what a parameter is lent is immutable unless its type is `MutablyBorrowed<T>`"
			: "a binding is immutable unless its type is `Mutable<T>`";

/**
 * @param {Binding} binding the binding
 * @param {Rule} rule what broke
 * @param {number} count how often
 * @returns {string} what happened and how to fix it
 */
const describeBinding = (binding, rule, count) => {
	const name = `\`${binding.name}\``;
	if (rule === "mutable static") {
		return `${name} is a module's own binding declared \`Mutable<T>\`, Rust's \`static mut\`, and was changed ${plural(
			count,
			"time"
		)} after its module loaded, which Rust allows only in \`unsafe\`; type it \`/** @type {RefCell<T>} */\` instead, a \`static\` behind a \`Mutex\``;
	}
	const methods = [...binding.mutableCalls.keys()]
		.map((method) => `\`${method}\``)
		.join(", ");
	if (binding.shared) {
		const how =
			rule === "mutable call on immutable"
				? `was used to call ${methods}, which ${
						binding.mutableCalls.size === 1 ? "takes" : "take"
					} \`&mut self\`,`
				: "was written through";
		return `${name} ${how} ${plural(
			count,
			"time"
		)}, but it holds an \`Rc<T>\` value, whose data no owner may change; put what changes in a \`RefCell<T>\` field`;
	}
	if (rule === "mutable call on immutable") {
		const fix =
			binding.kind === "parameter"
				? `type it \`@param {MutablyBorrowed<T>} ${binding.name}\` in the JSDoc of \`${binding.owner}\``
				: binding.destructured
					? `wrap the type of \`${binding.name}\` in \`Mutable<T>\` in the pattern's \`@type\``
					: `declare \`/** @type {${binding.moduleLevel ? "RefCell" : "Mutable"}<T>} */ ${binding.kind} ${binding.name}\``;
		return binding.kind === "self"
			? `\`${binding.owner}\` called ${methods}, which ${
					binding.mutableCalls.size === 1 ? "takes" : "take"
				} \`&mut self\`, ${plural(
					count,
					"time"
				)} through its \`&self\`; Ironclad infers \`&mut self\` from the writes and calls it sees, so make them in \`${
					binding.owner
				}\``
			: `\`${binding.name}\` was used to call ${methods}, which ${
					binding.mutableCalls.size === 1 ? "takes" : "take"
				} \`&mut self\`, ${plural(count, "time")}, but ${immutable(binding)}; ${fix}`;
	}
	if (binding.kind === "self") {
		return `\`this\` was written through ${times(count)} in \`${
			binding.owner
		}\`, but a method may only write \`this\` as Rust's \`&mut self\`; Ironclad infers \`&mut self\` from the writes and calls it sees, so make them in \`${
			binding.owner
		}\``;
	}
	// A module's own binding is Rust's `static`: safely changed only behind a `Mutex`.
	let fix = `declare \`/** @type {${binding.moduleLevel ? "RefCell" : "Mutable"}<T>} */ ${binding.kind} ${binding.name}\``;
	if (binding.kind === "parameter") {
		fix = `type it \`@param {MutablyBorrowed<T>} ${binding.name}\` in the JSDoc of \`${binding.owner}\``;
	} else if (binding.destructured) {
		fix = `wrap the type of \`${binding.name}\` in \`Mutable<T>\` in the pattern's \`@type\``;
	}
	switch (rule) {
		case "mutated immutable":
			return `${name} was written through ${times(
				count
			)}, but ${immutable(binding)}; ${fix}`;
		default:
			return rule;
	}
};

/**
 * @param {Violation} violation what broke
 * @returns {boolean} whether Rust allows it, so it is only reported to be seen
 */
const isWarning = (violation) =>
	// Safe Rust rejects no leak: whatever outlives the work is a `static`, leaked or in a cycle.
	violation.rule === "held by static" ||
	violation.rule === "strings held by static" ||
	violation.rule === "leak" ||
	// A lint: rustc warns, and compiles.
	violation.rule === "unused result" ||
	violation.rule === "unused mut";

/**
 * ESLint's stylish layout: problems grouped by file, one line each.
 * @param {AuditResult & { file: string | null }} result what to print; `file` limits it to one file, or to a directory when it ends in `/`
 * @returns {string} the problems, or an empty string when there are none
 */
const formatProblems = (result) => {
	/** @type {Map<string, { line: number, column: number, message: string, rule: string, severity: string }[]>} */
	const byFile = new Map();
	for (const violation of result.violations) {
		const entry = entryOf(violation);
		if (!entry || !inFileScope(result.file, entry.file)) continue;
		const problems = byFile.get(entry.file) || [];
		problems.push({
			line: entry.line,
			column: entry.column,
			message: describeViolation(violation),
			rule: violation.rule.replace(/ /g, "-"),
			// As rustc writes it: `error[E0382]`; what Rust allows is only a warning.
			severity: isWarning(violation)
				? "warning"
				: `error${rustCodes(violation)
						.map((code) => `[${code}]`)
						.join("")}`
		});
		byFile.set(entry.file, problems);
	}
	if (byFile.size === 0) return "";
	/** @type {string[]} */
	const lines = [];
	let total = 0;
	let warnings = 0;
	for (const file of [...byFile.keys()].sort()) {
		const problems =
			/** @type {{ line: number, column: number, message: string, rule: string, severity: string }[]} */ (
				byFile.get(file)
			).sort((a, b) => a.line - b.line || a.column - b.column);
		total += problems.length;
		warnings += problems.filter(
			(problem) => problem.severity === "warning"
		).length;
		lines.push(file);
		const rows = problems.map((problem) => [
			`  ${problem.line}:${problem.column}`,
			problem.severity,
			problem.message,
			problem.rule
		]);
		for (const row of alignColumns([["", "", "", ""], ...rows]).slice(1)) {
			lines.push(row);
		}
		lines.push("");
	}
	lines.push(
		`✖ ${plural(total, "problem")} (${plural(
			total - warnings,
			"error"
		)}, ${plural(warnings, "warning")})`
	);
	return lines.join("\n");
};

/**
 * Where each kind of check was instrumented, for coverage to tell which ran.
 * @returns {Map<string, { file: string, line: number, column: number }[]>} by kind
 */
const checkLocations = () => {
	/** @type {Map<string, { file: string, line: number, column: number }[]>} */
	const locations = new Map();
	locations.set("bindings", bindings);
	locations.set("borrows", [...borrows, ...loans]);
	locations.set("moves", [...movables, ...fieldMoves]);
	locations.set("allocations", sites);
	locations.set("loops", iterations);
	locations.set("closures", closures);
	locations.set("returns", returnSites);
	locations.set("private", privateAccesses);
	return locations;
};

module.exports = {
	STATIC_LIFETIME,
	alignColumns,
	alive,
	assigned,
	audit,
	auditGrowth,
	bindResult,
	bindings,
	borrow,
	borrowedCall,
	borrowedMove,
	borrowedPass,
	borrowedRead,
	borrowedWrite,
	called,
	caught,
	checkLocations,
	checkpoint,
	claim,
	closureCalled,
	count,
	defineBinding,
	defineBorrow,
	defineCell,
	defineCellRecord,
	defineClass,
	defineClosure,
	defineDrop,
	defineFieldMove,
	defineIgnoredError,
	defineIteration,
	defineLoan,
	defineMovable,
	defineMutable,
	defineNonExhaustive,
	definePrivateAccess,
	defineRemoved,
	defineReturn,
	defineSite,
	defineSource,
	defineStaticMove,
	defineUnassigned,
	dropRan,
	dropType,
	dropped,
	endFrame,
	endModule,
	enter,
	evaluate,
	formatAudit,
	formatGrowth,
	formatProblems,
	frame,
	initialized,
	into,
	isCell,
	isStaticMut,
	isWarning,
	iterate,
	leave,
	lent,
	literal,
	loans,
	mark,
	movables,
	moveField,
	moveFromThis,
	moveOut,
	mutableSelf,
	mutableVia,
	notDropped,
	noteWriteSite,
	once,
	onceSite,
	outlived,
	pass,
	privateField,
	reach,
	rebound,
	receiver,
	registerClass,
	returned,
	rustCodes,
	rustCodesOf,
	settle,
	sites,
	startModule,
	storedIn,
	take,
	track,
	unassigned,
	uninitialized,
	unwrap,
	use,
	usePath,
	via,
	violations,
	wrote
};
