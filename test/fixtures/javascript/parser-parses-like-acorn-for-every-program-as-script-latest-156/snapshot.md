## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] name[5,6] ,[6,7] ...[8,11] name[11,12] ,[12,13] name[14,15] ,[15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: Identifier[0,1] name="f"
      arguments[0]: SpreadElement[2,6]
        argument: Identifier[5,6] name="a"
      arguments[1]: SpreadElement[8,12]
        argument: Identifier[11,12] name="b"
      arguments[2]: Identifier[14,15] name="c"
```

## prints {"mode":"beautify"}: code

```
f(...a, ...b, c);
```

## prints {"mode":"minify"}: code

```
f(...a,...b,c);
```

## prints {"mode":"copy"}: code

```
f(...a, ...b, c,);
```
