/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore defun

// What compression decided of the tree printed, which the printer reads. Only
// `syntax-compression-plugin.js` writes here, in regions named for its topics; a
// decision that becomes an edit of the tree goes (`docs/syntax.md`).

/** @import { MinifierVariable, TreeDefinition } from "./syntax-printer.js" */

/**
 * What compression decided that is no collection.
 * @typedef {object} Decisions
 * @property {Set<string> | null} builtInWrites the built-ins the program writes, `*` for any of them, null until one is asked about
 * @property {number} unwrappedFunction the function a program only calls, which prints as its statements, 0 for none
 * @property {boolean} unwrapsInBlock whether the statements of `unwrappedFunction` declare a `let`, `const` or class that stays, which a block then keeps out of the global scope
 * @property {boolean} writesBackticks whether every string of the program prints as a template, which deflate codes shorter beside lowercase letters
 * @property {Uint8Array} readFlags by name, the bits of `DISCOUNTED`, `DEAD_ZONE_READ`, `SETTLED_READ` and the like that hold for it: passes may mark the same read, so each adds its own until `resetDecisions` clears them all
 * @property {Uint8Array} goneNodes by node, 1 for a declaration going whole, whose text prints nowhere, and for what it holds, which is then not printed; 2 for a list's declarator, which may go so
 * @property {number} simpleGuards how many `if`s have no `else`
 * @property {boolean} loopAssignments whether a `for` holds an `if` testing an assignment
 * @property {boolean} answersWith whether the source holds a `with`
 * @property {Uint8Array} dropped by node, 1 for a declarator or function declaration that prints nothing, 2 for one that stays whatever reads it
 * @property {number} foundSize how many nodes the tree printed has: the arrays by node are longer where an earlier tree was bigger
 * @property {Uint8Array} keepsEffect by declarator, 1 where it goes but its value still runs, as a statement, 2 where that may be so: one of a `var`, `let` or `const` of a body
 * @property {Uint8Array} dropsWrite by assignment, 1 where nothing reads the name it sets: its value prints
 * @property {Map<number, number> | undefined} liftedCallOperands by operation printing one side alone, that side, noted before its text is taken
 * @property {Uint8Array} mergedExits by node, 1 for an `if` whose exit the next `if` leaves alike by, 2 for that next one
 * @property {Uint8Array} aliasesRead by declarator, 1 for an alias whose reads read the name it is set to, 2 for a function its one read prints
 */

/** @type {Decisions} */
const decisions = {
	builtInWrites: null,
	unwrappedFunction: 0,
	unwrapsInBlock: false,
	writesBackticks: false,
	readFlags: new Uint8Array(0),
	goneNodes: new Uint8Array(0),
	simpleGuards: 0,
	loopAssignments: false,
	answersWith: false,
	dropped: new Uint8Array(0),
	foundSize: 0,
	keepsEffect: new Uint8Array(0),
	dropsWrite: new Uint8Array(0),
	liftedCallOperands: undefined,
	mergedExits: new Uint8Array(0),
	aliasesRead: new Uint8Array(0)
};

// #region values

// A dropped branch and the dropped function holding it discount a read once.
const DISCOUNTED = 1;
// A read of a lexical binding before its declaration may throw.
const DEAD_ZONE_READ = 2;
// A read of a lexical binding known to follow its declaration.
const SETTLED_READ = 4;
// The forms `ifForm` finds, `conditionals` and `if_return`:
// `t?a:b` for `if(t)a;else b` and `return t?x:y` for `if(t)return x;return y`.
// `t&&e` for an `if` without `else` measured larger once gzipped.
const CONDITIONAL_FORM = 1;
// An `if` printing as `return t?a:b`.
const RETURN_FORM = 2;
// esbuild's `throw t?x:y` for `if(t)throw x;throw y` prints as the `return` one.
const THROW_FORM = 3;
// How a unary operator's value is read, as `unreadUnaryAt` finds it.
const UNARY_READ = 0;
// Unread where it prints bare: a statement, a sequence's item.
const UNARY_UNREAD = 1;
// Unread as a part of an array, object or call that goes.
const UNARY_UNREAD_PART = 3;
// #endregion

// #region argument moves

