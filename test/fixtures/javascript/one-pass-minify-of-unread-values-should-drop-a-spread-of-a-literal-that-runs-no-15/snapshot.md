## tokenizes: tokens

```
[[0,1] ...[1,4] null[4,8] ][8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ArrayExpression[0,9]
      elements: SpreadElement[1,8]
        argument: Literal[4,8] raw="null"
```

## prints {"mode":"beautify"}: code

```
[ ...null ];
```

## prints {"mode":"minify"}: code

```
[...null];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[...null];
```
