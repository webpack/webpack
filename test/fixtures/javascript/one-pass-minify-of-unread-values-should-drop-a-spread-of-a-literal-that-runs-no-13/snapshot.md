## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,5] ][5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: ArrayExpression[0,6]
      elements: SpreadElement[1,5]
        argument: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
[ ...a ];
```

## prints {"mode":"minify"}: code

```
[...a];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[...a];
```
