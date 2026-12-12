## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] </>/<=/>=[4,5] num[6,7] ,[7,8] regexp[9,12|10,11]=/a/ )[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: Identifier[0,1] name="f"
      arguments[0]: BinaryExpression[2,7] operator="<"
        left: Identifier[2,3] name="x"
        right: Literal[6,7] value=0 raw="0"
      arguments[1]: Literal[9,12] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
f(x < 0, /a/);
```

## prints {"mode":"minify"}: code

```
f(x<0,/a/);
```

## prints {"mode":"copy"}: code

```
f(x < 0, /a/);

```
