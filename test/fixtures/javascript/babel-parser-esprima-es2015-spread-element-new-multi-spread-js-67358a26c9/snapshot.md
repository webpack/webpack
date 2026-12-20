## tokenizes: tokens

```
new[0,3] name[4,5] ([5,6] ...[6,9] name[9,10] ,[10,11] ...[12,15] name[15,16] ,[16,17] ...[18,21] name[21,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: NewExpression[0,23]
      callee: Identifier[4,5] name="f"
      arguments[0]: SpreadElement[6,10]
        argument: Identifier[9,10] name="x"
      arguments[1]: SpreadElement[12,16]
        argument: Identifier[15,16] name="y"
      arguments[2]: SpreadElement[18,22]
        argument: Identifier[21,22] name="z"
```

## prints {"mode":"beautify"}: code

```
new f(...x, ...y, ...z);
```

## prints {"mode":"minify"}: code

```
new f(...x,...y,...z);
```

## prints {"mode":"copy"}: code

```
new f(...x, ...y, ...z);

```
