## tokenizes: tokens

```
+/-[0,1] {[1,2] name[2,10] ([10,11] )[11,12] {[12,13] }[13,14] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: UnaryExpression[0,15] prefix operator="+"
      argument: ObjectExpression[1,15]
        properties: Property[2,14] method kind="init"
          key: Identifier[2,10] name="toString"
          value: FunctionExpression[10,14]
            body: BlockStatement[12,14]
```

## prints {"mode":"beautify"}: code

```
+{ toString() {} };
```

## prints {"mode":"minify"}: code

```
+{toString(){}};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+{toString(){}};
```

## prints {"mode":"copy"}: code

```
+{toString(){}}
```
