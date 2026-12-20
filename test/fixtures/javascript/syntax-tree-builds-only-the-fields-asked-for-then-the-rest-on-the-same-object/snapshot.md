## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] name[5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: Identifier[5,6] name="b"
```

## prints {"mode":"beautify"}: code

```
f(a, b);
```

## prints {"mode":"minify"}: code

```
f(a,b);
```
