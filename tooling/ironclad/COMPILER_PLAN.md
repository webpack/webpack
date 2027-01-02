# A JavaScript compiler to native code, without a garbage collector

<!-- cspell:ignore Binaryen DWARF libc bytestring bytestrings isize Koka monomorphization monomorphized Perceus Polonius Porffor reborrows TLSF usize vtable Wasmer wasmtime -->

A plan, by steps. Ironclad's rules become the compiler's borrow checker; what it
checks today at run time has to be proven before the program runs.

## Where we are

The work lands in `main` as several pull requests, the annotations first and
the compiler last. Each is compiled on this branch before it opens, so what an
annotation says is proven, and its speed, memory and bugs are measured here.

| Order | Step                                                                                                                   | State          | Next                                                                                   |
| ----- | ---------------------------------------------------------------------------------------------------------------------- | -------------- | -------------------------------------------------------------------------------------- |
| 1     | Verify every annotation `lib` has on this branch                                                                       | In progress    | Each one proven by the compiler or by a run, and none that nothing needs               |
| 2     | PR: the linter, the leak checker (`instrument.js`), its CI job and `ironclad.d.ts`                                     | Waits for 1    | Its own branch from `main`, without what only the compiler needs                       |
| 3     | PR: the annotations of the parsers, with the changes to `lib` they need                                                | Waits for 2    | CSS, HTML and XML, JavaScript, Markdown                                                |
| 4     | PRs: annotations and leak fixes for the rest of `lib`, a folder each                                                   | Waits for 3    | `util`, `html`, `css`, `javascript`, then the others; the printers with their language |
| 5     | Here, for each of those: compile the same code, compare it with Node.js, measure speed and memory, fix every bug found | Goes with each | The same numbers in each pull request                                                  |
| 6     | PR: the compiler, if its numbers are worth it                                                                          | Waits for 4    | Strict, dynamic and native mode                                                        |

Step 1 settles the annotations' own design before any is added, in this order:

1. Done: no `implements Shared`. A counted value is typed `Rc<T>`
   where it is made or kept, as in Rust, and not on the class.
2. Done: `Mutable<T>` only where a variable's value is written into, as `let` already
   says that it is given another one. Never on a parameter: one is moved, `Borrowed<T>`
   or `MutablyBorrowed<T>`, as in Rust.
3. Done: no `Unsafe<T>`, as Rust's `unsafe` marks a block or a function, not a type.
   `usize` for a length, offset or index, `isize` for one that may be `-1`, `i32` for
   any other whole number: a native binary may then make them 64 bits wide.
4. Done: `Owned<T>` needs a lifetime, `Owned<T, "a">` as Rust's `Parser<'a>` and
   `Owned<T, "static">`; owning alone is the default, so it is written `T`.
5. Done: what Rust has a type for takes its name: `FnOnce<F>`, `Rc<T>` and `Weak<T>`,
   beside `Cell<T>` and `RefCell<T>`. What is only syntax in Rust is a word in full:
   `Borrowed<T>`, `MutablyBorrowed<T>`, `Mutable<T>`, `Move<F>`, `RawPointer<T>`.

What the compiler does today:

| Part                                                             | State                                                                                                                                                                                                                           | Later                                                                                                        |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Parsers in strict mode (Milestone A)                             | Done: CSS, HTML and XML, JavaScript, Markdown, with Node.js's result on every input compared, and faster than Node.js on each of the 10 inputs measured, most using more memory                                                 | Less memory                                                                                                  |
| Strict mode for all of `lib`                                     | 2,466 of 4,123 functions in `lib/javascript/`, 802 of 1,403 in `lib/css/`, 653 of 1,025 in `lib/html/` and 235 of 671 in `lib/util/` compile strict as they are                                                                 | Read more of the types already written: about 1,100 functions stop at a type the compiler cannot read        |
| Dynamic mode (Phase D)                                           | Nearly done: plain JavaScript compiles as it is. Over 99% of test262 and 99% of V8's own tests pass, and 98 of 102 npm packages give Node.js's results. 3 to 5 times slower than Node.js on webpack's minifiers, enough for now | `Worker`, web streams, ciphers, TLS servers, `http2`; more speed                                             |
| Native programs (Phase N)                                        | Works on Linux: every test program of dynamic mode gives Node.js's output and exit code, with `error.stack`, processes, sockets and `http`                                                                                      | Run it on macOS, Windows and ARM; TLS; `wasm32-wasi`                                                         |
| The printers (Milestone B) and the rest of webpack (Milestone C) | Wait                                                                                                                                                                                                                            | [Phase 5](#phase-5-and-milestone-b-the-printers-compiled-last), [Phase 6](#phase-6-the-rest-of-webpack-last) |

Left out by choice: `Atomics` between threads, `ShadowRealm` and proper tail
calls.

## Goal

Compile a typed subset of JavaScript to native code that manages memory the
way Rust does: every value has one owner, is freed when that owner goes away,
and sharing is explicit. No tracing garbage collector at run time; only the
optional [dynamic mode](#two-modes-strict-and-dynamic), for migrations, keeps
one for the values it boxes.

Like AssemblyScript, the subset requires types and leaves some features out.
Unlike AssemblyScript, which keeps a garbage collector, memory is managed by
ownership, with reference counting only where code asks to share.

**Target:** the whole of webpack, compiled. The JavaScript syntax parser
(`lib/javascript/syntax-parser.js`) and printer (`syntax-printer.js`) come
first: they are self-contained, already keep their tree in typed arrays, and
have large fixture and spec suites to compare against.

## Two modes: strict and dynamic

- **Strict, for what is typed with ownership:** the typed subset below, checked before the
  program runs, no collector. Everything in [Steps](#steps) builds this mode.
- **Dynamic, for the rest of the same file** (`--dynamic` for all of a program): JavaScript's own semantics for code that is not typed or not
  in the subset yet, as Porffor compiles it. It exists for migrations: a whole
  file, or project, compiles as it is today, then moves to strict one function
  at a time, guided by a report of what still blocks it.
  - **Values:** an untyped value is one 64-bit slot, a NaN-boxed number or a
    tagged pointer; `typeof`, `===`, truthiness and `+` dispatch on the tag.
  - **Objects:** shapes (hidden classes) with a hash table fallback, so a
    dynamic object can gain properties.
  - **Memory:** a mark-and-sweep collector of its own, by age, for dynamic values only;
    strict values never are collected. Counting them would need a release for
    every temporary, on every path an exception takes, and a cycle collector
    besides. Its roots are a shadow stack in linear memory, so it needs nothing
    from the engine and works the same in a native binary; it runs only where
    compiled code asks, entering a function or repeating a loop.
  - **Boundary:** a strict value entering dynamic code is boxed; a dynamic value
    entering strict code is checked against the strict type, and a mismatch
    throws a `TypeError`, as a failed cast would.
  - **Cost:** dynamic code is slower and keeps a collector, so the report counts
    it, and a build can forbid it (`--strict-only`).

## Principles

1. **Every check is static.** A program the checker accepts never fails an
   ownership rule at run time; ironclad's run-time instrumentation stays only to
   test the rules against real code. Dynamic mode is the exception, by choice,
   and is checked at run time instead.
2. **Rust's rules, rustc's codes.** Each rule keeps a case whose `main.rs` rustc
   rejects with the same error codes, as ironclad's cases do today.
3. **Valid JavaScript stays valid JavaScript.** A program in the subset runs
   unchanged on Node.js, so every compiled program can be compared with Node's
   output.
4. **Explicit over inferred where inference would guess.** Infer what rustc
   infers (elided lifetimes, non-lexical borrows); ask for a marker otherwise.

## The language subset

### Types

- Every binding, parameter, field and return has a type known at compile time,
  from JSDoc (`@type`, `@param`, `@returns`, `@typedef`, `@property`, `@template`).
- Numbers, as AssemblyScript types them but written in JSDoc so the code stays
  JavaScript: `number` is `f64`; `i8` to `i64`, `u8` to `u64`, `f32`, `f64`,
  `bool`, `isize` and `usize` by `@type {i32}`. An integer type wraps and
  truncates as WebAssembly does; the type checker inserts no conversion silently.
- Classes have a fixed layout: their fields are the ones the constructor and
  the class body declare, each with a type, laid out once in linear memory.
- Nullability is part of the type: `T | null` and `T | undefined` only where
  written, as AssemblyScript's `T | null`.
- Classes are structs with methods; `extends` is single inheritance with a
  vtable; interfaces are `@typedef` object types, checked structurally.
- Unions: a union of string literals is an enum (E0004 already checks a
  `switch` over it); an object union with a literal `type` field is a tagged
  enum; `T | undefined` is `Option<T>`.
- Generics: `@template T`, monomorphized per use, as Rust and AssemblyScript do.
- Type declarations for `i32` and the other number types ship in a `.d.ts`, so
  `tsc --checkJs` and editors read them too.

### Ownership

- A binding owns its value; `b = a`, `x.f = a`, passing by value and storing
  into a collection move it. Numbers, booleans and strings are `Copy`.
- Borrows: `Borrowed<T>` / `MutablyBorrowed<T>` parameters and bindings
  (`&T` / `&mut T`); most of them inferred (see the checker below). As types,
  TypeScript checks a borrow's writes too.
- Lifetimes: elided by Rust's rules; named as a second argument,
  `Borrowed<T, "a">`, when a result or a struct keeps a borrow, and bounded
  as `Borrowed<T, "a: b">`.
- Mutability: `Mutable<T>` on bindings, never on parameters; a method that writes
  `this` takes `&mut self`, inferred.
- Interior mutability: `Cell<T>` and `RefCell<T>` fields, module-level state
  typed `RefCell<T>` (`Mutex` or a thread-local).
- Sharing: `Rc<T>`, and `Weak<T>` for back-pointers (a child's `parent`). No
  implicit cycles.
- Destructors: `[Symbol.dispose]()` methods run when the owner goes away, by
  `x[Symbol.dispose]()` or at a `using` declaration's scope end, in reverse
  declaration order, as Rust drops.

### Closures

- A closure borrows what it captures and may not outlive it (E0373); a
  closure cast `Move<F>` owns what it captures.
- `FnOnce<F>` closures run once; a closure that writes what it captures is
  `FnMut`.
- Callbacks stored for later (hooks, event listeners) must be `Move<F>`.

### Standard library mapping

| JavaScript                  | Native                                                                        |
| --------------------------- | ----------------------------------------------------------------------------- |
| `Array<T>`                  | `Vec<T>`                                                                      |
| `Map<K, V>`                 | `HashMap<K, V>`, insertion-ordered                                            |
| `ArrayBuffer`, typed arrays | a buffer in linear memory, as AssemblyScript's                                |
| `Set<T>`                    | `HashSet<T>`, insertion-ordered                                               |
| `string`                    | immutable, reference-counted UTF-16 buffer (`Rc<[u16]>`), so copying is cheap |
| `number`                    | `f64`, or an integer type by marker                                           |
| `Error`                     | a struct; `throw` is an unwinding return, `try` a landing pad                 |
| `Promise`, `async`          | a state machine per `async` function, as Rust lowers `async fn`               |

### Left out

`eval`, `new Function`, `with`, `arguments`, changing a prototype after
creation, adding properties to an object outside its type (a `Map` instead),
`WeakMap`, `WeakRef`, `FinalizationRegistry`, `Proxy`, `delete` on typed
objects, getters with side effects on shared data, `globalThis` writes.

## The compiler

1. **Parser:** webpack's own JavaScript parser, through the `javascript.syntax`
   facade; comments kept for JSDoc.
2. **Name resolution:** webpack's `analyzeScope`, as ironclad uses it.
3. **Type checker: ours.** JSDoc types resolved across files
   (`tooling/ironclad/types.js` is the start), then checked: assignability,
   unions, number types (`i32`, `u8`, `f64`, …), integer arithmetic and
   conversions. It grows feature by feature; the compiler owns its types and
   does not depend on TypeScript in the end.
   - **TypeScript as scaffolding:** until our checker covers a feature that
     would cost much code (generics, narrowing, overloads, inline object
     types), the compiler asks TypeScript's compiler API (`checkJs` program,
     `checker.getTypeAtLocation`) for that answer, through one module. Each
     such call is a listed gap; removing the last one removes TypeScript.
   - **Cross-check:** while both exist, tests compare our checker's type with
     TypeScript's on `lib/`; a disagreement is a bug in one of them.
4. **Lowering to an intermediate representation:** a control-flow graph of
   basic blocks with explicit moves, copies, borrows and drops, like Rust's MIR.
   Each expression node carries effect bits (reads memory, writes memory,
   calls, writes a local), set as the node is built, as Porffor's IR does, so
   the optimizations know what they may reorder, merge or remove.
5. **Borrow checker on that graph:** moves, borrows, lifetimes and drops on
   every path (see below).
6. **Optimizations:** drop elision, reference-count elision for `Rc<T>`
   values whose count provably does not change, inlining, escape analysis to
   keep values on the stack.
7. **Backend:** WebAssembly first, emitted and optimized with Binaryen; native
   binaries from it through `wasm2c` or an ahead-of-time compiler (wasmtime,
   Wasmer). See [WebAssembly first](#webassembly-first). A second backend
   renders the same IR to C, as Porffor does, for native code without a
   WebAssembly runtime in between. Last, an LLVM backend emits LLVM IR from the
   same IR, for every target LLVM supports; `zig cc` and `zig build-exe`
   compile and link it, and the C backend's output, for any platform from one
   machine. See [Native backends](#phase-n-native-backends).
8. **Runtime:** an allocator, strings, `Map`/`Set`, panics and unwinding, and
   the small part of Node's API the subset keeps (files, processes, timers).
   It is written in the subset itself over the memory intrinsics of
   `memory.js`, as `heap.js` is and as Porffor writes its built-ins, so it runs
   on Node.js too and is tested like any program. It is precompiled once, and a
   program links only the functions it calls.

## WebAssembly first

Why it comes before C or LLVM:

- **Simple to emit:** a stack machine with no registers to allocate; a module
  that does not validate is a bug found at once.
- **Runs inside Node.js:** a compiled program and the same program as
  JavaScript run in one process, so their outputs compare directly.
- **Binaryen** emits, validates and optimizes it, so no optimizer has to be
  written first.
- **Native code follows:** `wasm2c` turns a module into C, and wasmtime or
  Wasmer compile it ahead of time to a binary.
- **webpack already bundles `.wasm`,** so a compiled module is usable from a
  real build.

What to settle before the first module:

| Question                        | Choice                                                                                                      |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Memory                          | linear memory with our own allocator, not the WebAssembly GC proposal: the point is no collector            |
| Allocator                       | a size-class allocator in the runtime, as AssemblyScript's TLSF; arenas on top                              |
| Strings                         | UTF-16 buffers in linear memory, reference counted; the JS String Builtins proposal at the boundary with JS |
| Exceptions                      | the WebAssembly exception handling proposal, which Node.js runs                                             |
| Input and output                | JavaScript imports on Node.js, WASI for a native binary                                                     |
| `async`                         | lowered to a state machine per function; JS Promise Integration later, where available                      |
| Calls between JS and the module | a generated binding layer, as AssemblyScript's, copying values across the boundary                          |

Dependencies and code we take from others:

- **Binaryen is a dependency:** it builds, validates and optimizes modules, so
  we do not write our own emitter or optimizer.
- **AssemblyScript is a reference, never a source to copy:** we read its
  design, its choices and its tests, then write our own implementation, built
  for this compiler's ownership model. Translating its code line by line would
  still be its code; we take the ideas and make them better.

What to learn from AssemblyScript:

- **Its number types and their semantics**, written anew in JSDoc instead of
  TypeScript syntax.
- **Fixed class layouts** and how its standard library builds `Array`, `Map`,
  `Set`, `String` and typed arrays on linear memory.
- **Its loader and bindings** between a module and JavaScript.
- **Not its garbage collector:** ownership and counted sharing take its place.

## The borrow checker

What it adds to ironclad, in order:

1. **Control flow:** checks on the graph, not on source order, so branches,
   loops, `break`, `continue`, `try`/`catch`/`finally` and early returns are
   exact. Ironclad's static move check approximates this today.
2. **Moves into calls:** a call's callee is known statically (types and
   monomorphization), so moves into parameters taken by value are checked on
   every path, not only where the code runs.
3. **Non-lexical lifetimes:** a borrow lives until its last use, inferred, so
   `const chunks = group.chunks` needs no marker.
4. **Two-phase borrows** (`list.push(list.length)`) and reborrows, as rustc
   accepts them.
5. **Lifetime inference** for function results and struct fields, with the
   explicit `'a` only where elision does not decide.
