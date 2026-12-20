## tokenizes: tokens

```
name[0,3] ([3,4] ([4,5] name[5,6] ,[6,7] name[8,9] )[9,10] =>[11,13] {[14,15] }[15,16] )[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: CallExpression[0,17]
      callee: Identifier[0,3] name="foo"
      arguments: ArrowFunctionExpression[4,16]
        params[0]: Identifier[5,6] name="x"
        params[1]: Identifier[8,9] name="y"
        body: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
foo((x, y) => {});
```

## prints {"mode":"minify"}: code

```
foo((x,y)=>{});
```

## prints {"mode":"copy"}: code

```
foo((x, y) => {})

```
