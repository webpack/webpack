# ironclad's subset of JavaScript

The language the compiler accepts: plain JavaScript, so every program still runs
on Node.js unchanged, with the rules below. `checkSubset` in `typecheck.js`
reports each place a file breaks one, by its id.

These rules describe the finished language. A construct the subset allows but
the compiler does not handle yet (a class, `for…of`, a closure) is not a rule:
`compile.js` refuses it as "not supported yet".

## Types

| Id                | Rule                                                                                  | Rust                            |
| ----------------- | ------------------------------------------------------------------------------------- | ------------------------------- |
| `typed-parameter` | Every function parameter has a `@param` type                                          | `fn f(a: i32)` needs the type   |
| `typed-return`    | A function returning a value has a `@returns` type; one returning none returns `void` | `-> i32`, or `()` left implicit |

Number types come from `ironclad.d.ts`; a plain `number` is an `f64`. The
repository's `declarations.d.ts` makes each one global for TypeScript, so
`lib/` writes `@param {i32} pos` with no import: `i32` to the checker and
`number` to TypeScript, so `types.d.ts` does not change. A file may also declare
one itself, `/** @typedef {number} i32 */`. A local variable may leave its type
out: it takes its initializer's, as `let` does in Rust. A union of string
literals is a `string` until such unions are enums. A union of number literals,
`0 | 1`, and `typeof LIMIT` are `number`, as TypeScript reads them where a
`number` goes. A `@typedef` naming another type, `@typedef {SyntaxPath} HtmlPath`,
is that type; `ReturnType<typeof f>` is what `f` returns, `Options["key"]` a
property's type, and `NonNullable<T>` is `T` without its `undefined`.
`Array.from({ length: n })` is `n` items of `undefined` for a declared
`(T | undefined)[]`, and `Array.from({ length: n }, () => value)` is Rust's
`vec![value; n]`. V8's `Error.stackTraceLimit` reads and writes a number:
compiled errors capture no stack, as Rust's do not. A class field no code can
read, as it has no type, drops a write that costs nothing but memory, into it
or an item of it: a name, a literal, an empty `[]`, `new Map()`, `Set` or
`WeakMap`, an object of such values, cast or not, or
`Array.from({ length: n }, () => …)` of one. Its `clear()` does nothing.

An object type, `{ a: T, b?: U }` written in place or named by a `@typedef`,
is a record: a class of those fields, one for each shape, as a Rust `struct`;
a tuple, `[A, B]`, is one of fields `0`, `1`, …. A union of object types,
`@typedef {A | B} Token`, is one record of every member's fields, as the HTML
parser's single reused token object holds them all: each member names that
record too, so a cast between them is free; two number types in one field
meet as `number`, and a field only some members have is there all the same.
A literal of one member leaves the others' fields out; they hold a zero,
which no code reads before testing which member it has. Members that
disagree on a field's type are refused where the union is used. A
number or boolean field typed `Cell<T>` in a record's `@typedef` is Rust's
`Cell`: it may be written through a shared borrow, as
`Cell::set` does, and any other field typed `RefCell<T>` too. `Math.min` and `Math.max`
of integers of one type keep that type, as the least or greatest is one of
them.

```js
/** @import { i32 } from "../../tooling/ironclad/ironclad" */

/**
 * @param {i32} a first
 * @param {i32} b second
 * @returns {i32} their greatest common divisor
 */
function gcd(a, b) {
	while (b !== 0) {
		const t = b;
		b = a % b;
		a = t;
	}
	return a;
}
```

```rust
fn gcd(mut a: i32, mut b: i32) -> i32 {
    while b != 0 {
        let t = b;
        b = a % b;
        a = t;
    }
    a
}
```

## Numbers

Each expression has one type, inferred from its operands, as in Rust. A
literal takes the type of what it meets; on its own, `1` is an `i32`, `1.5` an
`f64` and `1n` an `i64`.

| Id                     | Rule                                                                       | rustc                           |
| ---------------------- | -------------------------------------------------------------------------- | ------------------------------- |
| `mixed-types`          | Both operands of an operator have one type                                 | E0277                           |
| `mismatched-types`     | A value assigned, passed or returned has its target's type                 | E0308                           |
| `literal-out-of-range` | A literal fits in its type                                                 | `overflowing_literals`          |
| `negative-usize`       | What may be negative goes to no `usize` before it is tested or cast        | E0308, `usize::try_from`        |
| `compared-usize`       | A `usize` is not asked whether it is negative                              | `unused_comparisons`            |
| `condition-not-bool`   | An `if`, loop or `?:` condition gives a value, read as JavaScript reads it | E0308; `if let Some(_)`, `!= 0` |

`usize` and `isize` mix with `i32` without a conversion, as the trees keep their
offsets in an `Int32Array`. What may be negative is a negative literal, `~x`, what
`indexOf` and the like give, and an `isize`; subtracting is not followed.

Three allowances, so code written for JavaScript's one number type compiles
and computes what Node.js does:

- **Widening when stored:** `i8`, `u8`, `i16`, `u16`, `i32`, `u32` and `f32`
  are accepted where a wider type is expected (`u8` → `i32`, `i32` → `f64`), as
  in AssemblyScript; Rust asks for `.into()`.
- **Numbers in one operator:** an integer meets a wider integer as that type
  (`i32 + u8` is an `i32`); any other two numbers meet as doubles, as
  JavaScript computes them (`i32 + f64` and `i32 + u32` are `f64`).
- **Doubles where an integer goes:** an `f64` or `f32` is accepted where a
  32-bit or narrower integer is expected, checked when it runs: an exact
  integer in range passes, anything else stops the program, as Rust's
  `try_into().unwrap()` panics, where Node.js would read a fraction as a number.
- **Integers where another integer goes:** an `i32` where a `u8` goes, or a
  `u32` where an `i32` goes, is checked the same way: a value in range passes,
  anything else stops the program. A typed array's element is the exception: it
  wraps the value, as JavaScript's does.

`NonZeroI32` is Rust's `NonZero<i32>`: an `i32` that is never `0`, as a node's
id. `NonZeroI32 | null` keeps `0` for `null`, so it takes four bytes where an
`i32 | null` takes eight, and an array of either is laid out alike. It computes
as an `i32`. A `0` going into one stops the program; a literal `0`, `++` and `--`
are refused. A cast passes the word as it is, as `NonZero::new` and `map_or(0)`
do: `/** @type {NonZeroI32 | null} */ (n)` is absent where `n` is `0`, and
`/** @type {i32} */ (id)` is `0` where `id` is absent.

The result types follow what Node.js computes, so a compiled program gives the
same answer:

| Expression                          | Type        | Why                               |
| ----------------------------------- | ----------- | --------------------------------- |
| `i32 / i32`                         | `f64`       | JavaScript divides to a fraction  |
| `f32 + f32`                         | `f64`       | JavaScript computes in double     |
| `x \| 0`, `x & y`, `x << n`, `~x`   | `i32`       | bitwise operators work on 32 bits |
| `x & 0xff`, `x & 0xffff`            | `u8`, `u16` | the mask bounds the value         |
| `x >>> 0`                           | `u32`       |                                   |
| `Math.imul(a, b)`                   | `i32`       | the low 32 bits of the product    |
| `Math.fround(x)`                    | `f32`       |                                   |
| `BigInt(x)`, `BigInt.asIntN(64, x)` | `i64`       |                                   |
| `BigInt.asUintN(64, x)`             | `u64`       |                                   |
| `Number(x)`, other `Math` calls     | `f64`       |                                   |

```js
/**
 * @param {i32} count a count
 * @param {number} ratio a ratio
 * @returns {i32} the scaled half
 */
function scale(count, ratio) {
	// rejected: `i32` and `f64` in one expression (mixed-types)
	const scaled = count * ratio;
	// rejected: expected `i32`, found `f64` (mismatched-types)
	return count / 2;
}

// accepted, with the same JSDoc
function scale(count, ratio) {
	const scaled = count * (ratio | 0);
	return (scaled / 2) | 0;
}
```

The fixture `test/fixtures/ironclad-arithmetic/` breaks each rule, with a
`main.rs` twin that rustc rejects on the same lines.

**Overflow differs:** `i32 + i32` past 2³¹ grows on Node.js and wraps when
compiled, as Rust's release builds do. Comparison tests keep away from it; a
checked mode that traps, as Rust's debug builds do, can follow.

**Running out of stack differs:** Node.js throws a `RangeError` the program can
catch, as the JavaScript parser does to report `Not enough stack space to parse
input`; compiled code cannot catch it, as a Rust program aborts on stack
overflow, so the error leaves the call, or the instance traps. Two generated
parser fixtures nest that deep.

## Module-level constants

A top-level `const` holding a number or boolean literal, or an operator over
literals and earlier constants (`UPPER | LOWER`), is a constant every
function reads, as Rust's `const`; it takes its JSDoc type or its operands'.
The compiler folds it and makes it an immutable WebAssembly global. An object
literal of such constants is an enum: `Quote.Double` reads as a constant, in
expressions and `case` tests alike, and a top-level `const` holding one is
that constant too; read by a name known only when the program runs,
`Kind[name]`, it is the member of that name or `undefined`, as a Rust `match`
on the name. A `const` holding an arrow function or a
function expression is a function. A `let` of a string or number that may be
absent starts so where it has no value or `undefined`; a class may extend
another through a `const` naming it, `const Base = Parser`.

A class some `Rc<C>` names is Rust's `Rc<RefCell<T>>`, as the CSS parser's
`LocConverter` is: its instance counts its holders in its first word.
Passing, storing or binding one copies it, one holder more, and each holder's
drop lets go of one; the last frees it. Its fields are written through any
holder, but not while what they hold is borrowed. A class extending a counted one is counted too, and the one it extends, its count
after its class id, as `Error` and its subclasses are: a module's constant
error is thrown again and again and caught as that constant. A counted
class has no `[Symbol.dispose]()` method. A binding
holding one may be given another: an owning one takes a holder on the new and
lets go of the old, a borrowing one borrows it.
A counted class the module's loading alone makes, as the JavaScript tokenizer's
`TokenType` and `TokContext` are, counts no holder: each `new` of it sits
outside every function, or in a top-level function only called outside every
function. Its instances live as long as the program, as Rust's `&'static`
values do, so copies and drops of them compile to nothing (`statics.js`).

A module `let` may hold an array, a map, an instance or a function, given at its
declaration or when code runs, and be given another. What it held is freed
then, once the new value is made. Where a borrow of the old one may still be
read, in the function that replaces it or in one that calls it, the program is
refused with E0506 at the place that replaces it (`module-state.js`): copy what
is read later, replace it after the last use, or take it, `const x = held; held
= null;`, Rust's `mem::take`. A borrow kept in a field or in other module
state is live for good. Where a host's callback replaces it while strict code
runs, the old one is freed when the outermost call returns. Typed
`RawPointer<T>`, the state frees nothing: the leak is in the source, as Rust's
`static mut X: *mut T`.

A function giving `@returns {CompiledAs<T, value>}` compiles as returning that value, as
Rust's `#[cfg]` picks code per target: Node.js runs its body, a fast path
WebAssembly has no way to write, and compiled code takes the fallback.
`CompiledAs<T, U>` is `T` to TypeScript and `U` to ironclad: a constant,
`CompiledAs<boolean, false>`, or an empty array, `CompiledAs<T[], []>`.
`CompiledAs<T, typeof f>` calls `f` with the function's own arguments, as many
as `f` takes, as `wordsRegexp` gives `wordList(words)`; `typeof S.reset` names
a method. A
module `let` of an object may start as a constant `null`, `NO_CACHE`, and is
allocated on first use.