// By parameter a call passes a constant inlined at every read, the
// argument it passes, and by that argument the parameter, all printing
// nothing; by the one read of a function moved there, the function.
/** @type {Map<number, number>} */
const constantArguments = new Map();
// By argument of `constantArguments`, the parameter it is passed for.
/** @type {Map<number, number>} */
const passedConstants = new Map();
// The one read of a rest parameter passed nothing, which prints `[]`.
/** @type {Set<number>} */
const emptyRests = new Set();
// By the one read of a rest parameter passed only constants, the values
// of those, which it prints as an array: `[0]`.
/** @type {Map<number, (string | number | boolean | null)[]>} */
const wholeRests = new Map();
// The trailing arguments a call passes to parameters nothing reads.
/** @type {Set<number>} */
const trimmedArguments = new Set();
// The arguments a call passes to parameters nothing reads before one it
// keeps, which print as `0`.
/** @type {Set<number>} */
const zeroedArguments = new Set();
// By read, the function declaration it prints, printed before it.
/** @type {Map<number, number>} */
const defunReads = new Map();
// #endregion

// #region bodies

// The functions a statement of a program or function body calls in place,
// which print as a block of their statements, and those statements.
/** @type {Set<number>} */
const blockBodies = new Set();
// The statements calling a function of `blockBodies`, which print as its block.
/** @type {Set<number>} */
const blockStatements = new Set();
// Those of them whose function holds one statement declaring nothing,
// which prints bare.
/** @type {Set<number>} */
const bareBodies = new Set();
// Those of them an `if` before their statement prints as its body or
// `else`, which keep their braces.
/** @type {Set<number>} */
const bracedBodies = new Set();
// The functions they call, which print their statements bare.
/** @type {Set<number>} */
const soleBodies = new Set();
// The `return`s ending a function called in place, which print for what they run.
/** @type {Set<number>} */
const tailReturns = new Set();
// By call in place and the function it calls, the declarator it is the
// value of, which declares the one parameter before it, set to the argument.
/** @type {Map<number, number>} */
const declaredParams = new Map();
// By such call, the function it calls.
/** @type {Map<number, number>} */
const paramCallees = new Map();
// By loop, the parameter its head declares, the stateful regular expression that holds, and the name set to each match.
/** @type {Map<number, [number, number, number]>} */
const regexpLoops = new Map();
// #endregion

// #region branches

/** @type {Set<number>} discarded assignment guards inside those suffixes */
const guardedExitBodies = new Set();
// By `if` `sequencesExit` prints as `return t||(a,b),x`, its exit and the one
// after the expressions returning alike, which closes the parentheses first.
/** @type {Map<number, number>} */
const alikeOrExits = new Map();
// By `if` testing a boolean that `sequencesExit` prints as `return t||(a,y)`
// for `true`, or `return!t&&(a,y)` for `false`, the boolean it returned.
/** @type {Map<number, boolean>} */
const booleanOrExits = new Map();
// Of those exits, the ones after one expression printing bare past `||`.
/** @type {Set<number>} */
const bareAlikeOrTails = new Set();
// #endregion

// #region call folds

/** @type {Map<number, number>} fresh empty-array values projected to their sole read */
const projectedEmptyArrays = new Map();
// By name a loop's test sets for the function moved there, the value it sets.
/** @type {Map<number, number>} */
const predicateAssignments = new Map();
// By call of a function that only sets a property, the property's name.
/** @type {Map<number, string>} */
const propertyWrites = new Map();
// By call of `templateGetters`, the call it prints as.
/** @type {Map<number, number>} */
const templateInvocations = new Map();
// The calls passing nothing to a function declaration nothing writes
// that only returns a constant, which each prints as, `inline`.
/** @type {Map<number, string | number | boolean>} */
const constantCalls = new Map();
// Where a map is asked for, by call in `constantCalls`, the node its
// function returns, which the call printing that value maps to.
/** @type {Map<number, number>} */
const constantCallSources = new Map();
// The calls of such a function returning its first parameter, passed
// where any value prints bare, each with what it prints: that argument,
// 0 for `void 0` where it is passed nothing.
/** @type {Map<number, number>} */
const identityCalls = new Map();
// By chosen call, its returned expression, primitive operand, value and side.
/** @type {Map<number, [number, number, string | number | boolean | null, boolean]>} */
const binaryCalls = new Map();
// #endregion

// #region call values

