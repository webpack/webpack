## tokenizes: tokens

```
+/-[0,1] [[1,2] ,[2,3] num[3,4] ][4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: UnaryExpression[0,5] prefix operator="+"
      argument: ArrayExpression[1,5]
        elements[0]: null
        elements[1]: Literal[3,4] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
+[, 1];
```

## prints {"mode":"minify"}: code

```
+[,1];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+[,1];
```

## prints {"mode":"copy"}: code

```
+[,1]
```