A class that is `@implements {NodeOnly}` is left out of the program, as Rust's
`#[cfg]` leaves out an item, and so is an `@overload` giving
`CompiledAs<T, never>`: code Node.js alone runs. A function naming such a class is refused.

Numbers and one string, `3 | 5 | 2015 | "latest"`, are an `f64` whose string
is a NaN of its own, as `undefined` of `f64 | undefined` is: `=== "latest"`
tests for it, and arithmetic reads the union as its number, stopping the
program on the string as `unwrap` does. A host's value crosses as its bits.
A function type's `| undefined` belongs to what it returns, as TypeScript reads
it: `(node: number) => boolean | undefined` may return nothing, `((node:
number) => boolean) | undefined` may be left out. `test ? true : undefined` and
`test || undefined` are a `bool | undefined`.
A boolean and one string, `boolean | "never"`, is a `bool` whose string is 3
and `undefined` 2; the string is true in a condition, as JavaScript reads it.

A host's array, `options.typeRanges`, is lent for the call, as Rust's `&mut
Vec<T>`: copied in on its first read, the same copy each read after, held as
owned while its drop does nothing, and written back to the host's when the
call returns or throws. Its items are numbers, booleans or strings.

A `@typedef {CompiledAs<T, C>}` is read as the class `C` its values are, as
`CollectedComment` is the parser's `LazyComment`. `obj[kText]` of a module's
`const kText = Symbol("text")` is the field `$kText`; one tagged
`/** @satisfies {CompiledAs<symbol, T>} */` is a slot of that type that every class touching it
holds, `undefined` at first and set through `&self` as Rust's `Cell`, or
`OnceCell` for an array or instance, as a getter caching what it reads does;
a getter of `&self` lends a field it returns shared, `&T`. A
`@typedef {CompiledAs<T, C>}` in another file reads as `C` too, its class coming with a
function that takes or gives one, as `wordsRegexp`'s `RegExp` compiles as an
interned word set; one a file it does not require declares is named there, as
Rust's `use` names another module's type. A typedef of `CompiledAs<T, number>`
is a number, as the parser's `Statement` and `Expression` are its tree ids in
compiled code; a generic one, `TreeChild<N>`, too. `CompiledAs<void, undefined>`
compiles a function returning nothing as one doing nothing, as the parser's
warning compiled code has no console to print. A host's array of a class's instances is
lent empty and written back as plain objects: each field but the slots and
functions, what a field holds copied too, and each getter of a string, number or
boolean.

A number, a string and at most one record or class, `string | number | bigint
| R | null`, is one NaN-boxed double, as an engine holds a JavaScript value:
a number is itself, a string or record a pointer in a NaN of its own, a
bigint its digits. `typeof x === "string"`, `"number"` and `"object"` tell
them apart and narrow `x`, and of `string | number` the side where one
fails, an `else` or `?:`, reads the other; `x === word` compares the string
it holds, and two such values compare as JavaScript's do. `string | R` of a
record, with no number, is held so too. Its string, record or class is counted,
as Rust's `Rc`: each field, item, entry and local holding the value is one
holder more, `this.last = this.value`, and the last to let go frees it. A
function returning one gives the caller a holder, and an argument is lent. The
record keeps its count beside its fields, wherever else it is used. A class
with a `[Symbol.dispose]()` method, or keeping a `Borrowed<T, "a">`, cannot be
counted, so a second holder of such a value is refused. `null` and `undefined`
are one value there.

A union of classes, `Variable | Label | null`, is one pointer to an instance of
any, as Rust's `enum` of a `Box` each: every class it holds starts with a word
telling which it is. `instanceof` and a field one class alone has narrow it, a
field or method every class has is read through it, and a cast to one of its
classes is checked when it runs, as `let Definition::Variable(v) = x else {
panic!() }`. Moving one out of a borrow is E0507, as for one class.

A typedef whose fields lead back to it, `RuleEntry` holding `RuleEntry[] | null`,
is a record known by its name, as Rust's `struct Node { children: Vec<Node> }`.
A field of a type the compiler does not read is left out of any record: a
literal may give it `undefined` or a value that runs no code, and code reading
it is refused. A pattern takes apart a record that may be absent as what it
holds, Rust's `unwrap()`.

`boolean | C` of a class is one pointer whose spare values are `undefined`
(0), `true` (1) and `false` (2), as Rust packs `Option<Box<T>>`: `instanceof
C` tests for an instance and narrows to it, `=== true` for the boolean, and a
condition reads `undefined` and `false` as false. A
module `let` of a counted class holds its instance, one holder more, and
lets go of the old one it held.

A function or an array, `((token: Token) => void) | Token[]` as acorn's
`onToken`, is one 64-bit value as a function value is, its array at a table
index no function has: `Array.isArray(x)` or `Array.isArray(a.x)` tells them
apart and narrows to the array, and a call reads it as its function, whose
array traps as `undefined` does. A host's value is its array lent, else its
function. A function whose parameters past those a call passes may be absent,
`(text, start, end, startLoc?: Position | null) => void`, fits where fewer
are passed: a host's is called through a trampoline taking only those.

acorn's forms compile as written: `C & { pos: number }` of a class adds those
fields to `C`, absent until set, as acorn adds `pos` and `raisedAt` to the
`SyntaxError` it throws; a cast down a class family, `/** @type {SyntaxError}
*/ (error)`, reads the value as that class; `typeof x === "number"` is told
from `x`'s type; `typeof C` is a class passed as a value, which `new` makes a
`C` of; `Partial<R>` of a record is that record; `Array.isArray(x) ? … : …`
narrows its first side as `if` does; and `return undefined` in an `@overload`
copy whose type has no `undefined` is never reached, Rust's `unreachable!()`.

Every form derived from one typedef, `T`, `Omit<T, "k">`, `Partial<T>` and
`T & { … }`, is one record family laid out as one record, the union of their
fields, a field two forms type apart taking the wider; `T & { p?: undefined
}` only narrows. A family is one record across the program's files: a file
deriving a form of another file's typedef reads its fields as written there,
each name that file gives inlined or imported. A branded number, `number & {
readonly treeNode?: T }`, and a generic alias giving one, `TreeOf<Program>`,
are the number. A generic `@typedef {object}`, `@template R`, named with its
types, `Pool<Slot>`, is a record of its own, as Rust's `Pool<T>` is one per
`T`; `Pick<T, "a" | "b">` of a class or record is a record of those fields;
and a record type's key may be a number or a string, `{ 5: string, "5module":
string }`. `f64 | "latest"` meets a number as a double, its string's NaN
comparing and adding as JavaScript's `NaN` does, and `x === true` of `boolean
| "never"` compares it as the boolean it may be. A typedef naming a form,
`@typedef {Omit<T, "k"> & { … }} Draft`, is a record of its own, each field
typed as the form writes it and laid out as the family's, so a value goes
from one form to another as it is. `for (const k of Object.keys(D)) if
(Object.prototype.hasOwnProperty.call(S, k)) T[k] = S[k];` of records is
unrolled over `D`'s fields when the program compiles, as Rust's struct
update: a field `S` leaves `undefined` is not written.

A closure stored in a field or module state outlives its function: it takes a
copy of its function's frame, its numbers copied and its strings given a
reference more, and a count of who holds it, Rust's `Rc<dyn Fn>`. The field's
owner lets go of it when it is dropped or given another, a read into a `const`
holds it until the block ends, and the last to let go frees the frame and what
it captured. A closure returned, `const adder = (by) => (n) => n + by;`, or
written in a record goes with who gets it; one kept in an array or map is
refused for now. One that reads `this` may be kept in a field of that same
object alone, and is not counted against it: Rust has no such borrow, so passing
it on is E0521, as is keeping a function only lent for the call. A parameter a
function stores is typed as kept, by itself. An array, map
or instance it captured is E0373 unless it is cast `Move<F>`, Rust's `move ||`,
which takes it over; one only lent is E0521, and assigning to a captured `let`
once the closure is made E0506, as the closure would not see it. A
field typed `RawPointer<T>` is a raw pointer to what another owns, Rust's `*mut
T`: writes copy the pointer and let nothing go, reads lend it unchecked, and
its class's drop skips it, as the parser's fields of the caller's arrays are.
A `const x = f()` of an `f` giving `CompiledAs<T, null>` is never built, and `x
!== null` decides its branch, never built either. `f || null` of a function
or instance that may be absent is the one `None` of both; a callback taking
a base class goes where one taking its subclass is called; and a host's
callback given an instance reads it through a facade, live while it runs.

`Omit<T, "k">`, `Partial<T>` and either `& { … }` read as a record of the
typedef's fields; one of a type the compiler does not read is left out, and
a literal writes it only `undefined`. A host's object is taken apart,
`const { mode = "plain", label } = options`, each name reading its member, a
string left out taking its default. A `number | undefined` passed there takes
it too where it is `undefined`.

A module-level object of instances, `{ num: new TokenType(…), _if: kw("if") }`
as acorn's `tokTypes`, is a record the program builds at start; one whose type
is written, `/** @type {Options} */ ({ beforeExpr: true })`, is that type
rather than an enum, and an empty `{}` is the table its type says. A
`@this {C}` function goes where a function value goes with its `this` first,
`update.call(self, x)` calls such a value, and a function taking fewer
parameters fits where more are passed, the rest dropped. `conf || {}` of a
record that may be absent is one with every field left out, and
`{ ...conf, k: v }` spreads none of its fields where it is absent. `a || null`
of a number or string is `T | null`. A field written `Boolean(x)` is a `bool`.
A method of a computed name is left out of its class.

A constant is computed as Node.js does, `6 / 2` too, and one its type does not
hold, `7 / 2` as an `i32`, is refused where it is read.

A top-level table that writes no type, `const NAMES = { hz: "Hz" }` or `[1,
2.5]`, takes what its values have in common, numbers meeting as doubles, as a
`vec![…]`'s type is inferred. One of literals that nothing the program runs
reads is not built. A parameter `value` of a function giving `@returns {value
is T}` is lent, as the caller still has what it asked about. Where only some
classes of a union have the field `kind`, `value.kind !== undefined` tells them
apart. The two sides of `c ? f(x) : g(x)` each move `x` once, as Rust's `if`
does; after it, `x` is gone.

A top-level `const` holding `new Class(…)` is an instance the module owns,
built when the program starts, as Rust's `static`: functions borrow it and
cannot write it. Typed `Mutable<T>`, it is Rust's `static mut`: functions
write its fields and lend it mutably. A top-level `let` of a class type,
`T | null`, is Rust's `static mut X: Option<Box<T>>`: an owned value stored
there moves in and is freed when it is given another, by the rule for module
state above, a read lends what it holds, and a borrow stored there copies its
pointer, which nothing frees. The fields of a `const` instance stay
unchecked, as in `unsafe`. A loop
over a list of a module instance's fields, `Object.keys(S)` perhaps filtered
by `key !== "name"`, calling a function whose body swaps `S[key]` with
`other[key]`, is Rust's `mem::swap` of those fields. A `const` naming one,
`const tree = T`, borrows it. A field its class's constructor sets to one,
`this.tree = T`, is Rust's `&'static`: no drop frees it, and only a static may
be stored in it. A typed array of no items, `new Int32Array(0)`, is Rust's
`const`: wherever it moves, a new empty one does, as nothing tells two apart.