// Of those, the names a reduced call's `var` declares, `hoistPrefixVars`'s.
/** @type {Set<TreeDefinition>} */
const hoistedPrefixVars = new Set();
// By name such a `var` declares, its declarator.
/** @type {Map<number, number>} */
const prefixVarDeclarators = new Map();
/** @type {Map<number, number>} first Boolean reads owning their reduced prefix assignment */
const reducedPrefixFirstReads = new Map();
// The object literals moved to a name a call reads a function off, by
// that call: printing as that function, the literal prints it alone.
/** @type {Map<number, number>} */
const movedPicks = new Map();
// The functions called once with nothing passed that print as the value
// they return, and those calls, `inline` of simple functions.
/** @type {Map<number, number>} */
const reducing = new Map();
// The expressions a reduced function runs before its `return`, printed
// with its value as one sequence where the call is.
/** @type {Map<number, number[]>} */
const reducedPrefixes = new Map();
// By call printing as the value its function returns, that function.
/** @type {Map<number, number>} */
const reducedCalls = new Map();
// By argument such a parameter prints, printing nothing where passed, that
// parameter.
/** @type {Map<number, number>} */
const passedArguments = new Map();
// By block `innerBody` reached in a reduced function's body, that function.
/** @type {Map<number, number>} */
const wrappedBlocks = new Map();
// By call of a function only declaring `var`s before its `return`, the
// function, which prints as an arrow taking them: `(t=>t&&t.c)(e.x)`.
/** @type {Map<number, number>} */
const arrowCalls = new Map();
// By those functions, what `arrowShape` found, and their statements and
// declarators, which print nothing of their own: the call and the arrow
// print their parts.
/** @type {Map<number, number[]>} */
const arrowShapes = new Map();
// The statements and declarators of the functions printing as an arrow, whose parts it prints itself.
/** @type {Set<number>} */
const arrowParts = new Set();
// #endregion

// #region cases

// A `break` ending a case that names a label of its `switch`, or a
// `continue` of the loop the `switch` is the body of: it leaves as a
// `break` of no label does.
/** @type {Set<number>} */
const switchOwnBreaks = new Set();
// By `switch` of a known value, the statements of it that print.
/** @type {Map<number, Set<number>>} */
const foldedSwitches = new Map();
// Cases after one a known `switch` surely matches: never tested nor
// jumped to, they print their statements only.
/** @type {Set<number>} */
const unlabeledCases = new Set();
// Each folded `switch` whose value is not known, which then runs it first.
/** @type {Set<number>} */
const testedSwitches = new Set();
// By folded `switch`, the tests run before its match whose value is known
// only by their last, each printed then for what it runs.
/** @type {Map<number, number[]>} */
const testedCases = new Map();
// Each block a folded `switch` runs that ends in its `break`, printed
// without that `break`.
/** @type {Set<number>} */
const cutFoldedBlocks = new Set();
// #endregion

// #region collapse

// By `if` with no `else`, the `return` or such `if` after it, and by
// that statement, the `if`: a chain `if_return` may print as one `return`.
/** @type {Map<number, number>} */
const returnPairs = new Map();
// By `return` or `throw` after an `if`, the `if` that takes it as its other branch.
/** @type {Map<number, number>} */
const returnedBy = new Map();
// By definition, how many of its references what prints nothing holds.
/** @type {Map<TreeDefinition, number>} */
const droppedReads = new Map();
// Returned `a?a:b` whose repeated private read is discounted before
// collapsing its declarator. Its OR spelling must survive that collapse.
/** @type {Set<number>} */
const returnedOrs = new Set();
// By read, the assignment or value of what a statement before it set,
// which it prints instead.
/** @type {Map<number, number>} */
const collapsed = new Map();
// The assignments of `collapsed`, whose values their reads print.
/** @type {Set<number>} */
const collapsedAssignments = new Set();
// The conditionals `x!=null?x.y:void 0` whose `x` a value folded into,
// which print as that value's optional chain.
/** @type {Set<number>} */
const chainedNulls = new Set();
// The `x!==null&&x!==void 0` whose `x` a value folded into, which print
// as that value's `!=null`: their right side, reading `x`, goes.
/** @type {Set<number>} */
const pairedNulls = new Set();
// The statements `x++` a read after takes, which prints `++x` there.
/** @type {Set<number>} */
const movedUpdates = new Set();
// The assignments of a statement's sequence a read after prints, which
// the sequence leaves out.
/** @type {Set<number>} */
const movedItems = new Set();
// #endregion

// #region collect

