## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] }[14,15] /[16,17] num[18,19] )[19,20] ;[20,21] if[22,24] ([25,26] name[26,27] )[27,28] function[29,37] name[38,39] ([39,40] )[40,41] {[42,43] }[43,44] regexp[45,49|46,48]=/re/ end=49
```

## parses: tree

```
Program[0,49] sourceType="script"
  body[0]: ExpressionStatement[0,21]
    expression: BinaryExpression[1,19] operator="/"
      left: FunctionExpression[1,15]
        body: BlockStatement[13,15]
      right: Literal[18,19] value=2 raw="2"
  body[1]: IfStatement[22,44]
    test: Identifier[26,27] name="a"
    consequent: FunctionDeclaration[29,44]
      id: Identifier[38,39] name="f"
      body: BlockStatement[42,44]
  body[2]: ExpressionStatement[45,49]
    expression: Literal[45,49] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:29)
```