## Closures

Inside a function, a `const` holding an arrow function or a function
expression, or a nested `function`, is a closure: called by its name, it reads
and writes the variables around it, as Rust's closures borrow them. Compiled,
it is a function of its own. Each function defining closures has a frame, with
a slot for each of its variables they name and, for a closure, its definer's
frame first; a call stores the caller's slotted variables first and reloads
them after. A captured array or instance is borrowed until the last call of a
closure that reads it: moving it after that call is accepted, calling such a
closure after the move is E0382. A closure read as a value is refused yet.

An arrow function or function expression written as the argument of an
array's `map`, `filter`, `forEach`, `findIndex`, `some`, `every` or `sort` is
a callback: its parameters take the array's item type and index (two items for
`sort`), and `map` takes its return type from its first `return`. Compiled, it
is a closure called by a loop over the items: `some`, `every` and `findIndex`
stop at the first answer, and `sort` is a stable insertion sort in place. A
callback taking the array itself, and `filter` over arrays or instances, which
would own each kept one twice, are refused.

An array of numbers or strings has `concat`, `join`, `reverse`,
`shift`, `unshift`, `slice`, `indexOf` and `lastIndexOf` too, one of strings a
`sort` without a callback, by unit as JavaScript's; `[...map.keys()]`,
`[...map.values()]` and `new Set(array)` copy their items.

A parameter typed as a function, `(name: T) => R`, takes a closure, a callback
written in place (typed by the parameter) or a top-level function's name, as
Rust's `&dyn Fn` lends one for the call. Compiled, a function value is an `i64`:
its index in the module's function table above its frame's pointer, called
with `call_indirect`; a call that may run a closure stores the caller's slotted
variables first and reloads them after. A function value is only called or
passed to a call, or kept as above; exported, it is refused. A closure of a method passed as a value reads `this` from a slot of the method's
frame. Its array or instance parameters are lent, so a function passed as a
value types them `Borrowed<T>`. `Array.from(items, fn)` maps as `items.map(fn)`.

## Objects a host passes in

A `@typedef {object}` is an object a host passes in, such as a tokenizer's
callbacks. The program holds a handle to it. A function property is called
through a function the host gives, with only as many arguments as the call
passes, and `=== undefined` asks the host whether it is there. A value property
is read the same way: a string arrives as a new string, and a boolean the host
leaves out reads as `false`, so compare it (`=== true`) as JavaScript would.
A string property the host may leave out reads as `string | undefined`; a
number property it may leave out is refused: no number type holds
`undefined`. A value of several types, `boolean | string`, arrives boxed, and
an object the host's object holds as a handle of its own: both are lent until
the exported call ends, and a string kept past it gets a reference of its own.
An array given to a host's function is a frozen copy. A record, a table or a
typed array has no form on the other side: a property that always holds one is
refused, and passing one where it may be left out stops the program with a
`TypeError`, as does a list of several types. A parameter of one defaulting to `= {}` is an empty object when
left out. A string handed to a callback reaches it as the host's own string
when it is one the host passed in, so a callback taking the whole input costs
no copy.

A regular expression, top-level or written in place, is a constant. One of
one ASCII character class is a scan: `/[A-Z]/` with `test(text)` tells
whether any unit is in the class, and a sticky `/[^…]*/y` with `lastIndex`
scans a run. Any other runs in `regexps.js`, a backtracking matcher with
JavaScript's semantics, from a program `regexp-program.js` builds at compile
time out of `@eslint-community/regexpp`'s tree; under `i`, each character and
class already holds every unit that folds to it. A top-level global or sticky
one keeps its `lastIndex`, a `Cell`; one written in place is a new object each
time, so it starts at 0. A lookbehind's body reads leftward; under `u`, `.`
and classes read code points, `\p{…}` holding what Node.js's own tables
hold; a backreference under `i` compares canonical units. A module-level
`new RegExp(…)` whose pattern is known when the program compiles is one too:
it is evaluated as Node.js evaluates it on loading the file, in a sandbox
holding the constants, functions and imports it reads, and those only it reads
are left out of the program. Refused: `i` with `u`, a lookbehind under `u`, a
backreference under `i` in a lookbehind or to a name two groups share, the
`m`, `s`, `v` and `d` flags, and a `new RegExp` whose pattern is known only
when the program runs.

`test`, `exec`, a string's `match`, `search`, `replace` with a string and
`split` are compiled. `exec` and a non-global `match` give a
`RegExpExecArray | null`, owned and freed as an instance is: `m[i]` is a new
string, `m.index` and `m.length` numbers, and `m[i] === undefined` tells
whether group `i` took part. A global `match` gives a `string[] | null`.

**A group that did not take part differs:** reading it gives `undefined` on
Node.js; compiled, it stops the program, as does `split` putting one in its
array. Test it with `=== undefined` first. `replace` with a callback written in
place gives it the match and each group's text; one reading the offset or the
whole text, `$<name>`, and a sticky regular expression that is not global, are
refused.

```js
const ACCESSIBILITY = new Set(["private", "protected", "public"]);
```

```rust
static ACCESSIBILITY: LazyLock<HashSet<&str>> =
    LazyLock::new(|| HashSet::from(["private", "protected", "public"]));
```

```js
/** @type {u8} */
const BASE = 10;
const SCALE = 0.5;
```

```rust
const BASE: u8 = 10;
const SCALE: f64 = 0.5;
```

## Files

A program is its entry file and every file it requires with a relative path,
at any depth, linked into one module. `const { a, b: c } = require("./file")`
and `const x = require("./file")`, for a file whose whole export is one
binding, name a function, class or constant of that file: a call goes straight
to it, with no lookup. A `require` inside a function is linked the same way,
so its file's top-level code runs at start instead of on the first call.

Each file's top-level code runs once, in the order Node.js runs it: a file
after the files it requires. A cycle is allowed when the files call each
other: reading a constant of a file whose top-level code has not run yet is
refused, as Node.js would read `undefined`. A class keeps its name in every
file, and two files of a program may not declare classes of the same name;
one whose name is taken is refused. The half of a facade, `require("./syntax").parser`
of a file exporting getters alone, is the file that getter requires. What a
function reads of a file it requires as it first runs, `getEditor().settle` of
`const getEditor = () => editor || (editor = require("./editor"))`, is linked by
its name (`steps.js`) where a function the program reaches needs it; that file's
top-level code then runs at start. `module.exports.f = (a) => …` declares `f`.
A class named only in types, by `@import` or `import("./file").C`, is known by
its fields and methods, and its file is linked for a method called.

An ES module is linked the same way, in JavaScript (`esm.js`) as in TypeScript:

| In the module                         | Is read as                                                      |
| ------------------------------------- | --------------------------------------------------------------- |
| `import { a as b } from "./file.mjs"` | `const { a: b } = require("./file.mjs")`, before any other code |
| `import d from "./file.mjs"`          | its `default`; of a CommonJS file, all that exports             |
| `import * as all from "./file.mjs"`   | each `all.member` read, by itself                               |
| `export const f`, `export { f as g }` | `module.exports = { f, g: f }` at the end                       |
| `export default`                      | the same, by a name of its own when it has none                 |
| `export * from "./file.mjs"`          | each name that module of the program gives                      |

What a module exports is live: after `total += 1` its importers read the new
`total`, plain ones too. `module.exports = { total }` of a CommonJS file copies the
value, so later writes do not show; a string or object written later is refused
there, as its copy would outlive it. A class imported under another name, or from
a file that only passes it on, is the same class. `import defer`, `import source`
and `export *` of anything but a module of the program are refused.

