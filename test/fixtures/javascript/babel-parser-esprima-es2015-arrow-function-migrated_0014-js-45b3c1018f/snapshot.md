## tokenizes: tokens

```
([0,1] name[1,5] ,[5,6] name[7,8] =[9,10] num[11,13] )[13,14] =>[15,17] num[18,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: ExpressionStatement[0,20]
    expression: ArrowFunctionExpression[0,20] expression
      params[0]: Identifier[1,5] name="eval"
      params[1]: AssignmentPattern[7,13]
        left: Identifier[7,8] name="a"
        right: Literal[11,13] value=10 raw="10"
      body: Literal[18,20] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:1)
```
