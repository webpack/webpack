## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] {[6,7] name[8,13] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: ExpressionStatement[0,15]
    expression: ArrowFunctionExpression[0,15]
      body: BlockStatement[6,15]
        body: ExpressionStatement[8,13]
          expression: Identifier[8,13] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:8)
```
