## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] name[7,9] regexp[10,15|11,13|14,15]=/re/g )[15,16] ;[16,17] name[18,23] /[24,25] num[26,27] ;[27,28] typeof[29,35] regexp[36,40|37,39]=/re/ ;[40,41] name[42,43] =>[44,46] regexp[47,51|48,50]=/re/ end=51
```

## parses: tree

```
Program[0,51] sourceType="script"
  body[0]: ForOfStatement[0,17]
    left: Identifier[5,6] name="x"
    right: Literal[10,15] raw="/re/g"
    body: EmptyStatement[16,17]
  body[1]: ExpressionStatement[18,28]
    expression: BinaryExpression[18,27] operator="/"
      left: Identifier[18,23] name="yield"
      right: Literal[26,27] value=2 raw="2"
  body[2]: ExpressionStatement[29,41]
    expression: UnaryExpression[29,40] prefix operator="typeof"
      argument: Literal[36,40] raw="/re/"
  body[3]: ExpressionStatement[42,51]
    expression: ArrowFunctionExpression[42,51] expression
      params: Identifier[42,43] name="a"
      body: Literal[47,51] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:18)
```