/** @type {Set<number>} guards beginning an exact terminal if/if/exit suffix */
const guardedExitSuffixes = new Set();
// Each optional call of a function written in place whose chain stands
// where any value but a sequence prints bare.
/** @type {Set<number>} */
const bareChainCalls = new Set();
// The `this` expressions that may throw so.
/** @type {Set<number>} */
const throwingThis = new Set();
// An async generator's returned values and bare return statements:
// returning a value awaits it, where a bare return takes fewer ticks.
/** @type {Set<number>} */
const awaitedReturns = new Set();
// Each `for` of a list whose test is known false, which runs its start alone.
/** @type {Set<number>} */
const deadLoopInits = new Set();
// The classes the walk found defined in code already strict.
/** @type {Set<number>} */
const strictClasses = new Set();
// By function called where it is written, that call.
/** @type {Map<number, number>} */
const inPlaceCalls = new Map();
// By function declaration's name, the declaration.
/** @type {Map<MinifierVariable, number>} */
const declaredFunctions = new Map();
// Those of them a declaration holding a comment declares, which it keeps.
/** @type {Set<MinifierVariable>} */
const commentedUndefined = new Set();
// By `typeof`, the type it gives: what its name holds is set, unchanged.
/** @type {Map<number, string>} */
const typeofKinds = new Map();
// Those of them printing their type, every read of their name one of them.
/** @type {Set<number>} */
const printedTypeofs = new Set();
// By loop comparing one member again and again, its function, that member and what it is read off.
/** @type {Map<number, { owner: number, member: number, receiver: number }>} */
const repeatedComparisonLoops = new Map();
/** @type {Map<number, string>} complete known string repetitions */
const contiguousStrings = new Map();
// By `delete`, the value it prints as, nothing its operand reads counted.
/** @type {Map<number, boolean>} */
const foldedDeletes = new Map();
// The function declarations a body or the program holds, not a block.
/** @type {Set<number>} */
const bodyFunctions = new Set();
// The sequences `void` takes, among `unreadValues`, its value read.
/** @type {Set<number>} */
const voidedSequences = new Set();
// The `!`s of an array literal running something, among `unreadValues`,
// printing what it runs then `!1`, as `![1,f()]` is `(f(),!1)`.
/** @type {Set<number>} */
const negatedArrays = new Set();
/** @type {Set<number>} direct references repeating an unbound-call prefix */
const unboundReferenceRuns = new Set();
// #endregion

// #region constant names

// By definition, the value of each constant noted, which a later one's
// value may fold.
/** @type {Map<MinifierVariable, string | number | boolean | null>} */
const constantValues = new Map();
// Where a map is asked for, by definition in `constantValues`, the node its
// value is read from, which each read printing that value maps to.
/** @type {Map<MinifierVariable, number>} */
const constantSources = new Map();
// By definition in `inlined`, the regular expression `unsafe_regexp` prints
// at each read; `g` and `y` ones keep their state, so stay.
/** @type {Map<MinifierVariable, number>} */
const regExpConstants = new Map();
// By name set once to what may fold, its declarator.
/** @type {Map<MinifierVariable, number>} */
const constantDeclarators = new Map();
// By `a^=1` of a name nothing else reads, set once to a known primitive,
// the value it prints: `reduce_vars` and `evaluate` of it.
/** @type {Map<number, string | number | boolean>} */
const foldedWrites = new Map();
// By a final returned += of a private local, its proven initial value and
// source literal. Its RHS remains an ordinary read or update.
/** @type {Map<number, { value: string | number | boolean | null, source: number }>} */
const returnedKnownLefts = new Map();
// #endregion

// #region constants

// The built-in calls answering `undefined`, as `"a".at(1)` does.
/** @type {Set<number>} */
const undefinedAnswers = new Set();
// #endregion

// #region dropping

// The `a=x,a` a `return` returns, printed as `a=x` with its read uncounted.
/** @type {Set<number>} */
const returnedWrites = new Set();
// The updates of a name only they reference, which run nothing.
/** @type {Set<number>} */
const deadUpdates = new Set();
// By `if` merged with the one after it leaving alike, that one.
/** @type {Map<number, number>} */
const mergedNext = new Map();
// The same, kept past the walk so a later `.length` still finds the function.
/** @type {Map<MinifierVariable, number>} */
const keptDeclaredFunctions = new Map();
// The compared calls that return an object.
/** @type {Set<number>} */
const objectCalls = new Set();
// The declarators of a `var` past a statement always leaving its list,
// which declare their names and never set them.
/** @type {Set<number>} */
const deadInits = new Set();
// #endregion

// #region flow

