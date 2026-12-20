## tokenizes: tokens

```
+/-[0,1] name[1,2] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: UnaryExpression[0,2] prefix operator="-"
      argument: Identifier[1,2] name="x"
```

## prints {"mode":"beautify"}: code

```
-x;
```

## prints {"mode":"copy"}: code

```
-x

```
