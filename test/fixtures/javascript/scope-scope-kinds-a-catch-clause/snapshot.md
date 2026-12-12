## tokenizes: tokens

```
try[0,3] {[4,5] name[6,7] }[8,9] catch[10,15] ([16,17] name[17,18] )[18,19] {[20,21] name[22,23] }[24,25] finally[26,33] {[34,35] name[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: TryStatement[0,39]
    block: BlockStatement[4,9]
      body: ExpressionStatement[6,7]
        expression: Identifier[6,7] name="a"
    handler: CatchClause[10,25]
      param: Identifier[17,18] name="e"
      body: BlockStatement[20,25]
        body: ExpressionStatement[22,23]
          expression: Identifier[22,23] name="e"
    finalizer: BlockStatement[34,39]
      body: ExpressionStatement[36,37]
        expression: Identifier[36,37] name="c"
```

## prints {"mode":"beautify"}: code

```
try {
  a;
} catch (e) {
  e;
} finally {
  c;
}
```

## prints {"mode":"minify"}: code

```
try{a}catch(e){e}finally{c}
```

## prints {"mode":"copy"}: code

```
try { a } catch (e) { e } finally { c }
```