/** @type {Map<number, number>} by guard, -1 for its partner, 0 for fallthrough, else the final expression statement */
const implicitReturns = new Map();
/** @type {Set<number>} expression statements completing a planned return chain */
const implicitReturnTails = new Set();
// By `if` whose body ends leaving its function or loop pass, the one
// statement after it, which prints as its `else`, the exit going.
/** @type {Map<number, number>} */
const exitElses = new Map();
// By `for` of `deadLoopInits` whose test runs something, the names its
// body declares, which a `var` declares still.
/** @type {Map<number, number[]>} */
const testedLoops = new Map();
// Those of `testedLoops` whose test runs nothing, which prints nothing.
/** @type {Set<number>} */
const pureTestedLoops = new Set();
// By `try` of `emptyTries`, the names its `catch` declares with `var`.
/** @type {Map<number, number[]>} */
const triedVars = new Map();
// The last `if` of each such run ending its function or loop, whose exit
// went: the run prints as its tests alone.
/** @type {Set<number>} */
const testedChains = new Set();
// By comparison with `false` leaving a loop, paired with one leaving a
// `for-in`, the parameter whose method it calls.
/** @type {Map<number, MinifierVariable>} */
const pairedCallbackExits = new Map();
// By loop, the `if(x)break` opening its body, whose `!x` joins its test.
/** @type {Map<number, number>} */
const breakTests = new Map();
// By `if` of `breakTests` opening a run of them, `noteBreakRun`'s run.
/** @type {Map<number, number[]>} */
const breakRuns = new Map();
// By loop of `breakTests`, the expression statements before its `if`,
// which print in its test as a sequence before `!x`.
/** @type {Map<number, number[]>} */
const breakLeads = new Map();
// The statements of `breakLeads`, printing nothing in place.
/** @type {Set<number>} */
const leadStatements = new Set();
// The `return`s ending a function of what is `undefined` anyway, which print
// as what they run.
/** @type {Set<number>} */
const voidTails = new Set();
// The `if`s of `breakTests`, which print nothing, their test left for the loop.
/** @type {Set<number>} */
const breakIfs = new Set();
// By `if` of `breakTests` with an `else`, the branch other than the `break`,
// which prints in its place.
/** @type {Map<number, number>} */
const breakElses = new Map();
// Those of them whose `else` is the `break`, looping while their test holds.
/** @type {Set<number>} */
const elseBreakIfs = new Set();
// Each `try` whose block is empty, which prints as its `finally`.
/** @type {Set<number>} */
const emptyTries = new Set();
// Those of them a `var` declares whose declaration goes, each read
// printing `undefined`, `reduce_vars`.
/** @type {Set<MinifierVariable>} */
const voidedVars = new Set();
// By `if` whose test is known, the branch it prints as.
/** @type {Map<number, number>} */
const keptBranches = new Map();
// By `if` whose test's truth is known though it runs something, the
// branch printing after it, 0 for none.
/** @type {Map<number, number>} */
const testedBranches = new Map();
// By `if` whose known test drops a branch declaring `var`s, those names.
/** @type {Map<number, number[]>} */
const hoistedFromDropped = new Map();
// By `if` of a false test that runs something, the `var`s its branch still declares.
/** @type {Map<number, number[]>} */
const falseHoistedTests = new Map();
// By `if` whose test's truth is known though it runs something, the branch
// it prints after its test, 0 for none.
/** @type {Map<number, number>} */
const knownTests = new Map();
// #endregion

// #region null checks

// Native MIN_VALUE reads paired with a preceding MAX_VALUE call.
/** @type {Set<number>} */
const pairedNumberBounds = new Set();
// The updates before another of the same name, which print as one.
/** @type {Set<number>} */
const pairedPostfixUpdates = new Set();
// By conditional `(x=f())!=null?x:y` printing as `f()??y`, `x` read nowhere
// else, the branch reading `x`.
/** @type {Map<number, number>} */
const nullishAssignees = new Map();
// The conditionals `(x=f())!=null?x.y:void 0` printing as `f()?.y`, whose
// reads of `x` went: no other form may print them.
/** @type {Set<number>} */
/** @type {Map<number, [number, number, number, number]>} */
const chainedAssignees = new Map();
// By test of a chain, the assignment of the name it reads through another.
/** @type {Map<number, number>} */
const indirectChainedAssignees = new Map();
// #endregion

// #region object reads

