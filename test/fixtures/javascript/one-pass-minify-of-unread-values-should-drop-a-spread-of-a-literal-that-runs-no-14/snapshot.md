## tokenizes: tokens

```
[[0,1] ...[1,4] {[4,5] }[5,6] ][6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: ArrayExpression[0,7]
      elements: SpreadElement[1,6]
        argument: ObjectExpression[4,6]
```

## prints {"mode":"beautify"}: code

```
[ ...{} ];
```

## prints {"mode":"minify"}: code

```
[...{}];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[...{}];
```
