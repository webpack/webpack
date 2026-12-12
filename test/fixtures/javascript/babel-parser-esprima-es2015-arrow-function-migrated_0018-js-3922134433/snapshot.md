## tokenizes: tokens

```
name[0,3] ([3,4] ([4,5] )[5,6] =>[7,9] {[10,11] }[11,12] )[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: CallExpression[0,13]
      callee: Identifier[0,3] name="foo"
      arguments: ArrowFunctionExpression[4,12]
        body: BlockStatement[10,12]
```

## prints {"mode":"beautify"}: code

```
foo(() => {});
```

## prints {"mode":"minify"}: code

```
foo(()=>{});
```

## prints {"mode":"copy"}: code

```
foo(() => {})

```
