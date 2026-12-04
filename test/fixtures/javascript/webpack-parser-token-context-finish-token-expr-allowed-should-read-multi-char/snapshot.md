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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f(...a);
```
