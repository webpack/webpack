## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([11,12] )[12,13] {[14,15] name[16,21] *[22,23] name[23,24] }[25,26] )[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: FunctionExpression[1,26] generator
      body: BlockStatement[14,26]
        body: ExpressionStatement[16,24]
          expression: YieldExpression[16,24] delegate
            argument: Identifier[23,24] name="v"
```

## prints {"mode":"beautify"}: code

```
(
  function* () {
    yield* v;
  }
);
```

## prints {"mode":"minify"}: code

```
(function*(){yield*v});
```

## prints {"mode":"copy"}: code

```
(function* () { yield *v })
```