A file of plain JavaScript, compiled in dynamic mode, is required with a type
for each function taken, `const { f } = /** @type {{ f: (a: i32) => string }} */
(require("./file"));`: see [README.md](./README.md#mixing-strict-and-dynamic-files).

A syntax core's `parseSteps` object, which its parser fills as it loads,
`parseSteps.mkEl = mkEl;`, so the core never requires the parser, is
linked the same way (`steps.js`): a read of `parseSteps.mkEl` calls the
parser's `mkEl` by name, as Rust links a function, and the install compiles
to nothing. A class given its file's other exports as statics,
`SourceProcessor.TextEdits = TextEdits;`, compiles without them. A function
another file exports is a function value here too, as one of this file is.

What a required name brings with it:

- **A function:** the records its parameters and return name, so their fields can be read.
- **A constant holding an instance:** its class and that class's methods, as `A.type(node)` calls them.
- **A function written with `@overload`s:** its copies, as above.
- **Any name:** the file's host object types, `@typedef {object}`s with a function among their properties, which a function may take and pass on. Reading their properties still needs the `@typedef` in the same file.

## Memory

`memory.js` gives a program linear memory: `load8`, `load32`, `store8`,
`store32`, `memoryPages`, `growMemory` and `trap`. On Node.js they work on a
`WebAssembly.Memory`; the compiler turns each call into the one WebAssembly
instruction it stands for. `heap.js`, the allocator compiled programs use, is
written with them in this subset, so it compiles and runs on Node.js alike.

`allocateInRegion` gives a block bump-allocated in a 64 KiB chunk, as an
arena does, released as any other block: its chunk counts the blocks live in
it and goes back to the heap once the count reaches zero, the current chunk
bumping from its start again. Blocks made in a row and released in a row, as
a parse's tokens are, then sit next to each other, where blocks reused from
the free lists sit wherever earlier ones were freed. One block kept for long
keeps its whole chunk; a block over 1024 bytes comes from `allocate`.

```js
const { load32, store32 } = require("../../tooling/ironclad/memory");
```

## Strings

A `string` is immutable and reference counted, as the plan's memory section
says: a binding owns one reference, released when its scope ends; copying a
binding or returning one adds a reference; a parameter borrows. One read from
a field or an array adds none where nothing can let the stored one go while it
is in use, which changes no result. A new string
read only inside an expression, as in `(a + b).length`, is released when its
statement ends. Each one is stored with one byte per character when every
character fits, else with two (UTF-16); literals are placed once, before the
heap, and never freed. A slice longer than 12 units comes from the heap's
region (see Memory); shorter ones, the names a program caches, do not.
`strings.js`, written in this subset over `memory.js` and `heap.js`, does the
work.

The subset has `+` between strings, `===` and `!==`, `<`, `<=`, `>` and `>=`
ordering them unit by unit as JavaScript does, `length`, `charCodeAt`,
`charAt`, `slice`, `indexOf`, `lastIndexOf`, `startsWith`, `endsWith`,
`includes`, `repeat`, `padStart`, `padEnd`, `trim`, `trimStart`, `trimEnd`,
`toLowerCase` and
`toUpperCase`, template literals, and `switch` on string literals. A template,
`` `a${b}c` ``, is Rust's `format!`: each part is written as `String(part)`
writes it. `toLowerCase` and `toUpperCase`
change ASCII letters; a string with a unit past ASCII is mapped by the host's
Unicode tables, as `Math` past WebAssembly's instructions is. `repeat` of a negative count stops the program, where
Node.js throws a `RangeError`. `+` between a string
and a number is `mixed-types`: convert explicitly. A class field may hold a
string: it keeps one reference, released when the field is written or its
instance freed. An exported function may take and return strings: `instantiate`
copies each argument into linear memory and releases it after the call, and
copies a returned string out, then releases it.

**Out of range differs:** `charCodeAt` past the end gives `NaN` on Node.js;
compiled, at the length it gives `0`, which ends a scan as `NaN` does where
the code compares the unit or looks it up, and further out it stops the
program, as an array index does. `codePointAt` gives a
`i32 | undefined`, as on Node.js; `String.fromCharCode` and
`String.fromCodePoint` make a string of one code, the latter stopping the
program past `0x10ffff` where Node.js throws a `RangeError`.
`Number.parseInt`, `Number.parseFloat` and `Number.NaN` are the globals.

Numbers become text with `String(n)`, `n.toString()`, `toFixed(digits)` and
`toPrecision(digits)`, and text becomes a number with `Number(text)`,
`parseFloat` and `parseInt(text, radix)`, all in `numerals.js`, written in this
subset. Each writes and reads exactly what V8 does: a double's digits come from
exact arithmetic on big integers, as V8's fallback, double-conversion's bignum
dtoa, finds them (the fewest that read back, a tie made even), and text is
read to the nearest double, a tie to the even one; `parseInt` in a radix that
is no power of two adds 32-bit parts in doubles, as V8 does. `n.toString(radix)`
writes integers alone: a fraction in another base stops the program. A `u64` is not
written as text yet.

`Math`'s functions that WebAssembly has instructions for, its rounding ones,
`sqrt`, `abs`, `sign`, `clz32`, `min`, `max`, `imul` and `fround`, and its
constants compile to them; the others, its trigonometric, exponential and
logarithmic functions, `pow` and the hypotenuse, are imported from the host's `Math`,
which `instantiate` gives, so each equals Node.js's result. `isNaN`, `isFinite`
and `Number`'s tests of a number compile too, as do the global `NaN` and
`Infinity`.

## Arrays

`Array<T>`, also written `T[]`, holds numbers, booleans, strings, instances,
typed arrays or other arrays. Without a declared type, a literal takes its
items' one type, as `vec![…]` does; an empty one needs `@type`. The subset has
`[…]`, `a[i]`, `a[i] = v`, `length`, `push` of one item or more, and `pop`.
Over numbers, booleans and strings it has `includes` and `indexOf`, which
compare as JavaScript does (`includes` finds a `NaN`, `indexOf` never), and
`splice(start, count, ...items)`, whose result is not read. Over numbers and
booleans `slice(start, end)` copies the items between into a new array. `a.length = n` is
Rust's `truncate`, each item past `n` released; a longer one is Rust's
`resize`, each new item `0`, `""` or absent. **Holes differ:** Node.js reads
one as `undefined`; over owned items a longer length stops the program. A callback may be a function of the file named,
`a.some(isEmpty)`, taking an instance or an array it is given as `Borrowed<T>`.

An array is owned like a typed array, and owns its items, as a Rust `Vec`
does: freeing it releases each string, drops each instance and frees each
nested array; `a[i] = v` releases the item it replaces; `pop` moves the last
item out. `push` and writes need the array `Mutable<T>`. `arrays.js`, written in this
subset, grows the data block by doubling it.

**Out of range differs:** an index past the end reads `undefined` on Node.js,
and a write there grows a sparse array; `pop` on an empty array gives
`undefined`. Compiled, each stops the program, as Rust panics.

## Maps and sets

`Map<K, V>` and `Set<T>` keep their entries in insertion order. Numbers and
booleans are keys by value, `-0` as `0` and every NaN as one, as
SameValueZero compares; strings by their characters; instances, arrays and
tables by identity. The subset has `new Map(…)`, `new Set(…)` from a literal,
`get`, `set`, `has`, `delete`, `add`, `clear` and `size`; `set` and `add` give
nothing to chain.

A table owns its keys and values as `HashMap` does: `set` and `add` move them
in; replacing a value releases the old one and the new key; `delete`, `clear`
and freeing the table release what they take out. `get` lends the value. Writes
need the table `Mutable<T>`. `maps.js`, written in this subset, chains entries by
hash and doubles them as they fill.

`get` of a key the map does not have gives `undefined`, as Rust's `m.get(&k)`
gives `None`. **It differs for an array, a record or an instance** read where no
`const` keeps it, `map.get(key).size`: that stops the program, as `m[&k]` panics.

A `Record<K, V>` is a dictionary, the same `Map`: `table[key]` reads its entry,
`undefined` where it has none, and `table[key] = value` writes one.
`Object.create(null)` makes an empty one, `Object.assign(Object.create(null),
{ … })` or an object literal one of those entries, and `Object.keys(table)`
lists its keys in insertion order. One keyed by number, `Record<i32, V>`, may be
a literal of computed constants or numbers, `{ [Kind.word]: 1 }`. `const value = map.get(key)` of an array or
instance lends the value while the binding is used, as Rust's `Option<&V>`.

A map or set keyed by `RawPointer<T>` finds a record by its address and owns
none: it lends nothing, a key read back from it cannot be looked into, and the
program deletes the key before the record goes, as a later record may take the
address.

`{ ...table, k: v }` is a new dictionary with the entries of one of its own type,
as Rust's `table.clone()` and `extend`: its keys and its strings, numbers and
functions are held once more. One that may be absent spreads none. A value that
would need a clone, an array or a record, is refused.

`text.split(separator)` gives the pieces between each separator; an empty
separator splits into code units.

**A prototype key differs:** an object literal has `Object`'s prototype, so
`table["constructor"]` finds a function on Node.js. Compiled, a dictionary has
no prototype and gives `undefined`, as `Object.create(null)` does.

## Iteration

`for…of` walks an array's items, a string's code points, a set's items, a
map's `[key, value]` entries, or a map's `keys()`, `values()` or `entries()`,
in insertion order. Each name is bound for one turn: a number is copied, an
instance or array is lent, and a string code point is a new string released
when the turn ends. A hole skips a part, as in `[, value]`.

The loop lends what it walks for its whole body, as Rust's `for x in &v` does.
Changing it in the body is refused with rustc's codes: a `push`, `set` or item
write is E0502, a `&mut self` call on its holder is E0502, and assigning the
field it walks is E0506. Writing another field of the same holder is allowed.

```js
for (const module of chunk.modules) chunk.size += module.size; // accepted
for (const module of chunk.modules) chunk.add(module); // E0502
```

```rust
for module in &chunk.modules { chunk.size += module.size; }
for module in &chunk.modules { chunk.add(module); } // E0502
```

## Typed arrays

`Int8Array`, `Uint8Array`, `Int16Array`, `Uint16Array`, `Int32Array` and
`Uint32Array` hold `i8`, `u8`, `i16`, `u16`, `i32` and `u32` elements. An index
is an `i32` and `length` is an `i32`. A value stored has the element's type, or
is any integer: an 8- or 16-bit array wraps it as JavaScript does, and as
`store8` and `store16` do. `fill(value, start, end)` and `set(source, offset)`
take negative or left-out bounds as JavaScript does, as Rust's `fill` and
`copy_from_slice` on a slice, and so does `copyWithin(to, from, end)`, its
`copy_within`; a `set` past the end stops the program.

A typed array is owned by the `const` its `new` initializes, as a Rust `Vec`
is: it is released when that binding's scope ends, on every way out of it. A
parameter only borrows one. Until the borrow checker, a typed array cannot
move: returning one, assigning one to another binding, passing a `new` one
straight to a call, or taking one from JavaScript is refused.

```js
function sumOfSquares(count) {
	const column = new Int32Array(count);
	for (let i = 0; i < count; i++) column[i] = i * i;
	return sum(column); // borrowed
} // released here
```

```rust
fn sum_of_squares(count: i32) -> i32 {
    let mut column = vec![0i32; count as usize];
    for i in 0..count { column[i as usize] = i * i; }
    sum(&column)
} // dropped here
```

## Ownership

Arrays and instances follow Rust's rules, written as types `ironclad.d.ts`
declares, and the compiler checks them on every path of each function's
control-flow graph, with rustc's codes:

| Written                                           | Rust        | Means                                                     |
| ------------------------------------------------- | ----------- | --------------------------------------------------------- |
| a parameter that says nothing                     | `x: T`      | taken by move: the callee owns, may write and releases it |
| `@param {Borrowed<T>} x`                          | `x: &T`     | lent read-only                                            |
| `@param {MutablyBorrowed<T>} x`                   | `x: &mut T` | lent writable                                             |
| a method that writes `this`                       | `&mut self` | inferred; else `&self`                                    |
| `/** @type {Mutable<T>} */ const x = …`           | `let mut x` | what `x` owns can be written                              |
| `/** @type {MutablyBorrowed<T>} */ const x = a.f` | `&mut`      | the field is lent writable while `x` is used              |
| `const b = a`, `f(a)`, `return a`                 | a move      | `a` cannot be used after, on any path                     |

A second argument names a lifetime, `Borrowed<T, "a">` as `&'a T`, and a
bound, `Borrowed<T, "a: b">` as Rust's `<'a: 'b>`, on a parameter, what
`@returns` gives or a binding; `RefCell<T, "static">` and `Owned<T, "static">`
are Rust's `static`. `FnOnce<F>` is as in Rust: calling it or handing it
on moves it, so a second call on any path is E0382, and one inside an array's
callback E0507; passing it where a plain function goes is E0525. A local typed
`FnOnce<F>`, or cast to it, is checked so whether it is given a closure, a named
function or a parameter; giving it another makes it callable again. A module's own
is a `static`, and its top-level code Rust's `main`: that calls it or hands it on
once on each path, a second time is E0382, and a function that names it is E0507,
as it may run again, whether or not the top-level code calls it. Exporting it is
E0507 too. A closure cast
`/** @type {Move<F>} */ (() => …)` is Rust's `move ||`, kept or not: what it takes
over is not borrowed then (E0505) and not used after (E0382). Wrappers nest,
`Mutable<Rc<T>>` as Rust's `let mut x: Rc<T>`. A field typed
`RawPointer<T>` is Rust's `*mut T`, and one typed `Cell<T>` (a string, number
or boolean, replaced whole) or `RefCell<T>` (anything else), in a class or a
`@typedef`, is written through a shared borrow; `Rc<T>`
and `Weak<T>` are Rust's own: [Counted and shared
state](#counted-and-shared-state) says how each is compiled. A
pattern's own type marks each name by its field, `/** @type {{ taken: Piece,
span: Mutable<Span> }} */ const { taken, span }` as Rust's `let Rule { taken,
mut span }`, its value keeping the type its initializer gives; a cast's wrapper
marks the binding it initializes, `const err = /** @type {Mutable<E>} */ (new
SyntaxError(m))`, and `@satisfies {Mutable<T>}` one whose literal keeps its
own type. `CompiledAs<T, U>` is `T` to TypeScript and `U` to ironclad.
`ironclad.d.ts` declares them for TypeScript, `Borrowed<T>` read-only all
the way down, as Rust's `&` is (`ReadonlyArray`, `ReadonlyMap` and
`ReadonlySet` inside), so `tsc` refuses a write through a borrow too, nested or
not, but to a field typed `Cell<T>` or `RefCell<T>`; a primitive, function,
typed array or `RegExp` stays as it is, and `tsc` cannot tell a method that
writes. The type generator leaves them out of `types.d.ts`.

### Ownership tags

A JavaScript file may write each of these as a JSDoc tag instead, so a project
without TypeScript needs no type of `ironclad.d.ts`. `tags.js` reads a tag as the
type beside it, before anything else reads the file, so both obey one set of
rules, mix in one file and compile to the same bytes; a message names the place the
file has. An ES module may have them as a CommonJS file may. A tag starts its line or follows another tag: one inside a sentence is
prose.

| Tag                                                 | On                                           | Is read as                                          |
| --------------------------------------------------- | -------------------------------------------- | --------------------------------------------------- |
| `@borrow x`, `@b x`                                 | a parameter                                  | `@param {Borrowed<T>} x`                            |
| `@borrowMut x`, `@bm x`                             | a parameter                                  | `@param {MutablyBorrowed<T>} x`                     |
| `@move x`, `@m x`, `@mut x`                         | a parameter                                  | nothing more: what is taken over is owned           |
| `@once x`, `@o x`                                   | a parameter                                  | `@param {FnOnce<F>} x`                              |
| `@rc x`, `@shared x`                                | a parameter                                  | `@param {Rc<T>} x`                                  |
| `@borrow x 'a`                                      | a parameter                                  | `@param {Borrowed<T, "a">} x`                       |
| `@outlives 'a 'b`                                   | a function                                   | the bound in `Borrowed<T, "a: b">`                  |
| `@returns {T} 'a`                                   | a result lent from that parameter            | `@returns {Borrowed<T, "a">}`, or `MutablyBorrowed` |
| `@borrow return`, `@borrowMut return`, `@rc return` | a result                                     | the same around `@returns`                          |
| `@move return 'a`                                   | a result that borrows                        | `@returns {Owned<T, "a">}`                          |
| `@mut`                                              | a variable or a pattern's name               | `Mutable<T>`                                        |
| `@borrow`, `@borrowMut`                             | the same, or a field                         | `Borrowed<T>`, `MutablyBorrowed<T>`                 |
| `@cell`                                             | a field or a module's own variable           | `Cell<T>` or `RefCell<T>`, by its type              |
| `@cell x`                                           | a `@typedef`'s field                         | the same                                            |
| `'static`                                           | a variable, alone or after a tag             | `Owned<T, "static">`, `RefCell<T, "static">`        |
| `@rc`, `@shared`                                    | a variable, a field, a class or a `@typedef` | `Rc<T>`                                             |
| `@weak`                                             | a field                                      | `Weak<T>`                                           |
| `@unsafe`                                           | a field                                      | `RawPointer<T>`                                     |
| `@once`                                             | a variable                                   | `FnOnce<F>`                                         |
| `@move`                                             | a closure, `/** @move */ () => …`            | a cast to `Move<F>`                                 |
| `@drop`                                             | a method                                     | the class's drop, by the method's own name          |
| `@ironclad never`                                   | a class                                      | `@implements {NodeOnly}`                            |
| `@ironclad U`                                       | a function, variable or `@typedef`           | `CompiledAs<T, U>`                                  |
| `@ironclad x: U`, `@ironclad return: U`             | a parameter, a result                        | the same                                            |

