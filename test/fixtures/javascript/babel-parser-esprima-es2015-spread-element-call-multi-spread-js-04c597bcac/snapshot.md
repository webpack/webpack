## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] name[5,6] ,[6,7] ...[8,11] name[11,12] ,[12,13] ...[14,17] name[17,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: CallExpression[0,19]
      callee: Identifier[0,1] name="f"
      arguments[0]: SpreadElement[2,6]
        argument: Identifier[5,6] name="x"
      arguments[1]: SpreadElement[8,12]
        argument: Identifier[11,12] name="y"
      arguments[2]: SpreadElement[14,18]
        argument: Identifier[17,18] name="z"
```

## prints {"mode":"beautify"}: code

```
f(...x, ...y, ...z);
```

## prints {"mode":"minify"}: code

```
f(...x,...y,...z);
```

## prints {"mode":"copy"}: code

```
f(...x, ...y, ...z);

```
