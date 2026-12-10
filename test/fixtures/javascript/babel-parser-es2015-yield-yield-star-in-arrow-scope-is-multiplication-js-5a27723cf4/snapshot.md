## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,10] *[10,11] num[12,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,14] expression
      params: Identifier[0,1] name="e"
      body: BinaryExpression[5,14] operator="*"
        left: Identifier[5,10] name="yield"
        right: Literal[12,14] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:5)
```