// By read of a function moved there to be called, the function.
/** @type {Map<number, number>} */
const movedCallees = new Map();
// `undefined` and `Infinity`, where a computed key reads one of them.
/** @type {Set<string>} */
const bracketedKeys = new Set();
// By member of an inlined object a call reads, the function it prints.
/** @type {Map<number, number>} */
const calledElements = new Map();
// `hoist_props` of a folded object read at one other key alone:
// by literal, the value its name now holds, and the names reading it.
/** @type {Map<number, number>} */
const splitValues = new Map();
// The constants a read prints the name of, the value no shorter.
/** @type {Set<MinifierVariable>} */
const keptForSize = new Set();
// The definitions whose value goes where code may give it a getter: handed
// on, read bare, or the `this` of a member called or written.
/** @type {Set<TreeDefinition>} */
const handedObjects = new Set();
// By read, the value `foldStraightValues` found it prints.
/** @type {Map<number, string | number | boolean | null>} */
const straightReads = new Map();
// By member read of an object that goes, the value it prints.
/** @type {Map<number, number>} */
const projectedMembers = new Map();
// By function a single read prints, that read; by read, the function's
// text and the codes it opens and ends with.
/** @type {Map<number, number>} */
const movedReads = new Map();
// By the value of each of those `var`s, its function.
/** @type {Map<number, number>} */
const defaultedValues = new Map();
// The values of those `var`s that print as parameters with no default.
/** @type {Set<number>} */
const plainParams = new Set();
// #endregion

// #region straight

// What each built-in call asked about answered first, `null` where it
// stays a call: a later answer could differ once more names are known.
/** @type {Map<number, string | number | boolean | null | undefined>} */
const foldedCalls = new Map();
// How long each call `foldedCalls` answers prints, from its parts' values
// rather than its source, so the same call folds however it is spelled.
/** @type {Map<number, number>} */
const foldedCallSizes = new Map();
// #endregion

// #region unread

// By array or object nobody reads, the parts of it that print, null where
// it prints whole.
/** @type {Map<number, number[] | null>} */
const unreadParts = new Map();
// The spreads of objects nobody reads that print as `({...x})` among
// `unreadParts`, not the array spreads printing them in `[]`.
/** @type {Set<number>} */
const objectSpreadParts = new Set();
// #endregion

// #region unread notes

// Functions called where nothing reads the call, printing as what their
// statements run, and those statements.
/** @type {Set<number>} */
const unreadBodies = new Set();
// The `if`s of those bodies running one expression, printing `t&&x`.
/** @type {Set<number>} */
const unreadGuards = new Set();
// By such call, each parameter its body writes and the value passed for
// it: the function around the call declares it, set first to that value.
/** @type {Map<number, number[]>} */
const hoistedParams = new Map();
// By the body of a function around such a call, those parameters, which
// a `var` ending it declares; none of those functions prints elsewhere.
/** @type {Map<number, number[]>} */
const hoistedVars = new Map();
// The calls of those, statements of their own, whose parameters went unread
// once the walk was done, their reads printing nothing.
/** @type {Set<number>} */
const settledCalls = new Set();
// Functions read only by one call nothing reads, each with that call.
/** @type {Map<number, number>} */
const unreadReturns = new Map();
// The statements of `unreadBodies`, which print in the call's place.
/** @type {Set<number>} */
const unreadStatements = new Set();
// Those calls whose value is read, printing as `void` of what they run,
// each with the function it runs.
/** @type {Map<number, number>} */
const voidedCalls = new Map();
// The `&&` and `||` right of an `||` nobody reads, which nobody reads either.
/** @type {Set<number>} */
const unreadRights = new Set();
// The `&&` and `||` whose left side the walk knew decides for the right,
// which print that right alone, however the printer knows the left then.
/** @type {Set<number>} */
const keptRights = new Set();
// Those whose left side the walk knew decides alone, which print that left so.
/** @type {Set<number>} */
const keptLefts = new Set();
// Each last of a sequence, and what `void` or `!` takes, whose value a
// statement leaves unread.
/** @type {Set<number>} */
const unreadValues = new Set();
// Each member read off an object or array literal nobody reads, printing
// as its computed key alone.
/** @type {Set<number>} */
const keyOnlyMembers = new Set();
// Each template a statement leaves unread, which prints what its parts
// run and convert.
/** @type {Set<number>} */
const unreadTemplates = new Set();
// The reads before `||` or `??` of a `var` nothing has written yet, as
// TypeScript writes an enum, which fold as `undefined`.
/** @type {Set<number>} */
const unsetReads = new Set();
// #endregion

// What `startDecisions` empties.
/** @type {{ clear(): void }[]} */
const STARTED = [
	pairedPostfixUpdates,
	nullishAssignees,
	chainedAssignees,
	indirectChainedAssignees,
	movedReads,
	collapsed,
	passedArguments,
	collapsedAssignments,
	chainedNulls,
	pairedNulls,
	arrowCalls,
	arrowShapes,
	arrowParts,
	movedUpdates,
	movedItems,
	defunReads
];

