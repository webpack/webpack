## tokenizes: tokens

```
name[0,4] ([4,5] name[5,11] )[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: CallExpression[0,12]
      callee: Identifier[0,4] name="sink"
      arguments: Identifier[5,11] name="shared"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
sink(shared);
```
