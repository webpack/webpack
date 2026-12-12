## tokenizes: tokens

```
+/-[0,1] {[1,2] ...[2,5] null[5,9] }[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: UnaryExpression[0,10] prefix operator="+"
      argument: ObjectExpression[1,10]
        properties: SpreadElement[2,9]
          argument: Literal[5,9] raw="null"
```

## prints {"mode":"beautify"}: code

```
+{ ...null };
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+{};
```

## prints {"mode":"minify"}: code

```
+{...null};
```

## prints {"mode":"copy"}: code

```
+{...null}
```
