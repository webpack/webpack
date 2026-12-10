## tokenizes: tokens

```
([0,1] name[1,6] )[6,7] =>[8,10] {[11,12] }[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,13]
      params: Identifier[1,6] name="await"
      body: BlockStatement[11,13]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:6)
```