/**
 * Forgets what the last print noted, before another one starts.
 * @returns {void}
 */
const startDecisions = () => {
	for (const collection of STARTED) collection.clear();
	decisions.builtInWrites = null;
};

// What `resetDecisions` empties.
/** @type {{ clear(): void }[]} */
const FOUND = [
	guardedExitSuffixes,
	guardedExitBodies,
	pairedNumberBounds,
	blockBodies,
	movedPicks,
	blockStatements,
	bareBodies,
	bracedBodies,
	soleBodies,
	declaredParams,
	paramCallees,
	unreadGuards,
	hoistedParams,
	hoistedVars,
	hoistedPrefixVars,
	reducedPrefixFirstReads,
	prefixVarDeclarators,
	tailReturns,
	constantArguments,
	passedConstants,
	trimmedArguments,
	zeroedArguments,
	movedCallees,
	unreadBodies,
	settledCalls,
	unreadReturns,
	unreadValues,
	voidedSequences,
	negatedArrays,
	keyOnlyMembers,
	unreadRights,
	keptLefts,
	keptRights,
	unreadTemplates,
	unreadStatements,
	voidedCalls,
	droppedReads,
	returnedWrites,
	constantCalls,
	projectedMembers,
	predicateAssignments,
	regexpLoops,
	propertyWrites,
	templateInvocations,
	constantCallSources,
	identityCalls,
	binaryCalls,
	commentedUndefined,
	typeofKinds,
	printedTypeofs,
	repeatedComparisonLoops,
	contiguousStrings,
	foldedDeletes,
	voidedVars,
	bodyFunctions,
	objectCalls,
	deadUpdates,
	straightReads,
	defaultedValues,
	plainParams,
	constantValues,
	constantSources,
	regExpConstants,
	constantDeclarators,
	projectedEmptyArrays,
	wholeRests,
	emptyRests,
	calledElements,
	keptForSize,
	unsetReads,
	deadInits,
	handedObjects,
	throwingThis,
	bracketedKeys,
	awaitedReturns,
	returnPairs,
	implicitReturns,
	implicitReturnTails,
	bareChainCalls,
	returnedBy,
	reducing,
	reducedPrefixes,
	reducedCalls,
	foldedCalls,
	foldedCallSizes,
	undefinedAnswers,
	keptBranches,
	testedBranches,
	hoistedFromDropped,
	unboundReferenceRuns,
	falseHoistedTests,
	knownTests,
	exitElses,
	emptyTries,
	deadLoopInits,
	testedLoops,
	pureTestedLoops,
	triedVars,
	alikeOrExits,
	bareAlikeOrTails,
	booleanOrExits,
	mergedNext,
	testedChains,
	unreadParts,
	objectSpreadParts,
	breakTests,
	pairedCallbackExits,
	breakRuns,
	breakLeads,
	leadStatements,
	breakIfs,
	elseBreakIfs,
	voidTails,
	breakElses,
	foldedSwitches,
	unlabeledCases,
	testedSwitches,
	testedCases,
	cutFoldedBlocks,
	inPlaceCalls,
	wrappedBlocks,
	foldedWrites,
	returnedKnownLefts,
	returnedOrs,
	splitValues,
	switchOwnBreaks
];

/**
 * Forgets what was found of the tree printed last, whose node numbers another tree reads as its own.
 * @param {number} size how many nodes the tree printed now has
 * @returns {void}
 */
const resetDecisions = (size) => {
	for (const collection of FOUND) collection.clear();
	if (decisions.dropped.length < size) {
		decisions.dropped = new Uint8Array(size);
	} else {
		decisions.dropped.fill(0, 0, decisions.foundSize);
	}
	if (decisions.aliasesRead.length < size) {
		decisions.aliasesRead = new Uint8Array(size);
	} else {
		decisions.aliasesRead.fill(0, 0, decisions.foundSize);
	}
	if (decisions.keepsEffect.length < size) {
		decisions.keepsEffect = new Uint8Array(size);
	} else {
		decisions.keepsEffect.fill(0, 0, decisions.foundSize);
	}
	if (decisions.dropsWrite.length < size) {
		decisions.dropsWrite = new Uint8Array(size);
	} else {
		decisions.dropsWrite.fill(0, 0, decisions.foundSize);
	}
	if (decisions.mergedExits.length < size) {
		decisions.mergedExits = new Uint8Array(size);
	} else {
		decisions.mergedExits.fill(0, 0, decisions.foundSize);
	}
	if (decisions.readFlags.length < size) {
		decisions.readFlags = new Uint8Array(size);
	} else {
		decisions.readFlags.fill(0, 0, decisions.foundSize);
	}
	if (decisions.goneNodes.length < size) {
		decisions.goneNodes = new Uint8Array(size);
	} else {
		decisions.goneNodes.fill(0, 0, decisions.foundSize);
	}
	decisions.simpleGuards = 0;
	decisions.loopAssignments = false;
	decisions.unwrappedFunction = 0;
	decisions.unwrapsInBlock = false;
	decisions.writesBackticks = false;
	decisions.answersWith = false;
	if (decisions.liftedCallOperands !== undefined) {
		decisions.liftedCallOperands.clear();
	}
	decisions.foundSize = size;
};

