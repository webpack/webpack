## tokenizes: tokens

```
new[0,3] name[4,5] ([5,6] ...[6,9] name[9,10] ,[10,11] name[12,13] ,[13,14] name[15,16] )[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: NewExpression[0,17]
      callee: Identifier[4,5] name="f"
      arguments[0]: SpreadElement[6,10]
        argument: Identifier[9,10] name="x"
      arguments[1]: Identifier[12,13] name="y"
      arguments[2]: Identifier[15,16] name="z"
```

## prints {"mode":"beautify"}: code

```
new f(...x, y, z);
```

## prints {"mode":"minify"}: code

```
new f(...x,y,z);
```

## prints {"mode":"copy"}: code

```
new f(...x, y, z);

```