6. **Drop checking:** a value is dropped once, on every path; a use after a
   drop or a partial move is E0382; `using` drop order follows Rust's.

Approach: follow rustc's NLL design (liveness, then region constraints), and
keep Polonius in mind for the cases NLL rejects.

## Memory management at run time

- **Owned values:** freed at their drop point; no count.
- **`Rc<T>` values:** reference counted, with counts removed where the
  checker proves them unneeded (Perceus, as in Lean and Koka).
- **Cycles:** forbidden without `Weak<T>`; a debug build checks for
  leaked `Rc<T>` cycles at exit.
- **Arenas:** a `/** @arena */` scope frees everything allocated in it at once,
  the natural fit for webpack's per-`Compilation` data.
- **Strings:** immutable and reference counted, so a copy costs an increment.
  A string whose characters all fit in one byte is stored one byte per
  character (Porffor's bytestring); UTF-16 only when a character needs it.
  Most of what webpack reads is ASCII, so most strings take half the memory.
- **Dynamic values:** only in dynamic mode; see
  [Two modes](#two-modes-strict-and-dynamic).

## Steps

The order is the one of [Where we are](#where-we-are).

Sizes: **S** is days, **M** is one to three weeks. Each step ends with what
proves it is done; a phase ends with a milestone that runs.

### Phase 0: groundwork

| #   | Size | Step                                                                                                                                  | Done when                                                                                |
| --- | ---- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 0.1 | S    | Done: `tooling/ironclad/compile.js`, named ironclad, `node tooling/ironclad/compile.js <file> -o <module.wasm>`, Binaryen 132         | an empty module builds and runs on Node.js                                               |
| 0.2 | S    | Done: `tooling/ironclad/ironclad.d.ts`, read by `tsc` and by `typecheck.js` through `@typedef` and `@import`; `number` reads as `f64` | a typed file checks clean in `tsc`, and our checker reads each declaration's number type |
| 0.3 | S    | Done: `tooling/ironclad/compare.js`; results and thrown errors compared, printed output waits for a host import                       | a failing comparison prints both sides                                                   |
| 0.4 | S    | Done: `tooling/ironclad/SUBSET.md`, 12 rules, each reported by `checkSubset` in `typecheck.js`                                        | each rule has an example and, where it applies, a rustc twin                             |

### Phase 1: numbers and functions

| #   | Size | Step                                                                                                                                                                   | Done when                                                      |
| --- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 1.1 | M    | Done: `checkNumbers` in `typecheck.js`: `mixed-types`, `mismatched-types`, `literal-out-of-range`, `condition-not-bool`; overflow left as a divergence                 | it rejects a mixed `i32`/`f64` expression with no conversion   |
| 1.2 | M    | Done: `compile.js` lowers to basic blocks, Binaryen's Relooper structures them; `instantiate` converts `bool` and `u32` at the boundary; overflow differs, as recorded | `fib`, `gcd` and `isPrime` compile, validate and match Node.js |
| 1.3 | S    | Done: calls in both directions and recursion; a top-level `const` with a literal is a WebAssembly global; `let` and other values at the top wait for `static`          | a multi-function file compiles and matches                     |
| 1.4 | S    | Done: `switch` on numbers; 3 cases or more within 128 values (or 4 per case) take a `br_table`, others test `===` in order; on strings it moves to 3.1                 | the tokenizer's character switches compile                     |

### Phase 2: memory and ownership

| #   | Size | Step                                                                                                                                                                                                                                                                                                                                       | Done when                                                                  |
| --- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| 2.1 | M    | Done: `heap.js`, written in the subset over the intrinsics of `memory.js` and compiled by ironclad; size-class free lists, a live count, a trap on a double release; no coalescing yet                                                                                                                                                     | every test ends with nothing allocated                                     |
| 2.2 | M    | Done: three typed arrays, bounds-checked, owned by the `const` that makes them and released on every way out of its scope; `heap.js` linked in; moving one waits for 2.4                                                                                                                                                                   | a program building a column of numbers matches Node.js                     |
| 2.3 | M    | Done: classes with fields from the constructor, methods and `new`, owned like arrays; returning a `new` value or an owned local moves it out; `ParserPosition` and `DestructuringErrors` compile unchanged. Object literals typed by a `@typedef`, `extends` and owning fields remain                                                      | the parser's small classes compile                                         |
| 2.4 | M    | Done: moves (bindings, calls, returns) with drop flags, `Borrowed<T>`/`MutablyBorrowed<T>`/`Mutable<T>` as ironclad writes them; E0382 by dataflow on every path, E0499, E0502, E0505, E0507, E0594, E0596 per call and write; twins of ironclad's cases give rustc's 15 errors in order. Borrows that outlive a call, and `@drop`, remain | ironclad's move, borrow and drop cases give rustc's codes with nothing run |
| 2.5 | S    | Done: a `@drop` call consumes the instance (E0382 after); a missed `@drop` on some path is `drop-missed`, by a must-move dataflow; owning fields freed by per-class drop glue; `compare` reports leaked blocks, and every comparison test ends with none                                                                                   | the allocator's count stays zero across the differential tests             |

### Phase 3: strings and collections

| #   | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Done when                                                                                            |
| --- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| 3.1 | M    | Done: `strings.js` in the subset over `memory.js` and `heap.js`; one byte per character when every one fits, else UTF-16; reference counted, temporaries released at statement end; literals in a data segment before the heap; `+`, `===`, `length`, `charCodeAt`, `slice`, `indexOf`, `switch` on strings; a scanner modelled on the parser's word and string reading matches Node.js                                                                                                                                                                                  | the parser's identifier and string scanning compiles                                                 |
| 3.2 | S    | Done: exported functions take and return strings; `instantiate` copies each in (one byte per character when every one fits) and out, releasing both; the scanner reads the whole of `syntax-parser.js` (614 KB) to Node's checksum with nothing left live                                                                                                                                                                                                                                                                                                                | a compiled function takes and returns strings from Node.js                                           |
| 3.3 | M    | Done: `Array<T>` / `T[]` of numbers, strings, instances, typed arrays and arrays; `arrays.js` in the subset, doubling its data block; literals, indexing, `length`, `push`, `pop`; owns its items through drop glue per element type; `Mutable<T>` for writes and pushes; out of range and empty `pop` trap                                                                                                                                                                                                                                                              | array-heavy tests match Node.js                                                                      |
| 3.4 | M    | Done: `Map<K, V>` and `Set<T>`, insertion-ordered, in `maps.js` in the subset; numbers by value (SameValueZero), strings by characters, objects by identity; `get`, `set`, `has`, `delete`, `add`, `clear`, `size`; own keys and values through drop glue per table type; top-level tables of literals built once at start, lent only (E0596, E0507 as rustc's statics). `get` of a missing key traps until `T \| undefined`                                                                                                                                             | the parser's keyword and option tables compile                                                       |
| 3.5 | S    | Done: `for…of` over arrays, strings (by code point, surrogate pairs whole), sets, maps (`[key, value]`, holes) and a map's `keys()`, `values()`, `entries()`; an index loop over the runtime, skipping deleted entries; the collection lent for the body: changing it is E0502, assigning its field E0506, as rustc's 26 errors in the borrow twins                                                                                                                                                                                                                      | iteration tests match                                                                                |
| 3.6 | S    | Done, by its checks: a program keeps only the runtime functions its exports and start function reach (Binaryen's `remove-unused-module-elements`), so one string method links `stringCharCodeAt` and what it calls; the runtime files' checks are cached per process, keyed by every runtime source, and redone when one changes; `checkSubset` records the facts, so no file is checked twice. Compiling `strings` 36.7 to 17.0 ms, `tables` 63.0 to 28.6 ms. Caching compiled WebAssembly waits for a linker (`wasm-merge` or N.3's): Binaryen.js cannot merge modules | a program using one string method links only that method; the cache rebuilds when a built-in changes |

### Phase H: the HTML tokenizer first, measured

HTML goes before JavaScript: `lib/html/syntax-tokenizer.js` (5.3k lines), then
its tree builder. It is annotated in place in `lib/`, so one source serves
both builds and its own tests keep it correct. The audit (H.1) ran the checker
and the compiler on the file; method bodies show their gaps only once the class
compiles, so H.8 stays open until then.

| #    | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Done when                                                                                                  |
| ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| H.1  | S    | Done: audit by the checker and compiler. 354 number problems (offsets written `number`, read as `f64`, where `charCodeAt` and the tables take `i32`); 49 `module.exports.X = X`; 18 arrow-function constants; 2 constant expressions; a `Uint16Array` table filled by a top-level loop; an object-literal enum (`Quote`); the generated `Record<string, string>` entity table; 2 regular expressions; a string field; `CallbackTokenizer extends Tokenizer` overriding `on*`                                                                                                                                                                                                                                                                                                                                                                                                                                               | a table of constructs, counts and the step that covers each                                                |
| H.2  | M    | Done: `module.exports.X = X`; arrow functions and function expressions in a `const` as functions, expression bodies included; constants folded from literals and constants (`\|`, `&`, `^`, shifts, `+`, `-`, `*`, `~`, `-`; `>>>` as `u32`); an object literal of constants as an enum, in `case` tests too; `startsWith`. The helpers, mirrored in `test/fixtures/ironclad-programs/html-helpers.js` with their regular expressions as loops, match Node.js on every ASCII unit                                                                                                                                                                                                                                                                                                                                                                                                                                          | the tokenizer's helpers (`isAscii*`, `getContentModeForRange`, the XML scanners) compile and match Node.js |
| H.3  | S    | Done: `Int8Array`, `Int16Array`, `Uint16Array` beside the others; any integer stored into a narrow element wraps, as JavaScript and `store8`/`store16` do; top-level code runs once in one start function, where tables are owned and writable, then kept as statics; a top-level `let` is refused                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `CHAR_CLASS` compiles unchanged                                                                            |
| H.4  | M    | Done: string fields, one reference each, released on write and by drop glue; `T \| undefined` for an owned `T` as a nullable pointer: `=== undefined` and `!== undefined` test it, `undefined` writes release, and using it as `T` traps when null, as `unwrap` does; `test/fixtures/ironclad-programs/fields.js` mirrors `_source`, `_lastOpenTagName` and `_matchedEntities` and matches Node.js                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `_source`, `_lastOpenTagName` and `_matchedEntities` compile                                               |
| H.5  | M    | Done: `extends` within a file; a subclass keeps its base's fields at the same offsets; a class id in the first word of every class in a family; a dispatch function per overridden method, choosing by that id, and direct calls for the rest; overrides must keep the signature; `super(…)`, `super.method()`; subclasses where the base is expected, freed by dispatching drop glue; field types from module constants. `test/fixtures/ironclad-programs/inheritance.js` mirrors the `on*` design and matches Node.js                                                                                                                                                                                                                                                                                                                                                                                                    | `CallbackTokenizer`'s `on*` dispatch matches Node.js                                                       |
| H.6  | S    | Done: the entity table is a `Map<string, string>` from `generate-html-data.js`, a static table the compiler builds; the HTML benchmark under its own V8 flags is unchanged (`tokenize` 115 to 113 ms, `parseHtml` 383 to 387 ms, loading 3.8 to 3.5 ms). The two regular expressions stay: as loops the XML benchmark lost 29% (`tokenize` 20.2 to 26.1 ms), so the compiler takes a one-class regular expression instead, `/[…]/` with `test` and a sticky `/[…]*/y` with `lastIndex`, its class read from the expression itself                                                                                                                                                                                                                                                                                                                                                                                          | the JavaScript tokenizer is no slower on the HTML benchmark, and both compile                              |
| H.7  | M    | Done: `syntax-tokenizer.js` declares `/** @typedef {number} i32 */`, `i32` to the checker and `number` to TypeScript (`types.d.ts` unchanged); 190 offsets and code units as `i32`; `&mut self` marked on the 37 methods that write fields or call one that does, every `on*` handler included, as a `&mut self` trait method; `@returns {void}` on 19. Only comments change, and the HTML tests give `HEAD`'s results. The checker reads string-literal unions as `string`, keeps `Math.min`/`Math.max` of one integer type in it, and keeps a base field's type when a subclass sets it from an expression                                                                                                                                                                                                                                                                                                               | the file passes the checker and the borrow checker; its tests pass on Node.js                              |
| H.8  | M    | Done: `lib/html/syntax-tokenizer.js` compiles whole, in place: a 351 KB module before optimizing, whose `tokenize` and `tokenizeXml` give Node.js's tokens callback for callback on all 3,296 HTML and 1,641 XML fixtures, freeing what they allocate. Five reads past the input's end, `NaN` in JavaScript, are bounds-checked in `lib/` (the benchmarks unchanged). `try`/`finally`, `includes`, an ASCII `toLowerCase`; objects a host passes in (`HtmlTokenCallbacks`) as handles, each callback and value a host import (`has`, `get`, `call` with the count of arguments passed), strings the host passed in handed back as its own; number and `{}` parameter defaults given by the host; a temporary receiver (`new C().method()`); an exported table, enum or class kept inside and listed in `unexported`; memory sized for the literals. The callback types write `i32` (comments only; `types.d.ts` unchanged) | the whole file compiles                                                                                    |
| H.9  | S    | Done: `test/fixtures/ironclad-programs/html-checksum.js`, a `Tokenizer` subclass in the subset, mixes every token into a checksum; compiled after the tokenizer's source (until a program links another file), it gives Node.js's checksum on all 3,296 HTML and 1,641 XML fixtures, freeing what it allocates. Calls may leave out trailing `{T=}` parameters of pointer types                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | every `test/fixtures/html` document gives Node.js's checksum                                               |
| H.10 | S    | Done: `measure-html.js` times the benchmark's generated documents, median of 21; `compile(…, { optimize: true })` runs Binaryen at `-O3` with small functions inlined; `instantiate` copies a string in with `Buffer#write` as `latin1` or `ucs2` (1.98 ms to 0.04 ms for 1.6 M units) and every module is validated. Results below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | a table of times and sizes in this plan                                                                    |

H.10's results, `node tooling/ironclad/measure-html.js 21` (Node.js 22, one core):

| Document                          | Node.js | Wasm    | Wasm, optimized | Copy in |
| --------------------------------- | ------- | ------- | --------------- | ------- |
| HTML, 7000 sections, 2.45 M units | 8.7 ms  | 20.3 ms | 9.3 ms          | 0.18 ms |
| SVG, 4000 groups, 1.38 M units    | 4.9 ms  | 10.4 ms | 3.3 ms          | 0.09 ms |

- **Size:** 361,865 bytes (153,694 gzipped) plain; 364,092 (80,482 gzipped)
  optimized, compiled in 5.8 s. Inlining up to 20/80 instructions gained
  nothing and grew the module to 836 KB.
- **Where the time went:** before the one-unit `stringIndexOf` scan,
  `stringIndexOf` and `unitAt` took 48% of the optimized run (31.0 ms HTML).
- **After profiling** (V8's tick log, 100 µs samples, mapped to TurboFan's
  machine code): a SIMD scan for one-unit `indexOf` (`find8`, `find16` of
  `memory.js`) and one unsigned compare for `charCodeAt`'s bounds bring the
  optimized build to 6.8 ms on HTML and 2.8 ms on SVG, 1.3 and 1.7 times
  Node.js; 363,445 bytes, 80,567 gzipped.
- **What is left:** `tokenize`, one function of 23k lines after inlining, is
  43% of the run, spilling locals at its loop head. Inlined `this.mix()`
  calls write and read the same field through memory, which V8 does not
  forward in linear memory: `_emitOpenTag` is 15% here, 1.4% on Node.js.
  Reading a string's length and width once per function gained nothing.
- **Then:** H.11 and H.12 below.

| #    | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Done when                                                   |
| ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| H.11 | S    | Done, without JS String Builtins: they read no linear memory, so a string is first copied into a GC `i16` array for `fromCharCodeArray`. Out of 1.6 M units that took 2.3 ms against 0.6 ms for a `Buffer` view; out of 100k strings of 12 units, 2.3 ms against 7 ms. A `Buffer` over memory, made again only after growth, does both: 0.2 ms and 3.6 ms. `instantiate` copies in and out through it: 100k calls taking and returning a short string, 38.7 to 28.7 ms | a measured way out, kept where it wins                      |
| H.12 | S    | Dropped: store-to-load forwarding after Binaryen's inlining forwarded 103 loads and halved `_emitOpenTag`'s share of the profile (15% to 7%), but `tokenize`'s rose by as much: the CPU already overlapped that chain. Both builds alternating in one process: HTML 6.89 ms either way, SVG 2.80 against 2.75 ms. The prototype's gain came from timing the builds one after the other                                                                                 | a gain measured with both builds alternating in one process |

### Phase D: dynamic mode, behind a flag

For migrations and, later, any JavaScript; strict code never depends on it.
`dynamic.js` generates the code, `values.js`, in the subset, is its runtime.

| #    | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Done when                                                                                                                                              |
| ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| D.1  | M    | Done: `dynamic/`. The runtime (`cells.js`, `objects.js`, `operators.js`, `runtime.js`) is in the subset and compiled by the strict compiler, 49 KB; `scopes.js` and `lower.js` turn plain JavaScript into about 45 operations, `emit.js` writes those as WebAssembly; the built-ins are plain JavaScript in `library/`, compiled the same way. Every statement and expression but direct `eval`, `using` and modules is lowered: closures, classes with private names, generators, destructuring, `with`, Annex B. types pick it, or `compile.js --dynamic` for all of a program; a program may be many files, each `require` of a literal followed as Node.js finds it, JSON and cycles included                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | an untyped `gcd` and string concatenation match; `test/fixtures/ironclad-dynamic/` runs as on Node.js                                                  |
| D.2  | M    | Dynamic objects: shapes with a hash-table fallback, inline caches, property reads and writes, `in`, `delete`. Done, but for proxies' hooks, unused until `Proxy` exists                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | an object built property by property matches Node.js                                                                                                   |
| D.3  | M    | Memory for dynamic values: a mark-and-sweep collector with a shadow stack for its roots. Done. It looks through the young values alone, those made since the last collection, and what old ones were given since (`touch` in `cells.js`), until the old ones double. Values never move, unlike V8's: cells of one size lie in pages, a new one takes the next place of a free run, and a sweep goes over the pages used since the last one. A loop making 2 million short-lived objects beside 300,000 old ones takes 36 ms instead of 138, as long as beside none; writing a new object into an old one a million times takes 213 to 235 ms instead of 184                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | nothing stays after a second run of a program, cycles included                                                                                         |
| D.4  | S    | The boundary: strict values boxed into dynamic code; dynamic values checked against the strict type on the way back, a `TypeError` when not. Done for numbers, 64-bit integers, strings, booleans, their absent forms, errors, functions and instances of classes, both ways, between files that `require` each other (`dynamic/boundary.js`, `dynamic/surface.js`, `dynamic/crossings.js`, `dynamic/instances.js`), and for arrays a strict function borrows or gives away; the host's side copies plain data and wraps functions (`host.js`). Refused as the program compiles: other arrays, maps, sets, records and classes extending `Error`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | a mismatch throws as a failed cast would; a match costs one tag check; `test/fixtures/ironclad-mixed/` runs as on Node.js, nothing left on either side |
| D.5  | S    | The migration report: per file and function, what compiles strict, what dynamic, and the annotation or rewrite each dynamic part needs. Done: `dynamic/report.js`. In `lib/javascript/` 2,429 of 4,123 functions compile strict as they are, in `lib/css/` 799 of 1,403; what most of the others need first is a parameter's type the checker can read                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | run on `lib/javascript/`, it lists what blocks Milestone A                                                                                             |
| D.8  | L    | The built-ins, in `library/`, each measured by its directory of test262's `built-ins/`. All of ECMAScript's are in. Code from strings, `eval` and the `Function` constructors, is parsed by webpack's own parser compiled in dynamic mode and run by `interpreter.js`; only a program that names `eval` or `Function` links them (3.5 MB). `language/expressions` passes 11,131 of 11,156, `language/statements` 9,368 of 9,399. Webpack's parser, compressor and mangler, 56 files as they are, minify `lodash.js` and `lib/Compilation.js` byte for byte as on Node.js. Of `language`, `built-ins` and `annexB` 48,536 of 48,813 pass (99.4%); the rest are mostly `Atomics` between threads (112), `ShadowRealm` (61) and proper tail calls (34). `Temporal` passes all 4,626 of its tests, and `Intl` 1,154 of 1,244 in English, its only language; `Temporal` with other calendars does not. Left: other languages and calendars, `Intl.DurationFormat`                                                                                                                                                                                                                                     | each directory passes, or its failures are listed                                                                                                      |
| D.9  | M    | Paused at 3 to 4 times Node.js's time, which is enough for code without types for now; what is correct and complete comes first. Speed: on 20 small benchmarks 3.1 times Node.js's time on average (geometric), 8 at first; webpack's CSS minifier takes 4.6 times, its Markdown one 3.4; a loop on numbers takes the same, sorting 2.7 times. Done: values that stay in registers unless a collection needs them, ranges that make additions integers, calls by name, inline caches that remember a missing property, literals made with their final shape, a short string's units and an array's few elements in its cell, conditions made branches last (`dynamic/branches.js`), in strict code too, one test as a function starts for the stack's end and a collection. Left: a class's fields are defined one by one through the runtime, which makes `new` of a class with two of them 2.7 times slower than assigning them in the constructor; V8 puts seldom run code between the rest without branch hints, behind a flag up to Node.js 24, which take a sixth off the CSS minifier; a generator copies its frame, and code nested or chained some hundred levels deep does not compile | a table against Node.js, each row's cost explained                                                                                                     |
| D.10 | M    | Size: a program in one module carries only what it reaches of the library. Done: `dynamic/reach.js` follows the globals, syntax and property names from the program, and keeps every method of what it carries once a computed name is one it cannot know. The runtime has nothing for values the program cannot make, as big integers and typed arrays (`dynamic/kinds.js`), what is carried of the library is one file with its constants written in place, and `hasShortMessages` leaves out the texts of errors. `console.log("hi")` is 94 KB, 34 KB gzipped, 81 KB with short messages, of 1.35 MB before; one that uses `Map`, `Promise` and `RegExp` is 268 KB. A program with `eval` carries everything                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `test/unitCases/tooling/ironcladReach.unittest.js` runs one program for each global, alone                                                             |
| D.11 | L    | The mode chosen for each function, not each file. Done for functions of numbers, strings and booleans (`dynamic/automatic.js`): one whose types check and that has a loop or calls a built-in gets a strict twin, which gives up, having written nothing, wherever Node.js would do otherwise, and the dynamic body runs then; so a wrong annotation never throws. A marker in the file still decides for all of it, and `compile.js --dynamic --report` says why each other function is dynamic. A hash of 1,000 characters takes a seventh of the time. In webpack's own files 1 to 3% of the functions qualify, as most read an object. For all the others types choose what the dynamic code tries first (`dynamic/declared.js`, `dynamic/inline.js`): typed arrays and strings read in place, `Map`, `Set` and string methods without a call of the library, functions of other files and getters called by their names. Left: numbers held as integers where a type says so, a field read without its inline cache, `RegExp` methods; each allocation, which types do not spare                                                                                                            | a file with some functions annotated runs as on Node.js, and the report names each function that fell back and what it lacks                           |

### Across the phases

| #   | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Done when                                                             |
| --- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| X.1 | S    | `dynamic/test262.js` runs the suite in 90 seconds for 20,555 tests, 13 ms a program, as the program is a WebAssembly module beside the library's. The last whole run passed 48,536 of 48,813 tests (99.4%). `dynamic/engines.js` runs the tests other engines have of their own, those of V8 (`mjsunit`, 9,423 files), QuickJS and core-js, and counts the ones Node.js passes; V8's are at 5,752 of 5,807 (99.1%), core-js's at 424 of 425 and QuickJS's at 51 of 52. Left: the parts of V8's stack-trace API that need `stack` to be an error's own property or the class a method was called on, which 35 of V8's ask for, the strict mode's rate, and a history file | CI records the rates on every push and shows what moved               |
| X.2 | S    | Benchmarks against Node.js: string concatenation and comparison, a linked list, small and large allocations, a parser loop                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | each reports time and peak memory beside Node's                       |
| X.3 | M    | Effect bits on IR nodes, then the optimizations that need them: dead code, common subexpressions, loop-invariant loads                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | a benchmark improves, and the comparison tests still match            |
| X.4 | M    | A C backend: the same IR rendered to C, as Porffor does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | the comparison tests pass through a C compiler as through WebAssembly |
| X.5 | M    | Self-hosting: ironclad compiles its own compiler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | the compiled compiler compiles the comparison tests to the same bytes |

### Phase 4: what every syntax layer needs

After Phase H: the parser and printer of CSS, HTML and JavaScript all end in
WebAssembly. Their trees are already typed-array columns (`_types`,
`_starts`, `_ends`, …), so the boundary keeps them in linear memory and
JavaScript reads them through views, with no copy.

The audit (4.1), `checkSubset` on each file and the compiler run with the
subset rules off. The compiler stops at a function's first refusal, so its
counts are a floor.

| File                      | Lines  | Subset problems | Compiler refusals | Most common                                           |
| ------------------------- | ------ | --------------- | ----------------- | ----------------------------------------------------- |
| `css/syntax-tokenizer.js` | 1,875  | 89              | 142               | constants computed by calls, functions of other files |
| `css/syntax-parser.js`    | 24,062 | 434             | 839               | untyped parameters and returns, 83 regexps            |
| `css/syntax-printer.js`   | 7,471  | 54              | 267               | untyped returns, 44 regexps, constants                |
| `html/syntax-parser.js`   | 25,504 | 522             | 680               | untyped parameters and variables, 33 regexps          |
| `html/syntax-printer.js`  | 1,727  | 3               | 56                | untyped parameters, 8 regexps, other files            |
| `js/syntax-tokenizer.js`  | 2,274  | 66              | 53                | `this` in functions (40), module state                |
| `js/syntax-parser.js`     | 18,906 | 328             | 274               | `this` in functions (78), module state, constants     |
| `js/syntax-printer.js`    | 72,123 | 255             | 126               | untyped parameters, 34 regexps                        |

Across them: 740 `mismatched-types` and 475 `mixed-types`, mostly offsets
written `number` (H.7's `i32` fixes them), 325 untyped parameters and
returns, about 200 regular expressions beyond one character class, 118
`this` outside a class, 53 accessors, 9 `delete`, 4 `for…in`, 3 `eval`.

| #    | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Done when                                                                                       |
| ---- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 4.1  | S    | Done: the audit above, every tokenizer, parser and printer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | a table of constructs, counts and the step that covers each                                     |
| 4.2  | M    | Done: a program is its entry and every file it requires with a relative path, linked into one module in Node.js's order, each file's functions behind its path. The checker copies an imported file's functions, classes, constants and enums with where each is declared; class ids, layouts, families and dispatch span files; each file's tables and top-level code run in one start function. A `require` in a function links as one at the top; a cycle calls across, and a constant read back across it is refused. `html-checksum.js` compiles from its own file: every fixture keeps Node.js's checksum. `require("./file").name` and memoized requires are left to the annotation steps                                                                                                                              | the HTML tokenizer's consumer compiles from its own file, with no textual concatenation         |
| 4.3  | M    | Done: an export returns an instance, moving it to JavaScript, and takes one as `Borrowed<T>`; `CompiledModule.classes` lists each shared class's fields and exports its drop glue. `instantiate` hands back a facade, a getter per field: typed arrays as views over the module's memory, made again after it grows; numbers of every width; strings read; `Array<T>` read on access; nested instances as facades; `release()` frees the tree, after which every facade from it throws. One walk reads the fixture's tree from Node.js and from WebAssembly alike. Methods through a facade and `Map`/`Set` fields are not shared yet                                                                                                                                                                                         | a tree built in WebAssembly is walked from Node.js with no copy                                 |
| 4.4a | M    | Done: `regexps.js`, a backtracking matcher in the subset with JavaScript's semantics (leftmost first, captures, lookahead, backreferences, empty-iteration checks), runs a program of `i32` words; `regexp-program.js` builds it at compile time from `@eslint-community/regexpp`'s tree, `i` folded into the classes. Of the syntax layers' and their utilities' 707 regular expressions, 699 match native `RegExp` on 251,640 comparisons, captures included; 4 lookbehinds, 3 `u` flags and 1 backreference under `i` are refused. `test` compiles, `lastIndex` for `g` and `y` included                                                                                                                                                                                                                                   | every regexp the syntax layers use matches as on Node.js                                        |
| 4.4b | S    | Done: `exec` and a non-global `match` give an owned `RegExpExecArray \| null` from `matches.js` (the text, kept by one reference, and the slots), freed as an instance is; a group read by index, `index`, `length` and a group compared with `undefined` compile, a group that did not take part stopping the program where Node.js gives `undefined`; `null` joins `undefined` as an optional pointer's nothing; a global `match` gives a `string[] \| null`, `search` a number. A match made in place is freed after the read                                                                                                                                                                                                                                                                                              | the syntax layers' `exec` calls give Node.js's arrays                                           |
| 4.4c | M    | Done: `replace` with a string, its `$$`, `$&`, `` $` ``, `$'`, `$n` and `$nn` read as Node.js reads them, and `split` as the specification's `SplitMatcher`, written in `regexps.js`; both match `String.prototype` on every supported regular expression of the syntax layers. A function replacing waits for closures (4.5); `$<name>` and a sticky one that is not global are refused                                                                                                                                                                                                                                                                                                                                                                                                                                      | their `replace` and `split` calls give Node.js's strings                                        |
| 4.4d | S    | Done: a lookbehind's body compiles to leftward instructions; under `u`, `.` and classes read code points, `\p{…}` holding Node.js's own tables; a backreference under `i` compares through a table of the units that fold. All 707 regular expressions of the syntax layers and their utilities now match native `RegExp` (254,520 comparisons, none refused). A module-level `new RegExp(…)` is evaluated when compiling, as Node.js does on loading the file, in a sandbox holding what it reads (constants, functions, imports by `require`); the 10 in the syntax layers fold, and what only they read is left out of the program. The 15 made inside functions from values known only when the program runs (options, a JavaScript regular expression the minifier rebuilds) wait for the compiler itself in WebAssembly | the 25 `new RegExp` calls compile or are rewritten                                              |
| 4.5a | M    | Done: a closure a function defines (`const f = () => …`, a nested `function`) and calls by name compiles to a function of its own. Each function defining closures allocates a frame per call, a slot for each of its variables they name and, in a closure's, its definer's frame first; a caller stores its slotted locals before calling a closure and reloads them after, and a closure loads what it captures on entry and writes it back before it returns, so recursion and nesting read the current values. `this` stays the first parameter. As in Rust, a capture is borrowed until the last call of a closure reading it, directly or through another: a move after it is accepted, a call after the move is E0382. A closure read as a value is refused                                                           | `closures.js` gives Node.js's results with no block left live                                   |
| 4.5b | M    | Done: a callback written in place for an array's `map`, `filter`, `forEach`, `findIndex`, `some`, `every` or `sort` is typed by the array's items (its return inferred for `map`) and lifted as a closure that a loop calls: `some`, `every` and `findIndex` stop at the first answer, `sort` is a stable insertion sort in place. `filter` over owners and a callback taking the array are refused                                                                                                                                                                                                                                                                                                                                                                                                                           | `array-callbacks.js` gives Node.js's results with no block left live                            |
| 4.5c | M    | Done: a parameter typed `(x: T) => R` takes a closure, a callback written in place or a top-level function (through a trampoline taking a frame), as an `i64` of its table index and frame pointer called with `call_indirect`; a call that may run a closure spills and reloads the caller's slots. A value kept, returned or exported, a closure of a method passed as a value, and a function taking an owner by move are refused                                                                                                                                                                                                                                                                                                                                                                                          | `function-values.js` gives Node.js's results with no block left live                            |
| 4.5d | M    | Done: `replace(re, fn)` through `regexpReplaceWith` in `regexps.js`, which takes a function value; the compiler's adapter gives the callback the match and each group's text. A closure of a method passed as a value reads `this` from a slot of the method's frame. `Array.from(items, fn)` maps as `map`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `replacers.js` gives Node.js's results with no block left live                                  |
| 4.6  | M    | Done: `throw`, `try`/`catch`/`finally` and `instanceof`, with WebAssembly exception handling: one tag carrying the error instance; a function that owns values, holds a frame or catches wraps its Relooper body in one `try`, whose `catch` resumes at the running region's handler through a dispatch `switch`, or releases what it owns and throws on. `Error` and its subclasses come from the `errors.js` prelude; an error leaving an export becomes JavaScript's                                                                                                                                                                                                                                                                                                                                                       | `exceptions.js` gives Node.js's results and errors, with no block left live after an error      |
| 4.7  | S    | Done: a class's `get` and `set` accessors are methods `get:name` and `set:name`, called where a property no field has is read or written (`=`, `op=`, `++`, `--`), overridden and dispatched as methods; a top-level function declared `@this {C}` is called by `fn.call(instance, …)`, the instance lent first                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `accessors.js` gives Node.js's results                                                          |
| 4.8  | M    | Done: `numerals.js` in the subset writes `String(n)`, `toFixed` and `toPrecision` and reads `Number`, `parseFloat` and `parseInt` exactly as V8 does, a double's digits from double-conversion's bignum dtoa ported to 15-bit limbs; `Math`'s instructions compile to WebAssembly and its transcendental functions are imported from the host's `Math`; `Number`'s tests; rest parameters get a new array they own                                                                                                                                                                                                                                                                                                                                                                                                            | Node.js and compiled runs give V8's text for every double tried, and its numbers for every text |
| 4.9  | M    | Done: `string`, `bool` and number types but 64-bit ones may be `\| undefined` or `\| null`: a null pointer, `2`, an `i64` past the `i32` range or a NaN no arithmetic makes; `=== undefined` and `===` test them, any other use unwraps, stopping the program at `undefined`; a `bool \| undefined` condition is false at `undefined`; `find` gives one; an export crosses an optional string                                                                                                                                                                                                                                                                                                                                                                                                                                 | `optionals.js` gives Node.js's results with no block left live                                  |

### Milestone A: the parsers compiled, done

Each step annotates its files in place, as H.7 did, with their tests passing
on Node.js after each part.

| #    | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Done when                                                                                                                                                                                                            |
| ---- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A.1  | M    | HTML and XML: `html/syntax-parser.js` with its tokenizer, behind a facade of the same API. Done: every `test/fixtures/html` and `xml` document gives Node.js's tree, and the html5lib tree-construction, tokenizer and CDATA cases and the xmlconf canonical forms Node.js's pass lists, its tree walkers left as traps; `html-parser.js` gives the parser's API, through which `test:html5lib` and `test:xmlconf` pass every case they pass on Node.js                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `test/fixtures/html` and `xml` give the same trees; `test:html5lib` and `test:xmlconf` the same pass lists                                                                                                           |
| A.2  | M    | CSS: `css/syntax-tokenizer.js` and `syntax-parser.js`. Done: every `test/fixtures/css` stylesheet and css-parsing-tests input gives Node.js's tree, the streaming printer left as traps; `css-parser.js` gives the parser's API, through which the css-parsing-tests trees pass every case they pass on Node.js                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `test/fixtures/css` gives the same trees; `test:css-parsing` the same pass list                                                                                                                                      |
| A.3  | M    | JavaScript: `javascript/syntax-tokenizer.js` and `syntax-parser.js`. Done: every `test/fixtures/javascript` program and every test262 file, read as its flags declare, gives Node.js's tree or error, comments pushed onto an `onComment` array and the parse-error callback compiled too, no function left a trap; from ES2025 the validator caps a quantifier bound at 2^31 - 1 as V8, whose verdict Node.js takes, does; `js-parser.js` gives the parser's API, through which every test262 file gives Node.js's ESTree objects, comments and errors in each of `test:test262-parser`'s four modes, and that suite itself passes its 58 tests with every parser call routed through it, each edition included; the regular expressions and BigInt literals compiled code builds none of built on the JavaScript side                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `test/fixtures/javascript` gives the same trees; `test:test262` the same pass list                                                                                                                                   |
| A.4  | S    | Done: `measure-parsers.js` parses the parser benchmarks' inputs on Node.js and through each facade, each measurement in a fresh process: the median time, and how far the resident set grows over the first parse, sampled each millisecond by a worker. Results below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | parse time and peak memory measured on the benchmark corpus                                                                                                                                                          |
| A.5  | M    | Syntax module boundaries, by role. Done in #24059: every language has `syntax-core.js`, a thin `syntax-parser.js` and `syntax-printer.js`, and no `_`-prefixed export is left. Done: each language's `grammar` run and what only the parser calls moved into `syntax-parser.js` (CSS's streaming run, HTML's run, attribute readers and head tag builders, Markdown's node builders and `parseMarkdown`), so a core keeps the parse state and its setup, the tree and its lending, the walk and the helpers the printer also calls (HTML's fostered runs, `openEvent` and `openStreamed`, Markdown's `sealChildren` and `appendSource`); CSS and Markdown drop `parseSteps`, and HTML keeps it only for `mkEl`, which its compression plugin calls. Done on main since: the JavaScript parser requires no printer, the facade handing a minify to it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | each file holds its layer only: no consume or parse algorithm in a core; no `module.exports._*` in a syntax file; `yarn lint:module-loading` counts no higher; the compiled parsers and every syntax suite unchanged |
| A.6  | M    | Dropped by the requester: renaming the syntax functions (a boolean one starting with `is`, `has`, `should` or `can`) is out of scope                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | every boolean-returning syntax function named by the rule; the public API unchanged apart from the added names; every syntax suite unchanged                                                                         |
| A.7  | M    | Done: parameters and typed bindings of the syntax files. Ownership in types, not tags, named in full as TypeScript's own generics are (`Readonly`, `NonNullable`): `declarations.d.ts` declares `Borrowed<T>` as `Readonly<T>`, and `MutablyBorrowed<T>`, `Mutable<T>`, `Owned<T>`, `Rc<T>` and `Weak<T>` as `T`, beside the number types; ironclad reads each as `&T`, `&mut T`, a mutable binding, an owner, and the last two as Rust's own, so `@param {Borrowed<Node>} node` replaces `@param {Node} node` plus a borrow tag. TypeScript then refuses a write through a borrow itself. Left as tags then: a mutating method's (TypeScript cannot mark a method as mutating), lifetimes, `@drop`, a tag naming a captured variable, and an untyped mutable or mutably borrowed binding, whose type would have to be written out. `types.d.ts` resolves each alias, as it does `EXPECTED_ANY`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | no borrow or mutability tag on a parameter or typed binding left in `lib/{css,html,javascript}/syntax-*.js`; `types.d.ts` unchanged; every compiled parser and syntax suite unchanged                                |
| A.8  | M    | Done: `@drop` is JavaScript's explicit resource management. A class's `[Symbol.dispose]()` method is Rust's `impl Drop` and `x[Symbol.dispose]()` Rust's `drop(x)`; `impls.js` names the method `Symbol$dispose$`, an identifier as long as the brackets but one, so the compiler and checker read it as any method. `using x = …` drops `x` at its block's end on every exit, unwinding included, the last first (`using.js` against Node.js 24); moving it out or dropping it by hand is E0505, as JavaScript drops it there whatever holds it. `drop-missed` accepts either and names both; `@drop` is a `removed-marker`. The `using-*` cases run on a Node.js that parses `using`. Not modelled: `await using` and `AsyncDisposable`, `using` in a `for…of` head, `DisposableStack`, `SuppressedError` when a drop throws while unwinding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | no `@drop` left; every compiled parser and suite unchanged                                                                                                                                                           |
| A.9  | M    | Done: an arena for the parse's short-lived strings. `heap.js`'s `allocateInRegion` bump-allocates a block in a 64 KiB chunk that counts its live blocks and goes back to the heap once none is; a slice longer than 12 units takes one, shorter ones being the names a program caches. A profile of `typescript.js` had put 6.1% in releasing the last tree's 686,148 values and 6.6% in slicing its 148,834 names over 12 units, 5.6% in `allocate` alone: 320,598 blocks a parse, each reused from a free list wherever the last tree freed it. A bound, every long slice in a ring never counted, gave 10%; the region keeps counts and gives 5 to 9% in A/B runs of both builds (165.0 ms against 174.4, 167.4 against 180.3 in the other order), `liveBlocks` unchanged after a parse and its release. The region showed two leaks it would have made worse, each long string pinning a chunk: `fill` and `length = n` over boxed items released none, so a JavaScript tree of more than 1,024 values and under 262,144 nodes leaked its strings on each release (`three.module.js` 21.3 ms against 13.1 after the fix), and each Markdown link 1. Tried and dropped: free lists as stacks of addresses, so a pop reads no freed block, within noise (176.7 against 178.3 ms). Left: the tree still counts and drops each value, 4.5% of the parse; leaving its values uncounted needs proof that the tree alone holds them                                                                                                                                                                                      | `allocateInRegion`; `liveBlocks` the same after a parse and its release; every compiled parser and suite unchanged; `typescript.js` 5% faster                                                                        |
| A.10 | M    | Tried and dropped: a slice of 13 or more units shared its source's characters, as V8's sliced strings do, each string reading its characters through a pointer in its header. An A/B run of both builds on `typescript.js` measured 176.1 ms against 176.5 ms, and 172.2 against 171.9 in the other order: the parse makes 158,268 such slices, 3.9 M units, whose copy takes 1 to 2 ms, and each slice still allocates its header, while every read pays the pointer's load                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | dropped                                                                                                                                                                                                              |
| A.11 | M    | Tried and dropped: the tree's values in two columns, the strings in a `string[]` read by a positive slot and the rest, numbers among them, in a boxed array read by a negative one, with the parser's names, operators and kinds written through a string-typed path. Strings are 625,865 of `typescript.js`'s 686,148 values, numbers 50,209, so each value is still a counted string the release drops: releasing the tree took 12.0 ms against 14.1, but whole parses in A/B runs of both builds measured 163.9 ms against 164.2 and 164.4 against 165.2 in the other order, `three.module.js` and `lodash.js` within 0.3%, while Node.js parsed `typescript.js` in 127.3 ms against 125.5 (medians of five processes). A gain needs the tree's strings left uncounted, which A.9 found needs proof that the tree alone holds them                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | dropped                                                                                                                                                                                                              |
| A.12 | S    | Done: ownership is written as types, or in JavaScript as tags, which `tags.js` reads as those types, one for one, `@borrow x` as `@param {Borrowed<T>} x`, in CommonJS files and ES modules alike, so a project needs no TypeScript; a tag that says nothing where it stands is a `misplaced-tag`. What follows is how the types came first, and holds for TypeScript files. The cases' comments and `marker-placement` name the types, which now tests a type on the declaration, a cast's wrapper and a lifetime outside a type; `marker-removed` shows each old tag refused. `markers.js` drops `@borrow`, `@b`, `@borrowMut`, `@bm`, `@mut`, `@move`, `@m`, `@once`, `@o`, `@cell`, `@shared` and `@outlives`: the instrumented run reports one as `removed-marker`, and `checkSubset` refuses it, each naming the type to write instead (`` `@borrow` is gone: type it `Borrowed<T>` ``). Earlier, `InteriorMutable<T>` split into Rust's `Cell<T>`, for a string, number or boolean replaced whole, and `RefCell<T>`, for anything else; `StackedMap`'s own `Cell` became `StackedValue`. The last two outside a type, `@unsafe` and `/** 'static */`, became `RawPointer<T>` or `@returns {Unsafe<T>}`, and a type's second argument; `@ironclad strict` and `@ironclad dynamic`, a whole file's mode, went last: `dynamic/modes.js` chooses by types, function by function. A.8 replaced `@drop` with `[Symbol.dispose]()`. `Weak<T>` stays for Phase 6, where webpack's back-references need it, checked then as Rust's `Weak`: never keeping its value alive, read only after asking whether it still lives | no old tag in `lib/`, `test/` or `tooling/`; an old tag refused with a message naming its type; every compiled parser and suite unchanged                                                                            |

A.4's results, `node tooling/ironclad/measure-parsers.js 11` (Node.js 22, 4 cores):

| Input                       | Size         | Node.js  | Wasm     | Node.js peak | Wasm peak |
| --------------------------- | ------------ | -------- | -------- | ------------ | --------- |
| HTML, 7000 sections         | 2.45 M units | 31.2 ms  | 33.5 ms  | 22 MB        | 44 MB     |
| HTML fragment, `tr` context | 0.26 M units | 4.5 ms   | 5.6 ms   | 10 MB        | 32 MB     |
| SVG, 4000 groups            | 1.38 M units | 8.1 ms   | 7.8 ms   | 12 MB        | 24 MB     |
| tailwind.min.css            | 1.97 M units | 15.6 ms  | 16.0 ms  | 39 MB        | 39 MB     |
| typescript.js               | 9.14 M units | 126.0 ms | 127.2 ms | 80 MB        | 104 MB    |
| three.module.js             | 0.66 M units | 7.3 ms   | 8.4 ms   | 11 MB        | 27 MB     |
| react-dom.development.js    | 0.02 M units | 0.6 ms   | 0.4 ms   | 1 MB         | 5 MB      |
| lodash.js                   | 0.55 M units | 3.7 ms   | 4.6 ms   | 9 MB         | 19 MB     |
| lodash-es/lodash.js         | 0.02 M units | 0.3 ms   | 0.4 ms   | 1 MB         | 8 MB      |
| rxjs/CHANGELOG.md           | 0.26 M units | 15.5 ms  | 8.9 ms   | 18 MB        | 30 MB     |

- **Time:** on inputs over 0.1 M units the compiled parse takes 1.0 to 1.3 times
  as long as on Node.js; the Markdown parse, 0.6 times.
- **Nested brackets in Markdown:** 8,000 pairs nested 400 deep took 89.7 ms
  compiled against 32.2 ms, each enclosing bracket's text normalized to look
  it up; text no definition can spell is not looked up now, 0.95 ms against
  0.76 ms. Brackets inside emphasis, 200 deep, still take 7.1 ms against 4.1 ms.
- **Optimizer:** `compile` runs Binaryen at `-O3` on every module. Before it
  ran on the HTML and CSS parsers, they took 108.1 ms and 208 MB on the HTML
  document, 46.2 ms and 36 MB on `tailwind.min.css`.
- **Inlining:** Binaryen inlined functions up to 24 units, not 10, string and
  array helpers among them. HTML took 56.4 ms before, `typescript.js` 182.5 ms,
  `three.module.js` 12.5 ms. Peaks grew by up to 10 MB, the modules from 1,062 to
  1,461 KB (HTML), 426 to 507 (CSS), 477 to 553 (JavaScript) and 490 to 677
  (Markdown), and compiling HTML from 155 to 256 s. Limits up to 80 gained
  nothing more on `typescript.js`.
- **Integers for positions:** the CSS and Markdown files and the HTML tree
  typed every position and node id `number`, a double compiled: each character
  read converted it and back. Typed `i32`, `tailwind.min.css` took 20.1 ms
  against 28.0, HTML 40.5 against 49.2 and Markdown 9.4 against 12.0.
- **Helpers by the word:** strings are copied, compared and hashed four bytes a
  step, not one, arrays grow by `memory.copy`, and an item's size is a constant
  of the call, not a load. An index is checked by one unsigned compare, and a
  field's offset is folded into its load. `typescript.js` took 141.3 ms against
  153.7 in the module alone, `three.module.js` 9.3 against 10.9.
- **The facade:** `Array.from({ length })` over a tree's 686,148 values took
  12 ms of each `typescript.js` parse; setting `length` takes 1.6.
- **What the rest costs,** on `typescript.js`: dropping every trap Binaryen can,
  unsafe and only a bound, saved about 6%. Names read from the input instead of
  stored as strings saved 1 to 4% compiled and nothing on Node.js: dropped.
  Every `try` stripped saved 0.6%.
- **Node ids as integers:** the JavaScript parser's were doubles too, as a list
  that may hold `null` took eight bytes an item. `NonZeroI32`, whose `null` is
  `0`, holds either in four: `typescript.js` took 142.7 ms against 147.7.
- **Freeing a parse at once,** tried and dropped: releasing the tree's 686,148
  values took 6.7 of 141.8 ms on `typescript.js`. The drop now walks them with one
  cursor and tests each tag in place, 4.7 ms, the most a whole free could still
  save, and that needs proof nothing else holds a string. A key is hashed once
  for the search and the entry it adds. Both together: 138.7 ms.
- **A tree cleared, then freed:** a release emptied the values for the next parse,
  which compiled code never reuses: its drop walked them again. It only drops now:
  `lodash.js` 3.68 ms against 3.76, a small parse after it 0.13 against 0.20.
- **Strings borrowed by the tree,** tried and dropped: one array counted none of
  its strings, those dying meanwhile kept on a list until it went. That small
  parse took 0.07 ms, but `lodash.js` the same and `three.module.js` 1 to 2% more;
  with every check left out, unsafe and only a bound, 1.6% less and 2 to 3% more.
- **Sixteen units a step:** a run of one character class and a search for two
  units or more are vector scans, as V8's are. The class scan took 15% off
  `tailwind.min.css`; the search, for `*/`, took most of 11% off `lodash.js`.
- **Strings lent, not counted:** a string read from a field or an array, or
  given by a function that only returns one stored, takes a reference only where
  a call or a write until its last use may let the stored one go, decided once
  every function is lowered. Before, one HTML parse made 2.5 M retains, a
  `typescript.js` parse 5.0 M and `tailwind.min.css` 0.64 M, all but a few
  of its `input`. HTML took 36.2 ms against 37.1, `typescript.js` 2 to 3% less.
  Counting no string at all, unsafe and only a bound, saved a quarter of a `<p>x</p>`.
- **Loans that end at the last use:** a string lent to a `const` is counted only
  for a write before its last use, not before its function ends; a function
  returning such a `const` lends it on; a call through the table is taken to run
  only functions of its signature; and a literal is never counted. HTML took
  33.7 ms against 35.0, its module 1,370 KB against 1,561.
- **Long decimals:** one past 15 digits or 10^22 went to big integers:
  `1.7976931348623157e+308` took 78 µs, against 0.4 on Node.js. Two doubles, about
  100 bits, now decide all but those next to halfway, in 0.9 µs.
- **Fewer calls:** a parse of the HTML document made 6.0 M calls, one of
  `typescript.js` 13.3 M. Functions up to 36 units, and those up to 150 that call
  none, are inlined now: `tailwind.min.css` took 13.6 ms against 15.2. Choosing
  what to inline by how much the module grows gained nothing more. A push checks
  for room, and a boxed write for something to let go of, before calling.
- **What a warm-up hides:** the first parse of `lodash.js` took 15 ms against 35
  on Node.js, of `three.module.js` 25 against 65. Node.js is ahead on small inputs
  only after some 15 parses, so the table above favours it.
- **A bound, measured again:** dropping every `try`, or every bounds check, saves
  2% of the HTML parse. A string's length and width kept in locals saved nothing.
- **Failed Markdown links in a row:** 8,000 `[a](` took 5.0 ms against 2.5: a
  search for `)` is remembered now, 0.9 ms.
- **Smaller helpers:** a hash is kept in the string, a short literal compared in
  place, and a write no longer reads the item it replaces.
- **Integers in the JavaScript parser's state:** positions, depths and the
  edition were doubles too; typed `i32`, each needs no conversion. A code point
  read past the end is `NaN` on Node.js, so its functions keep `number`.
- **Regular expressions found in WebAssembly:** JavaScript walked every literal
  to build the few `RegExp` and `bigint` values, and kept a flag per value.
  `three.module.js` took 7.3 ms against 7.6, `lodash.js` 3.95 against 4.1.
  Inlining a boxed string's release on top gained under 0.5%: dropped.
- **What a small file costs:** each call of an export read its types' text again,
  for every option and field: `a;` took 13.6 µs against 0.9 on Node.js. Each
  type's reader and writer are made once now, 7.1 µs. Parsed once each, 1,500
  files of `node_modules` take 157 ms against 195, and 6,000 take 568 against
  537, loading the module aside, some 50 ms.
- **Starting a parser:** it loaded the compiler too, some 50 ms. `instantiate.js`
  loads none of it. The top-level code then built the tables in one function
  engines compiled at each start. The compiler runs it once now and keeps the
  memory and globals it leaves, before optimizing, so an address of a table is
  a constant. Warm parses took 1 to 3% less.

  | Parser     | First start | Before  | Module | Before   |
  | ---------- | ----------- | ------- | ------ | -------- |
  | HTML       | 2.1 ms      | 87.6 ms | 788 KB | 1,651 KB |
  | CSS        | 1.8 ms      | 33.5 ms | 482 KB | 558 KB   |
  | Markdown   | 1.4 ms      | 12.1 ms | 407 KB | 741 KB   |
  | JavaScript | 1.7 ms      | 9.1 ms  | 620 KB | 864 KB   |

- **Copying a parse's state:** the facades read each field through a getter, a
  hundred a parse. `copier` writes one function of them instead. What the
  shortest file costs, on Node.js, now and before:

  | Parser     | Node.js | Now    | Before  |
  | ---------- | ------- | ------ | ------- |
  | HTML       | 0.6 µs  | 2.4 µs | 12.5 µs |
  | CSS        | 0.8 µs  | 1.9 µs | 11.2 µs |
  | Markdown   | 0.5 µs  | 1.8 µs | 3.1 µs  |
  | JavaScript | 0.4 µs  | 4.6 µs | 5.9 µs  |

- **Integers as text:** `String(824)` took 5.2 µs through big integers, 0.19 now.
  A table of numeric keys was most of what files over 32 KB lost: 121 of them
  took 243 ms, now 187 against 224 on Node.js. A regular expression the host
  refuses is read once, not twice.
- **Short strings:** a slice of up to 16 bytes is one load and store, joining
  nothing gives the other string, one unit is looked for without a string, and
  a freed small block is taken by a short path. The HTML fragment took 4.44 ms
  against 4.83, the HTML document 29.9 against 30.9.
- **Files parsed once each,** loading counted, from `node_modules` and the test
  cases; the HTML ones hold some 200 bytes:

  | Files             | Node.js | Compiled |
  | ----------------- | ------- | -------- |
  | JavaScript, 50    | 54 ms   | 40 ms    |
  | JavaScript, 1,500 | 208 ms  | 167 ms   |
  | JavaScript, 6,000 | 549 ms  | 492 ms   |
  | Markdown, 2,306   | 795 ms  | 425 ms   |
  | HTML, 4,198       | 94 ms   | 79 ms    |
  | CSS, 6,000        | 102 ms  | 98 ms    |

- **Memory:** a block past 64 KiB took a power of two, up to twice its size, and
  was never merged once freed. It is cut to size now, merges with its free
  neighbors and goes back to the bump pointer at the end; an array in memory
  never used is not cleared. `typescript.js` reserves 70 MB, not 107, and the
  peaks fell from 38 to 28 MB for `tailwind.min.css` (Node.js 38), 56 to 48 for
  the HTML document and 25 to 21 for the SVG, in the same time. V8 takes some 15
  to 20 MB more a process to compile the module, whatever the input; smaller
  functions saved 2.
- **In a real build,** tried with a prototype: JavaScript builds took 0 to 6%
  longer and 14 to 39 MB more, though big files parse twice as fast. Parsing is
  5% of a production build and 13 to 24% of a development one, and reading the
  tree from JavaScript, a string at a time, costs what it saves. Markdown read
  by a loader took 4 to 11% less, but webpack has no Markdown module type.
- **Inputs cut off anywhere:** `NaN` and a read past the end stop compiled code
  where Node.js goes on. The tests compare fixtures cut at any place: `let q`,
  `a?.` and `<!DOCTYPE d PUBLIC "` differed, and none of 681,678 do now.
- **TypeScript and older editions** were not compared before. Read with
  `typescript`, the compiled parser stopped where a lookahead popped the context
  stack, a type ended the source or a `function` had no `(`; before ES2021 it
  read `0xFFFFFFF3` as `-13`. Fixed; 230,842 runs over seven sets of options
  give Node.js's trees and errors.
- **Values read on demand:** `js-parser.js` reads a value out of WebAssembly
  when the path first asks for it, at about 0.44 µs each. Reading all 686,148
  of `typescript.js` after the parse took 305 ms, more than the parse's 196 ms;
  before, the facade took 454.0 ms and 161 MB there. A walk reading every
  value still pays that cost.
- **Static classes:** a profile of the JavaScript parse on `typescript.js` put
  12% in counting holders of `TokenType` and `TokContext`, which only the
  module's loading makes. They count none now: 214.3 ms before, 192.2 ms after.
- **Left in that profile,** compiled without inlining to name each part:
  strings' counts and the drop of each token's boxed `value`, about 10%;
  bounds-checked reads of arrays and strings, about 14%.
- **Tried and dropped,** each within the ±3% noise of an A/B run of both
  builds in one process: `charCodeAt` reading a `const` string's length and
  width once, an in-range fast path for `| 0`, Binaryen's pass moving loop-invariant code, borrowing
  `this.input` (0.6% at most) and the allocator without its live count (0.3%).
  The line profile, `compile(…, { sourceMap: true })` with V8's tick log, finds
  the rest spread across memory stalls; A.9 changed the layout instead; A.11 was tried and dropped.
- **Memory:** the compiled parse grows the resident set more on every input
  but the CSS one, up to 3.3 times on the HTML fragment. Not profiled yet.
- **Size:** HTML 1,446,413 bytes, compiled in 261 s; CSS 502,474 bytes, 51 s;
  JavaScript 704,623 bytes, 19 s; Markdown 641,928 bytes, 89 s.
- **Compared on the final code,** each through its facade, tree, comments and
  errors with their `pos` and `loc`: 31,293 CSS inputs, 19,397 HTML and XML
  ones, 86,984 JavaScript ones, every test262 file among them, and 89,499
  Markdown runs, none different. An error's `raisedAt` does not cross.

### Phase N: native backends

WebAssembly stays the first goal and the reference: every native backend must
give the bytes and results the WebAssembly build gives. This phase decides how
to reach LLVM IR, then builds on it.

| #   | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Done when                                                    |
| --- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| N.1 | S    | Decided: C, translated from the finished WebAssembly (`native/wasm-to-c.js`), and compiled by `clang`, `gcc` or `zig cc`. One translator covers the strict and the dynamic mode and everything Binaryen already did, as modules use about 110 instructions; no addon, no LLVM version to follow; the C compiler brings LLVM's optimizer, its targets and its debug information. LLVM IR directly would repeat the whole code generator for no target more. A thrown value is a flag tested after each call that may throw, so no target needs exceptions or `setjmp`                                                                   | the decision above                                           |
| N.2 | M    | Done: 97 of the 97 strict programs of the tests that compile give valid C, and dynamic programs print what they print on Node.js. Memory is the 8 GB an address can reach, reserved, so an access out of bounds stops the program without a test before each one. A program with the library is 311 KB, starts in 2 ms, and runs `fib(30)` 1.4 times as fast as in WebAssembly                                                                                                                                                                                                                                                         | the comparison tests pass through C as through WebAssembly   |
| N.3 | S    | Done: `node tooling/ironclad/native program.js -o program`; `CC="zig cc -target aarch64-macos"` builds for another machine. Built from Linux, not run: ARM Linux, ARM macOS, x86-64 Windows. `wasm32-wasi` needs no C but the module itself, with the numbers of `library/node/system.js` over WASI, which has files, a clock and random bytes, no processes, and sockets only from version 0.2 on; that is left. What a program asks the system for (`native/system.c`) and what goes on by itself (`native/events.c`: processes, sockets, names, watchers, the input) is there on Linux and macOS, without TLS; on Windows it is not | one Linux machine builds Linux, macOS and Windows binaries   |
| N.4 | S    | A target matrix in CI: x86-64 and arm64 on Linux, macOS and Windows, plus `wasm32-wasi`, each running the comparison tests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | every target passes, or is listed with its reason            |
| N.5 | S    | Done: a program that asks for `error.stack` notes its calls (`native/calls.c`), by the section `dynamic/sites.js` writes: `stack` is V8's, and an error nothing caught, memory that runs out and a full stack name the lines. `node tooling/ironclad/native program.js -g -o program` has any program do so, with `#line` for a debugger. The functions of strict files are left out                                                                                                                                                                                                                                                   | a trap in a native build prints the JavaScript file and line |

### Phase F: the full specification

Dynamic mode grows to all of ECMAScript, so any
JavaScript compiles, as Porffor aims to. Strict mode's rules do not change:
full coverage is dynamic mode's, and strict code never pays for it.

| #   | Size | Step                                                                                                                                                                    | Done when                                                          |
| --- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| F.1 | M    | The rest of the language: prototypes and `Object.setPrototypeOf`, getters and setters, `Proxy` and `Reflect`, `with`, `arguments`, `eval` through a bundled interpreter | test262's `language/` passes in dynamic mode                       |
| F.2 | M    | The rest of the built-ins: `Date`, `Intl`, `WeakMap`, `WeakRef`, `FinalizationRegistry`, `Atomics`, `SharedArrayBuffer`, `Temporal`                                     | test262's `built-ins/` passes in dynamic mode                      |
| F.3 | M    | Async to the end: generators, async generators, top-level `await`, modules with cycles                                                                                  | test262's async and module tests pass                              |
| F.4 | S    | Every test262 failure triaged: fixed, or listed with its reason, the list shrinking release by release                                                                  | the pass rate history reaches the full suite, less the listed ones |

### Milestone D: any JavaScript compiled

| #   | Size | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Done when                                                        |
| --- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| D.6 | M    | Popular packages compiled unchanged in dynamic mode, with their own tests. Of 102 packages, driven by a short program each, 98 give Node.js's results, among them express, axios, react, eslint, prettier, TypeScript and webpack without its minimizer; of 324 test files of about 100 packages, 185 end as on Node.js, 8 do not and the rest need a runner or do not run on Node.js either. Left: `Worker` and `fork`, web streams, `WebAssembly` in a program, ciphers and keys, TLS servers, `http2`, Brotli | their test suites pass compiled                                  |
| D.7 | S    | The migration path measured: how much of each package's code the report can move to strict                                                                                                                                                                                                                                                                                                                                                                                                                       | the report's suggestions, applied, compile strict and still pass |

### Phase 5 and Milestone B: the printers compiled, last

Postponed to the end: every parser step comes first.

| #   | Size | Step                                                                                         | Done when                                                             |
| --- | ---- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| B.1 | S    | HTML: `html/syntax-printer.js`, with the nested CSS and JavaScript minifiers it calls        | every HTML and XML printer and minifier fixture prints the same bytes |
| B.2 | M    | CSS: `css/syntax-printer.js`                                                                 | every CSS printer and minifier fixture prints the same bytes          |
| B.3 | M    | JavaScript: `javascript/syntax-printer.js` in parts, with `ScopeAnalyzer.js` and `regexp.js` | every JavaScript printer and minifier fixture prints the same bytes   |
| B.4 | S    | The minify corpora against the compiled printers                                             | the same output as on Node.js, file for file                          |
| B.5 | S    | Benchmark the parse and print round trip per language                                        | time and peak memory measured against Node.js                         |

### Phase 6: the rest of webpack, last

Postponed to the end with the printers: the parsers come first, as they are
ready and change rarely.

| #   | Size | Step                                                                                                                       | Done when                                                         |
| --- | ---- | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 6.2 | M    | `lib/util/`: hashing, identifiers, comparators, `LazySet` and the other helpers                                            | their unit tests pass compiled                                    |
| 6.3 | M    | Host API for what webpack reads and writes: files, paths, processes, timers, through imports or WASI                       | a compiled program reads and writes files on Node.js and natively |
| 6.4 | M    | `async`, Promises and callbacks lowered to state machines                                                                  | the async parts of `util/` pass                                   |
| 6.5 | M    | Dependencies webpack runs: `tapable`, `webpack-sources`, `enhanced-resolve`, `watchpack` — annotated in a fork or replaced | each passes its own tests compiled                                |
| 6.6 | M    | The module graph: `Module`, `Dependency`, `ModuleGraph`, `ChunkGraph` with `Rc<T>`, `Weak<T>` and per-compilation arenas   | the cyclic graph frees all at once when a compilation ends        |
| 6.7 | M    | `Compiler` and `Compilation`, one subsystem at a time (entry, resolve, build, seal, emit)                                  | each subsystem's tests pass with the rest still on Node.js        |
| 6.8 | M    | Plugins under `lib/`, a directory at a time                                                                                | `configCases/` for that directory pass compiled                   |
| 6.9 | M    | Replace each remaining TypeScript call with our checker; drop the dependency                                               | the compiler builds `lib/` with TypeScript uninstalled            |

### Milestone C: webpack compiled

| #   | Size | Step                                                                                    | Done when                                                             |
| --- | ---- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| C.1 | M    | The whole of `lib/` as one module, run through a thin Node.js shim                      | `test:basic` and `configCases/` pass with the compiled webpack        |
| C.2 | M    | A native binary through `wasm2c` or ahead-of-time compilation, until Phase N's backends | the binary builds the benchmark projects to the same bytes as Node.js |
| C.3 | S    | Benchmarks: build time and peak memory against webpack on Node.js                       | the results published with the method                                 |

## Testing

- **rustc twins:** every rule, as ironclad's cases.
- **Differential testing:** every compiled program also runs on Node; outputs
  must match.
- **Fuzzing:** generated programs in the subset; the checker must never accept
  a program whose compiled form crashes or leaks.
- **test262:** the parts of the spec the subset keeps, and in dynamic mode
  more, up to all of it in Phase F; the pass rate per mode tracked over time
  (step X.1).
- **Benchmarks:** time and peak memory against Node.js (step X.2).
- **Sanitizers:** the `wasm2c` output under AddressSanitizer and LeakSanitizer
  in CI, and the allocator counting what is still allocated when a test ends.
- **Validation:** every emitted module passes Binaryen's validator.

## What Ironclad had before the compiler

- **Ironclad's rules**, each with a rustc twin: moves (E0382), mutability
  (E0384, E0594, E0596), borrows (E0499, E0502, E0506), lifetimes (E0106, E0597,
  E0621, E0700), closures (E0373), `static mut` (E0133), reads before
  assignment (E0381), privacy (E0616, E0624), overrides (E0053), exhaustiveness
  (E0004).
- **Static checks already:** mutability, moves by `b = a` and `x.f = a`,
  overrides, exhaustive `switch`.
- **`types.js`:** JSDoc types followed across files; the start of our type
  checker.
- **Measurements on `lib/`:** 730 uses after move, 1,315 bindings that would
  need `mut`, 385 closures outliving what they borrow. `lib/` is far from the
  subset, so each file is annotated, and rewritten where it must be, before it
  compiles; the parser first.

## Prior art

- **AssemblyScript:** a typed TypeScript subset to WebAssembly, with a garbage
  collector; the model for our number types, class layouts, standard library
  on linear memory and JavaScript bindings.
- **Static Hermes:** typed JavaScript to native code, with a garbage collector.
- **Porffor:** ahead-of-time JavaScript to C through its own IR, keeping
  JavaScript's dynamic semantics (NaN-boxed values, a collector). The model for
  dynamic mode, built-ins written in the language over memory intrinsics and
  precompiled, bytestrings, effect bits on IR nodes, a C backend, a test262
  pass rate tracked over time, and self-hosting. MIT-licensed: a reference,
  never copied.
- **Rust:** MIR, NLL and Polonius for the borrow checker; drop order; and how
  a front end reaches every LLVM target.
- **Zig:** `zig cc` as a cross-compiling C and LLVM IR toolchain with each
  target's libc bundled, the model for building native binaries everywhere.
- **`llvm-bindings`:** LLVM's C++ API from Node.js, one candidate route to
  LLVM IR.
- **Swift ARC, Lean and Koka (Perceus):** reference counting with most counts
  removed statically.
- **Cyclone, Vale:** regions and generational references, other ways to avoid
  a collector.

## Risks

- **LLVM's moving API:** a native addon such as `llvm-bindings` follows one
  LLVM version, and LLVM changes its API every release; textual IR changes less
  but still changes. Step N.1 weighs this before any backend depends on it, and
  zig, which pins its own LLVM, is one way to keep the version in one place.

- **Closures and callbacks:** webpack's style (hooks holding closures for the
  whole build) needs `Move<F>` and `Rc<T>` almost everywhere; real code may need
  more marking than people accept.
- **Strings:** UTF-16, immutable and shared; reference counting them costs on
  hot paths, and copying them across the JavaScript boundary costs on every call.
- **WebAssembly proposals:** exception handling, JS String Builtins and JS
  Promise Integration differ in support between Node.js versions and native
  runtimes; each one used needs a fallback.
- **Cycles:** graphs (modules, chunks) are cyclic by nature; `@weak` and arenas
  must be enough, or a cycle collector comes back in.
- **Dynamic mode growing into a JavaScript engine:** full semantics is a
  project of its own. It stays behind its flag; until webpack compiles, it
  covers what the migration report meets, and only then does Phase F take it to
  the whole specification, so the engine never delays the compiler.
- **Scope:** a type checker, a borrow checker, a backend and a runtime are each
  a large project; TypeScript fills the type checker's gaps meanwhile. Phases 0
  to 2 alone are worth having, as an ownership checker for JavaScript, even if
  no compiler follows.
- **TypeScript as scaffolding:** its API changes between major versions, and
  the native TypeScript port changes how it is called; it sits behind one
  module, and the list of features still asked of it must shrink, never grow.
