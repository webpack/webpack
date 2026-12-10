## tokenizes: tokens

```
name[0,5] ([5,6] ...[6,9] [[9,10] num[10,11] ][11,12] )[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: CallExpression[0,13]
      callee: Identifier[0,5] name="isNaN"
      arguments: SpreadElement[6,12]
        argument: ArrayExpression[9,12]
          elements: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
isNaN(...[ 1 ]);
```

## prints {"mode":"minify"}: code

```
isNaN(...[1]);
```
