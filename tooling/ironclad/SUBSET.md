# ironclad's subset of JavaScript

The language the compiler accepts: plain JavaScript, so every program still runs
on Node.js unchanged, with the rules below. `checkSubset` in `typecheck.js`
reports each place a file breaks one, by its id.

These rules describe the finished language. A construct the subset allows but
the compiler does not handle yet (a class, `for…of`, a closure) is not a rule:
`compile.js` refuses it as "not supported yet".

## Types

| Id                | Rule                                                                   | Rust                            |
| ----------------- | ---------------------------------------------------------------------- | ------------------------------- |
| `typed-parameter` | Every function parameter has a `@param` type                           | `fn f(a: i32)` needs the type   |
| `typed-return`    | Every function has a `@returns` type; `{void}` when it returns nothing | `-> i32`, or `()` left implicit |

Number types come from `numbers.d.ts`; a plain `number` is an `f64`. A local
variable may leave its type out: it takes its initializer's, as `let` does in
Rust.

```js
/** @import { i32 } from "../../tooling/ironclad/numbers" */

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

## Functions and control flow

Allowed: `function` declarations, `const` and `let`, `if`, `while`, `do…while`,
`for`, `for…of`, `switch`, `break`, `continue` (labels too), `return`, `throw`,
`try`.

| Id             | Rule                             | Instead                                | Rust                         |
| -------------- | -------------------------------- | -------------------------------------- | ---------------------------- |
| `no-var`       | No `var`                         | `let` or `const`                       | `let` is block-scoped        |
| `no-arguments` | No `arguments`                   | a rest parameter `...args`             | no variadic functions        |
| `no-this`      | No `this` outside a class method | pass the value as a parameter          | `self` exists only in `impl` |
| `no-for-in`    | No `for…in`                      | `for…of` over `Object.keys` or a `Map` | no prototype chain           |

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

## Left out

Features with no fixed meaning before the program runs, so nothing can compile
them ahead of time:

| Id                | Rule                        | Why                                                 |
| ----------------- | --------------------------- | --------------------------------------------------- |
| `strict-equality` | No `==` or `!=`             | they convert their operands; Rust compares one type |
| `no-with`         | No `with`                   | names resolve at run time                           |
| `no-delete`       | No `delete`                 | it changes an object's layout; set `undefined`      |
| `no-eval`         | No `eval` or `new Function` | code built at run time                              |
| `no-accessor`     | No getters or setters       | code runs where a field looks read or written       |
| `no-proxy`        | No `Proxy`                  | code runs on every access                           |

```js
// rejected: strict-equality, no-delete
if (count == "1") delete options.cache;

// accepted
if (count === 1) options.cache = undefined;
```

## Not checked yet

- Class fields and methods are not read for types: classes join with step 2.3.
- Which standard library calls are allowed: their mapping joins step by step,
  as in `COMPILER_PLAN.md`.
