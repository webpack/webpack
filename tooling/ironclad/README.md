# ironclad — allocation lifetime tooling

`instrument.js` walks a source with webpack's own `JavascriptSourceProcessor`,
resolves its bindings with `analyzeScope`, both reached through the
`lib/javascript/syntax.js` facade, and wraps each allocation in a call that registers
it with a `FinalizationRegistry`, so a run reports which allocation sites
produce objects the collector never reclaims.

**Status: experimental.** Covered by `test/unitCases/tooling/ironclad.unittest.js`.
CI runs its [`--leaks`](#finding-leaks) over `lib/` and nothing else of it.

```sh
node tooling/ironclad/instrument.js --run <entry> [--details] [--coverage]   # `--expose-gc` optional
node tooling/ironclad/instrument.js --run <entry> --leaks   # only what grows
node tooling/ironclad/instrument.js --run <entry> --no-cache   # instrument every file again
node tooling/ironclad/instrument.js --emit <file>     # just show the transform
```

`--run` hooks `require` and `import`, loads the entry, awaits its export when that is a
function, then collects and prints the table. `--include <dir>` widens which
files are instrumented; it defaults to the entry's directory.

Each instrumented file is kept in `node_modules/.cache/ironclad/`, so checking a
build of webpack takes about 18 seconds the first time, and 5 from there on.

## The cache

`instrument.js` and `lint.js` keep what they find by content, never by time: a
fresh checkout finds what the last one left. What is found in a file depends on
others, so each is kept by:

| what                                                                     | a change costs                                     |
| ------------------------------------------------------------------------ | -------------------------------------------------- |
| its own source                                                           | that file                                          |
| the outline of every file: comments, signatures, constructors, constants | every file                                         |
| which methods it names write `this`, of the files it requires            | the files naming one that starts or stops doing so |
| this tool, and the parser it runs on                                     | every file                                         |

So an edit within a method's body costs one file, and reading again what that
file and those requiring it reach: after one to `Compilation.js`, linting `lib/`
takes 20 seconds, where it takes 50 without the cache and 1 with no edit. `--no-cache` leaves the cache
alone.

## Linting

```sh
node tooling/ironclad/lint.js <file or directory>… [--root <dir>] [--no-cache]
```

checks files against [`SUBSET.md`](./SUBSET.md), several at once, without running
them. `--root` is the directory whose files they may require, `lib/` by default.

## Finding leaks

`--leaks` asks one question: does the same work leave more behind each time? It
runs the entry once, so that what loads or caches on first use is there, then
three times more, and fails on each allocation every one of those left more of:

```text
Compilation.js:5927:16  error  ObjectExpression: 1, 1, 1 more left after each run of the same work; something keeps them  leak
```

It only counts allocations. Borrows and moves are not checked, and annotations
are not read, so it takes hardly longer than the work itself.

`yarn test:allocation-leaks` runs it over `lib/`, as the `allocation-leaks` CI
job does. Each workload of `test/helpers/leakWorkload.js` gets its own process:
every CSS, HTML, XML, JavaScript and Markdown fixture, then example projects
built and closed (`build`) or kept open and rebuilt (`rebuild`). Name one to run
it alone: `yarn test:allocation-leaks css`.

It misses a leak that no workload reaches, one that grows in only some of the
runs, and what a worker, a string or a dependency keeps.

## Compiling to WebAssembly

`compile.js` compiles ironclad's subset to WebAssembly, with Binaryen as the
backend. `instantiate.js` runs what it compiled, and loads none of the compiler. It refuses a file that breaks a rule of [`SUBSET.md`](./SUBSET.md),
then lowers each top-level function to a control-flow graph of basic blocks,
typed by `checkNumbers`, which Binaryen's Relooper turns into structured code.
It compiles numbers, `boolean`, `if`, `while`, `do…while`, `for`, `break`,
`continue`, `return`, `switch` (a `br_table` for dense integer cases), `?:`, calls between the file's functions (recursion
included) and top-level constants holding a literal; anything
else is refused with its location. A program links every file it requires
with a relative path into one module, each file's functions named behind its
path. A file can `require` the memory
intrinsics of `memory.js`; `heap.js`, the allocator, is written with them in
the subset: size-class free lists over a bump pointer, an 8-byte header per
block, a live count `liveBlocks()` reports, and a trap on a double release.
A program that uses typed arrays (`Uint8Array`, `Int32Array`, `Uint32Array`)
gets `heap.js` compiled in under `ironclad.heap.*` names, and exports
`ironclad.liveBlocks`: each array is bounds-checked and released when its
owner's scope ends. Strings are reference counted, one byte per character when
they fit, with `strings.js` compiled in as `heap.js` is; literals sit in a data
segment before the heap. An exported function may return an instance, which JavaScript reads through a facade over its memory, its typed arrays as views; it may take and return strings;
`instantiate` copies them in and out through one `Buffer` over memory, made again after it grows. `Array<T>` owns its items, with `arrays.js` compiled
in: per element type drop glue releases strings, drops instances and frees
nested arrays. `Map<K, V>` and `Set<T>` are insertion-ordered hash tables
from `maps.js`, owning their keys and values the same way; a top-level table of
literals is built once when the program starts. `for…of` walks arrays, strings, maps
and sets, lending each for its body, so changing one inside its own loop gets
rustc's E0502 or E0506. The runtime files are checked once per process while their sources
stay the same, and a program keeps only the runtime functions its exports and
start function reach. Top-level code runs once, in the start function: constants fold,
object literals of constants are enums, arrow functions are functions, and a
typed array table can be filled by a loop there. A class field may hold a string, and an owned field may be
`T | undefined`, a pointer that is null for `undefined`. A class may extend another: an overridden method is
called through a dispatch function on the instance's class id, as a vtable does. A
regular expression of one ASCII character class compiles to a scan; any other
runs in `regexps.js`, a backtracking matcher compiled in from the subset. An
object a host passes in, such as a tokenizer's callbacks, is a handle whose
properties are host imports; `lib/html/syntax-tokenizer.js` compiles whole. A top-level `class` compiles to a fixed layout: fields from
its constructor, methods taking `this` first; an instance is owned like an
array, and returning one moves it to the caller. Moves and borrows are checked on every
path of each function's control-flow graph, with rustc's codes (E0382, E0499,
E0502, E0505, E0507, E0594, E0596): see [`SUBSET.md`](./SUBSET.md#ownership). A
`[Symbol.dispose]()` method runs where the program calls it, as Rust's `drop(x)`,
and where a `using` declaration's block ends, on every exit, as Rust drops a
local; one neither called nor `using` on some path is `drop-missed`. `compare` reports any block a compiled
program leaves live. `instantiate` returns the exports as
JavaScript sees them: a `boolean` as `true` or `false`, a `u32` unsigned. Every module is validated;
`compile` also runs Binaryen's optimizer
at `-O3` on every module. `compile(…, { sourceMap: true })` also returns a source map
from the module's offsets to each statement's line, for mapping a profiler's
samples back to the source. `measure-html.js` times the compiled HTML tokenizer against Node.js;
`measure-parsers.js` measures each compiled parser's time and peak memory.
`html-parser.js` is the HTML parser compiled behind the API of
`lib/html/syntax-parser.js`: `loadHtmlParser()` gives its exports with
`parseHtml` and `tokenize` running in WebAssembly, and its path `A` reading the
tree through views over the module's memory; `html-parser-entry.js` is what it
compiles. A trap ends that instance, and the next call gets a fresh one.
`css-parser.js` does the same for `lib/css/syntax-parser.js`: `loadCssParser()`
gives its exports with the `parseA*` entry points running in WebAssembly on a
source string, from `css-parser-entry.js`. `js-parser.js` does the same for
`lib/javascript/syntax-parser.js`: `loadJsParser()` gives its exports with
`parseProgram` running in WebAssembly, from `js-parser-entry.js`; the tree's
values are copied once a parse, and the regular expressions and BigInt literals compiled
code builds none of are built there, as on Node.js. It reads
TypeScript both ways, `typescript: "strip"` and `typescript: true`, as on Node.js.

```sh
node tooling/ironclad/compile.js <file> -o <module.wasm>
```

Number types come from `ironclad.d.ts`: `i8`, `i16`, `i32`, `i64`, `u8`, `u16`,
`u32`, `u64`, `isize`, `usize`, `f32`, `f64` and `NonZeroI32`, brought in with
`/** @import { i32 } from ".../tooling/ironclad/ironclad" */`. TypeScript reads
each as `number` (`bigint` for the 64-bit integers); `typecheck.js` reads the
name each declaration is written with, through `@typedef` and `@import`, and
reads a plain `number` as `f64`.

As in Rust, a length, offset or index is `usize`, and one that may be `-1` for
none is `isize`; any other whole number, a node's id, a flag or a character, is
`i32`. All three are 32 bits wide here, and a native binary may widen the first
two. `sizes.js` keeps them apart: what may be negative is tested or cast before
it goes to a `usize`.

```js
/** @returns {isize} where the first `a` is, -1 for none */
const find = (text) => text.indexOf("a");

const at = find(text);
text.charCodeAt(at); // takes any number
skip(text, at); // refused where `skip` takes a `usize`: `at` may be -1
if (at !== -1) skip(text, at); // fine
skip(text, /** @type {usize} */ (at)); // Rust's `at as usize`
```

`compare.js` tests the compiler against Node.js: `compare(file, calls)` runs
each call on the program loaded as JavaScript and compiled, and returns every
call whose result or thrown error differs; `formatMismatch` prints both sides,
such as `gcd(12, 18): JavaScript 6, compiled 0`.

[`SUBSET.md`](./SUBSET.md) lists the subset's rules; `checkSubset` in
`typecheck.js` reports each place a file breaks one, by its id.

## TypeScript sources

Both modes compile `.ts`, `.mts` and `.cts` files, read by webpack's own parser.
`typescript/` writes each as the JavaScript with JSDoc that means the same, so
one set of rules and checkers reads both spellings, and the same function gives
the same WebAssembly:

```ts
import type { i32 } from "…/tooling/ironclad/ironclad";
export const twice = (a: i32): i32 => a * 2;
```

```js
/** @import { i32 } from "…/tooling/ironclad/ironclad" */
/**
 * @param {i32} a a number
 * @returns {i32} twice that
 */
const twice = (a) => a * 2;

module.exports = { twice };
```

`externals.js` hands that text to the strict mode, a webpack loader to the
dynamic one. Each character of it knows where it comes from, so an error, a stack
and a report name the line and column of the `.ts` file. A program without
TypeScript loads none of it.

| TypeScript                                                                                    | Strict mode                                                                       | Dynamic mode                                     |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------ |
| types of parameters, returns, variables, fields                                               | `@param`, `@returns`, `@type`                                                     | the same, read as JSDoc is                       |
| `interface`, `type`, `extends`, generics                                                      | `@typedef`, `@property`, `@template`                                              | the same                                         |
| `as T`, `<T>x`, `as const`, `satisfies`                                                       | a cast, `@satisfies`                                                              | the same                                         |
| `x!`                                                                                          | a cast to the type without `undefined`                                            | left out                                         |
| overloads                                                                                     | `@overload`                                                                       | the same                                         |
| `enum`                                                                                        | an object of constants                                                            | the object TypeScript makes, names by number too |
| `const enum`                                                                                  | its values in place                                                               | as an `enum`                                     |
| `namespace` with values                                                                       | constants only                                                                    | as TypeScript emits it                           |
| class fields, parameter properties                                                            | writes of the constructor                                                         | fields, and writes of the constructor            |
| an abstract method                                                                            | a method that throws                                                              | left out                                         |
| `import`, `export`                                                                            | `require`, `module.exports`; `import * as` for its members, `export *` of modules | modules                                          |
| `import x = require()`, `export =`                                                            | `require`, `module.exports`                                                       | the same                                         |
| `declare`, `abstract`, `readonly`, `private`, index signatures                                | left out                                                                          | left out                                         |
| `any`, `unknown`, `object`, `symbol`, `keyof`, conditional, mapped and template literal types | refused where a parameter, return, variable or field has one (`typescript-type`)  | not read                                         |
| decorators, JSX                                                                               | refused (`typescript-syntax`)                                                     | refused (`typescript-syntax`)                    |

A JSDoc in a TypeScript file types nothing, as for TypeScript: nothing
is read from it. An import that nothing reads as a value is left
out. `./a`, `./a.js` and `./a.ts` find `a.ts`: first for a TypeScript file, as
TypeScript does, and after `a.js` for a JavaScript file, as Node.js runs that one.
A JavaScript file that takes only types from `a.ts` names it `./a`, `./a.ts` or,
where no such script exists, `./a.js`.
Strict code takes a function of a dynamic TypeScript file with the type it has
there, when that is made of numbers, strings and booleans.

## Ownership and the collector in one program

Types choose how each function and class is compiled. Nothing else marks it:

| what it is typed with                                        | memory                                                                                   | a broken rule                    |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | -------------------------------- |
| an ownership type (`Borrowed<T>`, `Move<T>`, `Rc<T>`, …)     | strict: ownership, no collector                                                          | an error                         |
| a class that something with an ownership type takes or gives | strict, in every file that uses it                                                       | an error                         |
| only numbers, strings and booleans                           | strict where no caller can tell, see [below](#functions-of-numbers-strings-and-booleans) | the collector, and a report line |
| anything else                                                | dynamic: JavaScript as it is, with our own collector                                     | none                             |

```js
class Counter {
	constructor() {
		/** @type {i32} */
		this.count = 0;
	}
}

/**
 * @param {MutablyBorrowed<Counter>} counter owned by the caller
 * @returns {void}
 */
const tick = (counter) => {
	counter.count++;
};

// No ownership type: the collector frees what it makes.
const describe = (counter) => ({ text: `${counter.count} ticks` });
```

`Counter` and `tick` are strict, `describe` is dynamic, and it holds a counter by a
handle. A program of strict code alone has no collector in it.

`dynamic/modes.js` makes two parts of such a file, and says where they cannot be told apart:

- a variable that both would use: one keeps it, the other asks through a function
  (literal constants and data nothing writes to are shared);
- a dynamic function strict code calls needs a type for each parameter and its result;
- something typed with ownership is declared at the top of its file, then exported by
  name, in CommonJS, an ES module or TypeScript.

Types spread along with what they own. A class or variable owned code uses is owned,
and so is what uses such a variable. A typed function owned code calls is tried as
owned first, and stays dynamic when the strict compiler refuses it. Each try checks
all of the owned code again; `--strict` needs no try.

Owned code that nothing running calls is left out, with the files only it requires.
`--stubs <name,...>` names functions that may be refused all the same: each is a
trap when called.

A table of constants both parts use (`const Kind = { … }`) is made once for each.
Where it may leave its file it is frozen in the dynamic one, so that no write makes
the two differ. Node.js would take such a write; here it throws in strict mode.

`compile.js --strict` compiles all of a program strict, so that it fails where
anything would need the collector; `--dynamic` leaves all to the collector.

**A dynamic file calls a strict one** as any other. Each argument is checked
against the parameter's type, and one that does not fit throws, such as
``TypeError: gcd takes an i32 as `a`, not 1.5``. A check costs one comparison: an
integer's is that the converted number equals the given one, which no other
value passes. What a strict function throws is caught as an `Error` of its
class, with its name and message.

**A strict file calls a dynamic one** by the types it gives its functions:

```js
const { format } =
	/** @type {{ format: (count: i32, unit?: string) => string }} */ (
		require("./format")
	);
```

What `format` returns is checked in the same way. What it throws goes through
strict frames as a strict error, so each releases what it owns, and is the same
value again once a dynamic file catches it; strict code sees its name and
message. A caught error has a type only in a file that names `Error`, in a
comment too.

**An error strict code keeps** is one object on both sides: thrown twice, it is
caught as the same one, and thrown back in, it is the one strict code has. What
strict code writes to it, dynamic code sees. The other way, a write to its
`message`, its `name`, its prototype or a field of its class throws a `TypeError`
as long as strict code has it; any other property can be added, changed and deleted.

```js
const error = caught(fail); // strict: `throw KEEPER.error;`
error === caught(fail); // true
error.extra = 1;
error.message = "new"; // TypeError, as `KEEPER.error.message` would stay
```

What crosses, checked against the strict type each time, with a `TypeError` where
it does not fit:

| a value                                                            | how it goes over                                                                                                                               |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| a number, a string, a boolean                                      | as itself, `undefined` and `null` too where the type has one of them; `-0` enters an integer as `0`                                            |
| `boolean \| "strip"`, `number \| "latest"`                         | as itself, with one string beside it, in a record too                                                                                          |
| `i64`, `u64`                                                       | a `BigInt` that fits, never a number                                                                                                           |
| a dynamic function                                                 | lent for the call: what it is given and returns is checked, and what it throws passes through                                                  |
| a strict function                                                  | one of the top level is one object for good; a closure is one object while its function runs, and throws once the call it was lent for is over |
| an instance of a strict class                                      | itself, held by its _handle_, one object per instance                                                                                          |
| an array, a `Map`, a `Set`, a record                               | item by item into one of the other side's own, each item as its type goes over, nested ones too                                                |
| an options object, a typedef with a function member                | read where it is, member by member: a getter runs, `this` is the object; a strict one crosses as well, nested or returned                      |
| a typed array                                                      | itself, over the same bytes: each side sees what the other writes                                                                              |
| an array a strict instance holds, in a field or returned           | itself, read and written where it is: `tree.types[i]`, `.length`, `push`, iteration                                                            |
| `T \| null \| undefined` of an array, a `Map`, a `Set` or a record | as itself, where the program can make only one of the two nothings                                                                             |
| a function strict code keeps, in a field or a record               | itself; one that reads `this` has none when strict code calls it by a name, and throws where strict code calls such a field off an object      |
| a function in what strict code gives away                          | itself, for good, one object however often                                                                                                     |
| a class that extends `Error`                                       | a class of its own there with its fields, for `instanceof` on both sides                                                                       |
| a constant of an array, a `Map`, a `Set` or a record               | a copy for good, which throws when dynamic code changes it                                                                                     |

**A handle** has the class's methods, accessors and fields, and works with
`instanceof`, `Object.keys`, spread and `JSON.stringify`. One side owns the
instance: strict code gives it away by returning it, dynamic code by passing it
where a `T` is taken. When strict code lets go of one whose handle is still
reachable, the handle owns it from there on, and the collector frees it with
the handle; so nothing is freed while either side can reach it. A counted
instance counts its handle as a holder. A handle borrows as a `RefCell` does:
using an instance while a strict function that still runs has it borrowed the
other way, or giving strict code one it owns already, throws. A field whose
type does not cross throws when it is read, and one cannot be deleted, frozen
or made an accessor. No dynamic class extends a strict one.

**A copy** is never silently out of date. One that is `Borrowed<T>` throws if
dynamic code changes the original meanwhile. The original of one that is
`MutablyBorrowed<T>` throws when dynamic code uses it before the strict function
returns, which then writes it back, also when it throws. The original of one
taken for good (`T`) throws whenever it is used after. What is given back is the
object it was, so `===` holds.

Refused as the program compiles, with its place, when a dynamic file may read it
(`const { gcd } = require("./numbers")` reads one export, a `require` passed on
reads all, where reading what is refused throws):

- an array, a `Map`, a `Set` or a record as a key of a `Map` or an item of a `Set`,
  which are found by identity;
- `T | null | undefined` where both can arrive, as strict code keeps one value for
  the two;
- a record lent to be written that always holds an instance;
- a record strict code gives away made by a spread of a field it owns
  (`{ ...mark, name }` where `mark.place` is a record), which JavaScript shares;
- a constant strict code may write, and one that holds an instance;
- a class extending `Error` that strict code may catch, when it holds more than
  numbers, strings and booleans, or its constructor does more than set each field;
- a closure given to dynamic code by its name that is also stored, which would be
  two functions there.

An array both sides have has an item at each place: a write past its end, a `delete`
within and `Object.freeze` throw, where Node.js would leave a hole or freeze it. A
typed array that shows a part of its buffer is not taken for good. An array, a record
or an instance in an error throws when dynamic code reads it.

**A dynamic function called while strict code borrows** may call back any export but
one that may change what is borrowed. That one throws, such as `TypeError: fill cannot
run now: it may change what a strict function that still runs is using`, where Node.js
would run it. A strict function the compiler finds such a borrow in without any call
back is refused as ever (`E0502`).

A field that holds a map, a set, a record or an array of those throws when dynamic code reads it. A
class with a method the strict compiler refuses crosses, and its
methods throw there. A class whose
constructor does throws when dynamic code makes one. Strict top-level code runs
as the program compiles, so it calls no dynamic function.

A lent closure's `length` is that of its type. A member of an options object whose
type does not cross throws when strict code reads it, and only if it is there.

`dynamic/boundary.js` finds what crosses, `dynamic/surface.js` writes the strict
functions and the classes dynamic files see, `dynamic/crossings.js` those
between, `dynamic/instances.js` keeps the handles, and `test/fixtures/ironclad-mixed/` compares such programs
with Node.js. The strict files are compiled with the runtime, so a change to one
compiles the library again.

### Functions of numbers, strings and booleans

`dynamic/automatic.js` compiles a dynamic function of those
strict where no caller can tell, and `--report` prints what became of each, with
the first thing that keeps it dynamic:

```sh
node tooling/ironclad/compile.js --report <file> -o <module.wasm>
```

A function goes strict when

- it is declared at the top of its file, and nothing gives its name another value;
- each parameter and its result is typed as a number, a string or a boolean, by
  TypeScript's types or ironclad's (`number`, `i32`);
- it reads and writes nothing of its module but `const`s of a number, a string or a
  boolean, and calls only functions that go strict too and built-ins the strict
  compiler has, none of them back to itself;
- it has a loop or calls a built-in. Any other costs as much as entering it.

The dynamic file stays whole. A chosen function starts with a call of its strict
twin, which **gives up** where it would not do as Node.js: the function's own body
then runs, as if nothing had been tried, since the twin wrote nothing outside
itself.

| the twin gives up on                                                       | in a file marked strict  |
| -------------------------------------------------------------------------- | ------------------------ |
| an argument its type does not take: `1.5` or `-0` as an `i32`, `undefined` | throws a `TypeError`     |
| an integer that grows past its type, or would be `-0` or `NaN`             | wraps, or stops          |
| `charCodeAt` past the end, a fraction where an integer goes                | gives `0`, or stops      |
| a `throw`                                                                  | throws                   |
| a built-in the program has replaced: `Math.floor = …`                      | calls the language's own |

So a type that is wrong costs time and changes nothing: `number` means a double,
and `i32` that the integers of 32 bits are the fast ones. To have a wrong type
throw, mark the file strict. A twin that gave up in the middle 100 times is
entered no more.

Arrays stay dynamic, as each side has its own copy: summing 1,000 items takes
10 µs across the boundary and 3 µs without. So do classes, as a handle can be told
from an object: it cannot be frozen, or extended by a dynamic class.

A program one of whose functions goes strict compiles its runtime again, as one
that mixes files does. The result is kept beside the library, for the next time
the same strict functions are compiled.

### What types give a function that stays dynamic

Most functions read objects, so they do not go strict. Their types still say what
is likely, and the emitted code tries that first, behind a test of the value; any
other value takes the way code without types takes. Values stay ordinary ones the
collector owns, so nothing is copied, and a type that is wrong costs that test.

| the type says                                                    | what is emitted                                                                        |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| a typed array of integers, `T._types[node]`                      | the element read or written in place                                                   |
| a string, `text.charCodeAt(at)`, `text.length`                   | the unit and the length read in place                                                  |
| a string, a `Map`, a `Set`: `map.get(key)`, `text.indexOf(part)` | one call of the runtime, instead of the built-in function                              |
| a function or a method of the program, of any file               | a call by its name, or what it does in place of the call when that is a few operations |
| a class with a getter, `path.node`                               | what the getter does, in the same way, instead of a lookup                             |
| an array, a property that may be left out                        | what is past the end, a hole and a missing property found without a lookup             |

In a loop that calls nothing, where a typed array's elements or a string's units
are is found once, and again after anything that could have moved them.

`dynamic/declared.js` reads the types: `@param`, `@returns`, `@type` on a variable,
a field or a cast, `@typedef`, `@callback`, `@import`, and what follows from them,
as the type of `tree.types[0]`. It checks nothing, and one it does not understand
counts as none. `dynamic/inline.js` puts functions in place of their calls. A file
without such a comment compiles to the same bytes as it would without all this.

What that gives on webpack's own files, optimized, on Node.js 22, the best of many
runs in milliseconds. Memory is most of what is left, which types do not spare:

| what runs                             | Node.js | without types | with types | module size | time to compile |
| ------------------------------------- | ------- | ------------- | ---------- | ----------- | --------------- |
| CSS minifier, 100 KB                  | 7.4     | 46.1          | 35.5       | +4%         | the same        |
| Markdown minifier, 93 KB              | 2.7     | 16.8          | 11.5       | +3%         | the same        |
| HTML minifier, 48 KB                  | 0.4     | 3.2           | 2.5        | +4%         | the same        |
| JavaScript parser, 546 KB             | 3.5     | 25.7          | 22.5       | +5%         | +14%            |
| JavaScript minifier, the same in full | 172     | 706           | 592        | +5%         | +14%            |

### Which files a program is made of

webpack finds them: `dynamic/graph.js` runs a build that stops at the finished
module graph and emits nothing, set to resolve as Node.js does, and
`dynamic/program.js` makes one unit of each module, with what each of its
requests leads to. What cannot be found throws once it is required.

`programUnits(file, mode, config, stubs)` takes a mode, `"automatic"` by types,
`"dynamic"`, `"strict"` or a function of a file, and a webpack configuration: its
`resolve`, its loaders and `DefinePlugin` change what is compiled. A plugin that
changes code only as webpack writes a chunk, as `ProvidePlugin` does, does not.

A module of Node.js is the file of its name in `dynamic/library/node/`. Of one
that is not there, and of what one that is there leaves out, each function
throws, naming itself, once it is called. A global such as `process` or `Buffer`
is linked only when a file names it, and so are the streams of `fs`, the hashes
of `crypto` and `process.stdin`.

| there                                                                                                     | but for                                                                                     |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `stream`, `events`, `querystring`, `string_decoder`, `path`, `url`, `util`, `assert`                      | `compose`, `duplexPair`, `Duplex.from`, a `concurrency` above one, streams of the web       |
| `zlib`                                                                                                    | Brotli and the like; at level 0 the blocks may be cut elsewhere than Node.js cuts them      |
| `crypto`: MD5, SHA-1, SHA-2, keyed hashes, `pbkdf2`, random bytes                                         | ciphers, keys, signatures, other hashes, `subtle`                                           |
| `fs`: whole files, descriptors, directories, links, streams, watchers, promises                           | `bigint` stats, `glob`, `promises.watch`                                                    |
| `net`, `http`, and `tls` and `https` for a client; `dns.lookup`                                           | `tls.createServer`, `https.createServer`, `http2`, certificates of the peer, other of `dns` |
| `child_process`                                                                                           | `fork` and an `ipc` channel                                                                 |
| `async_hooks`: `AsyncLocalStorage`, `AsyncResource`                                                       | `createHook` and the ids                                                                    |
| `worker_threads`: `MessageChannel` and that this is the main thread                                       | `Worker`                                                                                    |
| `readline`                                                                                                | editing a line, which is left to the terminal                                               |
| `module`: `isBuiltin`, and a `createRequire` that finds the modules of Node.js the program is linked with | `Module` itself                                                                             |

What only the system knows is asked of the host by the numbers of
`library/node/system.js`: of `dynamic/systems.js` on Node.js, and of
`native/system.c` in a native program. What goes on by itself is a handle there;
`library/node/handles.js` runs what waits for its events. A native program waits
for them all in one loop over `poll` (`native/events.c`): processes, sockets,
servers, names, watchers and the input. It has no TLS, so connecting with `tls`
or `https` throws an error that says so; on Windows none of these is there, nor what changes a file or reads a part of it.
On macOS a watched directory tells that it changed, not what of it did.

An error that a timer, a job or an event throws ends the program, and so does a
promise rejected with nothing that takes the reason (`library/unhandled.js`),
but for what `process.on("uncaughtException")` or `"unhandledRejection"` has for
it. One the program's first run throws, before any of these, always ends it.

What a module may import of a CommonJS file by name is read off its text, as
Node.js does (`dynamic/commonjs-exports.js`): webpack leaves that open for most
packages. A `require` with a request only running tells finds modules of Node.js
alone. A `require.resolve` of a literal is the path found as the program is
compiled.

### What a dynamic program carries

Two runners measure it. `dynamic/test262.js` runs test262, and
`dynamic/engines.js` the tests V8, QuickJS and core-js have of their own, from a
checkout of each. Those also test one engine's options and versions, so a test
counts only when Node.js passes it. Both print the rate of each directory, and
`--out` with `--base` lists what changed since an earlier run:

```sh
node tooling/ironclad/dynamic/test262.js built-ins/Array --out after.json --base before.json
node tooling/ironclad/dynamic/engines.js v8 ../v8 es6 harmony
node tooling/ironclad/dynamic/engines.js core-js ../core-js
```

`JOBS=2` keeps to two processes, and `STRESS=1` collects garbage at every chance, `STRESS=7` at every
seventh, which finds a write that does not `touch` an old cell.

The built-ins are plain JavaScript in `dynamic/library/`. A program compiled to
one module has only those it can reach; one beside the library's own module
(`isSplit`, as test262 runs) has all of them. `dynamic/reach.js` takes the
library apart into top-level statements and methods, then goes from what the
program asks for to what that needs:

| the program has                                 | it carries                                        |
| ----------------------------------------------- | ------------------------------------------------- |
| a global it does not declare: `Map`, `parseInt` | that global, the prototypes it makes objects from |
| syntax: `async`, a regular expression, `for…of` | what runs it                                      |
| a name, as `x.flat` or in a string: `"flat"`    | that method, of each prototype it carries         |
| a name only running tells: `x[name]`            | every method of the prototypes it carries         |
| `eval`, `new Function`                          | the whole library, and the compiler               |

A key that is known to be a number, a literal or a symbol of `Symbol` is no name
only running tells. `Reflect`, `getOwnPropertyNames`, `hasOwnProperty` and their
like count as one, and so does the left side of `in`.

The runtime under the library loses what only values need that the program has
no way to make (`dynamic/kinds.js`):

| the program has no                                            | it has no code for                                   |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| `1n`, `BigInt`, `BigInt64Array`, `getBigInt64` and their like | big integers, in `a + b` and everywhere else         |
| `ArrayBuffer`, typed array or `DataView`                      | them, in `a[i]` and everywhere else                  |
| `**` or `Math.pow`                                            | powers                                               |
| strict file                                                   | the fields of instances of its classes               |
| `keepSource: true`                                            | sources, in `toString` of a function and in messages |

The global object is an object too: once it goes somewhere (`globalThis` passed
on, `this` of a function outside strict mode that is more than read from), any
name in the source may be a global's; with a name only running tells, the
program carries the whole library.

What a program sees is the same with all of the library, but for the message of
an error that shows an object made by `Object(1)` and its like, where the
source does not ask for a `constructor`. A strict function called as a method of
the global object, whose `this` then goes somewhere, is not looked for.

`Temporal` and `Intl` are parts of the library that a program gets only when it
asks for them, `isSplit` or not:

| the program has                                                                   | it is linked with |
| --------------------------------------------------------------------------------- | ----------------- |
| `Temporal` or `toTemporalInstant`, by itself, as a property's name or in a string | `temporal`        |
| `Intl`, the same way                                                              | `intl`            |
| `localeCompare` or `toLocaleString` and its like, given a locale                  | `intl`            |
| `Temporal`, and a call of `toLocaleString` or its like                            | both              |

The files of `library/` whose names start so are that part's; one named after
both, `intl-temporal.js`, is there with both. Of a part a program compiled to
one module again carries only what it reaches: `Temporal.PlainDate` brings no
`ZonedDateTime`. Without `intl`, those methods write American English, and
`localeCompare` orders what is past ASCII by code points.

`Temporal` has the calendars `iso8601`, `gregory`, `buddhist`, `roc` and
`japanese`. `Intl` has `en`, which every other locale falls back to; Thai,
Chinese and Japanese words are not found, for lack of a dictionary. The tables
of both are generated: `generate-intl-data.js --write` and
`generate-segments.js --write`, which only check without it. Time zones are the
host's: `Intl.DateTimeFormat` of Node.js (`dynamic/zones.js`), the system's
time zone database in a native program (`native/zones.c`; on Windows only `UTC`).

`error.stack` lists the calls as V8 does, with `Error.stackTraceLimit`,
`Error.captureStackTrace` and `Error.prepareStackTrace`. Running code pays
nothing for that: an error asks V8 for WebAssembly's own stack, and a section at
the end of the binary (`dynamic/sites.js`) says where in the source each call
stands. A program has that section only when it names `stack`, one of those three
or `eval`; any other gets the name and message alone. A call Binaryen may have
written once for two places is left out, as are the functions of strict files.
A native program with that section keeps the calls in a list of its own
(`native/calls.c`), and names them too when nothing catches an error or when it
runs out of memory. `node tooling/ironclad/native program.js -g -o program` gives
the section to any program, and the lines of the JavaScript to a debugger.
Which class a method was called on is known only to a program that names
`getThis`, `getFunction` or `getTypeName`, where each call leaves a record and
costs up to twice as much; elsewhere the source has to tell.

Options of `compileDynamic`:

- `parts: ["temporal", "intl"]` links these parts and no others. A name only
  running tells (`globalThis[name]`) is not looked for.
- `globals: ["Uint8Array"]` adds what only the host asks for. A host that gives
  a program a typed array or a big integer, where the program names none, gets
  an error that says so.
- `assumesNames: true` takes it that a name a program computes is never a
  built-in's that its source does not have. Most programs only compute names of
  their own objects, and are far smaller with it; one that breaks it reads
  `undefined` where the method was, so it is off by default.
- `hasShortMessages: true` has the errors the language throws say only which of
  them it is: `null.a` throws a `TypeError` whose message is `Failure 2`, and
  `MESSAGES` of `dynamic/library/errors.js` has the text that stands for. It
  takes 13 KB off any program. What the program and the built-ins throw with a
  message of their own keep that.
- `isSmall: true` writes the program's own functions with less code, which runs
  slower outside loops. The library is always written so.

A statement of a new library file has to be one `reach.js` knows what brings:
building the library fails with its first line otherwise.

### What still blocks a file

```sh
node tooling/ironclad/dynamic/report.js [--summary] [--json] <file or directory>…
```

prints, per file and top-level function or method, whether it compiles strict,
else only dynamic, and the first annotation or rewrite it needs, with the rule's
id of [`SUBSET.md`](./SUBSET.md) where one is broken; then what most functions
need first. A function counts as strict by its own code: one it calls may not be.

## What it reports

Problems, one per line, the way ESLint prints them — exit code `1` when there
is any:

```text
compiler.js
  13:27  error[E0594]  `normalizeOptions` wrote through `options` in 3 calls, but `Borrowed<T>` is read-only; type it `MutablyBorrowed<T>` or stop writing  mutated-borrow
  24:18  error[E0521]  `measure` kept 3 objects it only borrowed as `module`; a borrow ends with the call — type it `T`, which takes it over, or let go of it   kept-borrow
  65:18  warning       3 objects of 3 allocated here outlived the run, held by a closure; release them, type what keeps them `Owned<T, "static">`, …  leak

✖ 3 problems (2 errors, 1 warning)
```

Each error carries the code rustc gives the same mistake, written as rustc
writes it; a leak has none, since safe Rust may leak:

| Rule                                                    | rustc                                                                                                                      |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| use after move — `b = a`, `f(a)`, a field — or `FnOnce` | E0382                                                                                                                      |
| read before assigned                                    | E0381                                                                                                                      |
| private member                                          | E0616 a field, E0624 a method                                                                                              |
| override signature                                      | E0053                                                                                                                      |
| non-exhaustive switch                                   | E0004                                                                                                                      |
| conflicting borrow                                      | E0499 two `&mut`, E0502 `&mut` and `&`, E0505 moved while borrowed, E0507 moved out of a borrow, E0596 `&mut` from `&`     |
| move out of reference                                   | E0507                                                                                                                      |
| mutated while iterated                                  | E0502                                                                                                                      |
| owner changed while borrowed                            | E0502 a writing method, E0506 an assignment, E0505 a move, E0597 its scope ending                                          |
| returned borrow without lifetime                        | E0106 none named; E0621 the one handed back has none; none for another unbound lifetime or a method's, as rustc gives none |
| closure captures borrow                                 | E0700                                                                                                                      |
| closure outlives borrowed                               | E0373                                                                                                                      |
| mutable static                                          | E0133                                                                                                                      |
| use after drop, dropped twice                           | E0382                                                                                                                      |
| missed drop                                             | none: Rust runs `Drop` itself                                                                                              |
| unused result                                           | warning: rustc's `unused_must_use` lint                                                                                    |
| unused mut                                              | warning: rustc's `unused_mut` lint                                                                                         |
| held by static, strings held by static, leak            | warning: safe Rust rejects no leak                                                                                         |
| kept borrow, kept mutable borrow                        | E0521                                                                                                                      |
| mutated immutable, mutated borrow — a field assigned    | E0594                                                                                                                      |
| … — a `&mut self` method called (`push`, `set`, `sort`) | E0596                                                                                                                      |
| mutable call on immutable, mutable borrow of immutable  | E0596                                                                                                                      |
| freed static                                            | E0597                                                                                                                      |
| removed marker                                          | none: a tag a type replaced                                                                                                |

`--details` adds the counts behind them: per annotated parameter how often it
was passed, written through, in conflict and still alive, and per allocation site
how many objects it made and how many are alive after `run()` and `dispose()`.

## Rules

Rust puts ownership on values and borrows in signatures, and so does ironclad,
as types `ironclad.d.ts` declares; [`SUBSET.md`](./SUBSET.md#ownership)
lists them. `Drop` is a `[Symbol.dispose]()` method. A JavaScript file may write
each as a JSDoc tag instead, for a project without TypeScript, and
[`SUBSET.md`](./SUBSET.md#ownership-tags) lists those too:

```js
/**
 * @borrow from
 * @borrowMut to
 * @param {string[]} from read, `Borrowed<string[]>` as a type
 * @param {string[]} to written, `MutablyBorrowed<string[]>` as a type
 */
const copy = (from, to) => {
	/** @mut */
	const added = [];
	for (const item of from) added.push(item);
	to.push(...added);
};
```

A tag that says nothing where it stands, a parameter's name misspelled included,
is an error, and so is any tag in TypeScript.

**Defaults**, when nothing is written, are Rust's:

- a value is owned by whoever made it, so it must be freed by the end;
- a parameter is taken by value, reported as `move (default)` — a callback's included, so one handed borrowed values says
  so: `items.forEach(/** @param {Borrowed<Item>} item */ (item) => …)`.

**Declarations.** As in Rust, ownership goes on the declaration — `mut` on the
binding, `static` on the item — as its `@type`, or as a cast of its
initializer, `const err = /** @type {Mutable<E>} */ (new SyntaxError(m))`. A
comment between `@type` and the declaration hides the type from TypeScript,
which reads only the closest block.

```js
/** @type {RefCell<Map<string, number>, "static">} */
const counts = new Map();
```

| type                   | Rust      | broken when                                                     |
| ---------------------- | --------- | --------------------------------------------------------------- |
| none                   | owned     | still alive at the end (after `dispose()`, if any) — a **leak** |
| `T, "static"` argument | `static`  | freed; what it holds is never a leak                            |
| `Mutable<T>`           | `let mut` | — without it, a binding written through                         |
| `FnOnce<F>`            | `FnOnce`  | the function it declares is called more than once               |

A move is the callee's to declare, in its signature (`T` below). A
built-in's is known: an array's `push` and `splice`, `Map#set` and `Set#add` take
their value by value, as `Vec::push(T)` does, so what a module-level container
still holds after `dispose()` is an unreleased move.

As in Rust, a binding is **immutable unless typed `Mutable<T>`** — whatever its
value, and whatever other bindings of that value may do. Scope analysis finds
every `const`, `let` and `var`, and through one without `Mutable<T>`:

- an assignment, update or `delete` of anything reached from it is a write;
- a method call is a write when the receiver says so — an array's mutators,
  `Map#set`, `Set#add`, a `Date` setter, … — while a class instance's methods,
  which nothing lists, are not counted;
- setting a `RegExp`'s `lastIndex` is no write, as where it searches from next is its
  own state, a `Cell`;
- passing it to a `MutablyBorrowed<T>` parameter is Rust's "cannot borrow as mutable".

Giving a `let` or a parameter another value needs nothing: `let` already says so, as
Rust's `let mut`, and `const` allows none. Only a module's own `Mutable<T>` binding,
Rust's `static mut`, may not be given one. What a file writes to
its own bindings while it loads builds them, lazily required or not.

So `/** @type {Mutable<T>} */ const b = a;` may write what `a` cannot, as `let mut b = a;`
does. `const b = a;` and `b = a;` **move** `a`'s value, as
Rust's `let b = a;` does: reading `a` afterwards is a use after move, until `a`
is given a value of its own again; `x.f = a;` moves it into the field, and
`f(a)` into `f` when `f` takes that parameter by value. A collection owns what
it keeps, as `Vec::push`, `HashSet::insert` and `HashMap::insert` do:
`list.push(a)`, `unshift`, `splice`'s new items, `set.add(a)` and
`map.set(key, a)` move `a` when the receiver is an `Array`, `Set` or `Map`; a
key stays its caller's, and any other class's method of that name decides by
its own JSDoc. A move by `b = a` or `x.f = a` is checked on every path, as
rustc does: a use it reaches, in the same function, not on another side of a
branch, before any `return` or `throw` ends its path and before `a` is given a
new value, is E0382 whether that path ran or not — for a binding holding an
object, from `{…}`, `[…]` or `new`, or by its JSDoc type; a `@template` one
may be anything, and an `Rc<T>` one clones.
`const b = x.f;` moves `f` out of `x`: `x.f` and `x` itself are then unusable,
`x.g` is not, and `x.f = …` fills it again — Rust's partial move. Out of `this`
or a borrowed `x` nothing may move (Rust's E0507); `/** @type {Borrowed<T>} */
const b = x.f;` (or `MutablyBorrowed<T>`) declares a reference instead, as `let
b = &x.f;`. A `Borrowed<T>` one lives until the last use of `b`: meanwhile `x.f`
may not be assigned or changed by a writing method — nor `x` by a `&mut self`
one — but `x.g` may. So does `b = f(x)`
when `f` hands back a borrow of `x` — through the lifetime its `@returns` names,
or the one elision gives it — and then `x` may not be moved either, nor end its
scope while `b` is still used. What outlives a run is never an error, since safe
Rust rejects no leak: a module-level container's contents are `held by static` —
the strings it gains counted, as no registry can watch a string (what it holds
at the end against what it held before the run, literals excluded) — and
`Owned<T, "static">` on the container says it is held on purpose, as Rust's
`static CACHE` does. Numbers, strings
and functions are `Copy`.
Ownership is judged per value, so a function called again starts afresh. Each name a pattern binds is a binding of its own —
`/** @type {{ list: T[], cache: Mutable<C> }} */ const { list, cache } = …` is
Rust's `let (list, mut cache)`. Wrappers combine, `Mutable<T[], "static">`. A
parameter is passed in one of Rust's three ways: moved, which says nothing,
`Borrowed<T>` or `MutablyBorrowed<T>`. What is moved in is the function's own to
write, as Rust's `mut p: T`, which its caller never sees, so `Mutable<T>` on a
parameter is refused. What a built-in hands a callback, `list.forEach((item) => …)`,
stays in the list, so writing it needs `MutablyBorrowed<T>`, as `iter_mut`. And a method's `this` is
Rust's `&self`, or `&mut self` where it writes `this`, which `mutability.js`
infers, over the whole program for a base method only an override elsewhere writes;
a constructor or field initializer builds the value and may, and an arrow
function shares its method's `this`. Calling a `&mut self` method is a write too —
through an immutable binding, or from a method that only has `&self`.

**Declared without a value.** `let x;` is Rust's `let x;`: it holds no value
until it is assigned, so a read before that is E0381, and the program still
reads `undefined`. A value that may
stay unset is Rust's `Option`: `let x = undefined;`, or `let x;` under a
`@type` that allows `undefined`, followed through imports and optional
properties (`Entry["trace"]` for a `@property {string=} trace`); either starts
as `None`.

**Overrides.** A class's methods are Rust's `impl` of a trait its base class
declares: an override takes `this` and each parameter as the method it
overrides does — `&mut self` against a `&self` base method, or a parameter
taken by value where the base says `Borrowed<T>`, is E0053, reported where the
override is written, whether it ran or not.

**Exhaustive `switch`.** A `switch` on a name whose JSDoc declares a union of
string literals — `@param {"read" | "write"} mode`, `/** @type {…} */`, a
`@typedef` in the same file or one it imports, or a property of one such as
`Job["mode"]` — is Rust's `match`: with no `default`, a member no case handles
is E0004, whether it ran or not. `types.js` follows each `@typedef`, `@import`,
`import("…")` and indexed type to the union it stands for.

**Unneeded `mut`.** A `Mutable<T>` binding nothing needed it for is a warning,
as rustc's `unused_mut`: a write through it, passing it on, or a
callback taking `MutablyBorrowed<T>` (`iter_mut`) needs it, so does a method
called through it that takes `&mut self`, which the run tells; with none of
those, or calls that ran and took only `&self`, the `Mutable<T>` can go.

**Errors handed to a callback.** A callback's first parameter named `err` or
`error` is the `Result` it is handed: never read, the error is dropped unseen,
a warning as rustc's for an unused `Result`. `_err` ignores it on purpose.

**Private members.** A member named `_x` is private by webpack's convention,
Rust's field or method without `pub`: only the module it is declared in, its
class's folder with those inside it, may reach it. `x._y` reached from another folder is E0616 for a
field (a `this._y = …` or a class field) and E0624 for a method; `this._y` is
the class's own.

**Closures.** A closure that reads or writes a local of the function it is made
in borrows it, as a Rust closure does: called after that function returned —
handed back, given to a hook, a timer or a `map` that keeps it — it outlived
what it borrows, Rust's E0373. A cast `/** @type {Move<F>} */ (() => …)` is
Rust's `move ||`: it
owns what it captures, taken when it is made, so using a captured object in the
function afterwards is a use after move (a number or string is `Copy`). One
passed to a built-in callback method such as `map` or `forEach` ends with the
call.

**Shared ownership.** `Rc<T>` on a declaration is as in Rust: its
value has many owners, so `const b = a`, passing it by value or storing it
clones it instead of moving it, and no owner may change its data — a write is
E0594 and a writing method E0596, `Mutable<T>` or not, which only lets the binding be
given another value. The value itself carries this: it is handed out behind a
proxy, so a write through any other owner — an alias, a parameter it was
passed to, or something reached through it — is reported at the declaration.
What must change goes in a `RefCell<T>` field, as `Rc<RefCell<T>>`. Every
instance of its class is counted so, wherever it is held.

**Classes holding a borrow.** A lifetime on a constructor's borrowed parameter —
`@param {Borrowed<Hooks, "a">} hooks` — is Rust's `struct Parser<'a> { hooks: &'a Hooks }`: the
instance may keep it in a field, and `const parser = new Parser(hooks)` then
borrows `hooks` until the last use of `parser`, as `b = f(x)` does: changed
meanwhile is E0502 or E0506, moved E0505, out of scope first E0597.

**Drop.** A class's `[Symbol.dispose]()` method is its `impl Drop`, and
`x[Symbol.dispose]()` is Rust's `drop(x)`. Rust runs it when the owner lets go;
JavaScript runs it only by that call or at the end of a `using x = …`
declaration's block, so every instance made during a run must have it run,
once, before it is let go of — collected, or still alive after the entry's
`dispose()`. A missed drop
is reported where the instance was made; a method called after the drop, or the
drop run again, is E0382, as Rust's `drop(x); x.f()` and `drop(x); drop(x)`
are, reported where it was called: the stack frame of the call is mapped back
through the inserted text. A moved-in parameter hands the duty to drop to its
new owner.

**Module-level bindings.** A module's own binding is Rust's `static`: building it
while the module loads is its initializer, and changing it afterwards needs
`RefCell<T>` on its declaration — a `static` behind a `Mutex`. `Mutable<T>` on
it is `static mut`, which Rust lets code change only in an `unsafe` block: E0133,
as there is none here.

| type of a module's binding | Rust                 | changed after load |
| -------------------------- | -------------------- | ------------------ |
| none                       | `static X`           | E0594 or E0596     |
| `Mutable<T>`               | `static mut X`       | E0133              |
| `RefCell<T>`               | `static X: Mutex<…>` | allowed            |

**Interior mutability.** `Cell<T>` or `RefCell<T>` as a field's type — `this.cache = new Map();`
in the constructor, or a class field `cache = new Map();` — is Rust's
`RefCell`: what is reached through that field may be written through `&self`
and through an immutable binding (`this.cache.set(…)`, `resolver.cache.set(…)`),
while every other field still needs `&mut self` or `Mutable<T>`. The cell is that
class's field, as `RefCell` is one struct's field type: another class's field
of the same name is not lifted, which the run tells by the object's class.

**Parameters.** Typed in the function's JSDoc — Rust moves on `let b = a` and
when passing by value, so what says nothing is moved:

```js
/**
 * @param {Borrowed<Input>} input read
 * @param {MutablyBorrowed<Output>} output written
 * @param {Child} child kept
 * @param {Borrowed<Item[], "a">} items handed back
 * @returns {Borrowed<Item, "a">} one of them
 */
```

| parameter               | Rust     | broken when                                                                     |
| ----------------------- | -------- | ------------------------------------------------------------------------------- |
| `Borrowed<T>`           | `&T`     | the function keeps it, writes to it at any depth, or it is mutably lent         |
| `MutablyBorrowed<T>`    | `&mut T` | the function keeps it, or anyone else borrows it while it is lent               |
| `T`                     | `T`      | still alive after the owner's `dispose()`, or moved while borrowed              |
| `FnOnce<F>`             | `FnOnce` | called more than once per call — or, on a function value, more than once at all |
| `Borrowed<T, "static">` |          | may be kept                                                                     |
| `Borrowed<T, "a">`      |          | may be kept when `@returns` names `'a`: it was handed back                      |
| `Borrowed<T, "a: b">`   | `'a: 'b` | — what lives for `'a` may also be handed back as `'b`                           |

A borrow lasts until the call returns, throws or — for an async function —
settles, so two overlapping `update(state)` calls conflict just as `merge(x, x)`
does. Passing a borrow on is a reborrow: a `&mut` holder may hand out `&` or
`&mut`, a `&` holder only `&`.

Each call hands the function a fresh `Proxy` of the argument while the caller
keeps the original, so a proxy still alive after the run was kept by the
borrower — whoever else holds the value. The function sees a different identity
than its caller.

What can be lent, and how a write is seen:

- plain objects, arrays and callbacks — any assignment, `delete` or prototype change;
- `Map`, `Set`, `WeakMap`, `WeakSet`, `Date` and typed arrays — their methods run
  bound to the real object, and the spec's writers (`set`, `add`, `delete`,
  `clear`, every `Date` setter, `fill`, `sort`, …) count as writes. A `Map`'s
  values come back lent too; its keys and a `Set`'s members do not, as lookups
  depend on their identity.

Anything else — a class instance may hold private fields a `Proxy` breaks — is
counted as `unchecked`.

Only what `run()` did is judged. What a module allocates while its top-level
code runs — even when it is first required during `run()`, as webpack loads
most of itself during the first build — belongs to the module cache: an implicit
`'static`, shown as `loaded`, never a leak.
`--run` audits the entry's export — a function, or `{ run, dispose }` — prints
its problems, and exits with `1` when a rule is broken.

Every binding is dropped at the end of its scope, as in Rust: the scope's code
runs in `try { … } finally { a = b = void 0; }`, so a `return`, `break`,
`continue` or `throw` drops it too, and a generator or `async` function only
when it really ends. Its `let` and `const` are declared by `let` at the top of
the block, so the `finally` sees them; a `switch` and a `for (let i …)` loop
get a block of their own around them, and a concise arrow `(x) => f(x)` gets a
block body whose `finally` drops `x`. A read that may run before the moved declaration
— earlier in its block, or in another `case` — checks it, and still throws a
`ReferenceError`. A binding a closure captures is dropped only if each such
closure is passed straight to a built-in callback method (`map`, `forEach`,
`filter`, `reduce`, `sort`, …), which calls it before returning and keeps
none; the call checks the method is the built-in, and if one is not, the scope
keeps the binding, as a Rust `move` closure would own it. Function and class
declarations (Rust's `fn` items) and the module's own bindings (`'static`) are
kept. A borrow (`Borrowed<T>`, `MutablyBorrowed<T>` or a result
that borrows) is dropped right after its last use, as Rust's non-lexical
lifetimes end it there, unless a loop reaches that use again or a closure
captures it. Nothing outside a scope can reach what it dropped, so a run that
throws where the plain one did not is a bug in this tool: in its scopes, or in
where it says a borrow ends.

A file the parser cannot read is left as written. One it reads but fails to
instrument, or whose instrumented code no longer parses, stops the run with an
error naming it: a bug in this tool, never skipped in silence.

`--coverage` adds what ran of what was instrumented, so a check that never ran
no longer reads like one that passed. V8's block coverage of the instrumented
code is mapped back to the source through the inserted text. A real build:

```text
coverage: what ran of what was instrumented, in 380 files
  lines        14,544 of 45,120  32.2%
  statements   14,758 of 48,036  30.7%
  functions    1,818 of 7,138    25.5%
  bindings     10,112 of 28,219  35.8%
  borrows      3,144 of 13,095   24.0%
  moves        4,348 of 14,297   30.4%
  allocations  4,112 of 11,709   35.1%
  loops        331 of 1,535      21.6%
  closures     654 of 2,416      27.1%
  returns      0 of 0            -
  drops        4,522 of 20,614   21.9%
  callbacks    16 of 136         11.8%

never ran, by file:
  file            statements      functions   checks
  Compilation.js  1,081 of 2,653  121 of 293  2,182 of 4,711
  …
```

A check counts as run when the code holding it ran: a binding or a drop when
its declaration did, since its scope's end then runs too. Only files loaded
after coverage started are counted.

## Lifetime cases

`test/ironcladCases/<case>/index.js` exports `run()` and, when it owns
something, `dispose()`. `test/unitCases/tooling/ironclad.unittest.js` audits each case and
snapshots the result into `<case>/__snapshots__/ironclad.snap`: the broken rules
with how many objects break them, then per borrowed parameter how often it was
lent, written through and kept, then per allocation site how many objects it
made and how many are alive after `run()` and after `dispose()`.

A case's `main.rs` is the same program written in Rust. Where `rustc` is
installed, the test compiles it and expects exactly the codes ironclad reported
— none when ironclad found nothing — so a change to either side that makes them
disagree fails. Cases about the collector alone (timers, listeners, weak
references) have no Rust twin.

The cases pin V8's behaviour, so they run on Node only. Update a snapshot with
`yarn test:base --testPathPatterns=ironclad -u`.

## Files

How a file becomes WebAssembly, or a native program:

```text
             file.js or file.ts
                     |  webpack's own parser
         +-----------+------------+
    strict mode              dynamic mode
         |                        |
    types.js                 scopes.js
    typecheck.js             lower.js
    mutability.js            declared.js, inline.js
    compile.js               emit.js, runtime and library
         +-----------+------------+
               Binaryen -> .wasm
                     |  native/wasm-to-c.js, then a C compiler
               native program
```

**What a program is written with**

| file                     | what it does                                                               |
| ------------------------ | -------------------------------------------------------------------------- |
| `ironclad.d.ts`          | every type to write: the numbers and the ownership                         |
| `types.js`, `markers.js` | read types and ownership from JSDoc, across files                          |
| `tags.js`                | turns ownership tags, `@borrow x`, into the types that mean the same       |
| `esm.js`                 | turns an ES module into the CommonJS file that means the same, and back    |
| `typescript/`            | turns a TypeScript file into the JavaScript with JSDoc that means the same |
| `externals.js`           | reads the sources and finds what they import                               |

**Strict mode**

| file                                                                    | what it does                                                                                                                            |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `typecheck.js`                                                          | checks the types                                                                                                                        |
| `mutability.js`                                                         | infers which methods write `this`                                                                                                       |
| `generics.js`                                                           | writes a copy of each generic for each set of types the program uses it with                                                            |
| `compile.js`                                                            | checks moves and borrows, and writes the WebAssembly; the command line of both modes                                                    |
| `memory.js`, `heap.js`                                                  | linear memory and the allocator                                                                                                         |
| `strings.js`, `arrays.js`, `maps.js`, `numerals.js`, `errors.js`        | the runtime, of which a program has what it reaches                                                                                     |
| `regexp-program.js`, `regexps.js`, `matches.js`                         | regular expressions: built as the program compiles, run by a matcher                                                                    |
| `sizes.js`                                                              | what may be negative and goes to a `usize`, and a `usize` asked whether it is negative                                                  |
| `impls.js`, `static-methods.js`, `statics.js`, `steps.js`               | drop methods, static methods as functions, classes whose instances live as long as the program, and what one file installs into another |
| `module-state.js`                                                       | finds the borrows of module state and fields that are live where what they borrow is let go of                                          |
| `instantiate.js`                                                        | runs a compiled module in Node.js                                                                                                       |
| `css-parser.js`, `html-parser.js`, `js-parser.js`, `markdown-parser.js` | webpack's parsers, compiled, behind the API they have as JavaScript                                                                     |

**Dynamic mode, in `dynamic/`**

| file                                                        | what it does                                                                            |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `graph.js`, `program.js`                                    | find the files of a program with webpack                                                |
| `parse.js`, `scopes.js`, `modules.js`                       | the tree, what each name means, and how ES modules link                                 |
| `lower.js`, `emit.js`, `optimize.js`                        | turn that into a few operations, those into WebAssembly, and optimize it                |
| `declared.js`, `inline.js`                                  | take what types say as what to try first                                                |
| `modes.js`                                                  | splits each file by its types: what is owned, and what the collector has                |
| `automatic.js`, `report.js`                                 | choose a mode for each function, and tell what keeps one dynamic                        |
| `cells.js`                                                  | the values and the garbage collector                                                    |
| `objects.js`, `operators.js`, `runtime.js`                  | objects, operators and calls; arrays, texts, buffers and `JSON` have files of their own |
| `library/`                                                  | JavaScript's built-ins, and in `library/node/` the modules of Node.js                   |
| `reach.js`, `kinds.js`, `segments.js`                       | leave out what of the library a program does not use                                    |
| `boundary.js`, `surface.js`, `crossings.js`, `instances.js` | join strict files to dynamic ones                                                       |
| `evaluator.js`, `bytecode.js`, `interpreter.js`             | `eval` and `new Function`                                                               |
| `sites.js`, `traces.js`                                     | the lines `error.stack` names                                                           |
| `host.js`, `systems.js`                                     | run a program in Node.js, and ask the system for it                                     |

**Native programs, in `native/`**

| file                                                            | what it does                                                               |
| --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `index.js`, `wasm-to-c.js`                                      | write a module as C and have a C compiler finish it                        |
| `main.c`, `host.c`, `events.c`                                  | start the program, give it memory and output, and wait for what it is told |
| `sockets.c`, `processes.c`, `watchers.c`, `system.c`, `facts.c` | what `net`, `child_process`, `fs`, `process` and `os` ask of the system    |

**Tests**

| file                                       | what it does                                                 |
| ------------------------------------------ | ------------------------------------------------------------ |
| `compare.js`, `dynamic/compare.js`         | run a program on Node.js and compiled, and tell what differs |
| `dynamic/test262.js`, `dynamic/engines.js` | run test262, and the tests of V8, QuickJS and core-js        |
| `measure-parsers.js`, `measure-html.js`    | time the compiled parsers against Node.js                    |

**The run-time checker**, which [What it reports](#what-it-reports) is about

| file             | what it does                                                                                                      |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| `instrument.js`  | `JavascriptSourceProcessor` walks, `analyzeScope` bindings, insertion splicing, `require` and `import` hooks, CLI |
| `runtime.js`     | site table, `track()`, the registry, settle loop, report                                                          |
| `lint.js`        | checks files against the subset in threads, CLI                                                                   |
| `definitions.js` | what the runtime is told of a file, with ids of the file's own, and the file written with the runtime's           |
| `cache.js`       | keeps what was found of each file on disk                                                                         |
| `markers.js`     | the marker vocabulary and the "is this an object?" predicate                                                      |
| `tags.js`        | turns ownership tags, `@borrow x`, into the types that mean the same                                              |
| `coverage.js`    | V8 block coverage mapped back to the source: what ran of what was instrumented                                    |

## What it cannot do

- **Primitives are not tracked** — `register()` throws a `TypeError` on a
  number, a string, `null` or `undefined`, so only expressions that are
  provably objects are wrapped: object, array and regex literals, `new`,
  function, arrow and class expressions. A retained string is counted only
  where a `'static` container holds it directly: not in a `WeakMap`, which
  cannot be listed, nor in a local object.
- **Instrumented code allocates differently.** Wrapping an object makes it
  escape, so V8 can no longer scalar-replace it and allocations that the real
  program elides entirely now happen. Read the survival counts; never read
  timings off an instrumented run.
- **Surviving is not the same as leaking.** A finalization callback says
  "collected"; its absence says "still reachable", which for a module-level
  value is correct behaviour. The number means something only when measured
  after the scope that owned the value has gone — which is what
  `Symbol.dispose` would pin down exactly.
- **A finalization callback is queued, not run, by a collection.** `settle()`
  collects until nothing more is freed, and waits each time for an object made
  right before the collection to be reported, so the same run reports the same
  objects; a bare `gc()` reads zero every time.
- ES modules are checked through `module.registerHooks`, which Node.js has from
  22.15 and 23.5 on; an older one checks CommonJS only, and refuses a module as the entry.
