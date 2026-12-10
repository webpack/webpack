## tokenizes: tokens

```
+/-[0,1] [[1,2] name[2,3] ][3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: UnaryExpression[0,4] prefix operator="+"
      argument: ArrayExpression[1,4]
        elements: Identifier[2,3] name="a"
```

## prints {"mode":"beautify"}: code

```
+[ a ];
```

## prints {"mode":"minify"}: code

```
+[a];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+[a];
```
