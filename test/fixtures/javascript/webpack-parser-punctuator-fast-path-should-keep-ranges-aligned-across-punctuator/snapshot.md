## tokenizes: tokens

```
[[0,1] ([1,2] {[2,3] }[3,4] )[4,5] ][5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: ArrayExpression[0,6]
      elements: ObjectExpression[2,4]
```

## prints {"mode":"beautify"}: code

```
[ {} ];
```

## prints {"mode":"minify"}: code

```
[{}];
```
