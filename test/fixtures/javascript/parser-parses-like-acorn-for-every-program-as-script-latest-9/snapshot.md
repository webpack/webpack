## tokenizes: tokens

```
try[0,3] {[4,5] name[6,7] }[8,9] catch[10,15] {[16,17] name[18,19] }[20,21] finally[22,29] {[30,31] name[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: TryStatement[0,35]
    block: BlockStatement[4,9]
      body: ExpressionStatement[6,7]
        expression: Identifier[6,7] name="a"
    handler: CatchClause[10,21]
      body: BlockStatement[16,21]
        body: ExpressionStatement[18,19]
          expression: Identifier[18,19] name="b"
    finalizer: BlockStatement[30,35]
      body: ExpressionStatement[32,33]
        expression: Identifier[32,33] name="c"
```

## prints {"mode":"beautify"}: code

```
try {
  a;
} catch {
  b;
} finally {
  c;
}
```

## prints {"mode":"minify"}: code

```
try{a}catch{b}finally{c}
```

## prints {"mode":"copy"}: code

```
try { a } catch { b } finally { c }
```
