## tokenizes: tokens

```
+/-[0,1] {[1,2] name[2,11] :[11,12] name[12,13] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: UnaryExpression[0,14] prefix operator="+"
      argument: ObjectExpression[1,14]
        properties: Property[2,13] kind="init"
          key: Identifier[2,11] name="__proto__"
          value: Identifier[12,13] name="p"
```

## prints {"mode":"beautify"}: code

```
+{ __proto__: p };
```

## prints {"mode":"minify"}: code

```
+{__proto__:p};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+{__proto__:p};
```

## prints {"mode":"copy"}: code

```
+{__proto__:p}
```
