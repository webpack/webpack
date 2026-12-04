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
allocated 605  finalized 400  survived 205

survived  alloc  site
--------  -----  ----
     100    100  app.js:18:13 ObjectExpression     <- pushed into a module-level cache
     100    100  app.js:18:28 ArrayExpression
       1      1  app.js:4:15  ArrayExpression      <- the cache itself, correctly alive
       0    100  app.js:22:18 ObjectExpression     <- a transient, collected
       0    100  app.js:23:18 ObjectExpression @borrow
```

A marker written on a site — `/** @move */ {}`, or on the declaration that
introduces it — is carried into the table, so a site declared `@borrow` that
survives reads as a contract the code does not honour.

## Lifetime cases

`test/ironcladCases/<case>/index.js` exports `run()` and, when it owns
something, `dispose()`. `test/Ironclad.unittest.js` runs each case and
snapshots what it left behind into `<case>/__snapshots__/ironclad.snap`: per rule
how many objects break it, then per allocation site its marker, how many it
allocated and how many are still alive after `run()` and after `dispose()`.

Only what `run()` allocated is judged; what the module made while loading is not.

| rule   | broken when                                                    |
| ------ | -------------------------------------------------------------- |
| leak   | an unmarked object outlives the case (its `dispose()`, if any) |
| borrow | a `@borrow` object is still alive right after `run()`          |
| move   | a `@move` object is still alive after `dispose()`              |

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
