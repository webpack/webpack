## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] [[5,6] name[6,7] ][7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,1] name="a"
      arguments[0]: Identifier[2,3] name="b"
      arguments[1]: ArrayExpression[5,8]
        elements: Identifier[6,7] name="c"
```

## prints {"mode":"beautify"}: code

```
a(b, [ c ]);
```

## prints {"mode":"minify"}: code

```
a(b,[c]);
```
