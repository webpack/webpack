## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] [[5,6] name[6,7] ][7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: ArrayExpression[5,8]
        elements: Identifier[6,7] name="b"
```

## prints {"mode":"beautify"}: code

```
f(a, [ b ]);
```

## prints {"mode":"minify"}: code

```
f(a,[b]);
```
