## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] name[5,6] )[6,7] ;[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="f"
      arguments: SpreadElement[2,6]
        argument: Identifier[5,6] name="g"
```

## prints {"mode":"beautify"}: code

```
f(...g);
```

## prints {"mode":"copy"}: code

```
f(...g);

```
