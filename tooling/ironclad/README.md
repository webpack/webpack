# ironclad — allocation lifetime tooling

`instrument.js` parses with webpack's own `WebpackParser`
(`lib/javascript/syntax.js`) and wraps each allocation in a call that registers
it with a `FinalizationRegistry`, so a run reports which allocation sites
produce objects the collector never reclaims.

**Status: experimental.** Not run by CI; covered by `test/Ironclad.unittest.js`.

```sh
node tooling/ironclad/instrument.js --run <entry>      # `--expose-gc` optional
node tooling/ironclad/instrument.js --emit <file>     # just show the transform
```

`--run` hooks `require`, loads the entry, awaits its export when that is a
function, then collects and prints the table. `--include <dir>` widens which
files are instrumented; it defaults to the entry's directory.

## What it reports

On a fixture that leaks on purpose:

```
leak: 200 objects at 2 sites

site          kind              marker  allocated  mutated  alive after run  alive after dispose  verdict
app.js:18:13  ObjectExpression  -       100        -        100              -                    leak
app.js:18:28  ArrayExpression   -       100        -        100              -                    leak
app.js:22:18  ObjectExpression  -       100        -        0                -                    freed
```

## Rules

A marker on an allocation — `/** @borrow */ {}`, or on the declaration that
introduces it — is a Rust ownership claim, and `runtime.audit()` checks it:

| marker / lifetime | Rust      | broken when                                                     |
| ----------------- | --------- | --------------------------------------------------------------- |
| none              | owned     | still alive at the end (after `dispose()`, if any) — a **leak** |
| `@borrow`         | `&T`      | kept past `run()`, or written to (counted through a `Proxy`)    |
| `@borrowMut`      | `&mut T`  | kept past `run()`                                               |
| `@move`           | by value  | still alive after the new owner's `dispose()`                   |
| `'static`         | `'static` | freed; such a value is never a leak, and its borrow may be kept |

Only what `run()` allocated is judged; what a module made while loading is not.
Writes are only seen on `@borrow` object and array literals — a `Proxy` cannot
stand in for a `Map` or a class instance.

`--run` audits the entry's export — a function, or `{ run, dispose }` — prints
the same table the tests snapshot, and exits with `1` when a rule is broken.

## Lifetime cases

`test/ironcladCases/<case>/index.js` exports `run()` and, when it owns
something, `dispose()`. `test/Ironclad.unittest.js` audits each case and
snapshots the result into `<case>/__snapshots__/ironclad.snap`: the broken rules
with how many objects break them, then per site its marker, how many objects it
allocated, how many were written through a shared borrow, and how many are
alive after `run()` and after `dispose()`.

The cases pin V8's behaviour, so they run on Node only. Update a snapshot with
`yarn test:base --testPathPatterns=Ironclad -u`.

## Files

| file            | what it holds                                                  |
| --------------- | -------------------------------------------------------------- |
| `instrument.js` | `WebpackParser` parse, insertion splicing, `require` hook, CLI |
| `runtime.js`    | site table, `track()`, the registry, settle loop, report       |
| `markers.js`    | the marker vocabulary and the "is this an object?" predicate   |

## What it cannot do

- **Primitives are not tracked** — `register()` throws a `TypeError` on a
  number, a string, `null` or `undefined`, so only expressions that are
  provably objects are wrapped: object, array and regex literals, `new`,
  function, arrow and class expressions. A retained string is still a leak;
  it is just not one this can see.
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
  collects and yields several times; a bare `gc()` reads zero every time.
- CommonJS only — the hook is `require.extensions`, so ESM needs a loader.
