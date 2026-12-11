## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] null[8,12] )[12,13] ,[13,14] new[14,17] name[18,21] ([21,22] void[22,26] num[27,28] )[28,29] ,[29,30] new[30,33] name[34,37] ([37,38] name[38,47] )[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,48]
    expression: SequenceExpression[0,48]
      expressions[0]: NewExpression[0,13]
        callee: Identifier[4,7] name="Set"
        arguments: Literal[8,12] raw="null"
      expressions[1]: NewExpression[14,29]
        callee: Identifier[18,21] name="Map"
        arguments: UnaryExpression[22,28] prefix operator="void"
          argument: Literal[27,28] value=0 raw="0"
      expressions[2]: NewExpression[30,48]
        callee: Identifier[34,37] name="Set"
        arguments: Identifier[38,47] name="undefined"
```

## prints {"mode":"beautify"}: code

```
new Set(null), new Map(void 0), new Set(undefined);
```

## prints {"mode":"minify"}: code

```
new Set(null),new Map(void 0),new Set(undefined);
```

## prints {"mode":"copy"}: code

```
new Set(null),new Map(void 0),new Set(undefined)
```