module.exports = {
	CONDITIONAL_FORM,
	DEAD_ZONE_READ,
	DISCOUNTED,
	RETURN_FORM,
	SETTLED_READ,
	THROW_FORM,
	UNARY_READ,
	UNARY_UNREAD,
	UNARY_UNREAD_PART,
	alikeOrExits,
	arrowCalls,
	arrowParts,
	arrowShapes,
	awaitedReturns,
	bareAlikeOrTails,
	bareBodies,
	bareChainCalls,
	binaryCalls,
	blockBodies,
	blockStatements,
	bodyFunctions,
	booleanOrExits,
	bracedBodies,
	bracketedKeys,
	breakElses,
	breakIfs,
	breakLeads,
	breakRuns,
	breakTests,
	calledElements,
	chainedAssignees,
	chainedNulls,
	collapsed,
	collapsedAssignments,
	commentedUndefined,
	constantArguments,
	constantCallSources,
	constantCalls,
	constantDeclarators,
	constantSources,
	constantValues,
	contiguousStrings,
	cutFoldedBlocks,
	deadInits,
	deadLoopInits,
	deadUpdates,
	decisions,
	declaredFunctions,
	declaredParams,
	defaultedValues,
	defunReads,
	droppedReads,
	elseBreakIfs,
	emptyRests,
	emptyTries,
	exitElses,
	falseHoistedTests,
	foldedCallSizes,
	foldedCalls,
	foldedDeletes,
	foldedSwitches,
	foldedWrites,
	guardedExitBodies,
	guardedExitSuffixes,
	handedObjects,
	hoistedFromDropped,
	hoistedParams,
	hoistedPrefixVars,
	hoistedVars,
	identityCalls,
	implicitReturnTails,
	implicitReturns,
	inPlaceCalls,
	indirectChainedAssignees,
	keptBranches,
	keptDeclaredFunctions,
	keptForSize,
	keptLefts,
	keptRights,
	keyOnlyMembers,
	knownTests,
	leadStatements,
	mergedNext,
	movedCallees,
	movedItems,
	movedPicks,
	movedReads,
	movedUpdates,
	negatedArrays,
	nullishAssignees,
	objectCalls,
	objectSpreadParts,
	pairedCallbackExits,
	pairedNulls,
	pairedNumberBounds,
	pairedPostfixUpdates,
	paramCallees,
	passedArguments,
	passedConstants,
	plainParams,
	predicateAssignments,
	prefixVarDeclarators,
	printedTypeofs,
	projectedEmptyArrays,
	projectedMembers,
	propertyWrites,
	pureTestedLoops,
	reducedCalls,
	reducedPrefixFirstReads,
	reducedPrefixes,
	reducing,
	regExpConstants,
	regexpLoops,
	repeatedComparisonLoops,
	resetDecisions,
	returnPairs,
	returnedBy,
	returnedKnownLefts,
	returnedOrs,
	returnedWrites,
	settledCalls,
	soleBodies,
	splitValues,
	startDecisions,
	straightReads,
	strictClasses,
	switchOwnBreaks,
	tailReturns,
	templateInvocations,
	testedBranches,
	testedCases,
	testedChains,
	testedLoops,
	testedSwitches,
	throwingThis,
	triedVars,
	trimmedArguments,
	typeofKinds,
	unboundReferenceRuns,
	undefinedAnswers,
	unlabeledCases,
	unreadBodies,
	unreadGuards,
	unreadParts,
	unreadReturns,
	unreadRights,
	unreadStatements,
	unreadTemplates,
	unreadValues,
	unsetReads,
	voidTails,
	voidedCalls,
	voidedSequences,
	voidedVars,
	wholeRests,
	wrappedBlocks,
	zeroedArguments
};