A tag may also stand right before a parameter, `(/** @borrow */ item) => …`.
Without a type beside it, a tag says only the ownership, and the type is
inferred as it would be. A method tagged `@drop` is called by name, as `using`
runs only `[Symbol.dispose]()`.

### Counted and shared state

**`RefCell<T>`** of an array, map, set, object or string, on a class's field, a
`@typedef`'s or a module's `const` or `let`, is written through any borrow, in
place (`scope.seen.push(id)`) and whole (`scope.seen = []`). Rust's `RefCell`
counts its borrows as it runs and panics; ironclad proves over the whole
program that none is live, so it costs nothing and nothing panics
(`module-state.js`). A borrow is a name, a `for…of`, an argument or what a
function lends back, until its last use; a write meanwhile, there, in a callee,
a closure or a caller, is E0502, a replacement E0506 and a second mutable
borrow E0499, each naming both places. Every instance of a class shares one
answer: a loop over `node.children` that calls what pushes to another node's
`children` is refused, where Rust's would run. Loop by index, or collect what
to add and add it after. Reading a number or a length borrows nothing on.
`if (this.made === null) this.made = …;` replaces nothing, as `OnceCell`.
`/** @type {MutablyBorrowed<T>} */ const seen = scope.seen` is
`borrow_mut()` held by a name, and nothing else reads the cell until its last
use.
A pattern names the cell itself, Rust's `&RefCell<T>`: after
`const { log } = this;`, each `log.push(x)` borrows anew, so `log` is no borrow of
what it holds between uses, and only replacing `this.log` meanwhile is E0506.

**`Rc<C>`** and **`Weak<C>`** make each instance of the
class `C`, its bases and its subclasses count its holders, wherever they are
typed: passing, storing or binding one is one
holder more. A `@typedef`'s record is counted alike, and so is every record of
its shape, as types tell records apart by shape alone; a number or an array is
refused. The fields of what is counted so are checked
as a `RefCell<T>`'s are, since every holder reads and writes them.

A field typed `Weak<C>`, perhaps `| null`, keeps its instance alive no
longer than its holders do, so a child pointing at its parent leaks neither.
JavaScript's plain reference never dies, so one read once its instance is gone
stops the program, `upgrade().unwrap()`, instead of reading `None`. What a read gives is
held until the statement ends, or as long as the name it is given lives. It is
set from what something else holds: `child.parent = new Module(1)` is refused,
as nothing would. It is a class's own field, no array's, map's, `@typedef`'s or
pattern's, and a class with one is not given to JavaScript.

**`Borrowed<T, "a">`** on a constructor's parameter may be kept in a field, as
`struct Parser<'a> { hooks: &'a Hooks }`. What `const parser = new
Parser(hooks)` is given stays borrowed until the last use of `parser`, or of
what it lends back: written meanwhile is E0502 or E0506, moved E0505. The field
is read, never written or written through, but for a `RefCell<T>` it reaches,
and only the constructor sets it. A parameter naming no lifetime kept so, or
passed to a `super(…)` that keeps it, is E0621, and a new value, which no name
holds, E0716. The instance stays in its `const`: moved or stored it is refused.

**`MutablyBorrowed<T, "a">`** kept so is Rust's `&'a mut T`: methods write
through the field, and until the instance's last use, or that of what it lends
back, nothing else reads (E0502, E0503), writes (E0506), moves (E0505) or lends
mutably (E0499) what it holds, itself or through a closure or a name lent before.
The constructor does not use the parameter once it is kept (E0382). It holds
what the function owns or is lent mutably, not a static, a `RefCell<T>`, a
counted instance or what a closure captures.

**`@returns {Owned<Parser, "a">}`** is Rust's `Parser<'a>`: a function returns an
instance that borrows only its own parameters typed `Borrowed<T, "a">` or
`MutablyBorrowed<T, "a">`, by whole (`new Parser(hooks)`, a `const` of one, or
such a function's call), and a caller's `const parser = parserOf(hooks)` keeps
`hooks` borrowed as `new Parser(hooks)` does. Returning one that borrows a local
is E0515, a parameter of no or another lifetime E0621. A method says
`@returns {Owned<Parser, "this">}` where the instance borrows `this`, or what a
parameter typed `Borrowed<T, "this">` is given, and names a parameter's lifetime as
a function does; an override lends what the method it overrides may. A closure
lends its parameters and what it captures, by elision where no lifetime is named,
but it gives no writer of what it captures. A function value, `const make =
parserOf` or a parameter typed so, lends all it is given; one taking a
`MutablyBorrowed<T, "a">` is only called, by its name or such a `const`. In a
`try` with a `finally`, what is returned stays borrowed until the `finally` ends:
a write there is E0506, a read of what is lent mutably E0502. Such a function is
not given to JavaScript, whose garbage collector knows no borrow: it could let go
of `hooks` first. An array's callback returning one is refused too.

**`@returns {Borrowed<T, "a">}`** of a parameter typed `Borrowed<T, "a">`, `const
hooksOf = (box) => box.hooks`, is Rust's `fn(&'a Box) -> &'a Hooks`. The result is
only read (E0594, E0596), and what it was called on stays borrowed until the last
use of the name it is given, or of a pattern's names. A new value lent from so is
E0716 where the result is kept, and one lent from a local E0515 where it is
returned. A function lending so is only called, by its name or a `const` of it. A
method's `@returns {Borrowed<T>}` is only read too, and one returning a
`MutablyBorrowed<T>` of its own field takes `&mut self`.

