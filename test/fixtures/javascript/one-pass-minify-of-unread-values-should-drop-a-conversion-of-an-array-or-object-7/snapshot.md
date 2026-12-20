## tokenizes: tokens

```
+/-[0,1] {[1,2] name[2,9] :[9,10] name[10,11] }[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: UnaryExpression[0,12] prefix operator="+"
      argument: ObjectExpression[1,12]
        properties: Property[2,11] kind="init"
          key: Identifier[2,9] name="valueOf"
          value: Identifier[10,11] name="f"
```

## prints {"mode":"beautify"}: code

```
+{ valueOf: f };
```

## prints {"mode":"minify"}: code

```
+{valueOf:f};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+{valueOf:f};
```

## prints {"mode":"copy"}: code

```
+{valueOf:f}
```
