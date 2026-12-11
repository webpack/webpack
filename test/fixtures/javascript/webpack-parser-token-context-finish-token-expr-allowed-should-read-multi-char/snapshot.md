## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] name[5,6] )[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="f"
      arguments: SpreadElement[2,6]
        argument: Identifier[5,6] name="a"
```

## prints {"mode":"beautify"}: code

```
f(...a);
```

## prints {"mode":"copy"}: code

```
f(...a)
```
