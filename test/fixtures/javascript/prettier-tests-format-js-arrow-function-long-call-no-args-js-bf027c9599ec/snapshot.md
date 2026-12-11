## tokenizes: tokens

```
name[0,12] ([12,13] name[13,76] ,[76,77] ([78,79] )[79,80] =>[81,83] {[84,85] }[85,86] )[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ExpressionStatement[0,87]
    expression: CallExpression[0,87]
      callee: Identifier[0,12] name="veryLongCall"
      arguments[0]: Identifier[13,76] name="VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_LONG_CONSTANT"
      arguments[1]: ArrowFunctionExpression[78,86]
        body: BlockStatement[84,86]
```

## prints {"mode":"beautify"}: code

```
veryLongCall(
  VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_LONG_CONSTANT,
  () => {}
);
```

## prints {"mode":"minify"}: code

```
veryLongCall(VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_LONG_CONSTANT,()=>{});
```

## prints {"mode":"copy"}: code

```
veryLongCall(VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_VERY_LONG_CONSTANT, () => {})

```
