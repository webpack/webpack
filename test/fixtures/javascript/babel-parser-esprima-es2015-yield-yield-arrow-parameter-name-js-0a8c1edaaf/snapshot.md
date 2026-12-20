## tokenizes: tokens

```
([0,1] name[1,6] )[6,7] =>[8,10] num[11,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,13] expression
      params: Identifier[1,6] name="yield"
      body: Literal[11,13] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:1)
```
