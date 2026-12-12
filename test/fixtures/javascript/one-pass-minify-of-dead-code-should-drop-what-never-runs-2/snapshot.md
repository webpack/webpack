## tokenizes: tokens

```
try[0,3] {[4,5] true[6,10] }[11,12] catch[13,18] {[19,20] name[21,24] ([24,25] )[25,26] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: TryStatement[0,28]
    block: BlockStatement[4,12]
      body: ExpressionStatement[6,10]
        expression: Literal[6,10] value=true raw="true"
    handler: CatchClause[13,28]
      body: BlockStatement[19,28]
        body: ExpressionStatement[21,26]
          expression: CallExpression[21,26]
            callee: Identifier[21,24] name="foo"
```

## prints {"mode":"beautify"}: code

```
try {
  true;
} catch {
  foo();
}
```

## prints {"mode":"minify"}: code

```
try{true}catch{foo()}
```

## prints {"mode":"copy"}: code

```
try { true } catch { foo() }

```
