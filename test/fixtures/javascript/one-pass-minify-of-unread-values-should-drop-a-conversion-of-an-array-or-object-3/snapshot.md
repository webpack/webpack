## tokenizes: tokens

```
+/-[0,1] {[1,2] ...[2,5] {[5,6] name[6,14] ([14,15] )[15,16] {[16,17] }[17,18] }[18,19] }[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: UnaryExpression[0,20] prefix operator="+"
      argument: ObjectExpression[1,20]
        properties: SpreadElement[2,19]
          argument: ObjectExpression[5,19]
            properties: Property[6,18] method kind="init"
              key: Identifier[6,14] name="toString"
              value: FunctionExpression[14,18]
                body: BlockStatement[16,18]
```

## prints {"mode":"beautify"}: code

```
+{ ...{ toString() {} } };
```

## prints {"mode":"minify"}: code

```
+{...{toString(){}}};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+{toString(){}};
```

## prints {"mode":"copy"}: code

```
+{...{toString(){}}}
```
