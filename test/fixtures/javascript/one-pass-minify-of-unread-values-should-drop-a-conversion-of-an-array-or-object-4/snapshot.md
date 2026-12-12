## tokenizes: tokens

```
+/-[0,1] {[1,2] ...[2,5] name[5,6] }[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: UnaryExpression[0,7] prefix operator="+"
      argument: ObjectExpression[1,7]
        properties: SpreadElement[2,6]
          argument: Identifier[5,6] name="a"
```

## prints {"mode":"beautify"}: code

```
+{ ...a };
```

## prints {"mode":"minify"}: code

```
+{...a};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+{...a};
```

## prints {"mode":"copy"}: code

```
+{...a}
```