A borrower may be made of a name for what a parameter holds, `const { hooks } =
box;`, and one of a constant static or its field is returned as `Owned<Parser,
"static">`. A function value is called wherever it is read, `all[i](x)` or
`get()(x)` too.

A name borrows for the names lent from it, `const { items } = box; const first =
items[0];`, and for the closures that read it, and a closure that writes a
place writes it where it is called.

What is lent of a field stays borrowed as long as it is used: what a method, a
getter, a function or `this.byId.get(id)` lends back, and a field read through a
parameter, `this`, a counted instance or module state. Meanwhile giving that
field another value (E0506), taking or replacing an item of its list or map
(E0502), and moving (E0505), replacing (E0506) or ending the block of (E0597)
the object lent from are refused, in the function, in what it calls and in what
a host's function may call back (`module-state.js`). The field is told by its
class, not by its instance, but for `const items = box.all(); other.items = [];`
where both are `const`s of the function, each alone owning all it reaches: a
callee's write, a parameter's or a counted instance's may be the same one's, so
use what is lent first. What frees nothing is let be:

- appending: `push`, `list[at] = x` right after `const old = list[at]; if (old
=== undefined)` or `if (at < list.length) return …;`, and `map.set(k, x)` where
  `map.get(k)` gave none;
- what a constructor gives its new `this`, for all but itself;
- a call the host makes back, for a class whose instances no module object,
  kept closure or export parameter reaches: it only makes its own.

A value of several types, `string | number | Mark`, is held by the local it is
given, so its field may be written meanwhile; what reads it in place borrows it
for the statement. A cast to a type without its record, `/** @type {string |
number} */ (this.value)`, stops the program at one. What a `Weak<T>`'s instance
holds is kept past the statement only once the instance has a name (E0716).

