## tokenizes: tokens

```
name[0,4] =>[5,7] num[8,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="script"
  body: ExpressionStatement[0,10]
    expression: ArrowFunctionExpression[0,10] expression
      params: Identifier[0,4] name="eval"
      body: Literal[8,10] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:0)
```
