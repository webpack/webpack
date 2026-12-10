## tokenizes: tokens

```
name[0,5] ([5,6] num[6,7] ,[7,8] num[9,10] ,[10,11] num[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,5] name="other"
      arguments[0]: Literal[6,7] value=1 raw="1"
      arguments[1]: Literal[9,10] value=2 raw="2"
      arguments[2]: Literal[12,13] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
other(1, 2, 3);
```

## prints {"mode":"minify"}: code

```
other(1,2,3);
```
