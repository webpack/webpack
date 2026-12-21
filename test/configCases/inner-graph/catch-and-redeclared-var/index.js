import {
	importedVal,
	forVal,
	arrowVal,
	pureMaker,
	Base,
	dupVal,
	log,
	recordOuter,
	recordDup,
	importedImpure,
	importedImpureAndPure,
	importedImpureAfterTrue,
	noSideEffectsImport,
	unusedExport,
	pureUnused1,
	pureUnused2,
	pureUnused3,
	unusedFlags
} from "./dep";

function localRecord(tag) {
	log.push(tag);
	return tag;
}

let seenObj;
try {
	throw 1;
} catch (errObj) {
	var errObj = { ok: true };
	seenObj = errObj;
}

let seenImport;
try {
	throw 1;
} catch (errImport) {
	var errImport = importedVal;
	seenImport = errImport;
}

let seenFor;
try {
	throw 1;
} catch (errFor) {
	for (var errFor = forVal; false; ) {
		// empty
	}
	seenFor = errFor;
}

let seenArrow;
try {
	throw 1;
} catch (errArrow) {
	var errArrow = () => arrowVal;
	seenArrow = errArrow();
}

let seenPureCall;
try {
	throw 1;
} catch (errPure) {
	var errPure = /*#__PURE__*/ pureMaker(7);
	seenPureCall = errPure && errPure.x;
}

let seenClass;
try {
	throw 1;
} catch (errClass) {
	var errClass = class extends Base {
		static get tag() {
			return { ok: 1 };
		}
	};
	const instance = new errClass();
	seenClass = `${typeof instance.hello === "function" ? instance.hello() : "missing"}:${errClass.tag && errClass.tag.ok}`;
}

var sideErr = recordOuter();
let seenSideErr;
try {
	throw 1;
} catch (sideErr) {
	var sideErr = { ok: true };
	seenSideErr = sideErr && sideErr.ok;
}

// Impure call (false) followed by pure literal (true).
var dup = recordDup(dupVal);
var dup = 1;

// Local impure call (false) followed by pure object (true).
var localImpThenPure = localRecord("local-imp-then-pure");
var localImpThenPure = { x: 1 };

// Pure object (true) followed by local impure call (false).
var pureThenImp = { x: 1 };
var pureThenImp = localRecord("pure-then-imp");

// Deferred purity (imported call) followed by pure literal (true).
var dupImp = importedImpure();
var dupImp = 1;

// Deferred purity (impure import) followed by deferred purity (pure import).
var twoDeferred = importedImpureAndPure();
var twoDeferred = noSideEffectsImport();

// Pure literal (true) followed by deferred purity (impure import).
var trueThenDef = 1;
var trueThenDef = importedImpureAfterTrue();

// Unshadowed `var` inside `catch` and purely redeclared `var` stay tree-shaken.
try {
	throw 1;
} catch (other) {
	var unshadowed = { unused: unusedExport };
}
var bothPure = { a: pureUnused1 };
var bothPure = { b: pureUnused2 };
var bothDeferredPure = noSideEffectsImport(pureUnused3);
var bothDeferredPure = noSideEffectsImport();

it("keeps catch-shadowed var initializers across expressions, loops, functions, and classes", () => {
	expect(seenObj).toEqual({ ok: true });
	expect(seenImport).toBe(42);
	expect(seenFor).toBe("loop");
	expect(seenArrow).toBe(99);
	expect(seenPureCall).toBe(7);
	expect(seenClass).toBe("hi:1");
	expect(seenSideErr).toBe(true);
});

it("preserves impure initializers across all var redeclaration combinations", () => {
	expect(log).toEqual([
		"outer",
		"dup:kept",
		"local-imp-then-pure",
		"pure-then-imp",
		"impure",
		"deferred-and",
		"true-then-deferred"
	]);
});

it("still tree-shakes unshadowed catch vars and purely redeclared vars", () => {
	expect(unusedFlags).toEqual({
		unusedExport: false,
		pureUnused1: false,
		pureUnused2: false,
		pureUnused3: false
	});
});
