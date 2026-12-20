## tokenizes: tokens

```
([0,1] name[1,5] ,[5,6] name[7,8] )[8,9] =>[10,12] num[13,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: ExpressionStatement[0,15]
    expression: ArrowFunctionExpression[0,15] expression
      params[0]: Identifier[1,5] name="eval"
      params[1]: Identifier[7,8] name="a"
      body: Literal[13,15] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:1)
```