`Drop` is a `[Symbol.dispose]()` method (see
[Drops](#drops)). In TypeScript an
[ownership tag](#ownership-tags) is refused, with the type to write instead; in
JavaScript, one that says nothing where it stands is:

| Id               | Rule                                           | Rust           |
| ---------------- | ---------------------------------------------- | -------------- |
| `removed-marker` | TypeScript writes ownership as types, not tags | the type says  |
| `misplaced-tag`  | A tag stands on what it is about, or names it  | a syntax error |

A method takes `this` as `&mut self` when it writes a field short of a
`Cell<T>`, `RefCell<T>`, `RawPointer<T>` or counted one, calls a built-in mutator on one
(`push`, `set`), lends one where `&mut` is wanted, or calls such a method,
inherited or reached through a field; a setter always does, and a getter's
own writes fill caches. An override and the method it overrides take `this`
alike, as each implementation of a trait matches its signature. `mutability.js` infers it from
each file and what it requires at its top level, and the compiler again over
the whole program, so a base method only an override in another file writes
through is `&mut self` too.

A write through a holder is one to its root, `b.inner.size = 1` as `b`'s,
as Rust's `&` is deep: a field reached through a `Cell<T>`, `RefCell<T>`,
`RawPointer<T>` or counted one is the exception. `nested.js` beside `nested.rs` holds the cases.

| Code  | Found when                                                                                                                           |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------ |
| E0382 | a value is used, or moved again, after it moved on some path, loops included                                                         |
| E0505 | a call moves a value it also borrows, after the borrow                                                                               |
| E0499 | a call borrows a value mutably twice                                                                                                 |
| E0502 | a call borrows a value mutably and shared                                                                                            |
| E0596 | a mutable borrow, or an element write, of an owner not `Mutable<T>`, or of a `Borrowed<T>`, or of a field of either                  |
| E0594 | a write through a `Borrowed<T>`, through `this` in a method taking `&self`, or to a field of an owner not `Mutable<T>`, at any depth |
| E0507 | moving out of a borrow                                                                                                               |

A value moved on one path only is released at its scope's end by a drop flag,
as Rust does: the moved-from local is set to `0`. `test/fixtures/ironclad-borrows/`
holds twins of ironclad's cases with a `main.rs` rustc rejects with the same 15
errors, in the same order. A move inside one arm of `?:`, `&&` or `||` counts
as made on every path, so it can be reported where Rust would not.

## Drops

A class's `[Symbol.dispose]()` method is its `impl Drop`, and a call
`x[Symbol.dispose]()` is Rust's `drop(x)`: it moves the instance in, runs the
method, then frees it, so a second call or a later use is E0382. The compiler
and checker read it as a method named `Symbol$dispose$`, one character
shorter than the brackets so offsets stay (`impls.js`). A class may write
`@implements {Disposable}`, TypeScript's interface for it.

```js
class Watcher {
	[Symbol.dispose]() {}
}
function watch() {
	using watcher = new Watcher();
	poll(watcher); // lent
} // dropped here, as on every return, `break`, `continue` and throw
```

```rust
fn watch() {
    let watcher = Watcher::new();
    poll(&watcher);
} // dropped here
```

`using x = …` runs `x[Symbol.dispose]()` at the end of its block on every
exit, a return, `break`, `continue` or throw included, the last declared
first, as Rust drops its locals; a throw runs it while it unwinds. It takes a
new instance, a call's or a local's moved in; any other value would drop what
another owns, so it is refused. Unlike Rust, JavaScript drops it at the block's
end whatever holds it then, so it never moves out: returning it, storing it in
a field or array, giving it to an outer binding or passing it where it is
taken over is E0505, and so is dropping it by hand, which would drop it twice.
Lending it, `Borrowed<T>` or `MutablyBorrowed<T>`, and calling its methods is
fine. `using` in a `for…of` head is refused; `await using`, `AsyncDisposable`,
`DisposableStack` and `SuppressedError`, a drop throwing while another error
unwinds, are not modelled yet.

JavaScript runs `[Symbol.dispose]()` only where a call or `using` says, so the
compiler asks for one: an owner that reaches the end of its scope on some path
without either, or without having moved, is `drop-missed`, ironclad's rule.
What JavaScript's collector reclaims, compiled code frees itself: a field that
owns an array or instance is freed with its holder, and replacing it frees the
old value. `compare` checks that nothing is live once the calls end.

| Id            | Rule                                                     | Rust                      |
| ------------- | -------------------------------------------------------- | ------------------------- |
| `drop-missed` | an owner let go without `x[Symbol.dispose]()` or `using` | Rust drops it itself      |
| E0505         | a `using` binding moved out, or dropped by hand          | moving out while borrowed |

## Classes

A top-level `class` has a fixed layout, as a Rust `struct`: its fields are what
its constructor sets with `this.field = value`, in that order, each typed by a
`@type` tag or by the parameter or literal assigned. Methods take `this` as a
borrow. An instance is owned like a typed array: by the `const` its `new`
initializes, released when that scope ends.

Returning a `new` value, or an owned local, moves it to the caller, whose
`const` then owns it, as a Rust function returns a value. `static` fields and
class fields are refused for now; so is a call's new value used without a `const` to own it. A field may
own a typed array, an array, a map, a set or an instance, unless its class has
a `[Symbol.dispose]()` method, or a string.

A class may extend another class of its file. The subclass keeps its base's
fields at the same offsets and adds its own; every class that extends or is
extended keeps its class's id in its first word. A method a subclass overrides
is called through a dispatch function that chooses by that id, as a vtable
does; any other call stays direct. An override takes and returns what it
overrides and borrows `this` alike, as a trait method must; it may leave out
the last parameters, unless the caller gives one away. `super(…)` runs the
base's constructor and `super.method()` the base's own method. A subclass
instance goes where its base is expected, and an owner typed as the base frees
the subclass's own fields too, as `Box<dyn Trait>` does.

A class's `get` and `set` accessors are its methods, named `get:name` and
`set:name`: reading a property no field has calls its getter, and writing it,
`=`, `op=`, `++` or `--`, its setter, which borrows `this` mutably. They are
overridden and dispatched as methods are. `static` accessors, and accessors in
an object literal, stay refused (`no-accessor`). A top-level function declared
`@this {C}` takes a `C` as `this`, lent first: `fn.call(instance, …)` calls
it, as Rust calls a method by its path, `C::fn(&instance, …)`.

A `static` method is a function of its module named by its class, Rust's
associated function: `A.make(1)` is `A::make(1)`. It takes, lends, returns and
defaults what any function does, may have templates and `@overload`s of its own,
and is refused for what any function is. `B.make` of a `B` that extends `A` is
`A.make` where no class between them has one of its own, `super.make` in a static
method is the one above it, and a file that imports the class calls it so too. A
static and an instance method may share a name.

```js
class Point {
	/** @param {i32} x across */
	constructor(x) {
		/** @type {i32} */
		this.x = x;
	}

	/**
	 * @param {i32} x across
	 * @returns {Point} a point there, moved to the caller
	 */
	static of(x) {
		return new Point(x);
	}

	/**
	 * @param {Point} point taken
	 * @returns {i32} what it was
	 */
	static take(point) {
		return point.x;
	}
}

const point = Point.of(1);
Point.take(point);
Point.take(point); // rejected: E0382
[1, 2].map(Point.of); // a function value, as any function's name is
```

`this` in one is the class it is called on, `B` in `B.make()`, which no type says:
it is refused (`no-this`), so `new this()` and `this.other()` name the class. Refused
where it is read (`static-member`) is a static field or accessor, a method given
another value, `A.make = f`, one a private name is read in, one its class declares
twice, one read as the file loads before its class, and a class whose name something
else in the file has too. `A?.make()` and `A["make"]()` name no function. Code of
the dynamic mode cannot call one of a strict class: export a function that does.
In a file that asks for no mode a static method, as any method, stays dynamic.

A host's function may be kept as a value, in a field typed by the host's
property, `Options["parseError"]`: it calls the host's with the object it came
from, as `Box<dyn Fn>` holds what it calls, and one the host left out stops
the program when called, where JavaScript throws. A `T | null | undefined`
holds both kinds of nothing alike, so comparing one to `null` or `undefined`
is refused; test it as a condition. `c ? a : b` where each side lends, a
static, a borrow or a field, borrows, as Rust's `if c { &a } else { &b }`. A
new array or object lent, `["a", "b"].includes(x)`, is Rust's temporary,
released when the statement ends. A `for…of` over a `T | null` iterates what
it holds, `null` stopping the program. A top-level constant cast,
`/** @type {T} */ (Object.freeze({…}))`, takes the cast's type, and an
optional string parameter takes an `undefined` as if left out. A left-out
`boolean` parameter is `false`.

A function returning `T | null` of an owned `T` returns `null`, or a
`cond ? new T() : null`, as Rust's `None` and `Some`. A namespace's function
typed by its `F` alone, `modes.inBody = (t) => …`, borrows what it is given,
as a callback written in place does.

A borrowed parameter given an owned value, `t = r` or `t = { ...t, data }`,
keeps it in a hidden owner released when the function returns, as Rust's
`let held; t = { held = r; &held }`. `{ ...r, k: v }` is Rust's
`R { k: v, ..r.clone() }`: strings are shared, a record field or an array of
numbers is cloned, and any other array or map field is refused. **Writes differ:** on Node.js the copy shares
the record field with `r`, so a write through one shows through the other;
compiled, each has its own. `a || b` of an owned record that may be absent is Rust's
`a.unwrap_or_else(|| b)`. A record parameter written `{T=}` is a `T | undefined`.
A record that is `null` goes where `T | null | undefined` is taken, and a
function's returned record lent to a call is a temporary, released when the
statement ends.

`const [a, b] = f()` and `const { a, b: c } = record` are Rust's
`let (a, b) = f();` and `let R { a, b: c, .. } = &record;`: a new value is
held until the scope ends, another is lent, and each name binds a field or an
item, an owned one lent (mutably under `MutablyBorrowed<T>`), a string with a reference of
its own; a callback's parameter, `([tag, name]) => …`, takes its item apart
alike; an object pattern lends only the fields it names, as Rust splits a
borrow by field. Each name takes its mode as in Rust: `&mut` where the function
writes through it, `const { stack } = this; stack.push(x);`, which makes the
method `&mut self`, and `&` where it only reads. Defaults, rest elements and nested patterns are refused. A
string field or item takes `+=`. A function
whose every `return` gives a static's field, `S.place`, or what such a
function returns, lends it back as Rust's `&'static mut T`: its result is
borrowed unchecked, never moved.

`const x = holder.field; holder.field = null;` is Rust's
`let x = holder.field.take().unwrap();`: the value moves out whole, and an
absent one stops the program; with `= []` in place of `null`, it is Rust's
`mem::take`, a new empty array left behind; with a call making one of its
type, or a local of it, it is `mem::replace`. A field's string or boxed value passed
to a call is held once more until the statement ends, so the callee may write
the field.
`String(x)` of a boxed value writes its string, number or boolean.
**`null` differs there:** a boxed `null` is its `undefined`, so `String`
writes `"undefined"` where Node.js writes `"null"`. A cast of a boxed value to
its string or record reads `0`, nothing, where it holds another kind. A
function that ends without `return`, of a type that may be `undefined`, gives
`undefined`. `saved.field` of a record a
function owns moves out of it, Rust's partial move, the field left empty for
the record's drop. `const x = items[i];` tested next by `if (x === undefined)`,
or `!==`, is Rust's `items.get(i)`: past the end it gives none, as any read past
the end of items that may be absent does; a write past their end fills the
gap with absent ones, as JavaScript's holes read `undefined`. `stack.pop()` of
an empty array of owned items gives none. A borrowed counted
value returned is one holder more, `Rc::clone`. `Map#clear` frees the table's
blocks too. A call's new array or object read in place, `stack().top`, is
Rust's temporary, released when its statement ends, and one whose result is
unused, `stack.pop();`, is let go at once. A counted field bound to a name,
`const prevType = this.type`, or an item, `const context = stack[i]`, is one
holder more, so the field may be written meanwhile. A labeled loop is left or continued by its label, `continue
outer`, and `a, b` runs both, giving `b`. A regular expression another file
declares is run as it runs there, unless it keeps a `lastIndex`.
`let x = map.get(k); if (x === undefined) { x = v;
map.set(k, x); }` is Rust's `map.entry(k).or_insert_with(|| v)`, and an
array's `items[i]` put back by `items[i] = x` is `get_or_insert_with`. An
array's item is lent as a field is. `new Array(n)` of items that may be absent
is Rust's `vec![None; n]`. A default
written as a number or boolean literal is passed where a call leaves it out. An
override written with `number` where what it overrides has an integer, or
without its `&mut self`, takes that signature, as a Rust trait's impl does. A
function returning a static's field or `null` lends an
`Option<&'static mut T>`; one returning the static itself, `return S`, lends
it whole. A `Mutable<T>` static stays one in a file that requires it by another name.
A function returning something owned lends back, the same way and as unchecked,
a `MutablyBorrowed<T>` parameter it returns, `Option<&'a mut T>` in Rust; a method
lends a field of `this` so; and a binding holding such a call's result, or a
call of such a function in another file, lends what the call does, and so does
`holder.method()` where the holder's class says its method lends. A borrow
given what such a call lends borrows that instead, as a Rust reborrow does. An
owned optional returns `undefined` as it returns `null`. A map's `get` of a number, a string or a boolean gives `undefined` for a
missing key, as Rust's `get` gives `None`. `c ? f() : b`, where `f` may give
nothing, may too, as an `Option`; a name or field may give nothing only where
it was never tested, so a branch reading one is what it holds. A nested `?:`
that may give `null` gives it to the whole.

The JavaScript parser's forms compile as Rust writes them. A method passed
as a value, `this.scan(this.readWord)`, is a function value taking its
instance first, called by `read.call(this, …)`. A subclass's goes where its
base's does, and stops the program when called on an instance of another class,
as a failed downcast does. `return (S = value)` lends the
static it fills, as `OnceCell::get_or_init` does. A module's constant record
where one is owned, `labels.push(LOOP_LABEL)`, is a copy, Rust's `clone()`.
`Object.keys(Enum)` gives the enum's names in order, and its `length` is a
constant. `typeof x === "number"` of a number or string decides its branch
when the program compiles, as an `@overload` copy does. `new
(array.constructor)(n)` in a copy for one typed array makes another of that
type, and `new Int8Array(n).fill(-1)` is the filled array. A write at an
array's length appends, its slot empty for the old value let go. `c ? [] :
text.split(" ")` is a new array either way, owned by the loop it feeds. A
counted holder bound to a name is written through without `Mutable<T>`, as a
`RefCell` is. `T | null` goes where `T | null | undefined` does; an array of
`T | null` cast to one of `T` is the same array; a number that may be absent
cast to a number is its double as it is, a NaN where absent, which `| 0`
reads as 0; one cast to an integer is Rust's `unwrap`, and one cast to
`NonZeroI32 | null` is 0 where absent. A boxed value also holds a boolean, and `boolean | string`, as
acorn's `forInit` is, is held boxed; a cast of one to a type it holds, or to
a boxed type holding less, reads it as that type, unchecked. `instanceof` of a value that may be absent is
false for `undefined`, and `throw` of one unwraps it. `typeof x !== "object" ||
x === null` of a number that may be absent is true. A `{(T | null)=}`
parameter, or `{R=}` of a record or class, may be left out or given
`undefined`, and `T | undefined` goes where `T | null |
undefined` does; a function value's trailing parameters that may be
`undefined` may be left out too. `CompiledAs` takes a union,
`CompiledAs<T, Set<string> | null>`, and `CompiledAs<T, C & Fields>` adds a typedef's fields to `C`,
absent until set, as an intersection written in place does. A method's new
value passed where one is lent, `f(this.startNode())`, is a temporary. A
function returning `const cached = stack[i]` of a `stack` bound to a field, or
`(stack[i] = value)`, lends it as it lends the field, and an `@overload`ed one
lends from each copy so; a loan ends at a `return` written alone. `return
f()` of a call that never returns, TypeScript's `never`, stands for any type,
Rust's `!`, as does such a call on one side of `?:`. A template with only a bound, `@template {Node | null} T`, is its
[bound](#generics). A `||` or `&&` whose left side its type decides, `typeof x ===
"number" || …` of a number, leaves the right side unread.

A module-level `new Map(…)` or `new Set(…)` built from what is not a list
written in place, `new Map(Object.entries(NAMES).map(…))`, is folded when the
program compiles, as Rust's `build.rs` writes a table: its top-level code runs
in Node.js, in a sandbox holding only the constants it reads, and the program
starts with its entries. They are all strings, all numbers or all booleans,
keys and values each; anything else is refused at the declaration. A table
built at start is set as soon as it is declared, as Rust sets a static
before use, so a function the top-level code calls next reads it.

`decodeURIComponent` is linked in with the error classes, as Rust's prelude
is, written in the subset: a malformed `%` run throws a `URIError`. A new
string or object a statement holds is released when an error leaves it, as
Rust drops a temporary while unwinding. A function another program file
declares lends, moves and returns as its signature says.

A function written with `@overload`s is compiled as a copy for each, as a
[generic](#generics) is for each type: a call takes the first copy its arguments fit. In
a copy, a parameter the overload types as a literal (`{true}`) or leaves out is
a constant, not a parameter, and what the copy's constants and parameter types
decide is decided when the program compiles: `typeof x === "string"`, a
constant, `!`, `&&`, `||`, `c ? a : b` and a `const` holding one. The branch a
decided `if` or `c ? a : b` never takes is neither checked nor compiled. A file
requiring such a function calls its copies as the file declaring it does, by
any name the file declaring it gives it. In a copy, a function parameter
written `{F=}` is Rust's `Option<Box<dyn Fn>>`, a host object written `{H=}`
with `= {}` an empty one where left out, and a host's function fits where a
copy takes a function. Each copy of a caller calls the copy its own
arguments fit. A copy whose overload promises `T` of a function that may give
`T | undefined` gives `T | undefined`: what decides it is an argument's field,
`parseProgram`'s `parseError`, which no copy reads.
`const g = f` names a function `f` by another name, and so does
`const g = makeCacheable(f)`, which calls `f` when given no object to cache
on. A module-level `"x".charCodeAt(0)` is an `i32` constant, and a number
or function parameter written `{T=}` with no default, or `= undefined`, is a
`T | undefined` a call may leave out; a `{F=}` one is called once tested,
`if (f) f(x)`, and takes a function's name, `sink = f` included. An owned
parameter's default, `p = new C(…)`, or a lent one, `t = ts.next()`, is made
in the callee where a call, `new` and `super(…)` among them, leaves it out or
passes `undefined`. A call's `T | null` cast to `T` is Rust's `unwrap`: `null`
stops the program. A union of names for one
type, `A | B` of two aliases of `number`, is that type. An owner given a new value
drops its old one, as Rust's assignment does, and `let x;` of a `T | undefined`
owned is Rust's `let mut x: Option<T> = None`. A string's `text[i]` is its
character, `undefined` past either end. `Boolean(x)` is whether JavaScript reads `x` as
true. A file only a `require` inside a function reaches, whose top-level code the
compiler refuses, is left out: a function requiring it refuses, which matters
only where the program reaches it. The `stubs` compile option names functions that may stay refused though
reached: each traps when called, and the result lists them in `trapped`.

A field typed `T | undefined`, for an owned `T`, is Rust's `Option<Box<T>>`: a
pointer that is null for `undefined`. `=== undefined` and `!== undefined` test
it; writing `undefined` releases what it held. Using it as its `T`, as
`this.seen[slot]`, needs no narrowing: an `undefined` one stops the program, as
`unwrap` panics, where Node.js throws a `TypeError`.

A string, boolean or number may be `undefined` or `null` too, `T | undefined`
or `T | null`, except a 64-bit integer, which has no value to spare. A string
is then a null pointer, a boolean `2`, an integer an `i64` past the `i32`
range and a float a NaN no arithmetic makes. `=== undefined`, `=== null` and
`===` against a value test it; used as its `T`, in an operator, a call, a
member read or where a `T` goes, an `undefined` one stops the program, as
`unwrap` panics, where Node.js would compute with `undefined`; a
`bool | undefined` condition reads `undefined` as false, as JavaScript does.
`find` over an array of strings, booleans or numbers gives one, as does
`flag ? value : undefined`; a branch that may already be `undefined` cannot
meet a `null` one, as one value cannot hold two kinds of nothing. `a || b` of
a string or a number gives `a` when it is true, else `b`, as JavaScript does;
an `undefined` `a` gives `b`. An export
takes and returns an optional string as `undefined` or `null`; an optional
number or boolean stays inside the module, as a NaN's payload is lost in
JavaScript.

The parser's `ParserPosition` and `DestructuringErrors` compile unchanged.

**Out of bounds differs:** an index past the end reads `undefined` on
Node.js; compiled, it stops the program, as Rust panics. A stopped program
releases nothing, as Rust's `panic=abort`.

## Generics

A function, class or typedef with `@template T`, TypeScript's `<T>`, is
compiled as Rust compiles one: a copy for each set of types the program uses it
with, each checked and owning as if it were written with those types. A number
is copied where an array moves, so `[value, value]` is fine in the copy for
`f64` and E0382 in the one for `number[]`:

```js
/**
 * @template T
 * @param {Borrowed<T[]>} list a list
 * @returns {T | undefined} its first item
 */
const first = (list) => (list.length > 0 ? list[0] : undefined);

first([1.5, 2]); // the copy `first<f64>`
first(["a"]); // the copy `first<string>`

/** @type {Mutable<Stack<number>>} */
const stack = new Stack(); // `Stack<f64>`
```

**What says the types.** The arguments first, then where the result goes: a
`@type`, a cast, a parameter, a field, a `return`. Two arguments for one `T`
meet: an `i32` and an `f64` as an `f64`, a `T` and a `T | undefined` as the
latter, a class and one extending it as the first. A number written in place is
an `f64`, as `number` is, unless another argument says otherwise. A callback
takes the types the other arguments give, and what it returns gives the rest:
`mapped([1, 2], (n) => String(n))` is `mapped<f64, string>`. A generic passed by
name, `list.map(identity)`, is the copy for what it is called with. A default,
`[T=string]`, stands where nothing says. Where nothing does, it is E0282: write
the type where the value goes.

**Bounds.** `@template {{ length: number }} T` is copied for each type that has
those fields and methods, `{object} T` for each that is no number, string or
boolean; any other is E0277. A bound that is one type, `{Animal} T` or
`{Node | null} T`, needs no copies: the function is compiled for the bound. One
returning its `T` gets a copy for a class extending the bound, so
`older(dog, other).name` is a `Dog`'s.

**Classes.** `Stack<number>` in a type names the copy; so do `new Stack()`,
`@extends {Stack<T>}` and `value instanceof Stack`, by what they meet. A generic
typedef, `Entry<T>` or `Compare<T>`, is what it stands for with its types in
place. An `Iterable<T>` parameter takes a `Set<T>` too, and an `ArrayLike<T>`
one a typed array or a string, each a copy of its own.

**Methods.** A method with `@template` of its own has a copy in its class for each
set of types its calls give, on top of the class's own:

```js
/** @template T */
class List {
	/**
	 * @template R
	 * @param {(item: T) => R} fn what gives another item
	 * @returns {List<R>} a list of those
	 */
	map(fn) {}
}

numbers.map((item) => `<${item}>`); // `List<f64>.map<string>`
```

A call through a base class runs the override of the instance's class, so every
override below has the same copies, checked whether or not one runs. An override
is generic when the method it overrides is, over as many templates, under names
of its own; any other is E0195. So is a call where one class of the family has
the method without templates.

**In a copy**, `typeof value === "string"` is decided by its type, and the
branch never taken is neither checked nor compiled. A copy may use a class of
the file that calls it, which its own file does not know.

| Rule            | What holds                                                                       | Rust                       |
| --------------- | -------------------------------------------------------------------------------- | -------------------------- |
| `generic-types` | Each template has a type its bound allows, and no copy leads to more without end | E0282, E0277, E0107, E0195 |

**How it works.** `generics.js` writes each copy into its file's source beside
its generic, named `first$of$f64`, and each call then names its copy; the names
are the same in every run. The checker finds which there are, round by round,
until none is new. Messages say `Stack<f64>` and the place in the generic as
written. A generic that calls itself with a deeper type each time never ends:
past 64 types in one another it is refused, rustc's recursion limit.

**Left out:** a static method, generic or not, called; a generic function inside
another; the types a TypeScript call writes, `first<number>(x)`, which only its
arguments tell (`new Stack<number>()` does say them); a bound of `keyof T`. A
generic nothing calls with types is not compiled, and an exported one is listed
in `unexported`: JavaScript calls functions that use it.

## Instances shared with JavaScript

An exported function may return an instance of a class, which moves it to
JavaScript, and take one as `Borrowed<T>` or `MutablyBorrowed<T>`. `instantiate` hands
JavaScript a facade: an object with one getter per field, reading the
instance where it is, so code written for the JavaScript object reads it
unchanged. A typed array field is a view over the module's memory, not a
copy; a string field is read into a JavaScript string; an `Array<T>` field
is a read-only array read on access; a field holding an instance is a facade
too; nothing in a `T | null` field reads as `null`. An export lending a static
hands JavaScript its facade too, read while the module runs. `release()` on the facade a call returned frees the instance and what
its fields own; any facade reached from it throws once it is released. A
`Map` or `Set` field, and a method call through a facade, are not shared yet.

## Functions and control flow

Allowed: `function` declarations, `const` and `let`, `if`, `while`, `do…while`,
`for`, `for…of`, `switch`, `break`, `continue`, `return`, `throw`, `try`,
`catch` and `finally`; a label is refused.

A `let x;` of a number, boolean or string is Rust's `let x: T;`: its JSDoc
type, or its first assignment's, types it, and a read some path reaches before
an assignment is refused as E0381 (`used binding is possibly-uninitialized`),
as rustc's flow check does: an `if` assigns it when both branches do, a
`switch` when every case that ends it does and it has a `default`, a loop
only where its test fails or it breaks, and a closure needs it assigned where
it is made. One typed `T | undefined`, or one with no type that its function compares
with `undefined`, is Rust's `Option`: it starts as `undefined`, as
JavaScript's does, and is read freely. An array or object needs its value where it is
declared. A `finally` runs on a `return`, after the
return's value is computed, when the block falls through and when an error
passes through it; leaving it by `break` or `continue` is refused for now.

A rest parameter, `...values` with `@param {...T} values`, gets a new `T[]`
of what a call passes from there on, which it owns, as a `Vec<T>` moved in.

What is thrown is an instance of `Error` or a class extending it. `Error`,
`SyntaxError`, `TypeError` and `RangeError` come from `errors.js`, linked into
every file naming one as Rust's prelude is; each has its `name` and `message`.
`catch (err)` owns what was caught as an `Error`, and `if (err instanceof C)`
reads it as a `C` inside. Compiled, `throw` is WebAssembly's, with one tag
whose payload is the instance: a function that owns values, holds a frame or
catches runs its body inside one `try`, whose `catch` either resumes at the
handler of the `try` region running or releases what the function owns and
throws on. An error leaving an export becomes JavaScript's error of that name
and message. A trap, such as an index out of range, is not an error and is
never caught.

| Id             | Rule                                                   | Instead                                | Rust                         |
| -------------- | ------------------------------------------------------ | -------------------------------------- | ---------------------------- |
| `no-var`       | No `var`                                               | `let` or `const`                       | `let` is block-scoped        |
| `no-arguments` | No `arguments`                                         | a rest parameter `...args`             | no variadic functions        |
| `no-this`      | No `this` outside a class method or a `@this` function | pass the value as a parameter          | `self` exists only in `impl` |
| `no-for-in`    | No `for…in`                                            | `for…of` over `Object.keys` or a `Map` | no prototype chain           |

```js
// rejected: no-var, no-arguments
function sum() {
	var total = 0;
	for (let i = 0; i < arguments.length; i++) total += arguments[i];
	return total;
}

// accepted
/**
 * @param {...i32} values what to add
 * @returns {i32} their sum
 */
function sum(...values) {
	let total = 0;
	for (const value of values) total += value;
	return total;
}
```

A parameter's default may be any expression over the parameters before it,
`count = text.length`: the callee makes it where a call leaves the argument
out or passes `undefined`, Rust's `count.unwrap_or_else(|| text.len())`.

## Left out

Features with no fixed meaning before the program runs, so nothing can compile
them ahead of time:

| Id                | Rule                                        | Why                                                 |
| ----------------- | ------------------------------------------- | --------------------------------------------------- |
| `strict-equality` | No `==` or `!=`                             | they convert their operands; Rust compares one type |
| `no-with`         | No `with`                                   | names resolve at run time                           |
| `no-delete`       | No `delete`                                 | it changes an object's layout; set `undefined`      |
| `no-eval`         | No `eval` or `new Function`                 | code built at run time                              |
| `no-accessor`     | No static or literal getters or setters     | code runs where a field looks read or written       |
| `static-member`   | No static member but a method declared once | a class is no value with fields of its own          |
| `no-proxy`        | No `Proxy`                                  | code runs on every access                           |

```js
// rejected: strict-equality, no-delete
if (count == "1") delete options.cache;

// accepted
if (count === 1) options.cache = undefined;
```

## Not checked yet

- Class fields and methods are not read for types: classes join with step 2.3.
- Numbers are checked inside functions declared at the top level, the
  closures they define and the callbacks and function values they pass.
  Property reads and
  calls to functions in other files have no type yet.
- Which standard library calls are allowed: their mapping joins step by step,
  as in `COMPILER_PLAN.md`.
