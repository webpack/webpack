## tokenizes: tokens

```
+/-[0,1] [[1,2] num[2,4]=1n ][4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: UnaryExpression[0,5] prefix operator="+"
      argument: ArrayExpression[1,5]
        elements: Literal[2,4] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
+[ 1n ];
```

## prints {"mode":"minify"}: code

```
+[1n];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+[1n];
```
