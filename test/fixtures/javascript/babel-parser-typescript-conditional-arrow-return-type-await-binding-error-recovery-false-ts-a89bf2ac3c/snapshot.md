## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] name[8,13] ([13,14] name[14,19] )[19,20] :[21,22] name[23,24] =>[25,27] name[28,29] :[30,31] name[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="script"
  body: ExpressionStatement[0,34]
    expression: ConditionalExpression[0,33]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,29]
        test: Identifier[4,5] name="b"
        consequent: CallExpression[8,20]
          callee: Identifier[8,13] name="async"
          arguments: Identifier[14,19] name="await"
        alternate: ArrowFunctionExpression[23,29] expression
          params: Identifier[23,24] name="c"
          body: Identifier[28,29] name="d"
      alternate: Identifier[32,33] name="e"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:19)
```
