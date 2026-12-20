## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] name[5,6] ,[6,7] name[8,9] ,[9,10] name[11,12] )[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: Identifier[0,1] name="f"
      arguments[0]: SpreadElement[2,6]
        argument: Identifier[5,6] name="x"
      arguments[1]: Identifier[8,9] name="y"
      arguments[2]: Identifier[11,12] name="z"
```

## prints {"mode":"beautify"}: code

```
f(...x, y, z);
```

## prints {"mode":"minify"}: code

```
f(...x,y,z);
```

## prints {"mode":"copy"}: code

```
f(...x, y, z);

```
