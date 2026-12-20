## tokenizes: tokens

```
([0,1] function[1,9] name[10,11] ([11,12] ...[12,15] [[15,16] name[17,18] ,[18,19] name[20,21] ][22,23] )[23,24] {[24,25] }[25,26] )[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: FunctionExpression[1,26]
      id: Identifier[10,11] name="x"
      params: RestElement[12,23]
        argument: ArrayPattern[15,23]
          elements[0]: Identifier[17,18] name="a"
          elements[1]: Identifier[20,21] name="b"
      body: BlockStatement[24,26]
```

## prints {"mode":"beautify"}: code

```
(function x(...[a, b]) {});
```

## prints {"mode":"minify"}: code

```
(function x(...[a,b]){});
```

## prints {"mode":"copy"}: code

```
(function x(...[ a, b ]){})
```
